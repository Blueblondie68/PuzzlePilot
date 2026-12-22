// quiz_pack25.js
// PuzzlePilot Big Quiz
// Pack 25 - 100 Music questions
// Music specialist bank - artist/song questions

const questions = [

    // =========================================================
    // MUSIC - 1960s
    // =========================================================

    {
        id: 'music_0567',
        category: 'Music',
        question: 'Which artist recorded Eight Days a Week?',
        answers: ['The Beatles', 'The Hollies', 'The Kinks', 'The Searchers'],
        correctAnswer: 'The Beatles',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'rock', 'the beatles', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0568',
        category: 'Music',
        question: 'Which artist recorded Norwegian Wood?',
        answers: ['The Byrds', 'The Beatles', 'The Kinks', 'The Hollies'],
        correctAnswer: 'The Beatles',
        difficulty: 'Medium',
        tags: ['1960s', 'rock', 'the beatles', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0569',
        category: 'Music',
        question: 'Which artist recorded Get Off of My Cloud?',
        answers: ['The Who', 'The Animals', 'The Rolling Stones', 'The Kinks'],
        correctAnswer: 'The Rolling Stones',
        difficulty: 'Medium',
        tags: ['1960s', 'rock', 'the rolling stones', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0570',
        category: 'Music',
        question: 'Which artist recorded I Can See for Miles?',
        answers: ['The Who', 'The Kinks', 'The Hollies', 'The Small Faces'],
        correctAnswer: 'The Who',
        difficulty: 'Medium',
        tags: ['1960s', 'rock', 'the who', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0571',
        category: 'Music',
        question: 'Which artist recorded Days?',
        answers: ['The Kinks', 'The Who', 'The Hollies', 'The Small Faces'],
        correctAnswer: 'The Kinks',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'rock', 'the kinks', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0572',
        category: 'Music',
        question: 'Which artist recorded A Whiter Shade of Pale?',
        answers: ['Procol Harum', 'The Moody Blues', 'Traffic', 'The Zombies'],
        correctAnswer: 'Procol Harum',
        difficulty: 'Easy',
        tags: ['1960s', 'rock', 'british', 'songs', 'bands', 'procol harum'],
        dailyEligible: true
    },

    {
        id: 'music_0573',
        category: 'Music',
        question: 'Which artist recorded Nights in White Satin?',
        answers: ['Procol Harum', 'The Moody Blues', 'Traffic', 'The Zombies'],
        correctAnswer: 'The Moody Blues',
        difficulty: 'Easy',
        tags: ['1960s', 'rock', 'british', 'songs', 'bands', 'the moody blues'],
        dailyEligible: true
    },

    {
        id: 'music_0574',
        category: 'Music',
        question: 'Which artist recorded She\'s Not There?',
        answers: ['The Zombies', 'The Hollies', 'The Searchers', 'The Animals'],
        correctAnswer: 'The Zombies',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'rock', 'british', 'songs', 'bands', 'the zombies'],
        dailyEligible: true
    },

    {
        id: 'music_0575',
        category: 'Music',
        question: 'Which artist recorded I Couldn\'t Live Without Your Love?',
        answers: ['Sandie Shaw', 'Petula Clark', 'Cilla Black', 'Dusty Springfield'],
        correctAnswer: 'Petula Clark',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'british', 'songs', 'singers', 'petula clark'],
        dailyEligible: true
    },

    {
        id: 'music_0576',
        category: 'Music',
        question: 'Which artist recorded Long Live Love?',
        answers: ['Lulu', 'Cilla Black', 'Sandie Shaw', 'Petula Clark'],
        correctAnswer: 'Sandie Shaw',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'british', 'songs', 'singers', 'sandie shaw', 'uk number ones'],
        dailyEligible: true
    },

    {
        id: 'music_0577',
        category: 'Music',
        question: 'Which artist recorded To Sir with Love?',
        answers: ['Lulu', 'Dusty Springfield', 'Cilla Black', 'Sandie Shaw'],
        correctAnswer: 'Lulu',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'british', 'songs', 'scottish', 'singers', 'lulu', 'film soundtracks', 'to sir with love'],
        dailyEligible: true
    },

    {
        id: 'music_0578',
        category: 'Music',
        question: 'Which artist recorded Anyone Who Had a Heart in 1964?',
        answers: ['Petula Clark', 'Cilla Black', 'Sandie Shaw', 'Lulu'],
        correctAnswer: 'Cilla Black',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'british', 'songs', 'singers', 'cilla black', 'covers', 'uk number ones'],
        dailyEligible: true
    },

    {
        id: 'music_0579',
        category: 'Music',
        question: 'Which artist recorded Baby, Now That I\'ve Found You?',
        answers: ['The Foundations', 'Four Tops', 'The Drifters', 'The Temptations'],
        correctAnswer: 'The Foundations',
        difficulty: 'Medium',
        tags: ['1960s', 'soul', 'pop', 'british', 'songs', 'bands', 'the foundations'],
        dailyEligible: true
    },

    {
        id: 'music_0580',
        category: 'Music',
        question: 'Which artist recorded Sugar, Sugar?',
        answers: ['The Monkees', 'The Archies', 'The Turtles', 'The Association'],
        correctAnswer: 'The Archies',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'songs', 'american', 'fictional bands', 'the archies', 'cartoon music', 'bubblegum pop', 'television cartoons'],
        dailyEligible: true
    },

    {
        id: 'music_0581',
        category: 'Music',
        question: 'Which artist recorded Happy Together?',
        answers: ['The Turtles', 'The Monkees', 'The Byrds', 'The Beach Boys'],
        correctAnswer: 'The Turtles',
        difficulty: 'Medium',
        tags: ['1960s', 'pop', 'rock', 'songs', 'american', 'bands', 'the turtles'],
        dailyEligible: true
    },

    {
        id: 'music_0582',
        category: 'Music',
        question: 'Which artist recorded California Girls?',
        answers: ['The Beach Boys', 'The Byrds', 'The Turtles', 'The Monkees'],
        correctAnswer: 'The Beach Boys',
        difficulty: 'Easy',
        tags: ['1960s', 'pop', 'rock', 'the beach boys', 'songs', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0583',
        category: 'Music',
        question: 'Which artist recorded In the Midnight Hour?',
        answers: ['Otis Redding', 'Wilson Pickett', 'Sam Cooke', 'Marvin Gaye'],
        correctAnswer: 'Wilson Pickett',
        difficulty: 'Medium',
        tags: ['1960s', 'soul', 'songs', 'american', 'singers', 'wilson pickett'],
        dailyEligible: true
    },

    {
        id: 'music_0584',
        category: 'Music',
        question: 'Which artist recorded Chain of Fools?',
        answers: ['Diana Ross', 'Aretha Franklin', 'Gladys Knight', 'Etta James'],
        correctAnswer: 'Aretha Franklin',
        difficulty: 'Medium',
        tags: ['1960s', 'soul', 'aretha franklin', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0585',
        category: 'Music',
        question: 'Which artist recorded Bernadette?',
        answers: ['The Temptations', 'Four Tops', 'The Miracles', 'The Drifters'],
        correctAnswer: 'Four Tops',
        difficulty: 'Medium',
        tags: ['1960s', 'motown', 'soul', 'songs', 'american', 'vocal groups', 'four tops'],
        dailyEligible: true
    },

    {
        id: 'music_0586',
        category: 'Music',
        question: 'Which artist recorded River Deep - Mountain High with Ike Turner?',
        answers: ['Tina Turner', 'Aretha Franklin', 'Etta James', 'Diana Ross'],
        correctAnswer: 'Tina Turner',
        difficulty: 'Medium',
        tags: ['1960s', 'soul', 'rock', 'tina turner', 'songs', 'american', 'singers', 'ike and tina turner', 'collaborations'],
        dailyEligible: true
    },

    // =========================================================
    // MUSIC - 1970s
    // =========================================================

    {
        id: 'music_0587',
        category: 'Music',
        question: 'Which artist recorded Stairway to Heaven?',
        answers: ['Deep Purple', 'Led Zeppelin', 'Pink Floyd', 'Black Sabbath'],
        correctAnswer: 'Led Zeppelin',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'led zeppelin', 'songs', 'british', 'bands', 'hard rock'],
        dailyEligible: true
    },

    {
        id: 'music_0588',
        category: 'Music',
        question: 'Which artist recorded Smoke on the Water?',
        answers: ['Led Zeppelin', 'Deep Purple', 'Black Sabbath', 'Free'],
        correctAnswer: 'Deep Purple',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'deep purple', 'songs', 'british', 'bands', 'hard rock'],
        dailyEligible: true
    },

    {
        id: 'music_0589',
        category: 'Music',
        question: 'Which artist recorded Paranoid?',
        answers: ['Deep Purple', 'Led Zeppelin', 'Black Sabbath', 'Free'],
        correctAnswer: 'Black Sabbath',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'black sabbath', 'songs', 'british', 'bands', 'heavy metal'],
        dailyEligible: true
    },

    {
        id: 'music_0590',
        category: 'Music',
        question: 'Which artist recorded All Right Now?',
        answers: ['Free', 'Bad Company', 'Deep Purple', 'Thin Lizzy'],
        correctAnswer: 'Free',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'free', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0591',
        category: 'Music',
        question: 'Which artist recorded The Boys Are Back in Town?',
        answers: ['Free', 'Thin Lizzy', 'Bad Company', 'UFO'],
        correctAnswer: 'Thin Lizzy',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'thin lizzy', 'songs', 'irish', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0592',
        category: 'Music',
        question: 'Which artist recorded Can\'t Get Enough?',
        answers: ['Bad Company', 'Free', 'Thin Lizzy', 'UFO'],
        correctAnswer: 'Bad Company',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'bad company', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0593',
        category: 'Music',
        question: 'Which artist recorded Dreamer?',
        answers: ['Supertramp', '10cc', 'Electric Light Orchestra', 'Genesis'],
        correctAnswer: 'Supertramp',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'supertramp', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0594',
        category: 'Music',
        question: 'Which artist recorded The Things We Do for Love?',
        answers: ['Supertramp', '10cc', 'Electric Light Orchestra', 'Pilot'],
        correctAnswer: '10cc',
        difficulty: 'Medium',
        tags: ['1970s', 'pop', 'rock', '10cc', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0595',
        category: 'Music',
        question: 'Which artist recorded Livin\' Thing?',
        answers: ['10cc', 'Electric Light Orchestra', 'Supertramp', 'Pilot'],
        correctAnswer: 'Electric Light Orchestra',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'elo', 'songs', 'british', 'bands', 'electric light orchestra'],
        dailyEligible: true
    },

    {
        id: 'music_0596',
        category: 'Music',
        question: 'Which artist recorded January?',
        answers: ['Pilot', 'Bay City Rollers', 'Mud', 'Sweet'],
        correctAnswer: 'Pilot',
        difficulty: 'Medium',
        tags: ['1970s', 'pop', 'british', 'songs', 'scottish', 'bands', 'pilot'],
        dailyEligible: true
    },

    {
        id: 'music_0597',
        category: 'Music',
        question: 'Which artist recorded Bye Bye Baby?',
        answers: ['Pilot', 'Bay City Rollers', 'Mud', 'Sweet'],
        correctAnswer: 'Bay City Rollers',
        difficulty: 'Easy',
        tags: ['1970s', 'pop', 'bay city rollers', 'songs', 'british', 'scottish', 'bands', 'covers'],
        dailyEligible: true
    },

    {
        id: 'music_0598',
        category: 'Music',
        question: 'Which artist recorded Rocket?',
        answers: ['Mud', 'Sweet', 'Slade', 'T. Rex'],
        correctAnswer: 'Mud',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'mud', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0599',
        category: 'Music',
        question: 'Which artist recorded Fox on the Run?',
        answers: ['Mud', 'Sweet', 'Slade', 'T. Rex'],
        correctAnswer: 'Sweet',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'sweet', 'songs', 'british', 'bands'],
        dailyEligible: true
    },
    {
        id: 'music_0600',
        category: 'Music',
        question: 'Which artist recorded Gudbuy T Jane?',
        answers: ['Slade', 'Sweet', 'Mud', 'T. Rex'],
        correctAnswer: 'Slade',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'slade', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0601',
        category: 'Music',
        question: 'Which artist recorded Hot Love?',
        answers: ['T. Rex', 'Slade', 'Sweet', 'David Bowie'],
        correctAnswer: 'T. Rex',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 't rex', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0602',
        category: 'Music',
        question: 'Which artist recorded Jean Genie?',
        answers: ['T. Rex', 'David Bowie', 'Roxy Music', 'Mott the Hoople'],
        correctAnswer: 'David Bowie',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'glam rock', 'david bowie', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0603',
        category: 'Music',
        question: 'Which artist recorded Virginia Plain?',
        answers: ['David Bowie', 'Roxy Music', 'Mott the Hoople', 'T. Rex'],
        correctAnswer: 'Roxy Music',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'roxy music', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0604',
        category: 'Music',
        question: 'Which artist recorded All the Young Dudes?',
        answers: ['Roxy Music', 'Mott the Hoople', 'T. Rex', 'David Bowie'],
        correctAnswer: 'Mott the Hoople',
        difficulty: 'Medium',
        tags: ['1970s', 'glam rock', 'songs', 'british', 'bands', 'mott the hoople'],
        dailyEligible: true
    },

    {
        id: 'music_0605',
        category: 'Music',
        question: 'Which artist recorded Mr. Soft?',
        answers: ['Steve Harley & Cockney Rebel', 'Roxy Music', 'Mott the Hoople', '10cc'],
        correctAnswer: 'Steve Harley & Cockney Rebel',
        difficulty: 'Medium',
        tags: ['1970s', 'rock', 'british', 'songs', 'bands', 'steve harley and cockney rebel'],
        dailyEligible: true
    },

    {
        id: 'music_0606',
        category: 'Music',
        question: 'Which artist recorded Music?',
        answers: ['John Miles', 'Leo Sayer', 'David Essex', 'Cliff Richard'],
        correctAnswer: 'John Miles',
        difficulty: 'Medium',
        tags: ['1970s', 'pop', 'rock', 'british', 'songs', 'singers', 'john miles', 'progressive rock'],
        dailyEligible: true
    },

    {
        id: 'music_0607',
        category: 'Music',
        question: 'Which artist recorded Hold Me Close?',
        answers: ['John Miles', 'David Essex', 'Leo Sayer', 'Cliff Richard'],
        correctAnswer: 'David Essex',
        difficulty: 'Medium',
        tags: ['1970s', 'pop', 'british', 'songs', 'singers', 'david essex'],
        dailyEligible: true
    },

    {
        id: 'music_0608',
        category: 'Music',
        question: 'Which artist recorded You Make Me Feel Like Dancing?',
        answers: ['David Essex', 'Leo Sayer', 'Cliff Richard', 'John Miles'],
        correctAnswer: 'Leo Sayer',
        difficulty: 'Medium',
        tags: ['1970s', 'pop', 'leo sayer', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0609',
        category: 'Music',
        question: 'Which artist recorded Devil Woman?',
        answers: ['Leo Sayer', 'Cliff Richard', 'David Essex', 'John Miles'],
        correctAnswer: 'Cliff Richard',
        difficulty: 'Medium',
        tags: ['1970s', 'pop', 'cliff richard', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0610',
        category: 'Music',
        question: 'Which artist recorded Dreaming?',
        answers: ['Blondie', 'The Pretenders', 'The Police', 'The Cars'],
        correctAnswer: 'Blondie',
        difficulty: 'Medium',
        tags: ['1970s', 'new wave', 'blondie', 'songs', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0611',
        category: 'Music',
        question: 'Which artist recorded Talk of the Town?',
        answers: ['Blondie', 'The Pretenders', 'The Police', 'The Cars'],
        correctAnswer: 'The Pretenders',
        difficulty: 'Medium',
        tags: ['1980s', 'new wave', 'the pretenders', 'songs', 'british', 'american', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0612',
        category: 'Music',
        question: 'Which artist recorded Walking on the Moon?',
        answers: ['The Pretenders', 'The Police', 'Blondie', 'The Jam'],
        correctAnswer: 'The Police',
        difficulty: 'Easy',
        tags: ['1970s', 'rock', 'new wave', 'the police', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    // =========================================================
    // MUSIC - 1980s / 1990s
    // =========================================================

    {
        id: 'music_0613',
        category: 'Music',
        question: 'Which artist recorded Wide Boy?',
        answers: ['Nik Kershaw', 'Howard Jones', 'Paul Young', 'Level 42'],
        correctAnswer: 'Nik Kershaw',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'british', 'songs', 'singers', 'nik kershaw'],
        dailyEligible: true
    },

    {
        id: 'music_0614',
        category: 'Music',
        question: 'Which artist recorded New Song?',
        answers: ['Nik Kershaw', 'Howard Jones', 'Paul Young', 'Level 42'],
        correctAnswer: 'Howard Jones',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'british', 'songs', 'singers', 'howard jones'],
        dailyEligible: true
    },

    {
        id: 'music_0615',
        category: 'Music',
        question: 'Which artist recorded Love Games?',
        answers: ['Howard Jones', 'Level 42', 'Nik Kershaw', 'Paul Young'],
        correctAnswer: 'Level 42',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'level 42', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0616',
        category: 'Music',
        question: 'Which artist recorded Life?',
        answers: ['Haddaway', 'Snap!', 'Dr. Alban', 'Corona'],
        correctAnswer: 'Haddaway',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'haddaway', 'songs', 'eurodance', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0617',
        category: 'Music',
        question: 'Which artist recorded The Power?',
        answers: ['Snap!', 'Haddaway', 'Dr. Alban', 'Corona'],
        correctAnswer: 'Snap!',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'songs', 'german', 'dance groups', 'snap', 'eurodance'],
        dailyEligible: true
    },

    {
        id: 'music_0618',
        category: 'Music',
        question: 'Which artist recorded It\'s My Life?',
        answers: ['Dr. Alban', 'Snap!', 'Haddaway', 'Corona'],
        correctAnswer: 'Dr. Alban',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'swedish', 'singers', 'dr alban', 'eurodance'],
        dailyEligible: true
    },

    {
        id: 'music_0619',
        category: 'Music',
        question: 'Which artist recorded Baby Baby?',
        answers: ['Corona', 'Snap!', 'Haddaway', 'Dr. Alban'],
        correctAnswer: 'Corona',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'corona', 'songs', 'italian', 'dance groups', 'eurodance'],
        dailyEligible: true
    },

    {
        id: 'music_0620',
        category: 'Music',
        question: 'Which artist recorded The First the Last Eternity?',
        answers: ['Corona', 'Snap!', 'Haddaway', '2 Unlimited'],
        correctAnswer: 'Snap!',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'snap', 'songs', 'german', 'dance groups', 'eurodance'],
        dailyEligible: true
    },

    {
        id: 'music_0621',
        category: 'Music',
        question: 'Which artist recorded Tribal Dance?',
        answers: ['2 Unlimited', 'Snap!', 'Culture Beat', 'Technotronic'],
        correctAnswer: '2 Unlimited',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', '2 unlimited', 'songs', 'dutch', 'belgian', 'duos', 'eurodance'],
        dailyEligible: true
    },

    {
        id: 'music_0622',
        category: 'Music',
        question: 'Which artist recorded Got to Get It?',
        answers: ['2 Unlimited', 'Culture Beat', 'Technotronic', 'Real McCoy'],
        correctAnswer: 'Culture Beat',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'culture beat', 'songs', 'german', 'dance groups', 'eurodance'],
        dailyEligible: true
    },

    {
        id: 'music_0623',
        category: 'Music',
        question: 'Which artist recorded Pump Up the Jam?',
        answers: ['Culture Beat', 'Technotronic', 'Snap!', 'Black Box'],
        correctAnswer: 'Technotronic',
        difficulty: 'Easy',
        tags: ['1980s', 'dance', 'songs', 'belgian', 'dance groups', 'technotronic', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0624',
        category: 'Music',
        question: 'Which artist recorded Ride on Time?',
        answers: ['Technotronic', 'Black Box', 'Snap!', 'KLF'],
        correctAnswer: 'Black Box',
        difficulty: 'Medium',
        tags: ['1980s', 'dance', 'songs', 'italian', 'dance groups', 'black box', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0625',
        category: 'Music',
        question: 'Which artist recorded Groove Is in the Heart?',
        answers: ['Deee-Lite', 'Black Box', 'Technotronic', 'Snap!'],
        correctAnswer: 'Deee-Lite',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'songs', 'american', 'dance groups', 'deee-lite', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0626',
        category: 'Music',
        question: 'Which artist recorded Finally?',
        answers: ['CeCe Peniston', 'Crystal Waters', 'Robin S.', 'Ultra Naté'],
        correctAnswer: 'CeCe Peniston',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'american', 'singers', 'cece peniston', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0627',
        category: 'Music',
        question: 'Which artist recorded Gypsy Woman (She\'s Homeless)?',
        answers: ['CeCe Peniston', 'Crystal Waters', 'Robin S.', 'Ultra Naté'],
        correctAnswer: 'Crystal Waters',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'american', 'singers', 'crystal waters', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0628',
        category: 'Music',
        question: 'Which artist recorded Show Me Love?',
        answers: ['Crystal Waters', 'Robin S.', 'CeCe Peniston', 'Ultra Naté'],
        correctAnswer: 'Robin S.',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'songs', 'american', 'singers', 'robin s', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0629',
        category: 'Music',
        question: 'Which artist recorded Free?',
        answers: ['Robin S.', 'Ultra Naté', 'CeCe Peniston', 'Crystal Waters'],
        correctAnswer: 'Ultra Naté',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'american', 'singers', 'ultra nate', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0630',
        category: 'Music',
        question: 'Which artist recorded God Is a DJ?',
        answers: ['Faithless', 'The Prodigy', 'Underworld', 'Orbital'],
        correctAnswer: 'Faithless',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'faithless', 'songs', 'british', 'dance groups', 'electronic'],
        dailyEligible: true
    },

    {
        id: 'music_0631',
        category: 'Music',
        question: 'Which artist recorded Cowgirl?',
        answers: ['Faithless', 'Underworld', 'Orbital', 'The Chemical Brothers'],
        correctAnswer: 'Underworld',
        difficulty: 'Hard',
        tags: ['1990s', 'dance', 'underworld', 'songs', 'british', 'dance groups', 'electronic'],
        dailyEligible: true
    },

    {
        id: 'music_0632',
        category: 'Music',
        question: 'Which artist recorded Chime?',
        answers: ['Underworld', 'Orbital', 'The Chemical Brothers', 'Leftfield'],
        correctAnswer: 'Orbital',
        difficulty: 'Hard',
        tags: ['1990s', 'dance', 'songs', 'british', 'duos', 'orbital', 'electronic', 'techno'],
        dailyEligible: true
    },

    {
        id: 'music_0633',
        category: 'Music',
        question: 'Which artist recorded Let Forever Be?',
        answers: ['Orbital', 'The Chemical Brothers', 'The Prodigy', 'Leftfield'],
        correctAnswer: 'The Chemical Brothers',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'the chemical brothers', 'songs', 'british', 'duos', 'electronic'],
        dailyEligible: true
    },

    {
        id: 'music_0634',
        category: 'Music',
        question: 'Which artist recorded Open Up with John Lydon?',
        answers: ['The Chemical Brothers', 'Leftfield', 'Orbital', 'Underworld'],
        correctAnswer: 'Leftfield',
        difficulty: 'Hard',
        tags: ['1990s', 'dance', 'songs', 'british', 'duos', 'leftfield', 'electronic', 'john lydon', 'collaborations'],
        dailyEligible: true
    },

    {
        id: 'music_0635',
        category: 'Music',
        question: 'Which artist recorded Setting Sun?',
        answers: ['The Chemical Brothers', 'The Prodigy', 'Underworld', 'Orbital'],
        correctAnswer: 'The Chemical Brothers',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'british', 'duos', 'electronic', 'noel gallagher', 'collaborations'],
        dailyEligible: true
    },

    {
        id: 'music_0636',
        category: 'Music',
        question: 'Which artist recorded Breathe?',
        answers: ['The Prodigy', 'The Chemical Brothers', 'Faithless', 'Underworld'],
        correctAnswer: 'The Prodigy',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'the prodigy', 'songs', 'british', 'dance groups', 'electronic'],
        dailyEligible: true
    },

    {
        id: 'music_0637',
        category: 'Music',
        question: 'Which artist recorded Praise You?',
        answers: ['Fatboy Slim', 'The Chemical Brothers', 'The Prodigy', 'Groove Armada'],
        correctAnswer: 'Fatboy Slim',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'fatboy slim', 'songs', 'british', 'djs', 'big beat'],
        dailyEligible: true
    },

    {
        id: 'music_0638',
        category: 'Music',
        question: 'Which artist recorded Right Here, Right Now in 1999?',
        answers: ['The Chemical Brothers', 'Fatboy Slim', 'Groove Armada', 'Basement Jaxx'],
        correctAnswer: 'Fatboy Slim',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'fatboy slim', 'songs', 'british', 'djs', 'big beat'],
        dailyEligible: true
    },

    {
        id: 'music_0639',
        category: 'Music',
        question: 'Which artist recorded Red Alert?',
        answers: ['Basement Jaxx', 'Groove Armada', 'Fatboy Slim', 'Daft Punk'],
        correctAnswer: 'Basement Jaxx',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'british', 'duos', 'basement jaxx', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0640',
        category: 'Music',
        question: 'Which artist recorded I See You Baby?',
        answers: ['Basement Jaxx', 'Groove Armada', 'Daft Punk', 'Moloko'],
        correctAnswer: 'Groove Armada',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'british', 'duos', 'groove armada', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0641',
        category: 'Music',
        question: 'Which artist recorded Sing It Back?',
        answers: ['Groove Armada', 'Moloko', 'Basement Jaxx', 'Daft Punk'],
        correctAnswer: 'Moloko',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'songs', 'british', 'irish', 'duos', 'moloko', 'house'],
        dailyEligible: true
    },

    {
        id: 'music_0642',
        category: 'Music',
        question: 'Which artist recorded Around the World?',
        answers: ['Daft Punk', 'Air', 'Cassius', 'Basement Jaxx'],
        correctAnswer: 'Daft Punk',
        difficulty: 'Easy',
        tags: ['1990s', 'dance', 'daft punk', 'songs', 'french', 'duos', 'house', 'french house'],
        dailyEligible: true
    },

    {
        id: 'music_0643',
        category: 'Music',
        question: 'Which artist recorded Sexy Boy?',
        answers: ['Daft Punk', 'Air', 'Cassius', 'Phoenix'],
        correctAnswer: 'Air',
        difficulty: 'Medium',
        tags: ['1990s', 'electronic', 'songs', 'french', 'duos', 'air', 'french electronic'],
        dailyEligible: true
    },

    {
        id: 'music_0644',
        category: 'Music',
        question: 'Which artist recorded 1999?',
        answers: ['Prince', 'Michael Jackson', 'George Michael', 'Terence Trent D\'Arby'],
        correctAnswer: 'Prince',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'prince', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0645',
        category: 'Music',
        question: 'Which artist recorded I Could Never Take the Place of Your Man?',
        answers: ['Prince', 'Michael Jackson', 'George Michael', 'Lionel Richie'],
        correctAnswer: 'Prince',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'prince', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0646',
        category: 'Music',
        question: 'Which artist recorded Another Part of Me?',
        answers: ['Prince', 'Michael Jackson', 'Lionel Richie', 'George Michael'],
        correctAnswer: 'Michael Jackson',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'michael jackson', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0647',
        category: 'Music',
        question: 'Which artist recorded Dirty Diana?',
        answers: ['Michael Jackson', 'Prince', 'George Michael', 'Lionel Richie'],
        correctAnswer: 'Michael Jackson',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'rock', 'michael jackson', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0648',
        category: 'Music',
        question: 'Which artist recorded Dancing on the Ceiling?',
        answers: ['Lionel Richie', 'Michael Jackson', 'Billy Ocean', 'Luther Vandross'],
        correctAnswer: 'Lionel Richie',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'lionel richie', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0649',
        category: 'Music',
        question: 'Which artist recorded Get Outta My Dreams, Get into My Car?',
        answers: ['Lionel Richie', 'Billy Ocean', 'Luther Vandross', 'Alexander O\'Neal'],
        correctAnswer: 'Billy Ocean',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'billy ocean', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0650',
        category: 'Music',
        question: 'Which artist recorded Never Too Much?',
        answers: ['Billy Ocean', 'Luther Vandross', 'Alexander O\'Neal', 'Lionel Richie'],
        correctAnswer: 'Luther Vandross',
        difficulty: 'Medium',
        tags: ['1980s', 'soul', 'luther vandross', 'songs', 'american', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0651',
        category: 'Music',
        question: 'Which artist recorded Criticize?',
        answers: ['Luther Vandross', 'Alexander O\'Neal', 'Billy Ocean', 'Terence Trent D\'Arby'],
        correctAnswer: 'Alexander O\'Neal',
        difficulty: 'Medium',
        tags: ['1980s', 'soul', 'songs', 'american', 'singers', 'alexander oneal'],
        dailyEligible: true
    },

    {
        id: 'music_0652',
        category: 'Music',
        question: 'Which artist recorded Wishing Well?',
        answers: ['Alexander O\'Neal', 'Terence Trent D\'Arby', 'Billy Ocean', 'Luther Vandross'],
        correctAnswer: 'Terence Trent D\'Arby',
        difficulty: 'Medium',
        tags: ['1980s', 'soul', 'pop', 'songs', 'american', 'singers', 'terence trent darby'],
        dailyEligible: true
    },

    {
        id: 'music_0653',
        category: 'Music',
        question: 'Which artist recorded Buffalo Stance?',
        answers: ['Neneh Cherry', 'Soul II Soul', 'Lisa Stansfield', 'Mica Paris'],
        correctAnswer: 'Neneh Cherry',
        difficulty: 'Medium',
        tags: ['1980s', 'pop', 'hip hop', 'songs', 'swedish', 'singers', 'neneh cherry'],
        dailyEligible: true
    },

    {
        id: 'music_0654',
        category: 'Music',
        question: 'Which artist recorded All Around the World?',
        answers: ['Neneh Cherry', 'Lisa Stansfield', 'Mica Paris', 'Soul II Soul'],
        correctAnswer: 'Lisa Stansfield',
        difficulty: 'Easy',
        tags: ['1980s', 'pop', 'soul', 'lisa stansfield', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0655',
        category: 'Music',
        question: 'Which artist recorded My One Temptation?',
        answers: ['Lisa Stansfield', 'Mica Paris', 'Neneh Cherry', 'Soul II Soul'],
        correctAnswer: 'Mica Paris',
        difficulty: 'Hard',
        tags: ['1980s', 'soul', 'british', 'songs', 'singers', 'mica paris'],
        dailyEligible: true
    },

    {
        id: 'music_0656',
        category: 'Music',
        question: 'Which artist recorded Keep On Movin\'?',
        answers: ['Soul II Soul', 'Neneh Cherry', 'Lisa Stansfield', 'Mica Paris'],
        correctAnswer: 'Soul II Soul',
        difficulty: 'Medium',
        tags: ['1980s', 'soul', 'british', 'songs', 'dance groups', 'soul ii soul', 'r&b'],
        dailyEligible: true
    },

    {
        id: 'music_0657',
        category: 'Music',
        question: 'Which artist recorded Killer?',
        answers: ['Adamski', 'The KLF', 'Massive Attack', 'Soul II Soul'],
        correctAnswer: 'Adamski',
        difficulty: 'Medium',
        tags: ['1990s', 'dance', 'british', 'songs', 'djs', 'adamski', 'seal', 'collaborations'],
        dailyEligible: true
    },

    {
        id: 'music_0658',
        category: 'Music',
        question: 'Which artist recorded Crazy in 1990?',
        answers: ['Seal', 'Adamski', 'George Michael', 'Terence Trent D\'Arby'],
        correctAnswer: 'Seal',
        difficulty: 'Medium',
        tags: ['1990s', 'pop', 'seal', 'songs', 'british', 'singers'],
        dailyEligible: true
    },

    {
        id: 'music_0659',
        category: 'Music',
        question: 'Which artist recorded Unfinished Sympathy?',
        answers: ['Massive Attack', 'Portishead', 'Soul II Soul', 'Morcheeba'],
        correctAnswer: 'Massive Attack',
        difficulty: 'Medium',
        tags: ['1990s', 'trip hop', 'massive attack', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0660',
        category: 'Music',
        question: 'Which artist recorded Glory Box?',
        answers: ['Massive Attack', 'Portishead', 'Morcheeba', 'Tricky'],
        correctAnswer: 'Portishead',
        difficulty: 'Medium',
        tags: ['1990s', 'trip hop', 'portishead', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0661',
        category: 'Music',
        question: 'Which artist recorded The Sea?',
        answers: ['Portishead', 'Morcheeba', 'Massive Attack', 'Tricky'],
        correctAnswer: 'Morcheeba',
        difficulty: 'Hard',
        tags: ['1990s', 'trip hop', 'songs', 'british', 'bands', 'morcheeba'],
        dailyEligible: true
    },

    {
        id: 'music_0662',
        category: 'Music',
        question: 'Which artist recorded Sour Times?',
        answers: ['Portishead', 'Massive Attack', 'Morcheeba', 'Tricky'],
        correctAnswer: 'Portishead',
        difficulty: 'Medium',
        tags: ['1990s', 'trip hop', 'portishead', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0663',
        category: 'Music',
        question: 'Which artist recorded Do You Remember the First Time?',
        answers: ['Pulp', 'Blur', 'Suede', 'Supergrass'],
        correctAnswer: 'Pulp',
        difficulty: 'Medium',
        tags: ['1990s', 'britpop', 'pulp', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0664',
        category: 'Music',
        question: 'Which artist recorded Beetlebum?',
        answers: ['Pulp', 'Blur', 'Suede', 'Supergrass'],
        correctAnswer: 'Blur',
        difficulty: 'Medium',
        tags: ['1990s', 'britpop', 'blur', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0665',
        category: 'Music',
        question: 'Which artist recorded Animal Nitrate?',
        answers: ['Blur', 'Suede', 'Pulp', 'Supergrass'],
        correctAnswer: 'Suede',
        difficulty: 'Medium',
        tags: ['1990s', 'britpop', 'suede', 'songs', 'british', 'bands'],
        dailyEligible: true
    },

    {
        id: 'music_0666',
        category: 'Music',
        question: 'Which artist recorded Moving?',
        answers: ['Suede', 'Supergrass', 'Blur', 'Pulp'],
        correctAnswer: 'Supergrass',
        difficulty: 'Medium',
        tags: ['1990s', 'britpop', 'supergrass', 'songs', 'british', 'bands'],
        dailyEligible: true
    }

];

module.exports = questions;

// Adamski Pack 2017 audit: selection eligibility only; preserve existing question and ID.
module.exports.find(q => q.id === "music_0657").quizSelection = {"Music":["1990s","Dance music","Electronic music","Songs","Artists"]};

// Alexander O’Neal Pack 2021: validated legacy eligibility and pair restrictions.
Object.assign(module.exports.find(q => q.id === "music_0651"), {"tags": ["1980s", "soul", "songs", "american", "singers", "alexander oneal", "Music", "American music", "Soul", "Alexander O'Neal", "Artist: Alexander O'Neal"], "quizSelection": {"Music": ["1980s", "soul", "songs", "american", "singers", "Music", "American music", "Soul"]}, "quizSelectionConflicts": ["music_27459", "music_27460", "music_27461", "music_27462", "music_27483", "music_27488", "music_27496", "music_27505", "music_27507", "music_27511", "music_27535", "music_27536", "music_27537", "music_27538", "music_27539", "music_27540", "music_27541", "music_27542", "music_27543", "music_27544", "music_27545", "music_27547", "music_27548", "music_27549", "music_27550", "music_27551", "music_27552", "music_27553", "music_27554", "music_27555", "music_27556", "music_27557", "music_27558", "music_27559", "music_27560", "music_27561", "music_27562", "music_27563", "music_27564", "music_27565", "music_27566", "music_27567", "music_27568", "music_27569", "music_27570", "music_27571", "music_27572", "music_27573", "music_27582", "music_27583", "music_27587", "music_27594", "music_27595", "music_1627", "music_1628", "music_1631", "music_4367", "music_4368", "music_4369", "music_4371", "music_4372", "musicpic_00068", "music_27598", "music_27599", "music_27602", "music_27606", "music_27608", "music_27615", "music_27617", "music_27619"]});

// Cliff Richard Pack 2002: verified candidate eligibility and pair restrictions.
Object.assign(module.exports.find(q => q.id === "music_0609"), {"quizSelection": {"Music": ["Music", "Song: Devil Woman", "1970s", "pop", "british"]}, "quizSelectionConflicts": ["music_24173", "music_24174", "music_24523"]});
