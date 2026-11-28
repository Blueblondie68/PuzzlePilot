
// quiz_bank_sync.js
// PuzzlePilot Bigggggg Quiz - private Activity question-bank mirror.
// Runs in the ORIGINAL Discord bot, never in the browser.
// Mirrors its existing quiz packs into Neon so the separate Activity API
// can serve questions without maintaining a second set of pack files.
//
// This module does not change the Daily Quiz, scores or leaderboards.
// The caller supplies an existing PostgreSQL client; no new credentials
// or external HTTP endpoints are required.

const { createHash } = require('node:crypto');
const { getQuestionBank } = require('./quiz_bank');

const BATCH_SIZE = 100;
const COMPARE_BATCH_SIZE = 2000;
const BANK_SYNC_LOCK = 74629102;
const MINIMUM_SAFE_RETENTION = 0.9;

function prepareQuestions() {
    const questions = getQuestionBank();

    if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('Activity bank sync refused an empty quiz bank.');
    }

    const seen = new Set();
    const prepared = [];

    for (const question of questions) {
        if (
            !question ||
            typeof question !== 'object' ||
            typeof question.id !== 'string' ||
            !question.id.trim() ||
            seen.has(question.id)
        ) {
            throw new Error('Activity bank sync found an invalid or duplicate question ID.');
        }

        seen.add(question.id);

        // Persist the exported question object, including programme metadata,
        // rather than guessing its content from quiz-pack source code.
        const json = JSON.stringify(question);

        if (typeof json !== 'string' || !json) {
            throw new Error('Activity bank sync could not serialise a question.');
        }

        prepared.push({
            id: question.id,
            json,
            hash: createHash('sha256').update(json).digest('hex'),
            category: typeof question.category === 'string'
                ? question.category.trim() : 'General Knowledge',
            dailyEligible: question.dailyEligible !== false
        });
    }

    return prepared;
}

// Compute identical fingerprints on both sides without returning every row.
// Hex-encoded UTF-8 IDs sort identically in JavaScript and PostgreSQL C collation.
function bankFingerprint(prepared) {
    const rows = prepared.map(item => [Buffer.from(item.id, 'utf8').toString('hex'), item.hash]);
    rows.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
    return createHash('sha256').update(rows.map(row => row.join(':')).join('\n')).digest('hex');
}

async function readBankFingerprint(client) {
    const result = await client.query(`
        SELECT COUNT(*)::integer AS total,
            encode(sha256(convert_to(COALESCE(string_agg(
                encode(convert_to(question_id, 'UTF8'), 'hex') || ':' || content_hash,
                chr(10) ORDER BY encode(convert_to(question_id, 'UTF8'), 'hex') COLLATE "C"
            ), ''), 'UTF8')), 'hex') AS fingerprint
        FROM quiz_activity_questions
    `);
    return { total: Number(result.rows[0]?.total), fingerprint: result.rows[0]?.fingerprint };
}

async function syncQuizBankToDatabase(client) {
    if (!client || typeof client.query !== 'function') {
        throw new Error('Activity bank sync requires a database client.');
    }

    // Validate the entire source before starting a database transaction.
    const prepared = prepareQuestions();
    const expectedFingerprint = bankFingerprint(prepared);
    let began = false;

    try {
        await client.query('BEGIN');
        began = true;
        await client.query('SELECT pg_advisory_xact_lock($1)', [BANK_SYNC_LOCK]);

        await client.query(`
            CREATE TABLE IF NOT EXISTS quiz_activity_questions (
                question_id TEXT PRIMARY KEY,
                question_data JSONB NOT NULL,
                content_hash TEXT NOT NULL,
                category TEXT NOT NULL,
                daily_eligible BOOLEAN NOT NULL,
                updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
        `);

        const existing = await readBankFingerprint(client);
        if (!Number.isSafeInteger(existing.total) || existing.total < 0 || !/^[a-f0-9]{64}$/.test(existing.fingerprint || '')) {
            throw new Error('Activity bank sync could not verify existing bank fingerprint.');
        }

        // Keep the existing protection against unexpected mass removal.
        if (existing.total > 0 && prepared.length < Math.floor(existing.total * MINIMUM_SAFE_RETENTION)) {
            throw new Error('Activity bank sync refused an unexpected large bank reduction.');
        }

        if (existing.total === prepared.length && existing.fingerprint === expectedFingerprint) {
            await client.query('COMMIT');
            began = false;
            return { sourceQuestions: prepared.length, insertedOrUpdated: 0, removed: 0 };
        }

        // Compare compact manifests inside PostgreSQL. Only mismatched IDs
        // travel back to Render, and only changed question bodies are uploaded.
        const changed = [];
        for (let start = 0; start < prepared.length; start += COMPARE_BATCH_SIZE) {
            const batch = prepared.slice(start, start + COMPARE_BATCH_SIZE);
            const result = await client.query(`
                SELECT incoming.question_id
                FROM unnest($1::text[], $2::text[]) AS incoming(question_id, content_hash)
                LEFT JOIN quiz_activity_questions AS stored USING (question_id)
                WHERE stored.content_hash IS DISTINCT FROM incoming.content_hash
            `, [batch.map(item => item.id), batch.map(item => item.hash)]);
            const mismatches = new Set(result.rows.map(row => row.question_id));
            changed.push(...batch.filter(item => mismatches.has(item.id)));
        }

        for (let start = 0; start < changed.length; start += BATCH_SIZE) {
            const batch = changed.slice(start, start + BATCH_SIZE);
            const values = [];
            const parameters = [];

            for (const item of batch) {
                const n = values.length;
                values.push(
                    item.id,
                    item.json,
                    item.hash,
                    item.category,
                    item.dailyEligible
                );
                parameters.push(
                    `($${n + 1}, $${n + 2}::jsonb, $${n + 3}, $${n + 4}, $${n + 5})`
                );
            }

            await client.query(`
                INSERT INTO quiz_activity_questions
                    (question_id, question_data, content_hash, category, daily_eligible)
                VALUES ${parameters.join(', ')}
                ON CONFLICT (question_id) DO UPDATE SET
                    question_data = EXCLUDED.question_data,
                    content_hash = EXCLUDED.content_hash,
                    category = EXCLUDED.category,
                    daily_eligible = EXCLUDED.daily_eligible,
                    updated_at = NOW()
                WHERE quiz_activity_questions.content_hash IS DISTINCT FROM EXCLUDED.content_hash
            `, values);
        }

        // Retire only questions absent from the complete validated source.
        // The deletion stays inside this transaction, with the final check below.
        const deletion = await client.query(`
            DELETE FROM quiz_activity_questions
            WHERE NOT (question_id = ANY($1::text[]))
        `, [prepared.map(item => item.id)]);
        const removed = deletion.rowCount;

        const stored = await readBankFingerprint(client);
        if (stored.total !== prepared.length || stored.fingerprint !== expectedFingerprint) {
            throw new Error('Activity bank sync fingerprint check failed; transaction will be rolled back.');
        }

        await client.query('COMMIT');
        began = false;

        return {
            sourceQuestions: prepared.length,
            insertedOrUpdated: changed.length,
            removed
        };
    } catch (error) {
        if (began) {
            try {
                await client.query('ROLLBACK');
            } catch (rollbackError) {
                console.error('Activity bank sync rollback failed:', rollbackError?.code || 'unknown');
            }
        }
        throw error;
    }
}

module.exports = { syncQuizBankToDatabase };
