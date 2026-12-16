 // quiz_pack83.js
// PuzzlePilot Bigggggg Quiz
// Music Pack 83 - mainly 1990s
// Tagging audit: original questions, answers, IDs and difficulties preserved.
// Note: Ghetto Romance is from 2000 and is tagged accordingly.

const performerTags = {
    "Eternal": ["british", "english", "r and b", "soul", "pop", "girl groups", "vocal groups", "easther bennett", "vernie bennett", "kelle bryan"],
    "Five": ["british", "english", "pop", "boybands", "vocal groups", "scott robinson", "ritchie neville", "abz love"],
    "911": ["british", "english", "pop", "boybands", "vocal groups", "lee brennan", "spike dawbarn", "jimmy constable"],
    "Damage": ["british", "english", "r and b", "soul", "boybands", "vocal groups", "jade jones"],
    "Lighthouse Family": ["british", "english", "soul", "pop", "soft rock", "duos", "tunde baiyewu", "paul tucker"],
    "Gabrielle": ["british", "english", "soul", "r and b", "pop", "female singers", "solo artists"],
    "M People": ["british", "english", "dance pop", "house music", "soul", "groups", "heather small", "mike pickering"],
    "Simply Red": ["british", "english", "soul", "pop", "blue eyed soul", "bands", "mick hucknall"],
    "George Michael": ["british", "english", "pop", "soul", "male singers", "solo artists", "wham"],
    "Cher": ["american", "pop", "rock", "dance pop", "female singers", "solo artists"],
    "Bryan Adams": ["canadian", "pop rock", "rock", "male singers", "singer songwriters", "solo artists"],
    "Bon Jovi": ["american", "hard rock", "pop rock", "rock", "bands", "jon bon jovi", "richie sambora", "new jersey"],
    "Aerosmith": ["american", "hard rock", "rock", "bands", "steven tyler", "joe perry", "boston"],
    "Madonna": ["american", "pop", "dance pop", "female singers", "solo artists"],
    "Mariah Carey": ["american", "pop", "r and b", "soul", "female singers", "solo artists"],
    "Celine Dion": ["canadian", "pop", "power ballads", "female singers", "solo artists", "quebec"],
    "Annie Lennox": ["scottish", "british", "pop", "soul", "female singers", "solo artists", "eurythmics"],
    "Elton John": ["british", "english", "pop rock", "piano", "male singers", "singer songwriters", "solo artists"],
    "Jamiroquai": ["british", "english", "funk", "acid jazz", "dance music", "bands", "jay kay"],
    "Pet Shop Boys": ["british", "english", "synth pop", "electronic music", "pop", "duos", "neil tennant", "chris lowe"],
    "Erasure": ["british", "english", "synth pop", "electronic music", "pop", "duos", "andy bell", "vince clarke"],
};

