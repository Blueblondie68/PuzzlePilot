// quiz_pack23.js
// PuzzlePilot Big Quiz
// Pack 23 - 100 Music questions
// Music specialist bank - artist/song questions

const questions = [

    // =========================================================
    // MUSIC - 100
    // =========================================================

    {
        id: 'music_0367',
        category: 'Music',
        question: 'Which artist recorded Penny Lane?',
        answers: ['The Beatles', 'The Kinks', 'The Who', 'The Hollies'],
        correctAnswer: 'The Beatles',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'rock', 'the beatles', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0368',
        category: 'Music',
        question: 'Which artist recorded Ticket to Ride?',
        answers: ['The Hollies', 'The Beatles', 'The Kinks', 'The Who'],
        correctAnswer: 'The Beatles',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'rock', 'the beatles', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0369',
        category: 'Music',
        question: 'Which artist recorded Jumpin\' Jack Flash?',
        answers: ['The Who', 'The Kinks', 'The Rolling Stones', 'The Beatles'],
        correctAnswer: 'The Rolling Stones',
        difficulty: 'Easy',
        tags: ['1960s', 'rock', 'the rolling stones', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0370',
        category: 'Music',
        question: 'Which artist recorded Gimme Shelter?',
        answers: ['The Rolling Stones', 'The Who', 'The Animals', 'The Kinks'],
        correctAnswer: 'The Rolling Stones',
        difficulty: 'Medium',
        tags: ['1960s', 'rock', 'the rolling stones', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0371',
        category: 'Music',
        question: 'Which artist recorded Sunny Afternoon?',
        answers: ['The Small Faces', 'The Who', 'The Kinks', 'The Hollies'],
        correctAnswer: 'The Kinks',
        difficulty: 'Medium',
        tags: ['1960s', 'rock', 'pop', 'the kinks', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0372',
        category: 'Music',
        question: 'Which artist recorded Bus Stop?',
        answers: ['The Hollies', 'The Searchers', 'The Tremeloes', 'The Animals'],
        correctAnswer: 'The Hollies',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'british', 'songs', 'bands', 'the hollies'],
        dailyEligible: true
    },

    {
        id: 'music_0373',
        category: 'Music',
        question: 'Which artist recorded House of the Rising Sun?',
        answers: ['The Searchers', 'The Animals', 'The Hollies', 'The Tremeloes'],
        correctAnswer: 'The Animals',
        difficulty: 'Easy',
        tags: ['1960s', 'rock', 'british', 'songs', 'bands', 'the animals', 'covers', 'traditional songs'],
        dailyEligible: true
    },

    {
        id: 'music_0374',
        category: 'Music',
        question: 'Which artist recorded Needles and Pins?',
        answers: ['The Searchers', 'The Animals', 'The Hollies', 'The Tremeloes'],
        correctAnswer: 'The Searchers',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'british', 'songs', 'bands', 'the searchers', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0375',
        category: 'Music',
        question: 'Which artist recorded Be My Baby?',
        answers: ['The Crystals', 'The Ronettes', 'The Shirelles', 'The Chiffons'],
        correctAnswer: 'The Ronettes',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'girl groups', 'songs', 'american', 'the ronettes'],
        dailyEligible: true
    },

    {
        id: 'music_0376',
        category: 'Music',
        question: 'Which artist recorded He\'s So Fine?',
        answers: ['The Ronettes', 'The Shirelles', 'The Chiffons', 'The Crystals'],
        correctAnswer: 'The Chiffons',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'girl groups', 'songs', 'american', 'the chiffons'],
        dailyEligible: true
    },

    {
        id: 'music_0377',
        category: 'Music',
        question: 'Which artist recorded Baby Love?',
        answers: ['The Supremes', 'The Marvelettes', 'Martha and the Vandellas', 'The Ronettes'],
        correctAnswer: 'The Supremes',
        difficulty: 'Easy',
        tags: ['1960s', 'motown', 'soul', 'the supremes', 'songs', 'american', 'girl groups'],
        dailyEligible: true
    },

    {
        id: 'music_0378',
        category: 'Music',
        question: 'Which artist recorded Where Did Our Love Go?',
        answers: ['Martha and the Vandellas', 'The Supremes', 'The Marvelettes', 'The Ronettes'],
        correctAnswer: 'The Supremes',
        difficulty: 'Medium',
        tags: ['1960s', 'motown', 'soul', 'the supremes', 'songs', 'american', 'girl groups'],
        dailyEligible: true
    },

    {
        id: 'music_0379',
        category: 'Music',
        question: 'Which artist recorded I Heard It Through the Grapevine?',
        answers: ['Marvin Gaye', 'Stevie Wonder', 'Smokey Robinson', 'Otis Redding'],
        correctAnswer: 'Marvin Gaye',
        difficulty: 'Easy',
        tags: ['1960s', 'motown', 'soul', 'marvin gaye', 'songs', 'american', 'singers', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0380',
        category: 'Music',
        question: 'Which artist recorded For Once in My Life?',
        answers: ['Marvin Gaye', 'Stevie Wonder', 'Smokey Robinson', 'Sam Cooke'],
        correctAnswer: 'Stevie Wonder',
        difficulty: 'Medium',
        tags: ['1960s', 'motown', 'soul', 'stevie wonder', 'songs', 'american', 'singers', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0381',
        category: 'Music',
        question: 'Which artist recorded Green, Green Grass of Home?',
        answers: ['Engelbert Humperdinck', 'Tom Jones', 'Cliff Richard', 'Matt Monro'],
        correctAnswer: 'Tom Jones',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'british', 'tom jones', 'songs', 'welsh', 'singers', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0382',
        category: 'Music',
        question: 'Which artist recorded Delilah?',
        answers: ['Tom Jones', 'Engelbert Humperdinck', 'Cliff Richard', 'Matt Monro'],
        correctAnswer: 'Tom Jones',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'british', 'tom jones', 'songs', 'welsh', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0383',
        category: 'Music',
        question: 'Which artist recorded Hot Legs?',
        answers: ['Elton John', 'Rod Stewart', 'David Essex', 'Leo Sayer'],
        correctAnswer: 'Rod Stewart',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'rod stewart', 'songs', 'british', 'scottish', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0384',
        category: 'Music',
        question: 'Which artist recorded Dancing the Night Away?',
        answers: ['The Motors', 'Dr. Feelgood', 'Eddie and the Hot Rods', 'Ducks Deluxe'],
        correctAnswer: 'The Motors',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'power pop', 'the motors', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0385',
        category: 'Music',
        question: 'Which artist recorded Back of My Hand?',
        answers: ['The Jags', 'The Motors', 'The Records', 'The Knack'],
        correctAnswer: 'The Jags',
        difficulty: 'Medium',
        tags: ['1970s', 'power pop', 'the jags', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0386',
        category: 'Music',
        question: 'Which artist recorded Saturday Night\'s Alright for Fighting?',
        answers: ['David Bowie', 'Rod Stewart', 'Elton John', 'Billy Joel'],
        correctAnswer: 'Elton John',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'elton john', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0387',
        category: 'Music',
        question: 'Which artist recorded The Jean Genie?',
        answers: ['David Bowie', 'T. Rex', 'Sweet', 'Slade'],
        correctAnswer: 'David Bowie',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'rock', 'david bowie', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0388',
        category: 'Music',
        question: 'Which artist recorded Changes?',
        answers: ['T. Rex', 'David Bowie', 'Slade', 'Sweet'],
        correctAnswer: 'David Bowie',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'glam rock', 'david bowie', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0389',
        category: 'Music',
        question: 'Which artist recorded Children of the Revolution?',
        answers: ['Sweet', 'Slade', 'T. Rex', 'Mud'],
        correctAnswer: 'T. Rex',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 't rex', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0390',
        category: 'Music',
        question: 'Which artist recorded Metal Guru?',
        answers: ['Slade', 'Sweet', 'Mud', 'T. Rex'],
        correctAnswer: 'T. Rex',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 't rex', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0391',
        category: 'Music',
        question: 'Which artist recorded Cum On Feel the Noize?',
        answers: ['Slade', 'Sweet', 'Mud', 'T. Rex'],
        correctAnswer: 'Slade',
        difficulty: 'Easy',
        tags: ['1970s', 'glam rock', 'slade', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0392',
        category: 'Music',
        question: 'Which artist recorded Mama Weer All Crazee Now?',
        answers: ['Sweet', 'Slade', 'Mud', 'T. Rex'],
        correctAnswer: 'Slade',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'slade', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0393',
        category: 'Music',
        question: 'Which artist recorded "Block Buster!"?',
        answers: ['Mud', 'T. Rex', 'Sweet', 'Slade'],
        correctAnswer: 'Sweet',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'sweet', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0394',
        category: 'Music',
        question: 'Which artist recorded Lonely This Christmas?',
        answers: ['Slade', 'Mud', 'Sweet', 'T. Rex'],
        correctAnswer: 'Mud',
        difficulty: 'Easy',
        tags: ['1970s', 'glam rock', 'christmas', 'mud', 'songs', 'british', 'bands', 'christmas songs'],
        dailyEligible: true
    },

    {
        id: 'music_0395',
        category: 'Music',
        question: 'Which artist recorded You\'re My Best Friend?',
        answers: ['Queen', '10cc', 'Electric Light Orchestra', 'Supertramp'],
        correctAnswer: 'Queen',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'queen', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0396',
        category: 'Music',
        question: 'Which artist recorded Bicycle Race?',
        answers: ['Electric Light Orchestra', 'Queen', '10cc', 'Supertramp'],
        correctAnswer: 'Queen',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'queen', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0397',
        category: 'Music',
        question: 'Which artist recorded The Chain?',
        answers: ['Eagles', 'Fleetwood Mac', 'Foreigner', 'Boston'],
        correctAnswer: 'Fleetwood Mac',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'fleetwood mac', 'songs', 'british', 'american', 'bands', 'television themes', 'formula 1'],
        dailyEligible: true
    },

    {
        id: 'music_0398',
        category: 'Music',
        question: 'Which artist recorded Rhiannon?',
        answers: ['Fleetwood Mac', 'Eagles', 'Heart', 'Jefferson Starship'],
        correctAnswer: 'Fleetwood Mac',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'fleetwood mac', 'songs', 'british', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0399',
        category: 'Music',
        question: 'Which artist recorded Take It Easy?',
        answers: ['Fleetwood Mac', 'Eagles', 'Boston', 'Foreigner'],
        correctAnswer: 'Eagles',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'eagles', 'songs', 'american', 'bands'],
        dailyEligible: true
    },
    {
        id: 'music_0400',
        category: 'Music',
        question: 'Which artist recorded Heartache Tonight?',
        answers: ['Boston', 'Foreigner', 'Eagles', 'Fleetwood Mac'],
        correctAnswer: 'Eagles',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'eagles', 'songs', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0401',
        category: 'Music',
        question: 'Which artist recorded December, 1963 (Oh, What a Night)?',
        answers: ['The Four Seasons', 'The Stylistics', 'The Drifters', 'The Temptations'],
        correctAnswer: 'The Four Seasons',
        difficulty: 'Easy',
        tags: ['1970s', 'pop', 'disco', 'songs', 'american', 'vocal groups', 'the four seasons'],
        dailyEligible: true
    },

    {
        id: 'music_0402',
        category: 'Music',
        question: 'Which artist recorded You to Me Are Everything?',
        answers: ['The Real Thing', 'The Stylistics', 'The Three Degrees', 'The O\'Jays'],
        correctAnswer: 'The Real Thing',
        difficulty: 'Medium',
        tags: ['1970s', 'soul', 'disco', 'british', 'songs', 'vocal groups', 'the real thing'],
        dailyEligible: true
    },

    {
        id: 'music_0403',
        category: 'Music',
        question: 'Which artist recorded Boogie Nights?',
        answers: ['Heatwave', 'Chic', 'Rose Royce', 'The Real Thing'],
        correctAnswer: 'Heatwave',
        difficulty: 'Medium',
        tags: ['1970s', 'disco', 'funk', 'songs', 'british', 'american', 'bands', 'heatwave'],
        dailyEligible: true
    },

    {
        id: 'music_0404',
        category: 'Music',
        question: 'Which artist recorded Car Wash?',
        answers: ['Chic', 'Heatwave', 'Rose Royce', 'Sister Sledge'],
        correctAnswer: 'Rose Royce',
        difficulty: 'Easy',
        tags: ['1970s', 'disco', 'funk', 'songs', 'american', 'bands', 'rose royce', 'film soundtracks', 'car wash'],
        dailyEligible: true
    },

    {
        id: 'music_0405',
        category: 'Music',
        question: 'Which artist recorded Good Times?',
        answers: ['Chic', 'Sister Sledge', 'Rose Royce', 'Heatwave'],
        correctAnswer: 'Chic',
        difficulty: 'Easy',
        tags: ['1970s', 'disco', 'funk', 'chic', 'songs', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0406',
        category: 'Music',
        question: 'Which artist recorded Lost in Music?',
        answers: ['Chic', 'Sister Sledge', 'Rose Royce', 'The Three Degrees'],
        correctAnswer: 'Sister Sledge',
        difficulty: 'Medium',
        tags: ['1970s', 'disco', 'sister sledge', 'songs', 'american', 'girl groups'],
        dailyEligible: true
    },

    {
        id: 'music_0407',
        category: 'Music',
        question: 'Which artist recorded Denis?',
        answers: ['Blondie', 'The Pretenders', 'The Cars', 'Talking Heads'],
        correctAnswer: 'Blondie',
        difficulty: 'Medium',
        tags: ['1970s', 'new wave', 'blondie', 'songs', 'american', 'bands', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0408',
        category: 'Music',
        question: 'Which artist recorded One Way or Another?',
        answers: ['The Pretenders', 'Blondie', 'The Cars', 'Talking Heads'],
        correctAnswer: 'Blondie',
        difficulty: 'Easy',
        tags: ['1970s', 'new wave', 'blondie', 'songs', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0409',
        category: 'Music',
        question: 'Which artist recorded Whole Wide World?',
        answers: ['Wreckless Eric', 'Nick Lowe', 'Ian Dury', 'Elvis Costello'],
        correctAnswer: 'Wreckless Eric',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'power pop', 'wreckless eric', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0410',
        category: 'Music',
        question: 'Which artist recorded Up the Junction?',
        answers: ['Squeeze', 'The Jam', 'The Motors', 'The Undertones'],
        correctAnswer: 'Squeeze',
        difficulty: 'Medium',
        tags: ['1970s', 'new wave', 'squeeze', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0411',
        category: 'Music',
        question: 'Which artist recorded Another Girl, Another Planet?',
        answers: ['The Only Ones', 'Buzzcocks', 'The Undertones', 'The Stranglers'],
        correctAnswer: 'The Only Ones',
        difficulty: 'Medium',
        tags: ['1970s', 'new wave', 'power pop', 'the only ones', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0412',
        category: 'Music',
        question: 'Which artist recorded "Start!"?',
        answers: ['The Jam', 'The Clash', 'The Police', 'The Specials'],
        correctAnswer: 'The Jam',
        difficulty: 'Medium',
        tags: ['1980s', 'rock', 'mod revival', 'the jam', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0413',
        category: 'Music',
        question: 'Which artist recorded Milk and Alcohol?',
        answers: ['Dr. Feelgood', 'The Motors', 'Eddie and the Hot Rods', 'Ian Dury and the Blockheads'],
        correctAnswer: 'Dr. Feelgood',
        difficulty: 'Medium',
        tags: ['1970s', 'pub rock', 'dr feelgood', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0414',
        category: 'Music',
        question: 'Which artist recorded Too Much Too Young?',
        answers: ['The Beat', 'Madness', 'The Specials', 'The Selecter'],
        correctAnswer: 'The Specials',
        difficulty: 'Medium',
        tags: ['1980s', 'ska', 'british', 'the specials', 'songs', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0415',
        category: 'Music',
        question: 'Which artist recorded Embarrassment?',
        answers: ['Madness', 'The Specials', 'The Beat', 'Bad Manners'],
        correctAnswer: 'Madness',
        difficulty: 'Medium',
        tags: ['1980s', 'ska', 'pop', 'madness', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0416',
        category: 'Music',
        question: 'Which artist recorded My Girl?',
        answers: ['The Specials', 'Madness', 'Bad Manners', 'The Beat'],
        correctAnswer: 'Madness',
        difficulty: 'Medium',
        tags: ['1970s', 'ska', 'pop', 'madness', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0417',
        category: 'Music',
        question: 'Which artist recorded Enola Gay?',
        answers: ['Orchestral Manoeuvres in the Dark', 'Ultravox', 'Depeche Mode', 'The Human League'],
        correctAnswer: 'Orchestral Manoeuvres in the Dark',
        difficulty: 'Medium',
        tags: ['1980s', 'synth-pop', 'british', 'songs', 'bands', 'orchestral manoeuvres in the dark'],
        dailyEligible: true
    },

    {
        id: 'music_0418',
        category: 'Music',
        question: 'Which artist recorded Just Can\'t Get Enough?',
        answers: ['The Human League', 'Depeche Mode', 'Ultravox', 'Orchestral Manoeuvres in the Dark'],
        correctAnswer: 'Depeche Mode',
        difficulty: 'Easy',
        tags: ['1980s', 'synth-pop', 'depeche mode', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0419',
        category: 'Music',
        question: 'Which artist recorded Love Action (I Believe in Love)?',
        answers: ['Depeche Mode', 'The Human League', 'Ultravox', 'Heaven 17'],
        correctAnswer: 'The Human League',
        difficulty: 'Medium',
        tags: ['1980s', 'synth-pop', 'the human league', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0420',
        category: 'Music',
        question: 'Which artist recorded Temptation?',
        answers: ['Heaven 17', 'The Human League', 'Depeche Mode', 'ABC'],
        correctAnswer: 'Heaven 17',
        difficulty: 'Medium',
        tags: ['1980s', 'synth-pop', 'british', 'songs', 'bands', 'heaven 17'],
        dailyEligible: true
    },

    {
        id: 'music_0421',
        category: 'Music',
        question: 'Which artist recorded The Look of Love?',
        answers: ['ABC', 'Spandau Ballet', 'Duran Duran', 'Heaven 17'],
        correctAnswer: 'ABC',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'new wave', 'songs', 'british', 'bands', 'abc'],
        dailyEligible: true
    },

    {
        id: 'music_0422',
        category: 'Music',
        question: 'Which artist recorded Save a Prayer?',
        answers: ['Spandau Ballet', 'Duran Duran', 'ABC', 'Culture Club'],
        correctAnswer: 'Duran Duran',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'duran duran', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0423',
        category: 'Music',
        question: 'Which artist recorded No More Heroes?',
        answers: ['The Stranglers', 'The Clash', 'The Jam', 'Buzzcocks'],
        correctAnswer: 'The Stranglers',
        difficulty: 'Medium',
        tags: ['1970s', 'punk', 'new wave', 'the stranglers', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0424',
        category: 'Music',
        question: 'Which artist recorded Do You Really Want to Hurt Me?',
        answers: ['Culture Club', 'Duran Duran', 'Spandau Ballet', 'ABC'],
        correctAnswer: 'Culture Club',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'culture club', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0425',
        category: 'Music',
        question: 'Which artist recorded I\'m Still Standing?',
        answers: ['Elton John', 'Billy Joel', 'Phil Collins', 'Rod Stewart'],
        correctAnswer: 'Elton John',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'elton john', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0426',
        category: 'Music',
        question: 'Which artist recorded Uptown Girl?',
        answers: ['Elton John', 'Billy Joel', 'Phil Collins', 'Bruce Springsteen'],
        correctAnswer: 'Billy Joel',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'rock', 'billy joel', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0427',
        category: 'Music',
        question: 'Which artist recorded Easy Lover with Philip Bailey?',
        answers: ['Phil Collins', 'Peter Gabriel', 'Lionel Richie', 'Steve Winwood'],
        correctAnswer: 'Phil Collins',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'phil collins', 'duets', 'songs', 'british', 'singers', 'philip bailey', 'collaborations'],
        dailyEligible: true
    },

    {
        id: 'music_0428',
        category: 'Music',
        question: 'Which artist recorded Sledgehammer?',
        answers: ['Phil Collins', 'Peter Gabriel', 'Steve Winwood', 'Robert Palmer'],
        correctAnswer: 'Peter Gabriel',
        difficulty: 'Easy',
        tags: ['1980s', 'rock', 'pop', 'peter gabriel', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0429',
        category: 'Music',
        question: 'Which artist recorded Addicted to Love?',
        answers: ['Steve Winwood', 'Robert Palmer', 'Peter Gabriel', 'Phil Collins'],
        correctAnswer: 'Robert Palmer',
        difficulty: 'Easy',
        tags: ['1980s', 'rock', 'pop', 'robert palmer', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0430',
        category: 'Music',
        question: 'Which artist recorded Summer of \'69?',
        answers: ['Bruce Springsteen', 'Bryan Adams', 'John Mellencamp', 'Bon Jovi'],
        correctAnswer: 'Bryan Adams',
        difficulty: 'Easy',
        tags: ['1980s', 'rock', 'bryan adams', 'songs', 'canadian', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0431',
        category: 'Music',
        question: 'Which artist recorded Dancing in the Dark?',
        answers: ['Bryan Adams', 'Bruce Springsteen', 'John Mellencamp', 'Don Henley'],
        correctAnswer: 'Bruce Springsteen',
        difficulty: 'Easy',
        tags: ['1980s', 'rock', 'bruce springsteen', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0432',
        category: 'Music',
        question: 'Which artist recorded Circle in the Sand?',
        answers: ['Belinda Carlisle', 'Kim Wilde', 'Pat Benatar', 'Cyndi Lauper'],
        correctAnswer: 'Belinda Carlisle',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'belinda carlisle', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0433',
        category: 'Music',
        question: 'Which artist recorded King Rocker?',
        answers: ['Generation X', 'Buzzcocks', 'The Undertones', 'Sham 69'],
        correctAnswer: 'Generation X',
        difficulty: 'Medium',
        tags: ['1970s', 'punk', 'generation x', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0434',
        category: 'Music',
        question: 'Which artist recorded Eternal Flame?',
        answers: ['The Bangles', 'Bananarama', 'The Go-Go\'s', 'Heart'],
        correctAnswer: 'The Bangles',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'the bangles', 'songs', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0435',
        category: 'Music',
        question: 'Which artist recorded Venus in 1986?',
        answers: ['The Bangles', 'Bananarama', 'The Go-Go\'s', 'Mel and Kim'],
        correctAnswer: 'Bananarama',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'bananarama', 'songs', 'british', 'girl groups', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0436',
        category: 'Music',
        question: 'Which artist recorded Respectable?',
        answers: ['Bananarama', 'Mel and Kim', 'The Bangles', 'Pepsi & Shirlie'],
        correctAnswer: 'Mel and Kim',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'british', 'songs', 'duos', 'mel and kim'],
        dailyEligible: true
    },

    {
        id: 'music_0437',
        category: 'Music',
        question: 'Which artist recorded Straight Up?',
        answers: ['Paula Abdul', 'Janet Jackson', 'Jody Watley', 'Taylor Dayne'],
        correctAnswer: 'Paula Abdul',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'paula abdul', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0438',
        category: 'Music',
        question: 'Which artist recorded Nasty?',
        answers: ['Paula Abdul', 'Janet Jackson', 'Jody Watley', 'Whitney Houston'],
        correctAnswer: 'Janet Jackson',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'r&b', 'janet jackson', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0439',
        category: 'Music',
        question: 'Which artist recorded How Will I Know?',
        answers: ['Whitney Houston', 'Janet Jackson', 'Anita Baker', 'Taylor Dayne'],
        correctAnswer: 'Whitney Houston',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'whitney houston', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0440',
        category: 'Music',
        question: 'Which artist recorded I Wanna Dance with Somebody (Who Loves Me)?',
        answers: ['Janet Jackson', 'Whitney Houston', 'Paula Abdul', 'Anita Baker'],
        correctAnswer: 'Whitney Houston',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'whitney houston', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0441',
        category: 'Music',
        question: 'Which artist recorded Smooth Criminal?',
        answers: ['Prince', 'Michael Jackson', 'Lionel Richie', 'George Michael'],
        correctAnswer: 'Michael Jackson',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'michael jackson', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0442',
        category: 'Music',
        question: 'Which artist recorded Man in the Mirror?',
        answers: ['George Michael', 'Prince', 'Michael Jackson', 'Lionel Richie'],
        correctAnswer: 'Michael Jackson',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'michael jackson', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0443',
        category: 'Music',
        question: 'Which artist recorded Kiss?',
        answers: ['Prince', 'Michael Jackson', 'George Michael', 'Terence Trent D\'Arby'],
        correctAnswer: 'Prince',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'funk', 'prince', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0444',
        category: 'Music',
        question: 'Which artist recorded Raspberry Beret?',
        answers: ['Michael Jackson', 'Prince', 'George Michael', 'Lionel Richie'],
        correctAnswer: 'Prince',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'prince', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0445',
        category: 'Music',
        question: 'Which artist recorded Freedom! \'90?',
        answers: ['George Michael', 'Seal', 'Rick Astley', 'Paul Young'],
        correctAnswer: 'George Michael',
        difficulty: 'Easy',
        tags: ['1990s', 'pop', 'george michael', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0446',
        category: 'Music',
        question: 'Which artist recorded Too Funky?',
        answers: ['Seal', 'George Michael', 'Simply Red', 'Rick Astley'],
        correctAnswer: 'George Michael',
        difficulty: 'Medium',
        tags: ['1990s', 'pop', 'george michael', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0447',
        category: 'Music',
        question: 'Which artist recorded Better the Devil You Know?',
        answers: ['Kylie Minogue', 'Dannii Minogue', 'Sonia', 'Lisa Stansfield'],
        correctAnswer: 'Kylie Minogue',
        difficulty: 'Easy',
        tags: ['1990s', 'pop', 'kylie minogue', 'songs', 'australian', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0448',
        category: 'Music',
        question: 'Which artist recorded Confide in Me?',
        answers: ['Lisa Stansfield', 'Kylie Minogue', 'Dannii Minogue', 'Sonia'],
        correctAnswer: 'Kylie Minogue',
        difficulty: 'Medium',
        tags: ['1990s', 'pop', 'kylie minogue', 'songs', 'australian', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0449',
        category: 'Music',
        question: 'Which artist recorded Ebeneezer Goode?',
        answers: ['The Shamen', 'Snap!', '2 Unlimited', 'Culture Beat'],
        correctAnswer: 'The Shamen',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'british', 'the shamen', 'songs', 'scottish', 'dance groups'],
        dailyEligible: true
    },

    {
        id: 'music_0450',
        category: 'Music',
        question: 'Which artist recorded No Limit?',
        answers: ['Culture Beat', '2 Unlimited', 'Snap!', 'Technotronic'],
        correctAnswer: '2 Unlimited',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'eurodance', 'songs', 'dutch', 'belgian', 'dance groups', '2 unlimited'],
        dailyEligible: true
    },

    {
        id: 'music_0451',
        category: 'Music',
        question: 'Which artist recorded Mr. Vain?',
        answers: ['2 Unlimited', 'Snap!', 'Culture Beat', 'Corona'],
        correctAnswer: 'Culture Beat',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'eurodance', 'songs', 'german', 'dance groups', 'culture beat'],
        dailyEligible: true
    },

    {
        id: 'music_0452',
        category: 'Music',
        question: 'Which artist recorded The Rhythm of the Night?',
        answers: ['Corona', 'Culture Beat', 'La Bouche', 'Real McCoy'],
        correctAnswer: 'Corona',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'eurodance', 'songs', 'italian', 'dance groups', 'corona'],
        dailyEligible: true
    },

    {
        id: 'music_0453',
        category: 'Music',
        question: 'Which artist recorded Insomnia?',
        answers: ['The Prodigy', 'Faithless', 'Underworld', 'The Chemical Brothers'],
        correctAnswer: 'Faithless',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'electronic', 'british', 'songs', 'dance groups', 'faithless'],
        dailyEligible: true
    },

    {
        id: 'music_0454',
        category: 'Music',
        question: 'Which artist recorded Firestarter?',
        answers: ['Faithless', 'The Prodigy', 'Underworld', 'The Chemical Brothers'],
        correctAnswer: 'The Prodigy',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'electronic', 'the prodigy', 'songs', 'british', 'dance groups'],
        dailyEligible: true
    },

    {
        id: 'music_0455',
        category: 'Music',
        question: 'Which artist recorded Born Slippy .NUXX?',
        answers: ['The Chemical Brothers', 'Underworld', 'Faithless', 'The Prodigy'],
        correctAnswer: 'Underworld',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'electronic', 'songs', 'british', 'dance groups', 'underworld', 'film soundtracks', 'trainspotting'],
        dailyEligible: true
    },

    {
        id: 'music_0456',
        category: 'Music',
        question: 'Which artist recorded Block Rockin\' Beats?',
        answers: ['Underworld', 'The Chemical Brothers', 'The Prodigy', 'Faithless'],
        correctAnswer: 'The Chemical Brothers',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'electronic', 'songs', 'british', 'duos', 'the chemical brothers'],
        dailyEligible: true
    },

    {
        id: 'music_0457',
        category: 'Music',
        question: 'Which artist recorded Girls & Boys?',
        answers: ['Oasis', 'Blur', 'Pulp', 'Suede'],
        correctAnswer: 'Blur',
        difficulty: 'Easy',
        tags: ['1990s', 'britpop', 'blur', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0458',
        category: 'Music',
        question: 'Which artist recorded Country House?',
        answers: ['Pulp', 'Oasis', 'Blur', 'Suede'],
        correctAnswer: 'Blur',
        difficulty: 'Easy',
        tags: ['1990s', 'britpop', 'blur', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0459',
        category: 'Music',
        question: 'Which artist recorded Wonderwall?',
        answers: ['Blur', 'Oasis', 'Pulp', 'The Verve'],
        correctAnswer: 'Oasis',
        difficulty: 'Easy',
        tags: ['1990s', 'britpop', 'oasis', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0460',
        category: 'Music',
        question: 'Which artist recorded Champagne Supernova?',
        answers: ['The Verve', 'Pulp', 'Oasis', 'Blur'],
        correctAnswer: 'Oasis',
        difficulty: 'Easy',
        tags: ['1990s', 'britpop', 'oasis', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0461',
        category: 'Music',
        question: 'Which artist recorded Disco 2000?',
        answers: ['Blur', 'Suede', 'Pulp', 'Oasis'],
        correctAnswer: 'Pulp',
        difficulty: 'Easy',
        tags: ['1990s', 'britpop', 'pulp', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0462',
        category: 'Music',
        question: 'Which artist recorded Bitter Sweet Symphony?',
        answers: ['The Verve', 'Oasis', 'Blur', 'Manic Street Preachers'],
        correctAnswer: 'The Verve',
        difficulty: 'Easy',
        tags: ['1990s', 'britpop', 'rock', 'the verve', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0463',
        category: 'Music',
        question: 'Which artist recorded You\'re Still the One?',
        answers: ['Faith Hill', 'Shania Twain', 'LeAnn Rimes', 'Martina McBride'],
        correctAnswer: 'Shania Twain',
        difficulty: 'Easy',
        tags: ['1990s', 'country', 'shania twain', 'songs', 'canadian', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0464',
        category: 'Music',
        question: 'Which artist recorded Breathe?',
        answers: ['Faith Hill', 'Shania Twain', 'LeAnn Rimes', 'Martina McBride'],
        correctAnswer: 'Faith Hill',
        difficulty: 'Medium',
        tags: ['1990s', 'country', 'faith hill', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0465',
        category: 'Music',
        question: 'Which artist recorded Are You Gonna Be My Girl?',
        answers: ['The Strokes', 'Jet', 'The White Stripes', 'Kings of Leon'],
        correctAnswer: 'Jet',
        difficulty: 'Easy',
        tags: ['2000s', 'rock', 'jet', 'songs', 'australian', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0466',
        category: 'Music',
        question: 'Which artist recorded Somebody Told Me?',
        answers: ['Franz Ferdinand', 'The Killers', 'Kaiser Chiefs', 'Snow Patrol'],
        correctAnswer: 'The Killers',
        difficulty: 'Easy',
        tags: ['2000s', 'rock', 'indie', 'the killers', 'songs', 'american', 'bands'],
        dailyEligible: true
    }

];

module.exports = questions;

// Tom Jones Pack 2000: candidate eligibility and pair restrictions.
Object.assign(module.exports.find(q => q.id === "music_0381"), {"quizSelection": {"Music": ["Music", "Song: Green, Green Grass of Home", "1960s", "pop", "british"]}, "quizSelectionConflicts": ["music_23502", "music_23503", "music_23504", "music_23505", "music_23506", "music_23507", "music_23508", "music_23509", "music_23510", "music_23511", "music_23512", "music_23514", "music_23515", "music_23516", "music_23517", "music_23518", "music_23519", "music_23520", "music_23521", "music_23522", "music_23523", "music_23524", "music_23525", "music_23526", "music_23527", "music_23528", "music_23529", "music_23530", "music_23531", "music_23532", "music_23533", "music_23534", "music_23535", "music_23536", "music_23537", "music_23538", "music_23539", "music_23540", "music_23541", "music_23542", "music_23543", "music_23544", "music_23545", "music_23546", "music_23547", "music_23548", "music_23549", "music_23550", "music_23551", "music_23552", "music_23553", "music_23554", "music_23555", "music_23556", "music_23557", "music_23558", "music_23559", "music_23560", "music_23561", "music_23562", "music_23563", "music_23564", "music_23565", "music_23566", "music_23567", "music_23568", "music_23569", "music_23570", "music_23571", "music_23572", "music_23573", "music_23574", "music_23575", "music_23576", "music_23577", "music_23578", "music_23579", "music_23580", "music_23581", "music_23582", "music_23583", "music_23584", "music_23585", "music_23586", "music_23587", "music_23588", "music_23589", "music_23590", "music_23591", "music_23592", "music_23593", "music_23594", "music_23595", "music_23596", "music_23597", "music_23598", "music_23599", "music_23600", "music_23601", "music_23602", "music_23603", "music_23604", "music_23605", "music_23606", "music_23607", "music_23608", "music_23609", "music_23610", "music_23611", "music_23612", "music_23613", "music_23614", "music_23615", "music_23616", "music_23617", "music_23618", "music_23619", "music_23620", "music_23621", "music_23622", "music_23623", "music_23624", "music_23625", "music_23626", "music_23627", "music_23628", "music_23629", "music_23630", "music_23631", "music_23632", "music_23633", "music_23634", "music_23635", "music_23636", "music_23637", "music_23638", "music_23639", "music_23640", "music_23641", "music_23642", "music_23643", "music_23644", "music_23645", "music_23646", "music_23647", "music_23648", "music_23649", "music_23650", "music_23651", "music_23652", "music_23653", "music_23654", "music_23655", "music_23656", "music_23657", "music_23658", "music_23660", "music_23661", "music_23662", "music_23663", "music_23664", "music_23665", "music_23666", "music_23667", "music_23668", "music_23669", "music_23670", "music_23671", "music_23672", "music_23673", "music_23674", "music_23675", "music_23676", "music_23677", "music_23678", "music_23679", "music_23680", "music_23681", "music_23682", "music_23683", "music_23684", "music_23685", "music_23686", "music_23687", "music_23688", "music_23689", "music_23690", "music_23691", "music_23692", "music_23693", "music_23694", "music_23695", "music_23696", "music_23697", "music_23698", "music_23699", "music_23700", "music_23701", "music_23702", "music_23703", "music_23704", "music_23705", "music_23706", "music_23707", "music_23708", "music_23709", "music_23710", "music_23711", "music_23712", "music_23713", "music_23714", "music_23715", "music_23716", "music_23717", "music_23718", "music_23719", "music_23720", "music_23721", "music_23722", "music_23723", "music_23724", "music_23725", "music_23726", "music_23727", "music_23728", "music_23729", "music_23730", "music_23731", "music_23732", "music_23733", "music_23734", "music_23735", "music_23736", "music_23737", "music_23738", "music_23739", "music_23740", "music_23741", "music_23742", "music_23743", "music_23744", "music_23745", "music_23746", "music_23747", "music_23748", "music_23749", "music_23750", "music_23751", "music_23752", "music_23753", "music_23754", "music_23755", "music_23756", "music_23757", "music_23758", "music_23759", "music_23760", "music_23761", "music_23762", "music_23763", "music_23764", "music_23765", "music_23766", "music_23767", "music_23768", "music_23769", "music_23770", "music_23771", "music_23772", "music_23773", "music_23774", "music_23775", "music_23776", "music_23777", "music_23778", "music_23779", "music_23780", "music_23781", "music_23782", "music_23783", "music_23784", "music_23785", "music_23786", "music_23787", "music_23788", "music_23789", "music_23790", "music_23791", "music_23792", "music_23793", "music_23794", "music_23795", "music_23796", "music_23797", "music_23798", "music_23799", "music_23800", "music_23801", "music_23802", "music_23803", "music_23804", "music_23805", "music_23806", "music_23807", "music_23808", "music_23809", "music_23810", "music_23811", "music_23812", "music_23813", "music_23814", "music_23815", "music_23816", "music_23817", "music_23818", "music_23819", "music_23820", "music_23821", "music_23822", "music_23823", "music_23824", "music_23825", "music_23826", "music_23830", "music_23831", "music_23832", "music_23833", "music_23834", "music_23835", "music_23836", "music_23837", "music_23838", "music_23839", "music_23840", "music_23841", "music_23842", "music_23843", "music_23844", "music_23845", "music_23846", "music_23847", "music_23848", "music_23849", "music_23850", "music_23851", "music_23852", "music_23853", "music_23854", "music_23855", "music_23856", "music_23857", "music_23858", "music_23859", "music_23860", "music_23861", "music_23862", "music_23863", "music_23864", "music_23865", "music_23866", "music_23867", "music_23868", "music_23869", "music_23870", "music_23871", "music_23872", "music_23873", "music_23874", "music_23875", "music_23876", "music_23877", "music_23878", "music_23879", "music_23880", "music_23881", "music_23884", "music_23885", "music_23886", "music_23887", "music_23888", "music_23889", "music_23890", "music_23891", "music_23892", "music_23893", "music_23894", "music_23895", "music_23896", "music_23897", "music_23898", "music_23899", "music_23900", "music_23901", "music_23902", "music_23903", "music_23904", "music_23905", "music_23906", "music_23907", "music_23908", "music_23909", "music_23910", "music_23911", "music_23912", "music_23913", "music_23914", "music_22176"]});

// Tom Jones Pack 2000: candidate eligibility and pair restrictions.
Object.assign(module.exports.find(q => q.id === "music_0382"), {"quizSelection": {"Music": ["Music", "Song: Delilah", "1960s", "pop", "british"]}, "quizSelectionConflicts": ["music_23502", "music_23503", "music_23504", "music_23505", "music_23506", "music_23507", "music_23508", "music_23509", "music_23510", "music_23511", "music_23512", "music_23514", "music_23515", "music_23516", "music_23517", "music_23518", "music_23519", "music_23520", "music_23521", "music_23522", "music_23523", "music_23524", "music_23525", "music_23526", "music_23527", "music_23528", "music_23529", "music_23530", "music_23531", "music_23532", "music_23533", "music_23534", "music_23535", "music_23536", "music_23537", "music_23538", "music_23539", "music_23540", "music_23541", "music_23542", "music_23543", "music_23544", "music_23545", "music_23546", "music_23547", "music_23548", "music_23549", "music_23550", "music_23551", "music_23552", "music_23553", "music_23554", "music_23555", "music_23556", "music_23557", "music_23558", "music_23559", "music_23560", "music_23561", "music_23562", "music_23563", "music_23564", "music_23565", "music_23566", "music_23567", "music_23568", "music_23569", "music_23570", "music_23571", "music_23572", "music_23573", "music_23574", "music_23575", "music_23576", "music_23577", "music_23578", "music_23579", "music_23580", "music_23581", "music_23582", "music_23583", "music_23584", "music_23585", "music_23586", "music_23587", "music_23588", "music_23589", "music_23590", "music_23591", "music_23592", "music_23593", "music_23594", "music_23595", "music_23596", "music_23597", "music_23598", "music_23599", "music_23600", "music_23601", "music_23602", "music_23603", "music_23604", "music_23605", "music_23606", "music_23607", "music_23608", "music_23609", "music_23610", "music_23611", "music_23612", "music_23613", "music_23614", "music_23615", "music_23616", "music_23617", "music_23618", "music_23619", "music_23620", "music_23621", "music_23622", "music_23623", "music_23624", "music_23625", "music_23626", "music_23627", "music_23628", "music_23629", "music_23630", "music_23631", "music_23632", "music_23633", "music_23634", "music_23635", "music_23636", "music_23637", "music_23638", "music_23639", "music_23640", "music_23641", "music_23642", "music_23643", "music_23644", "music_23645", "music_23646", "music_23647", "music_23648", "music_23649", "music_23650", "music_23651", "music_23652", "music_23653", "music_23654", "music_23655", "music_23656", "music_23657", "music_23658", "music_23660", "music_23661", "music_23662", "music_23663", "music_23664", "music_23665", "music_23666", "music_23667", "music_23668", "music_23669", "music_23670", "music_23671", "music_23672", "music_23673", "music_23674", "music_23675", "music_23676", "music_23677", "music_23678", "music_23679", "music_23680", "music_23681", "music_23682", "music_23683", "music_23684", "music_23685", "music_23686", "music_23687", "music_23688", "music_23689", "music_23690", "music_23691", "music_23692", "music_23693", "music_23694", "music_23695", "music_23696", "music_23697", "music_23698", "music_23699", "music_23700", "music_23701", "music_23702", "music_23703", "music_23704", "music_23705", "music_23706", "music_23707", "music_23708", "music_23709", "music_23710", "music_23711", "music_23712", "music_23713", "music_23714", "music_23715", "music_23716", "music_23717", "music_23718", "music_23719", "music_23720", "music_23721", "music_23722", "music_23723", "music_23724", "music_23725", "music_23726", "music_23727", "music_23728", "music_23729", "music_23730", "music_23731", "music_23732", "music_23733", "music_23734", "music_23735", "music_23736", "music_23737", "music_23738", "music_23739", "music_23740", "music_23741", "music_23742", "music_23743", "music_23744", "music_23745", "music_23746", "music_23747", "music_23748", "music_23749", "music_23750", "music_23751", "music_23752", "music_23753", "music_23754", "music_23755", "music_23756", "music_23757", "music_23758", "music_23759", "music_23760", "music_23761", "music_23762", "music_23763", "music_23764", "music_23765", "music_23766", "music_23767", "music_23768", "music_23769", "music_23770", "music_23771", "music_23772", "music_23773", "music_23774", "music_23775", "music_23776", "music_23777", "music_23778", "music_23779", "music_23780", "music_23781", "music_23782", "music_23783", "music_23784", "music_23785", "music_23786", "music_23787", "music_23788", "music_23789", "music_23790", "music_23791", "music_23792", "music_23793", "music_23794", "music_23795", "music_23796", "music_23797", "music_23798", "music_23799", "music_23800", "music_23801", "music_23802", "music_23803", "music_23804", "music_23805", "music_23806", "music_23807", "music_23808", "music_23809", "music_23810", "music_23811", "music_23812", "music_23813", "music_23814", "music_23815", "music_23816", "music_23817", "music_23818", "music_23819", "music_23820", "music_23821", "music_23822", "music_23823", "music_23824", "music_23825", "music_23826", "music_23830", "music_23831", "music_23832", "music_23833", "music_23834", "music_23835", "music_23836", "music_23837", "music_23838", "music_23839", "music_23840", "music_23841", "music_23842", "music_23843", "music_23844", "music_23845", "music_23846", "music_23847", "music_23848", "music_23849", "music_23850", "music_23851", "music_23852", "music_23853", "music_23854", "music_23855", "music_23856", "music_23857", "music_23858", "music_23859", "music_23860", "music_23861", "music_23862", "music_23863", "music_23864", "music_23865", "music_23866", "music_23867", "music_23868", "music_23869", "music_23870", "music_23871", "music_23872", "music_23873", "music_23874", "music_23875", "music_23876", "music_23877", "music_23878", "music_23879", "music_23880", "music_23881", "music_23884", "music_23885", "music_23886", "music_23887", "music_23888", "music_23889", "music_23890", "music_23891", "music_23892", "music_23893", "music_23894", "music_23895", "music_23896", "music_23897", "music_23898", "music_23899", "music_23900", "music_23901", "music_23902", "music_23903", "music_23904", "music_23905", "music_23906", "music_23907", "music_23908", "music_23909", "music_23910", "music_23911", "music_23912", "music_23913", "music_23914", "music_22176"]});
