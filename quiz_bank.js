











// quiz_bank.js
// PuzzlePilot Quiz
// Question bank loader
//
// This file controls which quiz packs are currently
// connected to the live PuzzlePilot quiz.
//
// Packs 1–786 and explicitly approved additional music and film packs are connected.
// Reserved film pack numbers are not loaded until separately approved.
//

// =====================================================
// QUIZ PACK SETTINGS
// =====================================================

const FIRST_QUIZ_PACK = 1;
const LAST_CONTIGUOUS_QUIZ_PACK = 786;
const ADDITIONAL_APPROVED_PACKS = Object.freeze([
    787, 788, 789, 790, 791, 792, 793, 794, 795,
    796, 797, 798, 799, 800, 801, 802, 803, 804,
    805, 806, 807, 808, 809, 810, 811, 812, 813,
    814, 815, 816, 817, 818, 819, 820, 821, 822,
    823, 824, 825, 826, 827, 828, 829, 830, 831,
    832, 833, 834, 835, 836, 837, 839, 841, 843, 845, 847,
    849, 851, 852, 853, 854, 855, 856, 857, 858,
    859, 860, 861, 862, 863, 864, 865, 866, 867, 868, 869,
    870, 871, 872, 873, 874, 876, 878,
    880, 882, 884, 886, 888, 890, 892, 894, 896,
    898, 900, 902, 904, 906, 908, 910, 911, 912, 914,
    916, 918, 920,
    922, 924, 926, 928, 930,
    932, 934, 936, 938, 940,
    942, 944, 946, 948, 950,
    952, 954, 956, 958, 960,
    962, 964, 966, 968, 970,
    972, 974, 976,
    978, 980, 982, 984, 986, 988,
    990, 992, 994, 996, 998, 1000,
    1002, 1004, 1006, 1008, 1010, 1012,
    1014, 1016, 1018, 1020, 1022, 1024,
    1026, 1028, 1030, 1032, 1034, 1036,
    1038, 1040, 1042, 1044, 1046, 1048,
    1050, 1052, 1054,
    875, 877, 879, 881, 883, 885, 887, 889, 891, 893,
    895, 897, 899, 901, 903, 905, 907, 909, 1056, 1058,
    1060, 1062, 1064, 1066, 1068, 1070, 1072, 1074, 1076, 1078,
    1080, 1082, 1084, 1086, 1088, 1090, 1092, 1094, 1096, 1098,
    1100, 1102, 1104, 1106, 1108, 1110, 1112, 1114, 1116, 1118,
    1120, 1122, 1124, 1126, 1128, 1130, 1132, 1134, 1136,
    838,
    913, 915, 917, 919, 921, 923, 925, 927, 929, 931,
    933, 935, 937, 939, 941, 943, 945, 947, 949, 951,
    953, 955, 957, 959, 961, 963, 965, 967, 969, 971,
    973, 975, 977, 979, 981, 983, 985, 987, 989, 991,
    840, 842, 844, 846, 848, 850, 2016,
    2011, 2012, 2013, 2014, 2015, 2019, 2020, 2017, 2008, 2007, 2003, 2009, 2018, 2021, 2022, 2002, 2000, 2001, 2004, 2005, 2006, 2010, 2023, 4000
]);
const APPROVED_QUIZ_PACKS = [
    ...Array.from({ length: LAST_CONTIGUOUS_QUIZ_PACK - FIRST_QUIZ_PACK + 1 },
        (_, i) => FIRST_QUIZ_PACK + i),
    ...ADDITIONAL_APPROVED_PACKS
];
if (new Set(APPROVED_QUIZ_PACKS).size !== APPROVED_QUIZ_PACKS.length) {
    throw new Error('Quiz bank contains duplicate approved pack numbers.');
}

// =====================================================
// LOAD QUIZ PACKS
// =====================================================

const quizPacks = [];

for (const packNumber of APPROVED_QUIZ_PACKS) {
    const pack = require(
        './quiz_pack' + packNumber + '.js'
    );

    if (!Array.isArray(pack)) {
        throw new Error(
            'Quiz pack ' + packNumber +
            ' does not export an array.'
        );
    }

    quizPacks.push(pack);
}

// =====================================================
// COMBINE QUESTION BANK
// =====================================================

const questionBank = quizPacks.flat();

// Protect the entire bank, not only IDs within individual packs.
// A duplicate in separate packs must stop startup before syncing to Neon.
const seenQuestionIds = new Set();
for (const question of questionBank) {
    if (!question || typeof question.id !== 'string' ||
        !question.id.trim() || seenQuestionIds.has(question.id)) {
        throw new Error('Quiz bank contains an invalid or duplicate question ID.');
    }
    seenQuestionIds.add(question.id);
}

console.log(
    `Quiz question bank loaded: ` +
    `${questionBank.length} questions`
);

console.log(
    `Quiz packs connected: ` +
    `${quizPacks.length}`
);

// =====================================================
// GET COMPLETE QUESTION BANK
// =====================================================

function getQuestionBank() {
    return questionBank;
}

// =====================================================
// GET DAILY-ELIGIBLE QUESTIONS
// =====================================================

function getEligibleDailyQuestions() {
    return questionBank.filter(
        question =>
            question.dailyEligible !== false
    );
}

// =====================================================
// FIND QUESTIONS BY ID
// =====================================================

function getQuestionsFromIds(ids) {

    const byId = new Map(
        questionBank.map(
            question => [
                question.id,
                question
            ]
        )
    );

    return ids
        .map(
            id => byId.get(id)
        )
        .filter(Boolean);
}

// =====================================================
// EXPORT FUNCTIONS
// =====================================================

module.exports = {
    getQuestionBank,
    getEligibleDailyQuestions,
    getQuestionsFromIds
};