const recordingTags = {
    "music_6367": [1994, "always and forever album"],
    "music_6368": [1995, "power of a woman album"],
    "music_6369": [1996, "the hunchback of notre dame soundtrack", "disney", "film soundtracks", "alan menken", "stephen schwartz"],
    "music_6370": [1996, "power of a woman album"],
    "music_6371": [1997, "five debut album", "debut singles"],
    "music_6372": [1998, "five debut album"],
    "music_6373": [1997, "the journey album"],
    "music_6374": [1997, "the journey album"],
    "music_6375": [1996, "the journey album"],
    "music_6376": [1998, "there it is album", "bee gees song cover", "cover versions"],
    "music_6377": [1999, "there it is album", "dr hook song cover", "cover versions"],
    "music_6378": [1996, "forever album"],
    "music_6379": [1996, "forever album"],
    "music_6380": [1997, "forever album"],
    "music_6381": [1997, "forever album", "eric clapton song cover", "cover versions"],
    "music_6382": [2000, "since youve been gone album"],
    "music_6383": [1996, "ocean drive album"],
    "music_6384": [1996, "gabrielle 1996 album", "east 17", "duets", "featured artists"],
    "music_6385": [1991, "northern soul album", "1993 remix hit"],
    "music_6386": [1997, "fresco album"],
    "music_6387": [1996, "life album", "euro 96", "european football championship", "football songs"],
    "music_6388": [1998, "blue album", "the hollies song cover", "albert hammond", "cover versions"],
    "music_6389": [1990, "listen without prejudice vol 1 album"],
    "music_6390": [1991, "listen without prejudice vol 1 album"],
    "music_6391": [1991, "listen without prejudice vol 1 album"],
    "music_6392": [1996, "older album"],
    "music_6393": [1996, "older album"],
    "music_6394": [1996, "older album"],
    "music_6395": [1998, "ladies and gentlemen the best of george michael album"],
    "music_6396": [1991, "love hurts album"],
    "music_6397": [1991, "love hurts album"],
    "music_6398": [1995, "its a mans world album", "marc cohn song cover", "cover versions"],
    "music_6399": [1996, "its a mans world album"],
    "music_6400": [1999, "believe album"],
    "music_6401": [1991, "waking up the neighbours album"],
    "music_6402": [1992, "waking up the neighbours album"],
    "music_6403": [1992, "waking up the neighbours album"],
    "music_6404": [1993, "so far so good album"],
    "music_6405": [1995, "don juan demarco soundtrack", "film soundtracks"],
    "music_6406": [1996, "18 til i die album"],
    "music_6407": [1998, "on a day like today album", "melanie c", "duets", "featured artists"],
    "music_6408": [1992, "keep the faith album"],
    "music_6409": [1993, "keep the faith album"],
    "music_6410": [1993, "keep the faith album"],
    "music_6411": [1994, "cross road album"],
    "music_6412": [1995, "cross road album"],
    "music_6413": [1995, "these days album"],
    "music_6414": [1990, "pump album", "1989 album"],
    "music_6415": [1993, "get a grip album"],
    "music_6416": [1993, "get a grip album"],
    "music_6417": [1993, "get a grip album"],
    "music_6418": [1994, "get a grip album"],
    "music_6419": [1997, "nine lives album"],
    "music_6420": [1997, "nine lives album"],
    "music_6421": [1998, "armageddon soundtrack", "film soundtracks", "diane warren"],
    "music_6422": [1990, "the immaculate collection album"],
    "music_6423": [1991, "the immaculate collection album"],
    "music_6424": [1992, "a league of their own soundtrack", "film soundtracks"],
    "music_6425": [1992, "erotica album"],
    "music_6426": [1993, "erotica album"],
    "music_6427": [1994, "with honors soundtrack", "film soundtracks"],
    "music_6428": [1994, "bedtime stories album"],
    "music_6429": [1994, "bedtime stories album"],
    "music_6430": [1995, "something to remember album"],
    "music_6431": [1998, "ray of light album"],
    "music_6432": [1999, "austin powers the spy who shagged me soundtrack", "film soundtracks"],
    "music_6433": [1990, "mariah carey debut album", "debut singles"],
    "music_6434": [1990, "mariah carey debut album"],
    "music_6435": [1992, "mtv unplugged ep", "trey lorenz", "duets", "jackson 5 song cover", "cover versions", "live recordings"],
    "music_6436": [1995, "daydream album", "boyz ii men", "duets", "featured artists"],
    "music_6437": [1990, "unison album"],
    "music_6438": [1993, "the colour of my love album", "jennifer rush song cover", "cover versions"],
    "music_6439": [1993, "the colour of my love album", "1994 uk hit"],
    "music_6440": [1996, "falling into you album", "up close and personal soundtrack", "film soundtracks"],
    "music_6441": [1996, "falling into you album", "jim steinman"],
    "music_6442": [1996, "falling into you album", "eric carmen song cover", "cover versions"],
    "music_6443": [1997, "lets talk about love album", "titanic soundtrack", "film soundtracks", "james horner"],
    "music_6444": [1998, "lets talk about love album", "bee gees", "featured artists", "barry gibb"],
    "music_6445": [1999, "all the way a decade of song album"],
    "music_6446": [1992, "diva album"],
    "music_6447": [1993, "diva album"],
    "music_6448": [1995, "medusa album", "the lover speaks song cover", "cover versions"],
    "music_6449": [1995, "medusa album", "procol harum song cover", "cover versions"],
    "music_6450": [1990, "days of thunder soundtrack", "film soundtracks"],
    "music_6451": [1992, "the one album"],
    "music_6452": [1993, "the one album"],
    "music_6453": [1994, "the lion king soundtrack", "disney", "film soundtracks", "tim rice"],
    "music_6454": [1994, "the lion king soundtrack", "disney", "film soundtracks", "tim rice"],
    "music_6455": [1995, "made in england album"],
    "music_6456": [1997, "the big picture album", "candle in the wind 1997 double a side"],
    "music_6457": [1993, "emergency on planet earth album"],
    "music_6458": [1994, "the return of the space cowboy album"],
    "music_6459": [1994, "the return of the space cowboy album"],
    "music_6460": [1997, "travelling without moving album"],
    "music_6461": [1998, "godzilla soundtrack", "film soundtracks"],
    "music_6462": [1990, "behaviour album"],
    "music_6463": [1993, "very album", "village people song cover", "cover versions"],
    "music_6464": [1993, "very album"],
    "music_6465": [1990, "wild album", "1989 album"],
    "music_6466": [1994, "i say i say i say album"],
};

