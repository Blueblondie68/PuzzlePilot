// PuzzlePilot Activity question-bank mirror.
// Validate IDs once, compare database content hashes in bounded batches, and
// serialise only a small batch at a time. No change to the question schema,
// Daily eligibility, transaction boundary or retirement/count safeguards.
const { createHash } = require('node:crypto');
const { getQuestionBank } = require('./quiz_bank');
const BATCH_SIZE = 100;
const HASH_BATCH_SIZE = 2000;
const BANK_SYNC_LOCK = 74629102;
const MINIMUM_SAFE_RETENTION = 0.9;

function validatedQuestions() {
    const questions = getQuestionBank();
    if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('Activity bank sync refused an empty quiz bank.');
    }
    const seen = new Set();
    for (const question of questions) {
        if (!question || typeof question !== 'object' ||
            typeof question.id !== 'string' || !question.id.trim() ||
            seen.has(question.id)) {
            throw new Error('Activity bank sync found an invalid or duplicate question ID.');
        }
        seen.add(question.id);
    }
    return questions;
}

async function writeBatch(client, batch) {
    if (!batch.length) return;
    const values = [];
    const parameters = [];
    for (const item of batch) {
        const n = values.length;
        values.push(item.id, item.json, item.hash, item.category, item.dailyEligible);
        parameters.push(`($${n + 1}, $${n + 2}::jsonb, $${n + 3}, $${n + 4}, $${n + 5})`);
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

async function syncQuizBankToDatabase(client) {
    if (!client || typeof client.query !== 'function') {
        throw new Error('Activity bank sync requires a database client.');
    }
    const questions = validatedQuestions();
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
        const initial = await client.query('SELECT COUNT(*)::integer AS total FROM quiz_activity_questions');
        const existingCount = Number(initial.rows[0]?.total);
        if (!Number.isSafeInteger(existingCount) || existingCount < 0) {
            throw new Error('Activity bank sync could not confirm initial row count.');
        }
        if (existingCount > 0 && questions.length < Math.floor(existingCount * MINIMUM_SAFE_RETENTION)) {
            throw new Error('Activity bank sync refused an unexpected large bank reduction.');
        }

        let matched = 0;
        let changed = 0;
        let pending = [];
        for (let start = 0; start < questions.length; start += HASH_BATCH_SIZE) {
            const group = questions.slice(start, start + HASH_BATCH_SIZE);
            const result = await client.query(
                'SELECT question_id, content_hash FROM quiz_activity_questions WHERE question_id = ANY($1::text[])',
                [group.map(q => q.id)]
            );
            const existing = new Map(result.rows.map(row => [row.question_id, row.content_hash]));
            for (const question of group) {
                if (existing.has(question.id)) matched++;
                const json = JSON.stringify(question);
                if (typeof json !== 'string' || !json) {
                    throw new Error('Activity bank sync could not serialise a question.');
                }
                const hash = createHash('sha256').update(json).digest('hex');
                if (existing.get(question.id) === hash) continue;
                pending.push({id:question.id,json,hash,
                    category:typeof question.category === 'string' ? question.category.trim() : 'General Knowledge',
                    dailyEligible:question.dailyEligible !== false});
                changed++;
                if (pending.length === BATCH_SIZE) {
                    await writeBatch(client, pending);
                    pending = [];
                }
            }
        }
        await writeBatch(client, pending);
        const removed = existingCount - matched;
        if (removed < 0) throw new Error('Activity bank sync encountered inconsistent source rows.');
        if (removed > 0) {
            await client.query(
                'DELETE FROM quiz_activity_questions WHERE NOT (question_id = ANY($1::text[]))',
                [questions.map(item => item.id)]
            );
        }
        const countResult = await client.query('SELECT COUNT(*)::integer AS total FROM quiz_activity_questions');
        if (Number(countResult.rows[0]?.total) !== questions.length) {
            throw new Error('Activity bank sync count check failed; transaction will be rolled back.');
        }
        await client.query('COMMIT');
        began = false;
        return {sourceQuestions:questions.length,insertedOrUpdated:changed,removed};
    } catch (error) {
        if (began) {
            try { await client.query('ROLLBACK'); }
            catch (rollbackError) {
                console.error('Activity bank sync rollback failed:', rollbackError?.code || 'unknown');
            }
        }
        throw error;
    }
}
module.exports = { syncQuizBankToDatabase };