function makeQuestion(id, question, answers, correctAnswer, difficulty) {
    const artistTags = performerTags[correctAnswer];
    const recording = recordingTags[id];
    if (!artistTags || !recording) {
        throw new Error(`Missing tagging information for ${id}`);
    }

    const year = recording[0];
    const decade = `${Math.floor(year / 10) * 10}s`;
    const titleMatch = question.match(/'(.+)'/);
    if (!titleMatch) {
        throw new Error(`Missing song title for ${id}`);
    }

    return {
        id,
        category: "Music",
        difficulty,
        question,
        answers,
        correctAnswer,
        tags: [...new Set([
            "music", "songs", "recordings", "singles",
            decade, `${decade} music`, `${year} releases`,
            titleMatch[1].toLowerCase(), correctAnswer.toLowerCase(),
            ...artistTags, ...recording.slice(1)
        ])],
        dailyEligible: true
    };
}

const quizPack83 = [
    makeQuestion("music_6367", "Which group recorded 'Save Our Love'?", ["Eternal", "All Saints", "En Vogue", "SWV"], "Eternal", "Medium"),
    makeQuestion("music_6368", "Which group recorded 'I Am Blessed'?", ["Eternal", "All Saints", "En Vogue", "SWV"], "Eternal", "Medium"),
    makeQuestion("music_6369", "Which group recorded 'Someday'?", ["Eternal", "All Saints", "En Vogue", "SWV"], "Eternal", "Medium"),
    makeQuestion("music_6370", "Which group recorded 'Secrets'?", ["Eternal", "All Saints", "En Vogue", "SWV"], "Eternal", "Medium"),
    makeQuestion("music_6371", "Which group recorded 'Slam Dunk (Da Funk)'?", ["Five", "911", "Boyzone", "Backstreet Boys"], "Five", "Easy"),
    makeQuestion("music_6372", "Which group recorded 'Until the Time Is Through'?", ["Five", "911", "Boyzone", "Backstreet Boys"], "Five", "Medium"),
    makeQuestion("music_6373", "Which group recorded 'Bodyshakin''?", ["911", "Five", "Damage", "Boyzone"], "911", "Medium"),
    makeQuestion("music_6374", "Which group recorded 'The Day We Find Love'?", ["911", "Five", "Damage", "Boyzone"], "911", "Medium"),
    makeQuestion("music_6375", "Which group recorded 'Don't Make Me Wait'?", ["911", "Five", "Damage", "Boyzone"], "911", "Medium"),
    makeQuestion("music_6376", "Which group recorded 'More Than a Woman'?", ["911", "Five", "Damage", "Boyzone"], "911", "Medium"),
    makeQuestion("music_6377", "Which group recorded 'A Little Bit More'?", ["911", "Five", "Damage", "Boyzone"], "911", "Medium"),
    makeQuestion("music_6378", "Which group recorded 'Love II Love'?", ["Damage", "911", "Five", "Another Level"], "Damage", "Medium"),
    makeQuestion("music_6379", "Which group recorded 'Forever'?", ["Damage", "911", "Five", "Another Level"], "Damage", "Medium"),
    makeQuestion("music_6380", "Which group recorded 'Love Guaranteed'?", ["Damage", "911", "Five", "Another Level"], "Damage", "Medium"),
    makeQuestion("music_6381", "Which group recorded 'Wonderful Tonight'?", ["Damage", "911", "Five", "Another Level"], "Damage", "Medium"),
    makeQuestion("music_6382", "Which group recorded 'Ghetto Romance'?", ["Damage", "911", "Five", "Another Level"], "Damage", "Medium"),
    makeQuestion("music_6383", "Which group recorded 'Goodbye Heartbreak'?", ["Lighthouse Family", "M People", "Simply Red", "The Beautiful South"], "Lighthouse Family", "Medium"),
    makeQuestion("music_6384", "Which singer recorded 'If You Ever'?", ["Gabrielle", "Des'ree", "Lisa Stansfield", "Shola Ama"], "Gabrielle", "Medium"),
    makeQuestion("music_6385", "Which group recorded 'How Can I Love You More?'?", ["M People", "Lighthouse Family", "Simply Red", "Soul II Soul"], "M People", "Medium"),
    makeQuestion("music_6386", "Which group recorded 'Just for You'?", ["M People", "Lighthouse Family", "Simply Red", "Soul II Soul"], "M People", "Medium"),
    makeQuestion("music_6387", "Which group recorded 'We're in This Together'?", ["Simply Red", "Wet Wet Wet", "The Beautiful South", "Lighthouse Family"], "Simply Red", "Medium"),
    makeQuestion("music_6388", "Which group recorded 'The Air That I Breathe'?", ["Simply Red", "Wet Wet Wet", "The Beautiful South", "Lighthouse Family"], "Simply Red", "Medium"),
    makeQuestion("music_6389", "Which singer recorded 'Praying for Time'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Medium"),
    makeQuestion("music_6390", "Which singer recorded 'Heal the Pain'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Medium"),
    makeQuestion("music_6391", "Which singer recorded 'Cowboys and Angels'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Medium"),
    makeQuestion("music_6392", "Which singer recorded 'Jesus to a Child'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Easy"),
    makeQuestion("music_6393", "Which singer recorded 'Fastlove'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Easy"),
    makeQuestion("music_6394", "Which singer recorded 'Spinning the Wheel'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Medium"),
    makeQuestion("music_6395", "Which singer recorded 'Outside'?", ["George Michael", "Elton John", "Seal", "Sting"], "George Michael", "Easy"),
    makeQuestion("music_6396", "Which singer recorded 'Love and Understanding'?", ["Cher", "Tina Turner", "Celine Dion", "Annie Lennox"], "Cher", "Medium"),
    makeQuestion("music_6397", "Which singer recorded 'Save Up All Your Tears'?", ["Cher", "Tina Turner", "Celine Dion", "Annie Lennox"], "Cher", "Medium"),
    makeQuestion("music_6398", "Which singer recorded 'Walking in Memphis'?", ["Cher", "Tina Turner", "Celine Dion", "Annie Lennox"], "Cher", "Easy"),
    makeQuestion("music_6399", "Which singer recorded 'One by One'?", ["Cher", "Tina Turner", "Celine Dion", "Annie Lennox"], "Cher", "Medium"),
    makeQuestion("music_6400", "Which singer recorded 'Strong Enough'?", ["Cher", "Tina Turner", "Celine Dion", "Annie Lennox"], "Cher", "Easy"),
    makeQuestion("music_6401", "Which singer recorded 'Can't Stop This Thing We Started'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Medium"),
    makeQuestion("music_6402", "Which singer recorded 'Thought I'd Died and Gone to Heaven'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Medium"),
    makeQuestion("music_6403", "Which singer recorded 'Do I Have to Say the Words?'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Medium"),
    makeQuestion("music_6404", "Which singer recorded 'Please Forgive Me'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Easy"),
    makeQuestion("music_6405", "Which singer recorded 'Have You Ever Really Loved a Woman?'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Easy"),
    makeQuestion("music_6406", "Which singer recorded 'The Only Thing That Looks Good on Me Is You'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Medium"),
    makeQuestion("music_6407", "Which singer recorded 'When You're Gone'?", ["Bryan Adams", "Bon Jovi", "Rod Stewart", "Richard Marx"], "Bryan Adams", "Easy"),
    makeQuestion("music_6408", "Which group recorded 'Keep the Faith'?", ["Bon Jovi", "Aerosmith", "Def Leppard", "Guns N' Roses"], "Bon Jovi", "Easy"),
    makeQuestion("music_6409", "Which group recorded 'Bed of Roses'?", ["Bon Jovi", "Aerosmith", "Def Leppard", "Guns N' Roses"], "Bon Jovi", "Easy"),
    makeQuestion("music_6410", "Which group recorded 'In These Arms'?", ["Bon Jovi", "Aerosmith", "Def Leppard", "Guns N' Roses"], "Bon Jovi", "Medium"),
    makeQuestion("music_6411", "Which group recorded 'Always'?", ["Bon Jovi", "Aerosmith", "Def Leppard", "Guns N' Roses"], "Bon Jovi", "Easy"),
    makeQuestion("music_6412", "Which group recorded 'Someday I'll Be Saturday Night'?", ["Bon Jovi", "Aerosmith", "Def Leppard", "Guns N' Roses"], "Bon Jovi", "Medium"),
    makeQuestion("music_6413", "Which group recorded 'This Ain't a Love Song'?", ["Bon Jovi", "Aerosmith", "Def Leppard", "Guns N' Roses"], "Bon Jovi", "Medium"),
    makeQuestion("music_6414", "Which group recorded 'What It Takes'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Medium"),
    makeQuestion("music_6415", "Which group recorded 'Livin' on the Edge'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Easy"),
    makeQuestion("music_6416", "Which group recorded 'Cryin''?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Easy"),
    makeQuestion("music_6417", "Which group recorded 'Amazing'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Medium"),
    makeQuestion("music_6418", "Which group recorded 'Crazy'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Easy"),
    makeQuestion("music_6419", "Which group recorded 'Hole in My Soul'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Medium"),
    makeQuestion("music_6420", "Which group recorded 'Pink'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Easy"),
    makeQuestion("music_6421", "Which group recorded 'I Don't Want to Miss a Thing'?", ["Aerosmith", "Bon Jovi", "Def Leppard", "Guns N' Roses"], "Aerosmith", "Easy"),
    makeQuestion("music_6422", "Which singer recorded 'Justify My Love'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Medium"),
    makeQuestion("music_6423", "Which singer recorded 'Rescue Me'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Medium"),
    makeQuestion("music_6424", "Which singer recorded 'This Used to Be My Playground'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Easy"),
    makeQuestion("music_6425", "Which singer recorded 'Deeper and Deeper'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Medium"),
    makeQuestion("music_6426", "Which singer recorded 'Rain'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Medium"),
    makeQuestion("music_6427", "Which singer recorded 'I'll Remember'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Medium"),
    makeQuestion("music_6428", "Which singer recorded 'Secret'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Easy"),
    makeQuestion("music_6429", "Which singer recorded 'Take a Bow'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Easy"),
    makeQuestion("music_6430", "Which singer recorded 'You'll See'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Easy"),
    makeQuestion("music_6431", "Which singer recorded 'The Power of Good-Bye'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Medium"),
    makeQuestion("music_6432", "Which singer recorded 'Beautiful Stranger'?", ["Madonna", "Mariah Carey", "Janet Jackson", "Cher"], "Madonna", "Easy"),
    makeQuestion("music_6433", "Which singer recorded 'Vision of Love'?", ["Mariah Carey", "Whitney Houston", "Celine Dion", "Toni Braxton"], "Mariah Carey", "Medium"),
    makeQuestion("music_6434", "Which singer recorded 'Love Takes Time'?", ["Mariah Carey", "Whitney Houston", "Celine Dion", "Toni Braxton"], "Mariah Carey", "Medium"),
    makeQuestion("music_6435", "Which singer recorded 'I'll Be There'?", ["Mariah Carey", "Whitney Houston", "Celine Dion", "Toni Braxton"], "Mariah Carey", "Easy"),
    makeQuestion("music_6436", "Which singer recorded 'One Sweet Day'?", ["Mariah Carey", "Whitney Houston", "Celine Dion", "Toni Braxton"], "Mariah Carey", "Easy"),
    makeQuestion("music_6437", "Which singer recorded 'Where Does My Heart Beat Now'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Medium"),
    makeQuestion("music_6438", "Which singer recorded 'The Power of Love'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Easy"),
    makeQuestion("music_6439", "Which singer recorded 'Think Twice'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Easy"),
    makeQuestion("music_6440", "Which singer recorded 'Because You Loved Me'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Easy"),
    makeQuestion("music_6441", "Which singer recorded 'It's All Coming Back to Me Now'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Easy"),
    makeQuestion("music_6442", "Which singer recorded 'All by Myself'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Easy"),
    makeQuestion("music_6443", "Which singer recorded 'My Heart Will Go On'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Easy"),
    makeQuestion("music_6444", "Which singer recorded 'Immortality'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Medium"),
    makeQuestion("music_6445", "Which singer recorded 'That's the Way It Is'?", ["Celine Dion", "Mariah Carey", "Whitney Houston", "Toni Braxton"], "Celine Dion", "Medium"),
    makeQuestion("music_6446", "Which singer recorded 'Why'?", ["Annie Lennox", "Lisa Stansfield", "Sheryl Crow", "Tori Amos"], "Annie Lennox", "Medium"),
    makeQuestion("music_6447", "Which singer recorded 'Little Bird'?", ["Annie Lennox", "Lisa Stansfield", "Sheryl Crow", "Tori Amos"], "Annie Lennox", "Medium"),
    makeQuestion("music_6448", "Which singer recorded 'No More I Love You's'?", ["Annie Lennox", "Lisa Stansfield", "Sheryl Crow", "Tori Amos"], "Annie Lennox", "Medium"),
    makeQuestion("music_6449", "Which singer recorded 'A Whiter Shade of Pale'?", ["Annie Lennox", "Lisa Stansfield", "Sheryl Crow", "Tori Amos"], "Annie Lennox", "Medium"),
    makeQuestion("music_6450", "Which singer recorded 'You Gotta Love Someone'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Medium"),
    makeQuestion("music_6451", "Which singer recorded 'The One'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Easy"),
    makeQuestion("music_6452", "Which singer recorded 'Simple Life'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Medium"),
    makeQuestion("music_6453", "Which singer recorded 'Can You Feel the Love Tonight'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Easy"),
    makeQuestion("music_6454", "Which singer recorded 'Circle of Life'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Easy"),
    makeQuestion("music_6455", "Which singer recorded 'Believe'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Medium"),
    makeQuestion("music_6456", "Which singer recorded 'Something About the Way You Look Tonight'?", ["Elton John", "George Michael", "Sting", "Phil Collins"], "Elton John", "Easy"),
    makeQuestion("music_6457", "Which group recorded 'Too Young to Die'?", ["Jamiroquai", "Incognito", "Brand New Heavies", "Stereo MC's"], "Jamiroquai", "Medium"),
    makeQuestion("music_6458", "Which group recorded 'Space Cowboy'?", ["Jamiroquai", "Incognito", "Brand New Heavies", "Stereo MC's"], "Jamiroquai", "Medium"),
    makeQuestion("music_6459", "Which group recorded 'Half the Man'?", ["Jamiroquai", "Incognito", "Brand New Heavies", "Stereo MC's"], "Jamiroquai", "Medium"),
    makeQuestion("music_6460", "Which group recorded 'Alright'?", ["Jamiroquai", "Incognito", "Brand New Heavies", "Stereo MC's"], "Jamiroquai", "Easy"),
    makeQuestion("music_6461", "Which group recorded 'Deeper Underground'?", ["Jamiroquai", "Incognito", "Brand New Heavies", "Stereo MC's"], "Jamiroquai", "Easy"),
    makeQuestion("music_6462", "Which duo recorded 'Being Boring'?", ["Pet Shop Boys", "Erasure", "Electronic", "The KLF"], "Pet Shop Boys", "Medium"),
    makeQuestion("music_6463", "Which duo recorded 'Go West'?", ["Pet Shop Boys", "Erasure", "Electronic", "The KLF"], "Pet Shop Boys", "Easy"),
    makeQuestion("music_6464", "Which duo recorded 'I Wouldn't Normally Do This Kind of Thing'?", ["Pet Shop Boys", "Erasure", "Electronic", "The KLF"], "Pet Shop Boys", "Medium"),
    makeQuestion("music_6465", "Which duo recorded 'Blue Savannah'?", ["Erasure", "Pet Shop Boys", "Electronic", "The KLF"], "Erasure", "Medium"),
    makeQuestion("music_6466", "Which duo recorded 'Always'?", ["Erasure", "Pet Shop Boys", "Electronic", "The KLF"], "Erasure", "Easy"),
];

module.exports = quizPack83;

// Madonna reconciliation: apply tested selector metadata without altering original questions.
{
  const auditedUpdates = [
  [
    "music_6422",
    "Which singer recorded 'Justify My Love'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1990 releases",
        "justify my love",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "the immaculate collection album"
      ]
    }
  ],
  [
    "music_6423",
    "Which singer recorded 'Rescue Me'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1991 releases",
        "rescue me",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "the immaculate collection album"
      ]
    }
  ],
  [
    "music_6424",
    "Which singer recorded 'This Used to Be My Playground'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1992 releases",
        "this used to be my playground",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "a league of their own soundtrack",
        "film soundtracks"
      ]
    }
  ],
  [
    "music_6425",
    "Which singer recorded 'Deeper and Deeper'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1992 releases",
        "deeper and deeper",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "erotica album"
      ]
    }
  ],
  [
    "music_6426",
    "Which singer recorded 'Rain'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1993 releases",
        "rain",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "erotica album"
      ]
    }
  ],
  [
    "music_6427",
    "Which singer recorded 'I'll Remember'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1994 releases",
        "i'll remember",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "with honors soundtrack",
        "film soundtracks"
      ]
    }
  ],
  [
    "music_6428",
    "Which singer recorded 'Secret'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1994 releases",
        "secret",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "bedtime stories album"
      ]
    }
  ],
  [
    "music_6429",
    "Which singer recorded 'Take a Bow'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1994 releases",
        "take a bow",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "bedtime stories album"
      ]
    }
  ],
  [
    "music_6430",
    "Which singer recorded 'You'll See'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1995 releases",
        "you'll see",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "something to remember album"
      ]
    }
  ],
  [
    "music_6431",
    "Which singer recorded 'The Power of Good-Bye'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1998 releases",
        "the power of good-bye",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "ray of light album"
      ]
    }
  ],
  [
    "music_6432",
    "Which singer recorded 'Beautiful Stranger'?",
    "Madonna",
    {
      "Music": [
        "Music",
        "songs",
        "recordings",
        "singles",
        "1990s",
        "1990s music",
        "1999 releases",
        "beautiful stranger",
        "madonna",
        "american",
        "pop",
        "dance pop",
        "female singers",
        "solo artists",
        "austin powers the spy who shagged me soundtrack",
        "film soundtracks"
      ]
    }
  ]
];
  for (const [id, question, answer, selection] of auditedUpdates) {
    const matches = module.exports.filter(q => q.id === id);
    if (matches.length !== 1 || matches[0].question !== question || matches[0].correctAnswer !== answer) throw new Error("Audited selector record changed: " + id);
    matches[0].quizSelection = selection;
  }
}
