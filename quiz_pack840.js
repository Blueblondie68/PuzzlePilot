'use strict';

const questions = [
  {
    "id": "music_21592",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which record company employed Ray Williams when he paired Elton John with Bernie Taupin?",
    "answers": [
      "Liberty Records",
      "Decca",
      "Pye",
      "Island"
    ],
    "correctAnswer": "Liberty Records",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Career",
      "UK music",
      "Liberty Records",
      "Related person: Ray Williams",
      "Co-subject: Bernie Taupin",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21593",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which group featured Elton John before he began his solo recording career?",
    "answers": [
      "The Herd",
      "Bluesology",
      "The Nice",
      "The Move"
    ],
    "correctAnswer": "Bluesology",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Career",
      "UK music",
      "Related act: Bluesology",
      "Early bands",
      "Pre-solo career",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21594",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which British blues singer did Bluesology sometimes accompany?",
    "answers": [
      "John Mayall",
      "Chris Farlowe",
      "Long John Baldry",
      "Alexis Korner"
    ],
    "correctAnswer": "Long John Baldry",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Related act: Bluesology",
      "Co-subject: Long John Baldry",
      "Blues",
      "Backing bands",
      "Source: https://www.eltonjohn.com/stories/elton-pops-up-in-sohoagain"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21595",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the title of Elton John's first studio album?",
    "answers": [
      "Elton John",
      "Tumbleweed Connection",
      "Madman Across the Water",
      "Empty Sky"
    ],
    "correctAnswer": "Empty Sky",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Empty Sky",
      "Debut albums",
      "Studio albums",
      "Source: https://store.eltonjohn.com/products/empty-sky-vinyl-lp",
      "Source: https://www.eltonjohn.com/stories/empty-sky-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21596",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's debut album Empty Sky?",
    "answers": [
      "Steve Brown",
      "Gus Dudgeon",
      "Paul Buckmaster",
      "Chris Thomas"
    ],
    "correctAnswer": "Steve Brown",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Empty Sky",
      "Producer: Steve Brown",
      "Source: https://www.eltonjohn.com/stories/eltons-first-album-released-45-years-ago-this-week",
      "Source: https://www.eltonjohn.com/stories/empty-sky-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21597",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which London studios was Empty Sky recorded?",
    "answers": [
      "Trident Studios",
      "Dick James Studios",
      "Olympic Studios",
      "Abbey Road Studios"
    ],
    "correctAnswer": "Dick James Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Empty Sky",
      "Dick James Studios",
      "Recording studios",
      "London",
      "Source: https://www.eltonjohn.com/stories/eltons-first-album-released-45-years-ago-this-week",
      "Source: https://www.eltonjohn.com/stories/empty-sky-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21598",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year was Elton John's 1969 debut album Empty Sky officially released in the United States?",
    "answers": [
      "1970",
      "1972",
      "1975",
      "1978"
    ],
    "correctAnswer": "1975",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Release history",
      "UK music",
      "1969",
      "1975",
      "1960s",
      "1970s",
      "Album: Empty Sky",
      "US releases",
      "Source: https://www.eltonjohn.com/stories/empty-sky-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21599",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which label originally released Empty Sky in Britain?",
    "answers": [
      "Island",
      "Rocket",
      "MCA",
      "DJM"
    ],
    "correctAnswer": "DJM",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Record labels",
      "UK music",
      "Album: Empty Sky",
      "DJM Records",
      "UK releases",
      "Source: https://www.eltonjohn.com/stories/empty-sky-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21600",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which plucked-string keyboard instrument does Elton John play on the original Empty Sky recording of Skyline Pigeon?",
    "answers": [
      "Harpsichord",
      "Mellotron",
      "Clavinet",
      "Accordion"
    ],
    "correctAnswer": "Harpsichord",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Instruments",
      "UK music",
      "Album: Empty Sky",
      "Song: Skyline Pigeon",
      "Harpsichord",
      "Keyboard instruments",
      "Source: https://store.eltonjohn.com/products/empty-sky-vinyl-lp",
      "Source: https://www.eltonjohn.com/stories/empty-sky-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21601",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which early Elton John composition was re-recorded for release as a non-album B-side in 1973 after appearing on Empty Sky?",
    "answers": [
      "Sails",
      "Skyline Pigeon",
      "Gulliver",
      "Val-Hala"
    ],
    "correctAnswer": "Skyline Pigeon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "1973",
      "1970s",
      "Album: Empty Sky",
      "Song: Skyline Pigeon",
      "Re-recordings",
      "Non-album tracks",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21602",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which British singer recorded the Elton John and Bernie Taupin composition I Can't Go On Living Without You for consideration for the 1969 Eurovision Song Contest?",
    "answers": [
      "Sandie Shaw",
      "Cilla Black",
      "Lulu",
      "Dusty Springfield"
    ],
    "correctAnswer": "Lulu",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Songwriting",
      "UK music",
      "1969",
      "1960s",
      "Song: I Can't Go On Living Without You",
      "Songwriter: Bernie Taupin",
      "Co-subject: Lulu",
      "Eurovision Song Contest",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21603",
    "category": "Music",
    "topic": "Elton John",
    "question": "On which 1970 studio album did Elton John originally release Your Song?",
    "answers": [
      "Empty Sky",
      "Tumbleweed Connection",
      "Honky Château",
      "Elton John"
    ],
    "correctAnswer": "Elton John",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1970",
      "1970s",
      "Album: Elton John (1970)",
      "Song: Your Song",
      "Album tracks",
      "Source: https://www.eltonjohn.com/timelines/1960s",
      "Source: https://www.eltonjohn.com/stories/your-song-named-the-uks-favourite-elton-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21604",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which orchestral arranger worked on Elton John's self-titled 1970 album after arranging David Bowie's Space Oddity?",
    "answers": [
      "Paul Buckmaster",
      "George Martin",
      "Tony Visconti",
      "John Barry"
    ],
    "correctAnswer": "Paul Buckmaster",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1970",
      "1970s",
      "Album: Elton John (1970)",
      "Arranger: Paul Buckmaster",
      "Orchestral arrangements",
      "Related artist: David Bowie",
      "Related song: Space Oddity",
      "Source: https://www.eltonjohn.com/stories/paul-buckmaster%3A-in-his-own-words",
      "Source: https://www.eltonjohn.com/stories/paul-buckmaster:-in-his-own-words"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21605",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which producer did arranger Paul Buckmaster recommend for Elton John's second album?",
    "answers": [
      "Steve Lillywhite",
      "Gus Dudgeon",
      "Tony Visconti",
      "Mickie Most"
    ],
    "correctAnswer": "Gus Dudgeon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Elton John (1970)",
      "Arranger: Paul Buckmaster",
      "Producer: Gus Dudgeon",
      "Source: https://www.eltonjohn.com/stories/elton-pops-up-in-sohoagain",
      "Source: https://www.eltonjohn.com/stories/paul-buckmaster:-in-his-own-words"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21606",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which arranger worked on Elton John's early non-album recordings Grey Seal and Bad Side of the Moon?",
    "answers": [
      "Richard Hewson",
      "Anne Dudley",
      "Paul Buckmaster",
      "Mike Leander"
    ],
    "correctAnswer": "Paul Buckmaster",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Grey Seal",
      "Song: Bad Side of the Moon",
      "Arranger: Paul Buckmaster",
      "Non-album tracks",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/stories/paul-buckmaster%3A-in-his-own-words",
      "Source: https://www.eltonjohn.com/stories/paul-buckmaster:-in-his-own-words"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21607",
    "category": "Music",
    "topic": "Elton John",
    "question": "Where did Tumbleweed Connection peak on the UK albums chart during its original run?",
    "answers": [
      "1",
      "5",
      "10",
      "2"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Tumbleweed Connection",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21608",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was Tumbleweed Connection's peak position on the US Billboard 200 during its original run?",
    "answers": [
      "5",
      "1",
      "12",
      "20"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Tumbleweed Connection",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21609",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which London recording studio was Tumbleweed Connection made?",
    "answers": [
      "Abbey Road",
      "Trident",
      "Morgan",
      "Olympic"
    ],
    "correctAnswer": "Trident",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Tumbleweed Connection",
      "Trident Studios",
      "Recording studios",
      "London",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21610",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which band backed Elton John on much of Tumbleweed Connection?",
    "answers": [
      "Bluesology",
      "The Band",
      "Hookfoot",
      "Fairport Convention"
    ],
    "correctAnswer": "Hookfoot",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musicians",
      "UK music",
      "Album: Tumbleweed Connection",
      "Co-subject: Hookfoot",
      "Backing musicians",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21611",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who wrote Love Song, the only track on Tumbleweed Connection not written by Elton John and Bernie Taupin?",
    "answers": [
      "Carole King",
      "Joni Mitchell",
      "Judee Sill",
      "Lesley Duncan"
    ],
    "correctAnswer": "Lesley Duncan",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Songwriting",
      "UK music",
      "Album: Tumbleweed Connection",
      "Song: Love Song",
      "Songwriter: Lesley Duncan",
      "Songwriter: Bernie Taupin",
      "Cover versions",
      "Source: https://www.eltonjohn.com/discography/tumbleweed-connection-3",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21612",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Rod Stewart album included his cover of Elton John's Country Comfort before Tumbleweed Connection was released?",
    "answers": [
      "Gasoline Alley",
      "Every Picture Tells a Story",
      "Never a Dull Moment",
      "Atlantic Crossing"
    ],
    "correctAnswer": "Gasoline Alley",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Song: Country Comfort",
      "Album: Tumbleweed Connection",
      "Related artist: Rod Stewart",
      "Related album: Gasoline Alley",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21613",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John recording is heard at the beginning of Dog Day Afternoon?",
    "answers": [
      "Burn Down the Mission",
      "Amoreena",
      "Country Comfort",
      "Talking Old Soldiers"
    ],
    "correctAnswer": "Amoreena",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film",
      "UK music",
      "Film: Dog Day Afternoon",
      "Song: Amoreena",
      "Film soundtracks",
      "Opening scenes",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21614",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from Tumbleweed Connection marked the first studio recording by Elton John with both Dee Murray and Nigel Olsson in his rhythm section?",
    "answers": [
      "Love Song",
      "Country Comfort",
      "Amoreena",
      "My Father's Gun"
    ],
    "correctAnswer": "Amoreena",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musicians",
      "UK music",
      "Album: Tumbleweed Connection",
      "Song: Amoreena",
      "Musician: Dee Murray",
      "Musician: Nigel Olsson",
      "Rhythm section",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21615",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song shares its name with Elton John's goddaughter, whose father was his early manager Ray Williams?",
    "answers": [
      "Skyline Pigeon",
      "Tiny Dancer",
      "Holiday Inn",
      "Amoreena"
    ],
    "correctAnswer": "Amoreena",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Song inspiration",
      "UK music",
      "Song: Amoreena",
      "Related person: Ray Williams",
      "Personal connections",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21616",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which historical conflict provides the setting for the lyrics of My Father's Gun?",
    "answers": [
      "American Civil War",
      "Crimean War",
      "First World War",
      "American War of Independence"
    ],
    "correctAnswer": "American Civil War",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Song inspiration",
      "UK music",
      "Song: My Father's Gun",
      "American Civil War",
      "Historical song themes",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21617",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Tumbleweed Connection track was recorded with Elton John singing and playing piano without other musicians?",
    "answers": [
      "Country Comfort",
      "Talking Old Soldiers",
      "Amoreena",
      "Son of Your Father"
    ],
    "correctAnswer": "Talking Old Soldiers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Tumbleweed Connection",
      "Song: Talking Old Soldiers",
      "Piano",
      "Solo performances",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21618",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1970 recording was released in a jazz version as a ten-inch single in 2020?",
    "answers": [
      "Love Song",
      "My Father's Gun",
      "Come Down in Time",
      "Burn Down the Mission"
    ],
    "correctAnswer": "Come Down in Time",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "1970",
      "2020",
      "1970s",
      "2020s",
      "Song: Come Down in Time",
      "Jazz",
      "Alternate versions",
      "Ten-inch singles",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21619",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song appeared on the B-side of the original UK single Your Song?",
    "answers": [
      "Take Me to the Pilot",
      "Grey Seal",
      "Lady Samantha",
      "Into the Old Man's Shoes"
    ],
    "correctAnswer": "Into the Old Man's Shoes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Your Song",
      "Song: Into the Old Man's Shoes",
      "UK releases",
      "Source: https://www.eltonjohn.com/stories/tumbleweed50",
      "Source: https://www.eltonography.com/singles/your_song.html",
      "Source: https://eil.com/shop/moreinfo.asp?catalogid=115996"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21620",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Los Angeles club did Elton John make his American live debut in August 1970?",
    "answers": [
      "The Troubadour",
      "The Roxy",
      "The Whisky a Go Go",
      "The Viper Room"
    ],
    "correctAnswer": "The Troubadour",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1970",
      "1970s",
      "Venue: The Troubadour",
      "Los Angeles",
      "US live debut",
      "Source: https://www.eltonjohn.com/stories/troubadour-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21621",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the title of Elton John's first live album?",
    "answers": [
      "Here and There",
      "17-11-70",
      "Live in Australia",
      "Elton 60"
    ],
    "correctAnswer": "17-11-70",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: 17-11-70",
      "Debut live albums",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/discography/17-11-70-2",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21622",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which city was the concert recording used for 17-11-70 made?",
    "answers": [
      "Los Angeles",
      "Chicago",
      "New York",
      "London"
    ],
    "correctAnswer": "New York",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: 17-11-70",
      "New York",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/discography/17-11-70-2",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21623",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played bass on Elton John's original 17-11-70 live recording?",
    "answers": [
      "David Glover",
      "Herbie Flowers",
      "Caleb Quaye",
      "Dee Murray"
    ],
    "correctAnswer": "Dee Murray",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: 17-11-70",
      "Live musician: Dee Murray",
      "Bass guitar",
      "Source: https://www.eltonjohn.com/discography/17-11-70-2",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21624",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played drums on Elton John's original 17-11-70 live recording?",
    "answers": [
      "Nigel Olsson",
      "Roger Pope",
      "Terry Cox",
      "Barry Morgan"
    ],
    "correctAnswer": "Nigel Olsson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: 17-11-70",
      "Live musician: Nigel Olsson",
      "Drums",
      "Source: https://www.eltonjohn.com/discography/17-11-70-2",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21625",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which recording engineer handled the radio broadcast that became Elton John's 17-11-70?",
    "answers": [
      "Alan Parsons",
      "Phil Ramone",
      "Eddie Kramer",
      "Geoff Emerick"
    ],
    "correctAnswer": "Phil Ramone",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: 17-11-70",
      "Engineer: Phil Ramone",
      "Radio broadcasts",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21626",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who took the photographs used on the original sleeve of 17-11-70?",
    "answers": [
      "Gerhard Richter",
      "Mick Rock",
      "David Larkham",
      "Anton Corbijn"
    ],
    "correctAnswer": "David Larkham",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Album artwork",
      "UK music",
      "Album: 17-11-70",
      "Photographer: David Larkham",
      "Sleeve photography",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21627",
    "category": "Music",
    "topic": "Elton John",
    "question": "For which annual vinyl celebration was the expanded live album 17-11-70+ issued in 2017?",
    "answers": [
      "National Album Day",
      "Independent Venue Week",
      "BBC Music Day",
      "Record Store Day"
    ],
    "correctAnswer": "Record Store Day",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "2017",
      "2010s",
      "Album: 17-11-70+",
      "Record Store Day",
      "Expanded editions",
      "Vinyl releases",
      "Source: https://www.eltonjohn.com/stories/elton-celebrates-10th-record-store-day-with-17-11-70",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-17-11-70"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21628",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John recording from Madman Across the Water features in the film Almost Famous?",
    "answers": [
      "Tiny Dancer",
      "Levon",
      "Holiday Inn",
      "Indian Sunset"
    ],
    "correctAnswer": "Tiny Dancer",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film",
      "UK music",
      "Album: Madman Across the Water",
      "Song: Tiny Dancer",
      "Film: Almost Famous",
      "Film soundtracks",
      "Source: https://www.eltonjohn.com/discography/madman-across-the-water-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21629",
    "category": "Music",
    "topic": "Elton John",
    "question": "For which song did Gus Dudgeon recruit Davey Johnstone to record its distinctive acoustic guitar introduction?",
    "answers": [
      "Rocket Man",
      "Madman Across the Water",
      "Daniel",
      "Crocodile Rock"
    ],
    "correctAnswer": "Madman Across the Water",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musicians",
      "UK music",
      "Song: Madman Across the Water",
      "Producer: Gus Dudgeon",
      "Musician: Davey Johnstone",
      "Acoustic guitar",
      "Source: https://www.eltonjohn.com/stories/madman-across-the-water:-in-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21630",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Yes keyboard player contributed organ to the title track of Madman Across the Water?",
    "answers": [
      "Tony Kaye",
      "Geoff Downes",
      "Rick Wakeman",
      "Patrick Moraz"
    ],
    "correctAnswer": "Rick Wakeman",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musicians",
      "UK music",
      "Song: Madman Across the Water",
      "Guest musician: Rick Wakeman",
      "Related act: Yes",
      "Organ",
      "Source: https://www.eltonjohn.com/stories/madman-across-the-water:-in-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21631",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which David Bowie collaborator played guitar on the earlier 1970 version of Madman Across the Water?",
    "answers": [
      "Carlos Alomar",
      "Adrian Belew",
      "Earl Slick",
      "Mick Ronson"
    ],
    "correctAnswer": "Mick Ronson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musicians",
      "UK music",
      "1970",
      "1970s",
      "Song: Madman Across the Water",
      "Guest musician: Mick Ronson",
      "Related artist: David Bowie",
      "Guitar",
      "Early versions",
      "Source: https://www.eltonjohn.com/stories/madman-across-the-water:-in-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21632",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year was the 50th-anniversary reissue of Madman Across the Water announced?",
    "answers": [
      "2022",
      "2017",
      "2020",
      "2024"
    ],
    "correctAnswer": "2022",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Reissues",
      "UK music",
      "2022",
      "2020s",
      "Album: Madman Across the Water",
      "Anniversary editions",
      "Source: https://www.eltonjohn.com/stories/madman-across-the-water-50th-anniversary-reissue-announced"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21633",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Ballad of a Well-Known ___.",
    "answers": [
      "Man",
      "Gun",
      "Town",
      "Star"
    ],
    "correctAnswer": "Gun",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Ballad of a Well-Known Gun",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/tumbleweed-connection-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21634",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Where to Now St. ___?",
    "answers": [
      "Paul",
      "John",
      "Peter",
      "George"
    ],
    "correctAnswer": "Peter",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Where to Now St. Peter?",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/tumbleweed-connection-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21635",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Madman Across the ___.",
    "answers": [
      "Ocean",
      "River",
      "Sea",
      "Water"
    ],
    "correctAnswer": "Water",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Madman Across the Water",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/madman-across-the-water-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21636",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the title of Elton John and Bernie Taupin's first film soundtrack?",
    "answers": [
      "Friends",
      "Seasons",
      "The Last Song",
      "A Single Man"
    ],
    "correctAnswer": "Friends",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Film: Friends",
      "Album: Friends",
      "Songwriter: Bernie Taupin",
      "Film soundtracks",
      "First soundtracks",
      "Source: https://www.eltonjohn.com/discography/friends"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21637",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who provided the orchestral arrangements for the 1971 Friends soundtrack?",
    "answers": [
      "Del Newman",
      "Paul Buckmaster",
      "James Newton Howard",
      "George Martin"
    ],
    "correctAnswer": "Paul Buckmaster",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1971",
      "1970s",
      "Album: Friends",
      "Arranger: Paul Buckmaster",
      "Film soundtracks",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/friends"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21638",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1992 Elton John compilation first made the complete Friends soundtrack available on CD?",
    "answers": [
      "The Very Best of Elton John",
      "Love Songs",
      "Rare Masters",
      "To Be Continued"
    ],
    "correctAnswer": "Rare Masters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "1992",
      "1990s",
      "Album: Rare Masters",
      "Album: Friends",
      "CD editions",
      "Film soundtracks",
      "Compilations",
      "Source: https://www.eltonjohn.com/discography/friends",
      "Source: https://www.eltonjohn.com/discography/rare-masters"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21639",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John soundtrack earned a 1972 Grammy nomination for Best Original Score Written for a Motion Picture?",
    "answers": [
      "Tommy",
      "The Lion King",
      "The Road to El Dorado",
      "Friends"
    ],
    "correctAnswer": "Friends",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1972",
      "1970s",
      "Album: Friends",
      "Grammy Awards",
      "Film scores",
      "Award nominations",
      "Source: https://www.eltonjohn.com/discography/friends"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21640",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these songs appears on the original 1971 Friends soundtrack?",
    "answers": [
      "Michelle's Song",
      "Tiny Dancer",
      "Harmony",
      "Pinky"
    ],
    "correctAnswer": "Michelle's Song",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1971",
      "1970s",
      "Album: Friends",
      "Song: Michelle's Song",
      "Film soundtracks",
      "Source: https://www.eltonjohn.com/discography/friends"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21641",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John studio album was the first to be recorded at the Château d’Hérouville?",
    "answers": [
      "Caribou",
      "Honky Château",
      "Madman Across the Water",
      "Goodbye Yellow Brick Road"
    ],
    "correctAnswer": "Honky Château",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Honky Château",
      "Château d’Hérouville",
      "Recording studios",
      "France",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21642",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was Elton John's first album to top the US Billboard 200?",
    "answers": [
      "Don't Shoot Me I'm Only the Piano Player",
      "Tumbleweed Connection",
      "Honky Château",
      "Goodbye Yellow Brick Road"
    ],
    "correctAnswer": "Honky Château",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Honky Château",
      "Billboard 200",
      "US charts",
      "Number-one albums",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21643",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the first recorded during the Honky Château sessions?",
    "answers": [
      "Honky Cat",
      "Rocket Man",
      "Mellow",
      "Salvation"
    ],
    "correctAnswer": "Salvation",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Honky Château",
      "Song: Salvation",
      "Recording chronology",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21644",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Honky Château song was originally titled Black-Eyed Suzie?",
    "answers": [
      "Susie (Dramas)",
      "Slave",
      "Hercules",
      "Amy"
    ],
    "correctAnswer": "Susie (Dramas)",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Honky Château",
      "Song: Susie (Dramas)",
      "Working titles",
      "Black-Eyed Suzie",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21645",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which French jazz violinist played on Elton John's recording of Mellow?",
    "answers": [
      "Stéphane Grappelli",
      "Jean-Luc Ponty",
      "Didier Lockwood",
      "Jean-Pierre Rampal"
    ],
    "correctAnswer": "Jean-Luc Ponty",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Mellow",
      "Guest musician: Jean-Luc Ponty",
      "Jazz violin",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21646",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which T. Rex singer suggested Jean-Luc Ponty as a musician for Honky Château?",
    "answers": [
      "Mickey Finn",
      "Steve Currie",
      "Marc Bolan",
      "Bill Legend"
    ],
    "correctAnswer": "Marc Bolan",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Honky Château",
      "Related artist: Marc Bolan",
      "Related act: T. Rex",
      "Guest musician: Jean-Luc Ponty",
      "Musician recruitment",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21647",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrument did Davey Johnstone play on Honky Cat?",
    "answers": [
      "Sitar",
      "Harmonica",
      "Cello",
      "Banjo"
    ],
    "correctAnswer": "Banjo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Honky Cat",
      "Musician: Davey Johnstone",
      "Banjo",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21648",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from Honky Château features Davey Johnstone's layered mandolin parts?",
    "answers": [
      "Mona Lisas and Mad Hatters",
      "Rocket Man",
      "Susie (Dramas)",
      "Hercules"
    ],
    "correctAnswer": "Mona Lisas and Mad Hatters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Honky Château",
      "Song: Mona Lisas and Mad Hatters",
      "Musician: Davey Johnstone",
      "Mandolin",
      "Overdubbing",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21649",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song had a faster alternate studio version first released on Rare Masters in 1992?",
    "answers": [
      "Amy",
      "Slave",
      "Mellow",
      "Salvation"
    ],
    "correctAnswer": "Slave",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "1992",
      "1990s",
      "Song: Slave",
      "Album: Rare Masters",
      "Alternate recordings",
      "Archive releases",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21650",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Apollo 15 astronaut showed Elton John and his band around NASA in Houston in 1972?",
    "answers": [
      "Jim Lovell",
      "Buzz Aldrin",
      "Al Worden",
      "Michael Collins"
    ],
    "correctAnswer": "Al Worden",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "1972",
      "1970s",
      "NASA",
      "Houston",
      "Apollo 15",
      "Related person: Al Worden",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21651",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the peak UK singles chart position of Honky Cat in 1972?",
    "answers": [
      "2",
      "8",
      "15",
      "31"
    ],
    "correctAnswer": "31",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1972",
      "1970s",
      "Song: Honky Cat",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21652",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the B-side of the original US Rocket Man single?",
    "answers": [
      "Susie (Dramas)",
      "Mellow",
      "Hercules",
      "Amy"
    ],
    "correctAnswer": "Susie (Dramas)",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Rocket Man",
      "Song: Susie (Dramas)",
      "US releases",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21653",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1973 album was Elton John's first UK number one album?",
    "answers": [
      "Honky Château",
      "Don't Shoot Me I'm Only the Piano Player",
      "Caribou",
      "Elton John"
    ],
    "correctAnswer": "Don't Shoot Me I'm Only the Piano Player",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1973",
      "1970s",
      "Album: Don't Shoot Me I'm Only the Piano Player",
      "UK Albums Chart",
      "Number-one albums",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21654",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the first written for Don't Shoot Me I'm Only the Piano Player?",
    "answers": [
      "Daniel",
      "Crocodile Rock",
      "I'm Going to Be a Teenage Idol",
      "Elderberry Wine"
    ],
    "correctAnswer": "I'm Going to Be a Teenage Idol",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Don't Shoot Me I'm Only the Piano Player",
      "Song: I'm Going to Be a Teenage Idol",
      "Songwriting chronology",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21655",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which magazine inspired Bernie Taupin to write Daniel after he read an article about a Vietnam War veteran?",
    "answers": [
      "Time",
      "Life",
      "Rolling Stone",
      "Newsweek"
    ],
    "correctAnswer": "Newsweek",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Daniel",
      "Songwriter: Bernie Taupin",
      "Song inspiration",
      "Newsweek",
      "Vietnam War",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21656",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song won his first Ivor Novello Award?",
    "answers": [
      "Daniel",
      "Your Song",
      "Rocket Man",
      "Crocodile Rock"
    ],
    "correctAnswer": "Daniel",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "Song: Daniel",
      "Ivor Novello Awards",
      "Award winners",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21657",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrument did Davey Johnstone contribute to Blues for Baby and Me in addition to guitars?",
    "answers": [
      "Violin",
      "Sitar",
      "Trumpet",
      "Accordion"
    ],
    "correctAnswer": "Sitar",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Blues for Baby and Me",
      "Musician: Davey Johnstone",
      "Sitar",
      "Guitars",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21658",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John recording originally featured a banjo part that he asked Gus Dudgeon to remove?",
    "answers": [
      "Daniel",
      "Elderberry Wine",
      "Midnight Creeper",
      "Texan Love Song"
    ],
    "correctAnswer": "Midnight Creeper",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Midnight Creeper",
      "Producer: Gus Dudgeon",
      "Banjo",
      "Recording arrangements",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21659",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which keyboard instrument does Elton John play instead of piano on Texan Love Song?",
    "answers": [
      "Harpsichord",
      "Clavinet",
      "Celeste",
      "Harmonium"
    ],
    "correctAnswer": "Harmonium",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Texan Love Song",
      "Harmonium",
      "Keyboard instruments",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21660",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which early version of a song later re-recorded during the Goodbye Yellow Brick Road sessions appeared on the 50th-anniversary edition of Don't Shoot Me I'm Only the Piano Player?",
    "answers": [
      "Jack Rabbit",
      "Cold Highway",
      "Sick City",
      "House of Cards"
    ],
    "correctAnswer": "Jack Rabbit",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Don't Shoot Me I'm Only the Piano Player",
      "Album: Goodbye Yellow Brick Road",
      "Song: Jack Rabbit",
      "Anniversary editions",
      "Early versions",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21661",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1964 Tommy Tucker song did Elton John cover during the Don't Shoot Me I'm Only the Piano Player sessions?",
    "answers": [
      "Barefootin'",
      "Hi-Heel Sneakers",
      "Mustang Sally",
      "Knock on Wood"
    ],
    "correctAnswer": "Hi-Heel Sneakers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1964",
      "1960s",
      "Album: Don't Shoot Me I'm Only the Piano Player",
      "Song: Hi-Heel Sneakers",
      "Related artist: Tommy Tucker",
      "Cover versions",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21662",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opened Elton John's concerts in 1973?",
    "answers": [
      "Texan Love Song",
      "Midnight Creeper",
      "Elderberry Wine",
      "Blues for Baby and Me"
    ],
    "correctAnswer": "Elderberry Wine",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1973",
      "1970s",
      "Song: Elderberry Wine",
      "Concerts",
      "Opening songs",
      "Setlists",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21663",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the original B-side of Crocodile Rock?",
    "answers": [
      "Daniel",
      "High Flying Bird",
      "Teacher I Need You",
      "Elderberry Wine"
    ],
    "correctAnswer": "Elderberry Wine",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Crocodile Rock",
      "Song: Elderberry Wine",
      "Source: https://www.eltonjohn.com/stories/dont-shoot-me-im-only-the-piano-player-inside-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21664",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which country did Elton John abandon the first recording sessions for Goodbye Yellow Brick Road?",
    "answers": [
      "Jamaica",
      "France",
      "Canada",
      "United States"
    ],
    "correctAnswer": "Jamaica",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Jamaica",
      "Recording locations",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21665",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the working title of the album that became Goodbye Yellow Brick Road?",
    "answers": [
      "The Yellow Brick Journey",
      "Silent Movies and Talking Pictures",
      "Hollywood Nights",
      "Scenes from a Theatre"
    ],
    "correctAnswer": "Silent Movies and Talking Pictures",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Working titles",
      "Silent Movies and Talking Pictures",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21666",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which engineer replaced Ken Scott for the French sessions of Goodbye Yellow Brick Road?",
    "answers": [
      "Phil Ramone",
      "Geoff Emerick",
      "David Hentschel",
      "Alan Parsons"
    ],
    "correctAnswer": "David Hentschel",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Engineer: David Hentschel",
      "Engineer: Ken Scott",
      "France",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21667",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which London studio was Goodbye Yellow Brick Road mixed?",
    "answers": [
      "Olympic Studios",
      "Abbey Road Studios",
      "AIR Studios",
      "Trident Studios"
    ],
    "correctAnswer": "Trident Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Trident Studios",
      "London",
      "Mixing",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21668",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who arranged the orchestral parts on six songs on Goodbye Yellow Brick Road?",
    "answers": [
      "Del Newman",
      "Paul Buckmaster",
      "James Newton Howard",
      "George Martin"
    ],
    "correctAnswer": "Del Newman",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Arranger: Del Newman",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21669",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which track on Goodbye Yellow Brick Road was made to sound like a live performance by adding applause and whistles during mixing?",
    "answers": [
      "Grey Seal",
      "Bennie and the Jets",
      "Harmony",
      "Sweet Painted Lady"
    ],
    "correctAnswer": "Bennie and the Jets",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Song: Bennie and the Jets",
      "Mixing",
      "Sound effects",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21670",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which engineer created the synthesiser overture for Funeral for a Friend?",
    "answers": [
      "Ken Scott",
      "Phil Ramone",
      "David Hentschel",
      "Eddie Kramer"
    ],
    "correctAnswer": "David Hentschel",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Funeral for a Friend",
      "Engineer: David Hentschel",
      "Synthesiser",
      "Overtures",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21671",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Goodbye Yellow Brick Road track features tambourine added by Ray Cooper during the London overdubs?",
    "answers": [
      "Sweet Painted Lady",
      "Roy Rogers",
      "Social Disease",
      "All the Girls Love Alice"
    ],
    "correctAnswer": "All the Girls Love Alice",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Song: All the Girls Love Alice",
      "Musician: Ray Cooper",
      "Tambourine",
      "Overdubbing",
      "Source: https://www.eltonjohn.com/stories/goodbyeyellowbrickroad-recording"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21672",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many weeks did Goodbye Yellow Brick Road spend at number one on the Billboard 200?",
    "answers": [
      "8",
      "2",
      "5",
      "12"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Billboard 200",
      "US charts",
      "Number-one albums",
      "Chart duration",
      "Source: https://www.eltonjohn.com/discography/goodbye-yellow-brick-road?l=strip"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21673",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the original Goodbye Yellow Brick Road double album?",
    "answers": [
      "Roy Rogers",
      "Harmony",
      "Social Disease",
      "Sweet Painted Lady"
    ],
    "correctAnswer": "Harmony",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Goodbye Yellow Brick Road",
      "Song: Harmony",
      "Double albums",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/goodbye-yellow-brick-road?l=strip"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21674",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: The Ballad of Danny ___.",
    "answers": [
      "Baker",
      "Brown",
      "Bailey",
      "Boyle"
    ],
    "correctAnswer": "Bailey",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: The Ballad of Danny Bailey",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/goodbye-yellow-brick-road?l=strip"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21675",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which US state was the recording studio that gave Elton John's Caribou its name?",
    "answers": [
      "California",
      "Texas",
      "Tennessee",
      "Colorado"
    ],
    "correctAnswer": "Colorado",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Caribou",
      "Caribou Ranch",
      "Recording studios",
      "Colorado",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21676",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which producer and manager of the band Chicago owned Caribou Ranch recording studio?",
    "answers": [
      "James Guercio",
      "Gus Dudgeon",
      "Phil Spector",
      "Jerry Wexler"
    ],
    "correctAnswer": "James Guercio",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "Caribou Ranch",
      "Studio owners",
      "Related person: James Guercio",
      "Related act: Chicago",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21677",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the original B-side of Don't Let the Sun Go Down on Me?",
    "answers": [
      "Pinky",
      "Sick City",
      "Grimsby",
      "Stinker"
    ],
    "correctAnswer": "Sick City",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Don't Let the Sun Go Down on Me",
      "Song: Sick City",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21678",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Beach Boys member arranged the backing vocals on Elton John's original Don't Let the Sun Go Down on Me?",
    "answers": [
      "Brian Wilson",
      "Mike Love",
      "Bruce Johnston",
      "Al Jardine"
    ],
    "correctAnswer": "Bruce Johnston",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Don't Let the Sun Go Down on Me",
      "Arranger: Bruce Johnston",
      "Related act: The Beach Boys",
      "Backing vocals",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21679",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which soul and funk group supplied horns on Caribou tracks including Stinker and You're So Static?",
    "answers": [
      "Earth, Wind & Fire",
      "Kool & the Gang",
      "The Meters",
      "Tower of Power"
    ],
    "correctAnswer": "Tower of Power",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Caribou",
      "Song: Stinker",
      "Song: You're So Static",
      "Co-subject: Tower of Power",
      "Horn sections",
      "Soul music",
      "Funk",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21680",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Tower of Power musician played organ on Stinker?",
    "answers": [
      "Chester Thompson",
      "Emilio Castillo",
      "Lenny Pickett",
      "Rocco Prestia"
    ],
    "correctAnswer": "Chester Thompson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Stinker",
      "Guest musician: Chester Thompson",
      "Related act: Tower of Power",
      "Organ",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21681",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Caribou track was deliberately written with nonsense lyrics by Bernie Taupin?",
    "answers": [
      "Grimsby",
      "Solar Prestige a Gammon",
      "Pinky",
      "Stinker"
    ],
    "correctAnswer": "Solar Prestige a Gammon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Caribou",
      "Song: Solar Prestige a Gammon",
      "Songwriter: Bernie Taupin",
      "Lyric themes",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21682",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which fishing town in Lincolnshire is celebrated in a song on Caribou?",
    "answers": [
      "Boston",
      "Skegness",
      "Grimsby",
      "Mablethorpe"
    ],
    "correctAnswer": "Grimsby",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Caribou",
      "Song: Grimsby",
      "Lincolnshire",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21683",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Caribou session recording was eventually issued as the B-side of Someone Saved My Life Tonight?",
    "answers": [
      "Pinky",
      "Ticking",
      "Grimsby",
      "House of Cards"
    ],
    "correctAnswer": "House of Cards",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Album: Caribou",
      "Song: Someone Saved My Life Tonight",
      "Song: House of Cards",
      "Archive recordings",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21684",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the original B-side of The Bitch Is Back?",
    "answers": [
      "Cold Highway",
      "Grimsby",
      "Sick City",
      "Pinky"
    ],
    "correctAnswer": "Cold Highway",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: The Bitch Is Back",
      "Song: Cold Highway",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21685",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of the original 1974 Don't Let the Sun Go Down on Me?",
    "answers": [
      "1",
      "16",
      "2",
      "8"
    ],
    "correctAnswer": "16",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1974",
      "1970s",
      "Song: Don't Let the Sun Go Down on Me",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/caribou-inside-the-studio-and-on-the-charts%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21686",
    "category": "Music",
    "topic": "Elton John",
    "question": "On which ocean liner did Elton John compose the music for (Gotta Get A) Meal Ticket in July 1974?",
    "answers": [
      "Queen Elizabeth 2",
      "SS United States",
      "SS France",
      "RMS Queen Mary"
    ],
    "correctAnswer": "SS France",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1974",
      "1970s",
      "Song: (Gotta Get A) Meal Ticket",
      "SS France",
      "Songwriting locations",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21687",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1975 Elton John album originally came with booklets entitled Lyrics and Scraps?",
    "answers": [
      "Rock of the Westies",
      "Caribou",
      "Blue Moves",
      "Captain Fantastic and the Brown Dirt Cowboy"
    ],
    "correctAnswer": "Captain Fantastic and the Brown Dirt Cowboy",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1975",
      "1970s",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Album packaging",
      "Booklets",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21688",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did Captain Fantastic and the Brown Dirt Cowboy reach on the original UK albums chart?",
    "answers": [
      "2",
      "1",
      "5",
      "10"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21689",
    "category": "Music",
    "topic": "Elton John",
    "question": "What UK singles chart position did Someone Saved My Life Tonight reach in 1975?",
    "answers": [
      "4",
      "22",
      "1",
      "16"
    ],
    "correctAnswer": "22",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1975",
      "1970s",
      "Song: Someone Saved My Life Tonight",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio",
      "Source: https://www.officialcharts.com/songs/elton-john-someone-saved-my-life-tonight/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21690",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London stadium hosted Elton John's full performance of Captain Fantastic and the Brown Dirt Cowboy in June 1975?",
    "answers": [
      "White Hart Lane",
      "Highbury",
      "Wembley Stadium",
      "Stamford Bridge"
    ],
    "correctAnswer": "Wembley Stadium",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1975",
      "1970s",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Venue: Wembley Stadium",
      "London",
      "Concerts",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21691",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played bass in Elton John's new band on Rock of the Westies?",
    "answers": [
      "Dee Murray",
      "Herbie Flowers",
      "John Deacon",
      "Kenny Passarelli"
    ],
    "correctAnswer": "Kenny Passarelli",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Rock of the Westies",
      "Musician: Kenny Passarelli",
      "Bass guitar",
      "Line-up changes",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21692",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played drums on Rock of the Westies?",
    "answers": [
      "Roger Pope",
      "Nigel Olsson",
      "Ray Cooper",
      "Jeff Porcaro"
    ],
    "correctAnswer": "Roger Pope",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Rock of the Westies",
      "Drums",
      "Musician: Roger Pope",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21693",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which future film composer played keyboards on Rock of the Westies?",
    "answers": [
      "Hans Zimmer",
      "James Newton Howard",
      "Danny Elfman",
      "Alan Silvestri"
    ],
    "correctAnswer": "James Newton Howard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Rock of the Westies",
      "Keyboards",
      "Musician: James Newton Howard",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21694",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which vocal group contributed backing vocals to the opening medley on Rock of the Westies?",
    "answers": [
      "The Pointer Sisters",
      "The Three Degrees",
      "Labelle",
      "The Supremes"
    ],
    "correctAnswer": "Labelle",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Rock of the Westies",
      "Backing vocals",
      "Guest act: Labelle",
      "Medleys",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21695",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which British comic featured the character who inspired Elton John's Dan Dare (Pilot of the Future)?",
    "answers": [
      "The Beano",
      "The Dandy",
      "Bunty",
      "Eagle"
    ],
    "correctAnswer": "Eagle",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Recording credits",
      "Song: Dan Dare (Pilot of the Future)",
      "Song inspiration",
      "Comic: Eagle",
      "Character: Dan Dare",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21696",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who shares a songwriting credit with Elton John and Bernie Taupin on Grow Some Funk of Your Own?",
    "answers": [
      "Davey Johnstone",
      "Caleb Quaye",
      "Kenny Passarelli",
      "Ray Cooper"
    ],
    "correctAnswer": "Davey Johnstone",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Grow Some Funk of Your Own",
      "Songwriter: Bernie Taupin",
      "Songwriter: Davey Johnstone",
      "Joint songwriting",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21697",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Neil Sedaka hit, featuring Elton John's uncredited vocals, was replaced at US number one by Island Girl?",
    "answers": [
      "Laughter in the Rain",
      "Bad Blood",
      "The Immigrant",
      "Breaking Up Is Hard to Do"
    ],
    "correctAnswer": "Bad Blood",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Song: Island Girl",
      "Related song: Bad Blood",
      "Co-subject: Neil Sedaka",
      "US charts",
      "Number-one singles",
      "Uncredited vocals",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21698",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who wrote Sugar on the Floor, which Elton John recorded for the B-side of Island Girl?",
    "answers": [
      "Lesley Duncan",
      "Carole King",
      "Kiki Dee",
      "Linda Ronstadt"
    ],
    "correctAnswer": "Kiki Dee",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Sugar on the Floor",
      "Song: Island Girl",
      "Songwriter: Kiki Dee",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21699",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Los Angeles studio were the final lead and backing vocals for Rock of the Westies recorded?",
    "answers": [
      "Capitol Studios",
      "Sound City",
      "United Western Recorders",
      "Sunset Sound"
    ],
    "correctAnswer": "Sunset Sound",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Rock of the Westies",
      "Sunset Sound",
      "Los Angeles",
      "Recording studios",
      "Vocal credits",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21700",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK albums chart peak of Rock of the Westies?",
    "answers": [
      "5",
      "1",
      "2",
      "12"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Rock of the Westies",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21701",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which Soho street did Rocket Records have its first offices?",
    "answers": [
      "Wardour Street",
      "Berwick Street",
      "Greek Street",
      "Frith Street"
    ],
    "correctAnswer": "Wardour Street",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Career",
      "UK music",
      "Rocket Records",
      "Wardour Street",
      "Soho",
      "Record label history",
      "Source: https://www.eltonjohn.com/stories/elton-pops-up-in-sohoagain"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21702",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London music venue hosted the first performance billed as Elton John with his own band in April 1968?",
    "answers": [
      "The 100 Club",
      "The Marquee Club",
      "The Roundhouse",
      "The Savoy"
    ],
    "correctAnswer": "The Marquee Club",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Career",
      "UK music",
      "1968",
      "1960s",
      "Venue: The Marquee Club",
      "London",
      "Early concerts",
      "Source: https://www.eltonjohn.com/stories/elton-pops-up-in-sohoagain"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21703",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Soho record shop did Elton John and Bernie Taupin frequent for American imports in their early years?",
    "answers": [
      "Rough Trade",
      "Sister Ray",
      "Musicland Records",
      "Honest Jon's"
    ],
    "correctAnswer": "Musicland Records",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Career",
      "Soho",
      "Musicland Records",
      "Related person: Bernie Taupin",
      "Record shops",
      "Early career",
      "Source: https://www.eltonjohn.com/stories/elton-pops-up-in-sohoagain"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21704",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London pub was the setting for the conversation with Long John Baldry that inspired Someone Saved My Life Tonight?",
    "answers": [
      "The French House",
      "The Coach and Horses",
      "The Ship",
      "Bag O’Nails"
    ],
    "correctAnswer": "Bag O’Nails",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Career",
      "UK music",
      "Song: Someone Saved My Life Tonight",
      "Venue: Bag O'Nails",
      "Related artist: Long John Baldry",
      "Song inspiration",
      "London",
      "Source: https://www.eltonjohn.com/stories/elton-pops-up-in-sohoagain"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21705",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year was Elton John's Rocket Records label launched?",
    "answers": [
      "1973",
      "1969",
      "1976",
      "1980"
    ],
    "correctAnswer": "1973",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Record labels",
      "UK music",
      "1973",
      "1970s",
      "Rocket Records",
      "Record label history",
      "Source: https://www.eltonjohn.com/stories/rocket-man-the-lifetime-of-a-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21706",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1973 Kiki Dee album for Rocket Records did Elton John help produce?",
    "answers": [
      "Perfect Timing",
      "Stay with Me",
      "Loving and Free",
      "Angel Eyes"
    ],
    "correctAnswer": "Loving and Free",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1973",
      "1970s",
      "Co-subject: Kiki Dee",
      "Album: Loving and Free",
      "Rocket Records",
      "Production credits",
      "Source: https://www.eltonjohn.com/stories/the-summer-of-76-dont-go-breaking-my-heart"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21707",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which John Lennon solo single inspired a bet that led to his guest appearance at Elton John's 1974 New York concert?",
    "answers": [
      "Mind Games",
      "Instant Karma!",
      "Jealous Guy",
      "Whatever Gets You Thru the Night"
    ],
    "correctAnswer": "Whatever Gets You Thru the Night",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "1974",
      "1970s",
      "Co-subject: John Lennon",
      "Song: Whatever Gets You Thru the Night",
      "Madison Square Garden",
      "Concert history",
      "Source: https://www.eltonjohn.com/stories/eltons-onstage-collaborations"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21708",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which early Beatles song did John Lennon perform with Elton John at Madison Square Garden in 1974, besides Lucy in the Sky with Diamonds?",
    "answers": [
      "I Saw Her Standing There",
      "Please Please Me",
      "All My Loving",
      "Help!"
    ],
    "correctAnswer": "I Saw Her Standing There",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "1974",
      "1970s",
      "Co-subject: John Lennon",
      "Song: I Saw Her Standing There",
      "Song: Lucy in the Sky with Diamonds",
      "Madison Square Garden",
      "Related act: The Beatles",
      "Source: https://www.eltonjohn.com/stories/eltons-onstage-collaborations"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21709",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which member of the Allman Brothers Band joined Elton John on guitar during a 1973 concert in Athens, Georgia?",
    "answers": [
      "Dickey Betts",
      "Gregg Allman",
      "Butch Trucks",
      "Jaimoe"
    ],
    "correctAnswer": "Gregg Allman",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "1973",
      "1970s",
      "Co-subject: Gregg Allman",
      "Related act: The Allman Brothers Band",
      "Guitar",
      "Athens, Georgia",
      "Source: https://www.eltonjohn.com/stories/eltons-onstage-collaborations"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21710",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer joined Elton John to perform her own composition Love Song at the Royal Festival Hall in May 1974?",
    "answers": [
      "Kiki Dee",
      "Dusty Springfield",
      "Lesley Duncan",
      "Madeline Bell"
    ],
    "correctAnswer": "Lesley Duncan",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "1974",
      "1970s",
      "Co-subject: Lesley Duncan",
      "Song: Love Song",
      "Venue: Royal Festival Hall",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/eltons-onstage-collaborations"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21711",
    "category": "Music",
    "topic": "Elton John",
    "question": "On which American holiday did John Lennon join Elton John on stage at Madison Square Garden in 1974?",
    "answers": [
      "Independence Day",
      "Memorial Day",
      "Labor Day",
      "Thanksgiving"
    ],
    "correctAnswer": "Thanksgiving",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1974",
      "1970s",
      "Co-subject: John Lennon",
      "Madison Square Garden",
      "Thanksgiving",
      "Guest performances",
      "Source: https://www.eltonjohn.com/stories/diamond-moments-1974-north-american-tour"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21712",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song featured an extended duck call solo by percussionist Ray Cooper on the 1974 North American tour?",
    "answers": [
      "Honky Cat",
      "Daniel",
      "Grey Seal",
      "Grimsby"
    ],
    "correctAnswer": "Honky Cat",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1974",
      "1970s",
      "Song: Honky Cat",
      "Live musician: Ray Cooper",
      "Duck call",
      "North American tours",
      "Source: https://www.eltonjohn.com/stories/diamond-moments-1974-north-american-tour"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21713",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song was given a samba-style arrangement during his 1974 North American tour?",
    "answers": [
      "Your Song",
      "Daniel",
      "Bennie and the Jets",
      "Crocodile Rock"
    ],
    "correctAnswer": "Daniel",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1974",
      "1970s",
      "Song: Daniel",
      "Samba",
      "Live arrangements",
      "North American tours",
      "Source: https://www.eltonjohn.com/stories/diamond-moments-1974-north-american-tour"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21714",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London concert venue supplied the British recordings for Elton John's live album Here and There?",
    "answers": [
      "Royal Albert Hall",
      "Hammersmith Odeon",
      "Royal Festival Hall",
      "The London Palladium"
    ],
    "correctAnswer": "Royal Festival Hall",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: Here and There",
      "Venue: Royal Festival Hall",
      "London",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/discography/here-and-there"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21715",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John live album was expanded to include the three songs he performed with John Lennon in 1974?",
    "answers": [
      "17-11-70",
      "Live in Australia",
      "One Night Only",
      "Here and There"
    ],
    "correctAnswer": "Here and There",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "1974",
      "1970s",
      "Album: Here and There",
      "Co-subject: John Lennon",
      "Expanded editions",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/discography/here-and-there"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21716",
    "category": "Music",
    "topic": "Elton John",
    "question": "Under which pseudonym was John Lennon credited on Elton John's recording of Lucy in the Sky with Diamonds?",
    "answers": [
      "Dr. Winston O’Boogie",
      "Johnny Silver",
      "George Harrysong",
      "Percy Thrills Thrillington"
    ],
    "correctAnswer": "Dr. Winston O’Boogie",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Lucy in the Sky with Diamonds",
      "Co-subject: John Lennon",
      "Alias: Dr. Winston O'Boogie",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21717",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which John Lennon composition appeared as the B-side of Elton John's cover of Lucy in the Sky with Diamonds?",
    "answers": [
      "Aisumasen (I'm Sorry)",
      "One Day at a Time",
      "Out the Blue",
      "Intuition"
    ],
    "correctAnswer": "One Day at a Time",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Lucy in the Sky with Diamonds",
      "Song: One Day at a Time",
      "Songwriter: John Lennon",
      "B-sides",
      "Cover versions",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio",
      "Source: https://www.johnlennon.com/music/collaborations/elton-john-lucy-in-the-sky-with-diamonds-one-day-at-a-time/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21718",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the first song for which Elton John composed music for Captain Fantastic and the Brown Dirt Cowboy?",
    "answers": [
      "Bitter Fingers",
      "Tower of Babel",
      "We All Fall in Love Sometimes",
      "Writing"
    ],
    "correctAnswer": "We All Fall in Love Sometimes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Song: We All Fall in Love Sometimes",
      "Songwriting chronology",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21719",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which first songwriting collaboration between Elton John and Bernie Taupin is referenced in Curtains?",
    "answers": [
      "Lady Samantha",
      "It's Me That You Need",
      "Rock and Roll Madonna",
      "Scarecrow"
    ],
    "correctAnswer": "Scarecrow",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Curtains",
      "Song: Scarecrow",
      "Songwriter: Bernie Taupin",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/stories/captain-fantastic-and-the-brown-dirt-cowboy-inside-the-studio"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21720",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Elton John record for the 1970 film The Games?",
    "answers": [
      "From Denver to L.A.",
      "Michelle's Song",
      "Seasons",
      "Friends"
    ],
    "correctAnswer": "From Denver to L.A.",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film",
      "UK music",
      "1970",
      "1970s",
      "Film: The Games",
      "Song: From Denver to L.A.",
      "Film soundtracks",
      "Source: https://www.eltonjohn.com/stories/elton-and-the-movies"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21721",
    "category": "Music",
    "topic": "Elton John",
    "question": "What name appeared in Elton John's vocal credit on the original soundtrack of The Games?",
    "answers": [
      "Reginald John",
      "Elton Johns",
      "Elton Dwight",
      "John Elton"
    ],
    "correctAnswer": "Elton Johns",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film",
      "UK music",
      "Film: The Games",
      "Film soundtracks",
      "Vocal credits",
      "Alias: Elton Johns",
      "Source: https://www.eltonjohn.com/stories/elton-and-the-movies"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21722",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1972 music film featuring T. Rex included an appearance by Elton John?",
    "answers": [
      "That'll Be the Day",
      "Stardust",
      "Born to Boogie",
      "Slade in Flame"
    ],
    "correctAnswer": "Born to Boogie",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film",
      "UK music",
      "1972",
      "1970s",
      "Film: Born to Boogie",
      "Co-subject: T. Rex",
      "Film appearances",
      "Source: https://www.eltonjohn.com/stories/elton-and-the-movies"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21723",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Elton John perform in the film adaptation of Tommy?",
    "answers": [
      "I'm Free",
      "See Me, Feel Me",
      "Sensation",
      "Pinball Wizard"
    ],
    "correctAnswer": "Pinball Wizard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film",
      "UK music",
      "Film: Tommy",
      "Song: Pinball Wizard",
      "Film performances",
      "Musicals",
      "Source: https://www.eltonjohn.com/stories/elton-and-the-movies"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21724",
    "category": "Music",
    "topic": "Elton John",
    "question": "For which former Beatle did Elton John and Bernie Taupin write a song that appeared on Goodnight Vienna in 1974?",
    "answers": [
      "Ringo Starr",
      "George Harrison",
      "Paul McCartney",
      "John Lennon"
    ],
    "correctAnswer": "Ringo Starr",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "1974",
      "1970s",
      "Co-subject: Ringo Starr",
      "Album: Goodnight Vienna",
      "Songwriter: Bernie Taupin",
      "Related act: The Beatles",
      "Source: https://www.eltonjohn.com/stories/caribou-bonus-tracks-and-more"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21725",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which month of 1975 did Elton John play his two famous Dodger Stadium concerts?",
    "answers": [
      "June",
      "October",
      "August",
      "December"
    ],
    "correctAnswer": "October",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Los Angeles",
      "Concert dates",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on%5C",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21726",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country singer was an opening act at Elton John's 1975 Dodger Stadium shows?",
    "answers": [
      "Dolly Parton",
      "Loretta Lynn",
      "Emmylou Harris",
      "Tammy Wynette"
    ],
    "correctAnswer": "Emmylou Harris",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Related artist: Emmylou Harris",
      "Tour support",
      "Country music",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on%5C",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21727",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which band featuring Joe Walsh also appeared on the bill at Elton John's 1975 Dodger Stadium concerts?",
    "answers": [
      "The Eagles",
      "Poco",
      "The Doobie Brothers",
      "James Gang"
    ],
    "correctAnswer": "James Gang",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Related act: James Gang",
      "Related artist: Joe Walsh",
      "Concert bills",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on%5C",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21728",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Elton John perform first at his 1975 Dodger Stadium concerts?",
    "answers": [
      "Your Song",
      "Rocket Man",
      "Island Girl",
      "Honky Cat"
    ],
    "correctAnswer": "Your Song",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Song: Your Song",
      "Opening songs",
      "Setlists",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on%5C"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21729",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which tennis player sang backing vocals on The Bitch Is Back at Elton John's 1975 Dodger Stadium concerts?",
    "answers": [
      "Chris Evert",
      "Billie Jean King",
      "Virginia Wade",
      "Evonne Goolagong"
    ],
    "correctAnswer": "Billie Jean King",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Song: The Bitch Is Back",
      "Guest vocalist: Billie Jean King",
      "Backing vocals",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on%5C"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21730",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which gospel choir joined Elton John during his 1975 Dodger Stadium concerts?",
    "answers": [
      "Edwin Hawkins Singers",
      "Staple Singers",
      "James Cleveland Choir",
      "London Community Gospel Choir"
    ],
    "correctAnswer": "James Cleveland Choir",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Guest act: James Cleveland Choir",
      "Gospel music",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on%5C",
      "Source: https://www.eltonjohn.com/stories/dodger-stadium-1975-game-on"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21731",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which designer created Elton John's glittering version of the Los Angeles Dodgers baseball uniform for his 1975 stadium shows?",
    "answers": [
      "Tommy Nutter",
      "Ossie Clark",
      "Giorgio Armani",
      "Bob Mackie"
    ],
    "correctAnswer": "Bob Mackie",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Costumes",
      "1975",
      "1970s",
      "Venue: Dodger Stadium",
      "Costume designer: Bob Mackie",
      "Baseball uniforms",
      "Stage costumes",
      "Source: https://www.eltonjohn.com/stories/ten-things-you-didnt-know-about-eltons-stage-wear"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21732",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year did Elton John receive his star on the Hollywood Walk of Fame?",
    "answers": [
      "1975",
      "1970",
      "1980",
      "1985"
    ],
    "correctAnswer": "1975",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Honours",
      "UK music",
      "1975",
      "1970s",
      "Hollywood Walk of Fame",
      "Source: https://www.eltonjohn.com/stories/los-angeles-elton-john-week"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21733",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from Rock of the Westies had previously been recorded by Kiki Dee in a slower version?",
    "answers": [
      "Island Girl",
      "Hard Luck Story",
      "Street Kids",
      "Feed Me"
    ],
    "correctAnswer": "Hard Luck Story",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Rock of the Westies",
      "Song: Hard Luck Story",
      "Related artist: Kiki Dee",
      "Alternate recordings",
      "Source: https://www.eltonjohn.com/stories/rock-of-the-westies-in-the-studio-and-on-the-charts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21734",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John studio album was the first released on his own Rocket Records label?",
    "answers": [
      "Blue Moves",
      "Caribou",
      "Rock of the Westies",
      "A Single Man"
    ],
    "correctAnswer": "Blue Moves",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Blue Moves",
      "Rocket Records",
      "Release history",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21735",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did Blue Moves reach on both the UK albums chart and the US Billboard 200?",
    "answers": [
      "1",
      "3",
      "5",
      "8"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Blue Moves",
      "UK Albums Chart",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21736",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the first single taken from Blue Moves?",
    "answers": [
      "Crazy Water",
      "Chameleon",
      "Sorry Seems to Be the Hardest Word",
      "Bite Your Lip (Get Up and Dance)"
    ],
    "correctAnswer": "Sorry Seems to Be the Hardest Word",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Blue Moves",
      "Song: Sorry Seems to Be the Hardest Word",
      "Lead singles",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21737",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Blue Moves instrumental appears just before the album's final track?",
    "answers": [
      "Your Starter For…",
      "Out of the Blue",
      "Reverie",
      "Theme from a Non-Existent TV Series"
    ],
    "correctAnswer": "Theme from a Non-Existent TV Series",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Blue Moves",
      "Song: Theme from a Non-Existent TV Series",
      "Instrumentals",
      "Track listings",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21738",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Cage the ___.",
    "answers": [
      "Songbird",
      "Sparrow",
      "Blackbird",
      "Nightingale"
    ],
    "correctAnswer": "Songbird",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Song: Cage the Songbird",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21739",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which Canadian city did Elton John record the basic tracks for Blue Moves?",
    "answers": [
      "Vancouver",
      "Toronto",
      "Montreal",
      "Ottawa"
    ],
    "correctAnswer": "Toronto",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Blue Moves",
      "Toronto",
      "Canada",
      "Recording locations",
      "Source: https://www.eltonjohn.com/stories/blue-moves-celebrates-an-anniversary",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21740",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which guitarist composed the opening instrumental Your Starter For… on Blue Moves?",
    "answers": [
      "Davey Johnstone",
      "Eric Clapton",
      "Caleb Quaye",
      "Mick Ronson"
    ],
    "correctAnswer": "Caleb Quaye",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Blue Moves",
      "Song: Your Starter For…",
      "Composer: Caleb Quaye",
      "Instrumentals",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/stories/blue-moves-celebrates-an-anniversary",
      "Source: https://www.qobuz.com/au-en/album/blue-moves-elton-john/0073145324672"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21741",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which pair of jazz musicians prepared horn parts for Blue Moves while visiting Elton's Toronto hotel?",
    "answers": [
      "The Blues Brothers",
      "The Everly Brothers",
      "The Walker Brothers",
      "The Brecker Brothers"
    ],
    "correctAnswer": "The Brecker Brothers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Blue Moves",
      "Guest act: The Brecker Brothers",
      "Jazz",
      "Horn arrangements",
      "Toronto",
      "Source: https://www.eltonjohn.com/stories/blue-moves-celebrates-an-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21742",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Blue Moves track developed from an instrumental studio jam by Elton's band?",
    "answers": [
      "Out of the Blue",
      "Tonight",
      "Crazy Water",
      "Idol"
    ],
    "correctAnswer": "Out of the Blue",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Blue Moves",
      "Song: Out of the Blue",
      "Studio jams",
      "Instrumentals",
      "Source: https://www.eltonjohn.com/stories/blue-moves-celebrates-an-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21743",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which bassist played alongside Elton on the original basic recording of Sorry Seems to Be the Hardest Word?",
    "answers": [
      "Dee Murray",
      "Kenny Passarelli",
      "John Deacon",
      "Herbie Flowers"
    ],
    "correctAnswer": "Kenny Passarelli",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Sorry Seems to Be the Hardest Word",
      "Musician: Kenny Passarelli",
      "Bass guitar",
      "Source: https://www.eltonjohn.com/stories/blue-moves-celebrates-an-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21744",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many weeks did the original Don't Go Breaking My Heart spend at number one in the UK?",
    "answers": [
      "2",
      "4",
      "6",
      "9"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "Song: Don't Go Breaking My Heart",
      "UK Singles Chart",
      "Number-one singles",
      "Chart duration",
      "Source: https://www.eltonjohn.com/stories/dgbmh-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21745",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrument did Elton play on the original recording of Don't Go Breaking My Heart while James Newton Howard played acoustic piano?",
    "answers": [
      "Organ",
      "Harpsichord",
      "Accordion",
      "Electric piano"
    ],
    "correctAnswer": "Electric piano",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "Song: Don't Go Breaking My Heart",
      "Musician: James Newton Howard",
      "Electric piano",
      "Acoustic piano",
      "Source: https://www.eltonjohn.com/stories/dgbmh-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21746",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which Ivor Novello category did Don't Go Breaking My Heart win in 1977?",
    "answers": [
      "Best Pop Song",
      "Best Film Score",
      "Best Contemporary Song",
      "Best Instrumental"
    ],
    "correctAnswer": "Best Pop Song",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "1977",
      "1970s",
      "Song: Don't Go Breaking My Heart",
      "Ivor Novello Awards",
      "Best Pop Song",
      "Source: https://www.eltonjohn.com/stories/dgbmh-anniversary",
      "Source: https://ivorsacademy.com/nominee/dont-go-breaking-my-heart/",
      "Source: https://www.worldradiohistory.com/Archive-All-Music/Record-World/70s/77/Record-World-1977-05-28.pdf#page=72"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21747",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which animated Disney character performed Don't Go Breaking My Heart with Elton in a 1988 television special?",
    "answers": [
      "Daisy Duck",
      "Minnie Mouse",
      "Snow White",
      "Cinderella"
    ],
    "correctAnswer": "Minnie Mouse",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Singles",
      "1988",
      "1980s",
      "Song: Don't Go Breaking My Heart",
      "Character: Minnie Mouse",
      "Disney",
      "Television specials",
      "Source: https://www.eltonjohn.com/stories/dgbmh-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21748",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which pen name did Bernie Taupin use for the original Don't Go Breaking My Heart songwriting credit?",
    "answers": [
      "Ann Orson",
      "Johnny Silver",
      "Carte Blanche",
      "Winston O’Boogie"
    ],
    "correctAnswer": "Carte Blanche",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Songwriting",
      "UK music",
      "Song: Don't Go Breaking My Heart",
      "Songwriter: Bernie Taupin",
      "Alias: Carte Blanche",
      "Songwriting credits",
      "Source: https://www.eltonjohn.com/stories/dont-go-breaking-my-heart-turns-50"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21749",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1978 Elton John studio album marked his first full album without any Bernie Taupin co-written songs?",
    "answers": [
      "Blue Moves",
      "Victim of Love",
      "21 at 33",
      "A Single Man"
    ],
    "correctAnswer": "A Single Man",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1978",
      "1970s",
      "Album: A Single Man",
      "Songwriter: Bernie Taupin",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21750",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who was Elton John's principal new lyricist on A Single Man?",
    "answers": [
      "Gary Osborne",
      "Tim Rice",
      "Tom Robinson",
      "Judie Tzuke"
    ],
    "correctAnswer": "Gary Osborne",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: A Single Man",
      "Lyricist: Gary Osborne",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21751",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who co-produced A Single Man with Elton John?",
    "answers": [
      "Gus Dudgeon",
      "Clive Franks",
      "Pete Bellotte",
      "Chris Thomas"
    ],
    "correctAnswer": "Clive Franks",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: A Single Man",
      "Producer: Clive Franks",
      "Co-production",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21752",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Cookham recording studio was A Single Man recorded?",
    "answers": [
      "The Manor",
      "Trident",
      "The Mill",
      "The Town House"
    ],
    "correctAnswer": "The Mill",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: A Single Man",
      "The Mill",
      "Cookham",
      "Recording studios",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21753",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK albums chart peak of A Single Man?",
    "answers": [
      "1",
      "3",
      "15",
      "8"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: A Single Man",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21754",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which short instrumental immediately precedes Song for Guy on A Single Man?",
    "answers": [
      "Reverie",
      "Madness",
      "Georgia",
      "Shooting Star"
    ],
    "correctAnswer": "Reverie",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: A Single Man",
      "Song: Reverie",
      "Song: Song for Guy",
      "Instrumentals",
      "Track listings",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21755",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song closes the original A Single Man album?",
    "answers": [
      "Part-Time Love",
      "Song for Guy",
      "Shine on Through",
      "Big Dipper"
    ],
    "correctAnswer": "Song for Guy",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: A Single Man",
      "Song: Song for Guy",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21756",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of Part-Time Love in 1978?",
    "answers": [
      "4",
      "8",
      "15",
      "25"
    ],
    "correctAnswer": "15",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1978",
      "1970s",
      "Song: Part-Time Love",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.officialcharts.com/songs/elton-john-part-time-love/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21757",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did Song for Guy reach on the UK singles chart in 1979?",
    "answers": [
      "1",
      "8",
      "15",
      "4"
    ],
    "correctAnswer": "4",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1979",
      "1970s",
      "Song: Song for Guy",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.officialcharts.com/songs/elton-john-song-for-guy/",
      "Source: https://www.eltonjohn.com/discography/a-single-man"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21758",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which US city did Elton John record his 1977 sessions with producer Thom Bell?",
    "answers": [
      "Seattle",
      "Philadelphia",
      "Detroit",
      "Memphis"
    ],
    "correctAnswer": "Seattle",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "1977",
      "1970s",
      "Release: The Thom Bell Sessions",
      "Producer: Thom Bell",
      "Seattle",
      "Recording locations",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21759",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which entertainer owned Kaye-Smith Studios at the time Elton John recorded there with Thom Bell?",
    "answers": [
      "Bob Hope",
      "Danny Kaye",
      "Dean Martin",
      "Frank Sinatra"
    ],
    "correctAnswer": "Danny Kaye",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Rare recordings",
      "Release: The Thom Bell Sessions",
      "Producer: Thom Bell",
      "Kaye-Smith Studios",
      "Studio owners",
      "Related person: Danny Kaye",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21760",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which rock band later bought the recording facility used for Elton John's 1977 Thom Bell sessions?",
    "answers": [
      "Fleetwood Mac",
      "Journey",
      "Heart",
      "Boston"
    ],
    "correctAnswer": "Heart",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Rare recordings",
      "1977",
      "1970s",
      "Release: The Thom Bell Sessions",
      "Kaye-Smith Studios",
      "Studio ownership",
      "Related act: Heart",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21761",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John single from the Thom Bell Sessions reached number nine on the Billboard Hot 100 in 1979?",
    "answers": [
      "Are You Ready for Love",
      "Three Way Love Affair",
      "Shine on Through",
      "Mama Can't Buy You Love"
    ],
    "correctAnswer": "Mama Can't Buy You Love",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "1979",
      "1970s",
      "Release: The Thom Bell Sessions",
      "Song: Mama Can't Buy You Love",
      "Billboard Hot 100",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21762",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year were all six of Elton John's 1977 Thom Bell recordings first issued together?",
    "answers": [
      "1989",
      "1977",
      "1979",
      "2003"
    ],
    "correctAnswer": "1989",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "1989",
      "1977",
      "1980s",
      "1970s",
      "Release: The Thom Bell Sessions",
      "Archive releases",
      "Complete recordings",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21763",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the first collaboration between Elton John and Gary Osborne?",
    "answers": [
      "Part-Time Love",
      "Shine on Through",
      "Little Jeannie",
      "Blue Eyes"
    ],
    "correctAnswer": "Shine on Through",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Song: Shine on Through",
      "Lyricist: Gary Osborne",
      "First collaborations",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21764",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which soul group provided John Edwards and Bobby Smith as vocal contributors to the original Thom Bell mix of Are You Ready for Love?",
    "answers": [
      "The Stylistics",
      "The Delfonics",
      "The Spinners",
      "The O'Jays"
    ],
    "correctAnswer": "The Spinners",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Song: Are You Ready for Love",
      "Producer: Thom Bell",
      "Guest act: The Spinners",
      "Guest vocalist: John Edwards",
      "Guest vocalist: Bobby Smith",
      "Soul music",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21765",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which record label issued the 2003 UK number one re-release of Are You Ready for Love?",
    "answers": [
      "Rocket Records",
      "Chrysalis",
      "Motown",
      "Southern Fried Records"
    ],
    "correctAnswer": "Southern Fried Records",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "2003",
      "2000s",
      "Song: Are You Ready for Love",
      "Southern Fried Records",
      "UK Singles Chart",
      "Number-one singles",
      "Reissues",
      "Source: https://www.eltonjohn.com/stories/the-complete-thom-bell-sessions"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21766",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's disco album Victim of Love?",
    "answers": [
      "Pete Bellotte",
      "Giorgio Moroder",
      "Gus Dudgeon",
      "Thom Bell"
    ],
    "correctAnswer": "Pete Bellotte",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Victim of Love",
      "Producer: Pete Bellotte",
      "Disco",
      "Source: https://www.eltonjohn.com/discography/victim-of-love"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21767",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Chuck Berry song did Elton John cover as the opening track on Victim of Love?",
    "answers": [
      "Roll Over Beethoven",
      "Johnny B. Goode",
      "Maybellene",
      "Sweet Little Sixteen"
    ],
    "correctAnswer": "Johnny B. Goode",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Victim of Love",
      "Song: Johnny B. Goode",
      "Songwriter: Chuck Berry",
      "Cover versions",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/victim-of-love"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21768",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which musician arranged Elton John's 1979 album Victim of Love?",
    "answers": [
      "Paul Buckmaster",
      "Del Newman",
      "Thor Baldursson",
      "James Newton Howard"
    ],
    "correctAnswer": "Thor Baldursson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1979",
      "1970s",
      "Album: Victim of Love",
      "Arranger: Thor Baldursson",
      "Source: https://www.eltonjohn.com/discography/victim-of-love"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21769",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which German city were sessions for Victim of Love held at Musicland Studios?",
    "answers": [
      "Berlin",
      "Hamburg",
      "Frankfurt",
      "Munich"
    ],
    "correctAnswer": "Munich",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Victim of Love",
      "Musicland Studios",
      "Munich",
      "Germany",
      "Recording studios",
      "Source: https://www.eltonjohn.com/discography/victim-of-love"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21770",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title from Victim of Love: Warm Love in a Cold ___.",
    "answers": [
      "World",
      "Night",
      "City",
      "Room"
    ],
    "correctAnswer": "World",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Victim of Love",
      "Song: Warm Love in a Cold World",
      "Song titles",
      "Missing words",
      "Source: https://www.eltonjohn.com/discography/victim-of-love"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21771",
    "category": "Music",
    "topic": "Elton John",
    "question": "On which 1979 studio album did Elton John neither write songs nor play instruments?",
    "answers": [
      "A Single Man",
      "Victim of Love",
      "Blue Moves",
      "21 at 33"
    ],
    "correctAnswer": "Victim of Love",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1979",
      "1970s",
      "Album: Victim of Love",
      "Vocal performances",
      "Recording personnel",
      "Source: https://storede.eltonjohn.com/en/products/elton-john-victim-of-love",
      "Source: https://store.eltonjohn.com/products/victim-of-love-vinyl-lp"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21772",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which north London theatre hosted Elton John and Ray Cooper's first two-man concert residency in 1977?",
    "answers": [
      "London Palladium",
      "Dominion Theatre",
      "Rainbow Theatre",
      "Royal Albert Hall"
    ],
    "correctAnswer": "Rainbow Theatre",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1977",
      "1970s",
      "Co-subject: Ray Cooper",
      "Venue: Rainbow Theatre",
      "London",
      "Concert residencies",
      "Source: https://www.eltonjohn.com/stories/rainbow-rocks-record-store-day-2025",
      "Source: https://www.eltonjohn.com/the-band/ray-cooper"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21773",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many consecutive shows did Elton John and Ray Cooper perform at the Rainbow Theatre in May 1977?",
    "answers": [
      "3",
      "10",
      "14",
      "6"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1977",
      "1970s",
      "Co-subject: Ray Cooper",
      "Venue: Rainbow Theatre",
      "Concert residencies",
      "Show counts",
      "Source: https://www.eltonjohn.com/stories/rainbow-rocks-record-store-day-2025"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21774",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year was Live from the Rainbow Theatre with Ray Cooper issued for Record Store Day?",
    "answers": [
      "2025",
      "2017",
      "2020",
      "2023"
    ],
    "correctAnswer": "2025",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2025",
      "2020s",
      "Album: Live from the Rainbow Theatre with Ray Cooper",
      "Co-subject: Ray Cooper",
      "Record Store Day",
      "Archive releases",
      "Source: https://www.eltonjohn.com/stories/rainbow-rocks-record-store-day-2025"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21775",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two Soviet cities hosted Elton John and Ray Cooper's 1979 concert tour?",
    "answers": [
      "Kiev and Moscow",
      "Leningrad and Moscow",
      "Minsk and Odessa",
      "Leningrad and Riga"
    ],
    "correctAnswer": "Leningrad and Moscow",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1979",
      "1970s",
      "Co-subject: Ray Cooper",
      "Soviet tours",
      "Leningrad",
      "Moscow",
      "Source: https://www.eltonjohn.com/stories/eltons-1979-tour-of-the-ussr-a-look-back-update"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21776",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many concerts did Elton John and Ray Cooper perform in the Soviet Union in 1979?",
    "answers": [
      "2",
      "4",
      "8",
      "12"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1979",
      "1970s",
      "Co-subject: Ray Cooper",
      "Soviet tours",
      "Show counts",
      "Source: https://www.eltonjohn.com/stories/eltons-1979-tour-of-the-ussr-a-look-back-update"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21777",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Beatles song did Soviet authorities reportedly forbid Elton John to perform during his 1979 tour?",
    "answers": [
      "Get Back",
      "Help!",
      "Yesterday",
      "Back in the U.S.S.R."
    ],
    "correctAnswer": "Back in the U.S.S.R.",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "1979",
      "1970s",
      "Song: Back in the U.S.S.R.",
      "Related act: The Beatles",
      "Soviet tours",
      "Censorship",
      "Source: https://www.eltonjohn.com/stories/eltons-1979-tour-of-the-ussr-a-look-back-update"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21778",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the title of the documentary about Elton John's 1979 Soviet tour?",
    "answers": [
      "To Russia with Elton",
      "Elton in the East",
      "Across the Iron Curtain",
      "A Single Man Abroad"
    ],
    "correctAnswer": "To Russia with Elton",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1979",
      "1970s",
      "Film: To Russia with Elton",
      "Tour documentaries",
      "Soviet tours",
      "Source: https://www.eltonjohn.com/stories/eltons-1979-tour-of-the-ussr-a-look-back-update"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21779",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Moscow venue supplied the recording later released as Live from Moscow 1979?",
    "answers": [
      "Bolshoi Theatre",
      "Rossiya Hall",
      "Kremlin Palace",
      "Tchaikovsky Concert Hall"
    ],
    "correctAnswer": "Rossiya Hall",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1979",
      "1970s",
      "Album: Live from Moscow 1979",
      "Venue: Rossiya Hall",
      "Moscow",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/stories/eltons-1979-tour-of-the-ussr-a-look-back-update",
      "Source: https://www.eltonjohn.com/stories/live-in-moscow-1979-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21780",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which BBC Radio 1 presenter introduced Elton John's live Moscow broadcast in May 1979?",
    "answers": [
      "John Peel",
      "Tony Blackburn",
      "Andy Peebles",
      "Simon Bates"
    ],
    "correctAnswer": "Andy Peebles",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "1979",
      "1970s",
      "Moscow",
      "BBC Radio 1",
      "Radio presenter: Andy Peebles",
      "Live broadcasts",
      "Source: https://www.eltonjohn.com/stories/eltons-1979-tour-of-the-ussr-a-look-back-update",
      "Source: https://www.eltonjohn.com/stories/live-in-moscow-1979-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21781",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Soviet state record label issued Elton John's A Single Man album following his 1979 tour?",
    "answers": [
      "Supraphon",
      "Amiga",
      "Hungaroton",
      "Melodiya"
    ],
    "correctAnswer": "Melodiya",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Record labels",
      "UK music",
      "1979",
      "1970s",
      "Album: A Single Man",
      "Melodiya",
      "Soviet releases",
      "Source: https://www.eltonjohn.com/stories/live-in-moscow-1979-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21782",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1980 Elton John studio album was his first to include recordings made in France since Goodbye Yellow Brick Road?",
    "answers": [
      "21 at 33",
      "The Fox",
      "Jump Up!",
      "A Single Man"
    ],
    "correctAnswer": "21 at 33",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1980",
      "1980s",
      "Album: 21 at 33",
      "Album: Goodbye Yellow Brick Road",
      "France",
      "Recording locations",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21783",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer-songwriter, known for Stay with Me Till Dawn, received a songwriting credit on 21 at 33?",
    "answers": [
      "Kiki Dee",
      "Judie Tzuke",
      "Kate Bush",
      "Hazel O'Connor"
    ],
    "correctAnswer": "Judie Tzuke",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: 21 at 33",
      "Songwriter: Judie Tzuke",
      "Related song: Stay with Me Till Dawn",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21784",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who supplied the orchestral arrangements on 21 at 33?",
    "answers": [
      "Paul Buckmaster",
      "Del Newman",
      "David Foster",
      "George Martin"
    ],
    "correctAnswer": "David Foster",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: 21 at 33",
      "Arranger: David Foster",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21785",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who co-produced 21 at 33 with Elton John?",
    "answers": [
      "Chris Thomas",
      "Gus Dudgeon",
      "Thom Bell",
      "Clive Franks"
    ],
    "correctAnswer": "Clive Franks",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: 21 at 33",
      "Producer: Clive Franks",
      "Co-production",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21786",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Beach Boys member contributed vocal arrangements to 21 at 33?",
    "answers": [
      "Bruce Johnston",
      "Mike Love",
      "Carl Wilson",
      "Al Jardine"
    ],
    "correctAnswer": "Bruce Johnston",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: 21 at 33",
      "Arranger: Bruce Johnston",
      "Related act: The Beach Boys",
      "Vocal arrangements",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21787",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens the original 21 at 33 album?",
    "answers": [
      "Dear God",
      "Chasing the Crown",
      "Little Jeannie",
      "Take Me Back"
    ],
    "correctAnswer": "Chasing the Crown",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: 21 at 33",
      "Song: Chasing the Crown",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21788",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was Little Jeannie's original peak on the US Billboard Hot 100?",
    "answers": [
      "1",
      "8",
      "3",
      "15"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Song: Little Jeannie",
      "Billboard Hot 100",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21789",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John album includes the track Two Rooms at the End of the World?",
    "answers": [
      "The Fox",
      "Jump Up!",
      "Breaking Hearts",
      "21 at 33"
    ],
    "correctAnswer": "21 at 33",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: 21 at 33",
      "Song: Two Rooms at the End of the World",
      "Album tracks",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21790",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Sartorial ___.",
    "answers": [
      "Eloquence",
      "Elegance",
      "Excellence",
      "Evidence"
    ],
    "correctAnswer": "Eloquence",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Sartorial Eloquence",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/21-at-33"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21791",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John studio album was his first issued by Geffen Records in the United States?",
    "answers": [
      "21 at 33",
      "The Fox",
      "Jump Up!",
      "Too Low for Zero"
    ],
    "correctAnswer": "The Fox",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Fox",
      "Geffen Records",
      "US releases",
      "Record labels",
      "Source: https://www.eltonjohn.com/discography/the-fox%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21792",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which future Hollywood film composer provided orchestral arrangements for The Fox?",
    "answers": [
      "John Williams",
      "Alan Silvestri",
      "James Newton Howard",
      "John Barry"
    ],
    "correctAnswer": "James Newton Howard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Fox",
      "Arranger: James Newton Howard",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/the-fox%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21793",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these tracks appears on Elton John's 1981 album The Fox?",
    "answers": [
      "Chasing the Crown",
      "Spiteful Child",
      "Whipping Boy",
      "Fascist Faces"
    ],
    "correctAnswer": "Fascist Faces",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1981",
      "1980s",
      "Album: The Fox",
      "Song: Fascist Faces",
      "Album tracks",
      "Source: https://www.eltonjohn.com/discography/the-fox%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21794",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Just Like ___.",
    "answers": [
      "Belgium",
      "France",
      "Italy",
      "Spain"
    ],
    "correctAnswer": "Belgium",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Just Like Belgium",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-fox%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21795",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which recording studio near Nice was used for Elton John's album The Fox?",
    "answers": [
      "AIR Studios",
      "Superbear Studios",
      "Caribou Ranch",
      "The Mill"
    ],
    "correctAnswer": "Superbear Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Fox",
      "Superbear Studios",
      "Recording studios",
      "France",
      "Source: https://www.eltonjohn.com/discography/the-fox%60",
      "Source: https://www.redsharknews.com/audio/item/4178-studio-profile-super-bear-studios"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21796",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens the original album The Fox?",
    "answers": [
      "Heart in the Right Place",
      "Nobody Wins",
      "Breaking Down Barriers",
      "Heels of the Wind"
    ],
    "correctAnswer": "Breaking Down Barriers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Fox",
      "Song: Breaking Down Barriers",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/the-fox%60"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21797",
    "category": "Music",
    "topic": "Elton John",
    "question": "On which Caribbean island was much of Elton John's Jump Up! recorded?",
    "answers": [
      "Barbados",
      "Jamaica",
      "Antigua",
      "Montserrat"
    ],
    "correctAnswer": "Montserrat",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Jump Up!",
      "Montserrat",
      "Recording locations",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21798",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which John Lennon tribute appeared on Elton John's Jump Up! album?",
    "answers": [
      "Empty Garden (Hey Hey Johnny)",
      "The Last Song",
      "One More Arrow",
      "Dear John"
    ],
    "correctAnswer": "Empty Garden (Hey Hey Johnny)",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Jump Up!",
      "Song: Empty Garden (Hey Hey Johnny)",
      "Related artist: John Lennon",
      "Tribute songs",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21799",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the original Jump Up! album?",
    "answers": [
      "Princess",
      "All Quiet on the Western Front",
      "Blue Eyes",
      "Ball and Chain"
    ],
    "correctAnswer": "All Quiet on the Western Front",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Jump Up!",
      "Song: All Quiet on the Western Front",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21800",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John single from Jump Up! reached number one on the US Billboard Adult Contemporary chart?",
    "answers": [
      "Princess",
      "Empty Garden (Hey Hey Johnny)",
      "Blue Eyes",
      "Ball and Chain"
    ],
    "correctAnswer": "Blue Eyes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Jump Up!",
      "Song: Blue Eyes",
      "Billboard Adult Contemporary",
      "US charts",
      "Number-one singles",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21801",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK albums chart peak of Jump Up!?",
    "answers": [
      "2",
      "7",
      "25",
      "13"
    ],
    "correctAnswer": "13",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Jump Up!",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/jump-up",
      "Source: https://www.officialcharts.com/albums/elton-john-jump-up/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21802",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: I Am Your ___.",
    "answers": [
      "Robot",
      "Hero",
      "Shadow",
      "Pilot"
    ],
    "correctAnswer": "Robot",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: I Am Your Robot",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21803",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1982 Elton John album includes the song Legal Boys, co-written with Tim Rice?",
    "answers": [
      "The Fox",
      "Jump Up!",
      "Breaking Hearts",
      "Too Low for Zero"
    ],
    "correctAnswer": "Jump Up!",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1982",
      "1980s",
      "Album: Jump Up!",
      "Song: Legal Boys",
      "Songwriter: Tim Rice",
      "Source: https://www.eltonjohn.com/discography/jump-up",
      "Source: https://www.qobuz.com/gb-en/album/jump-up-elton-john/0004400771122"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21804",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's 1983 studio album Too Low for Zero?",
    "answers": [
      "Gus Dudgeon",
      "Clive Franks",
      "Chris Thomas",
      "David Foster"
    ],
    "correctAnswer": "Chris Thomas",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1983",
      "1980s",
      "Album: Too Low for Zero",
      "Producer: Chris Thomas",
      "Recording credits",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21805",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the original ten-track edition of Too Low for Zero?",
    "answers": [
      "Crystal",
      "Saint",
      "Kiss the Bride",
      "One More Arrow"
    ],
    "correctAnswer": "One More Arrow",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Too Low for Zero",
      "Song: One More Arrow",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21806",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of Too Low for Zero?",
    "answers": [
      "7",
      "2",
      "4",
      "12"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Too Low for Zero",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21807",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these Elton John recordings was included as a bonus track on the expanded Too Low for Zero album?",
    "answers": [
      "Chasing the Crown",
      "Dreamboat",
      "Dear John",
      "Restless"
    ],
    "correctAnswer": "Dreamboat",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Too Low for Zero",
      "Song: Dreamboat",
      "Bonus tracks",
      "Expanded editions",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21808",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John studio album opens with Cold as Christmas (In the Middle of the Year)?",
    "answers": [
      "Ice on Fire",
      "Breaking Hearts",
      "Too Low for Zero",
      "The Fox"
    ],
    "correctAnswer": "Too Low for Zero",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Too Low for Zero",
      "Song: Cold as Christmas (In the Middle of the Year)",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21809",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Kiss the ___.",
    "answers": [
      "Girl",
      "Rain",
      "Sky",
      "Bride"
    ],
    "correctAnswer": "Bride",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Kiss the Bride",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21810",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard Hot 100 peak of I Guess That's Why They Call It the Blues?",
    "answers": [
      "4",
      "1",
      "9",
      "15"
    ],
    "correctAnswer": "4",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Song: I Guess That's Why They Call It the Blues",
      "Billboard Hot 100",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/too-low-for-zero"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21811",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played harmonica on Elton John's I Guess That's Why They Call It the Blues?",
    "answers": [
      "Billy Joel",
      "Stevie Wonder",
      "Ray Charles",
      "Paul McCartney"
    ],
    "correctAnswer": "Stevie Wonder",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Song: I Guess That's Why They Call It the Blues",
      "Co-subject: Stevie Wonder",
      "Harmonica",
      "Source: https://www.eltonjohn.com/stories/elton-john-and-stevie-wonder-a-history"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21812",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the intended album title of Breaking Hearts before it was changed just before release?",
    "answers": [
      "Passengers",
      "In Neon",
      "Restless",
      "Burning Buildings"
    ],
    "correctAnswer": "Restless",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Breaking Hearts",
      "Working titles",
      "Restless",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21813",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which Australian city were overdubs recorded for Breaking Hearts?",
    "answers": [
      "Melbourne",
      "Brisbane",
      "Perth",
      "Sydney"
    ],
    "correctAnswer": "Sydney",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Breaking Hearts",
      "Sydney",
      "Overdubbing",
      "Recording locations",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21814",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many of the ten songs on Breaking Hearts were recorded in a single take according to Elton John's official anniversary article?",
    "answers": [
      "6",
      "2",
      "4",
      "9"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Breaking Hearts",
      "Recording techniques",
      "Single-take recordings",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21815",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song from Breaking Hearts reached number five in the UK?",
    "answers": [
      "In Neon",
      "Passengers",
      "Who Wears These Shoes?",
      "Restless"
    ],
    "correctAnswer": "Passengers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "Album: Breaking Hearts",
      "Song: Passengers",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21816",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Motown song, recorded live at Wembley's Empire Pool in 1977, appeared as a B-side during the Breaking Hearts era?",
    "answers": [
      "My Girl",
      "Reach Out I'll Be There",
      "I Heard It Through the Grapevine",
      "Ain't Too Proud to Beg"
    ],
    "correctAnswer": "I Heard It Through the Grapevine",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1977",
      "1970s",
      "Song: I Heard It Through the Grapevine",
      "Venue: Empire Pool, Wembley",
      "Live recordings",
      "B-sides",
      "Motown",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21817",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which jeans brand used Elton John's Sad Songs (Say So Much) in its 1984 US advertising campaign?",
    "answers": [
      "Levi's",
      "Wrangler",
      "Lee",
      "Sasson"
    ],
    "correctAnswer": "Sasson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Advertising",
      "1984",
      "1980s",
      "Song: Sad Songs (Say So Much)",
      "Related brand: Sasson",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21818",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed the music video for Elton John's In Neon?",
    "answers": [
      "Bernie Taupin",
      "Russell Mulcahy",
      "David Mallet",
      "Julien Temple"
    ],
    "correctAnswer": "Bernie Taupin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Music videos",
      "UK music",
      "Song: In Neon",
      "Director: Bernie Taupin",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21819",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country was the source of the recording that inspired Elton John's Passengers?",
    "answers": [
      "Kenya",
      "South Africa",
      "Nigeria",
      "Jamaica"
    ],
    "correctAnswer": "South Africa",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Song inspiration",
      "UK music",
      "Song: Passengers",
      "South Africa",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21820",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song from Breaking Hearts was based on Phineas MkHize's recording Isonto Lezayone?",
    "answers": [
      "In Neon",
      "Restless",
      "Passengers",
      "Burning Buildings"
    ],
    "correctAnswer": "Passengers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Song inspiration",
      "UK music",
      "Album: Breaking Hearts",
      "Song: Passengers",
      "Related song: Isonto Lezayone",
      "Related artist: Phineas MkHize",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21821",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of Breaking Hearts?",
    "answers": [
      "1",
      "7",
      "12",
      "2"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "Album: Breaking Hearts",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21822",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of Who Wears These Shoes?",
    "answers": [
      "50",
      "5",
      "7",
      "16"
    ],
    "correctAnswer": "50",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "Song: Who Wears These Shoes?",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/breaking-down-breaking-hearts",
      "Source: https://www.officialcharts.com/songs/elton-john-who-wears-these-shoes/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21823",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Slow Down Georgie (She's ___).",
    "answers": [
      "Trouble",
      "Poison",
      "Danger",
      "Crazy"
    ],
    "correctAnswer": "Poison",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Slow Down Georgie (She's Poison)",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21824",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Burning ___.",
    "answers": [
      "Bridges",
      "Letters",
      "Buildings",
      "Candles"
    ],
    "correctAnswer": "Buildings",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Burning Buildings",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21825",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which producer returned to work with Elton John on Ice on Fire after last producing one of his studio albums in 1976?",
    "answers": [
      "Gus Dudgeon",
      "Chris Thomas",
      "David Foster",
      "Clive Franks"
    ],
    "correctAnswer": "Gus Dudgeon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Ice on Fire",
      "Producer: Gus Dudgeon",
      "Recording credits",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire",
      "Source: https://www.eltonjohn.com/discography/blue-moves",
      "Source: https://sessiondays.com/2022/06/24/1976-elton-john-blue-moves/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21826",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two songs on Ice on Fire feature vocals by George Michael?",
    "answers": [
      "This Town and Satellite",
      "Nikita and Wrap Her Up",
      "Cry to Heaven and Too Young",
      "Soul Glove and Candy by the Pound"
    ],
    "correctAnswer": "Nikita and Wrap Her Up",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Ice on Fire",
      "Song: Nikita",
      "Song: Wrap Her Up",
      "Co-subject: George Michael",
      "Vocal credits",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire",
      "Source: https://www.eltonjohn.com/stories/in-honour-of-george-michael-1963-2016"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21827",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was Nikita's original peak position on the US Billboard Hot 100?",
    "answers": [
      "1",
      "3",
      "7",
      "12"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Song: Nikita",
      "Billboard Hot 100",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21828",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did Ice on Fire reach on the UK albums chart?",
    "answers": [
      "1",
      "7",
      "14",
      "3"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Ice on Fire",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21829",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the original ten-track edition of Ice on Fire?",
    "answers": [
      "Shoot Down the Moon",
      "Satellite",
      "Wrap Her Up",
      "Candy by the Pound"
    ],
    "correctAnswer": "Shoot Down the Moon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Ice on Fire",
      "Song: Shoot Down the Moon",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21830",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Tell Me What the ___ Say.",
    "answers": [
      "People",
      "Papers",
      "Critics",
      "Neighbours"
    ],
    "correctAnswer": "Papers",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Tell Me What the Papers Say",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21831",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrumental was included as a Gus Dudgeon remix on the expanded Ice on Fire album?",
    "answers": [
      "Reverie",
      "Out of the Blue",
      "The Man Who Never Died",
      "Your Starter For…"
    ],
    "correctAnswer": "The Man Who Never Died",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Ice on Fire",
      "Song: The Man Who Never Died",
      "Instrumentals",
      "Remixes",
      "Producer: Gus Dudgeon",
      "Source: https://www.eltonjohn.com/discography/ice-on-fire",
      "Source: https://www.albumlinernotes.com/EJ_BT_Interview_1990.html"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21832",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John album contains the Cliff Richard duet Slow Rivers?",
    "answers": [
      "Ice on Fire",
      "Reg Strikes Back",
      "Sleeping with the Past",
      "Leather Jackets"
    ],
    "correctAnswer": "Leather Jackets",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Leather Jackets",
      "Song: Slow Rivers",
      "Co-subject: Cliff Richard",
      "Duets",
      "Source: https://www.eltonjohn.com/discography/leather-jackets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21833",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song on Leather Jackets was co-written with Cher?",
    "answers": [
      "Don't Trust That Woman",
      "Gypsy Heart",
      "Memory of Love",
      "Hoop of Fire"
    ],
    "correctAnswer": "Don't Trust That Woman",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Leather Jackets",
      "Song: Don't Trust That Woman",
      "Co-subject: Cher",
      "Joint songwriting",
      "Source: https://www.eltonjohn.com/discography/leather-jackets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21834",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Dutch recording studio did Elton John work on Leather Jackets?",
    "answers": [
      "Puk Studios",
      "Wisseloord Studios",
      "Hansa Studios",
      "Musicland Studios"
    ],
    "correctAnswer": "Wisseloord Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Leather Jackets",
      "Wisseloord Studios",
      "Recording studios",
      "Netherlands",
      "Source: https://www.eltonjohn.com/discography/leather-jackets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21835",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which country did Heartache All Over the World reach number seven in 1986?",
    "answers": [
      "United States",
      "United Kingdom",
      "Australia",
      "Germany"
    ],
    "correctAnswer": "Australia",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1986",
      "1980s",
      "Song: Heartache All Over the World",
      "Australian charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/leather-jackets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21836",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the original Leather Jackets album?",
    "answers": [
      "Paris",
      "Gypsy Heart",
      "Go It Alone",
      "I Fall Apart"
    ],
    "correctAnswer": "I Fall Apart",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Leather Jackets",
      "Song: I Fall Apart",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/leather-jackets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21837",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Hoop of ___.",
    "answers": [
      "Fire",
      "Gold",
      "Steel",
      "Light"
    ],
    "correctAnswer": "Fire",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Hoop of Fire",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/leather-jackets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21838",
    "category": "Music",
    "topic": "Elton John",
    "question": "On which Leather Jackets track did Queen's John Deacon and Roger Taylor play?",
    "answers": [
      "Slow Rivers",
      "Angeline",
      "Gypsy Heart",
      "Paris"
    ],
    "correctAnswer": "Angeline",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Leather Jackets",
      "Song: Angeline",
      "Guest musician: John Deacon",
      "Guest musician: Roger Taylor",
      "Related act: Queen",
      "Source: https://www.universalmusic.it/popular-music/album/leather-jackets_36124150794/",
      "Source: https://www.allmusic.com/album/leather-jackets-mw0000194370"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21839",
    "category": "Music",
    "topic": "Elton John",
    "question": "Under what pseudonym was Elton John credited as Cher's co-writer on Don't Trust That Woman?",
    "answers": [
      "Ann Orson",
      "Carte Blanche",
      "Lady Choc Ice",
      "Dr. Winston O’Boogie"
    ],
    "correctAnswer": "Lady Choc Ice",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Songwriting",
      "UK music",
      "Song: Don't Trust That Woman",
      "Songwriter: Cher",
      "Alias: Lady Choc Ice",
      "Pseudonyms",
      "Source: https://www.allmusic.com/album/leather-jackets-mw0000194370/credits"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21840",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John album released in 1988 was described by him as a comeback record?",
    "answers": [
      "Leather Jackets",
      "Ice on Fire",
      "The One",
      "Reg Strikes Back"
    ],
    "correctAnswer": "Reg Strikes Back",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1988",
      "1980s",
      "Album: Reg Strikes Back",
      "Career",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21841",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which member of The Who played guitar on Elton John's Town of Plenty?",
    "answers": [
      "Pete Townshend",
      "Roger Daltrey",
      "John Entwistle",
      "Keith Moon"
    ],
    "correctAnswer": "Pete Townshend",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Song: Town of Plenty",
      "Guest musician: Pete Townshend",
      "Related act: The Who",
      "Guitar",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21842",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard Hot 100 peak of I Don't Wanna Go On With You Like That?",
    "answers": [
      "1",
      "2",
      "7",
      "16"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Song: I Don't Wanna Go On With You Like That",
      "Billboard Hot 100",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21843",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of Reg Strikes Back?",
    "answers": [
      "2",
      "8",
      "18",
      "30"
    ],
    "correctAnswer": "18",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Reg Strikes Back",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21844",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song on Reg Strikes Back is a sequel to a song from Honky Château?",
    "answers": [
      "Japanese Hands",
      "Heavy Traffic",
      "A Word in Spanish",
      "Mona Lisas and Mad Hatters (Part Two)"
    ],
    "correctAnswer": "Mona Lisas and Mad Hatters (Part Two)",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Reg Strikes Back",
      "Album: Honky Château",
      "Song: Mona Lisas and Mad Hatters (Part Two)",
      "Song sequels",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back",
      "Source: https://www.eltonjohn.com/discography/honky-chateau-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21845",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which actor is named in the title of a song on Reg Strikes Back?",
    "answers": [
      "Marlon Brando",
      "James Dean",
      "Paul Newman",
      "Steve McQueen"
    ],
    "correctAnswer": "Marlon Brando",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Albums",
      "Album: Reg Strikes Back",
      "Song: Goodbye Marlon Brando",
      "Related actor: Marlon Brando",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21846",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which remixer created a version of I Don't Wanna Go On With You Like That included on the expanded Reg Strikes Back?",
    "answers": [
      "Arthur Baker",
      "Shep Pettibone",
      "Paul Oakenfold",
      "David Morales"
    ],
    "correctAnswer": "Shep Pettibone",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Reg Strikes Back",
      "Song: I Don't Wanna Go On With You Like That",
      "Remixer: Shep Pettibone",
      "Remixes",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21847",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which non-album song appears as a bonus track on the expanded Reg Strikes Back?",
    "answers": [
      "Dancing in the End Zone",
      "Love Is a Cannibal",
      "Rope Around a Fool",
      "Dreamboat"
    ],
    "correctAnswer": "Rope Around a Fool",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Reg Strikes Back",
      "Song: Rope Around a Fool",
      "Bonus tracks",
      "Non-album tracks",
      "Source: https://www.eltonjohn.com/discography/reg-strikes-back"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21848",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which auction house sold a large collection of Elton John's costumes and possessions in September 1988?",
    "answers": [
      "Christie's",
      "Bonhams",
      "Phillips",
      "Sotheby's"
    ],
    "correctAnswer": "Sotheby's",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Career",
      "1988",
      "1980s",
      "Auctions",
      "Stage costumes",
      "Sotheby's",
      "Source: https://www.upi.com/Archives/1988/09/06/Rock-star-Elton-John-cleaning-up-his-cluttered-house/3767589521600/",
      "Source: https://www.christies.com/en/lot/lot-4348093",
      "Source: https://www.latimes.com/archives/la-xpm-1988-09-06-mn-1788-story.html"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21849",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which country was Elton John's Sleeping with the Past recorded?",
    "answers": [
      "Denmark",
      "France",
      "Sweden",
      "Germany"
    ],
    "correctAnswer": "Denmark",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Sleeping with the Past",
      "Denmark",
      "Recording locations",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21850",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which other singer had recorded material for Faith at Puk Studios before Elton made Sleeping with the Past there?",
    "answers": [
      "Phil Collins",
      "George Michael",
      "Sting",
      "Bryan Adams"
    ],
    "correctAnswer": "George Michael",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Recording credits",
      "Album: Sleeping with the Past",
      "Puk Studios",
      "Related artist: George Michael",
      "Related album: Faith",
      "Recording studios",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21851",
    "category": "Music",
    "topic": "Elton John",
    "question": "To whom did Elton John dedicate Sleeping with the Past?",
    "answers": [
      "Gus Dudgeon",
      "Ray Cooper",
      "Bernie Taupin",
      "Davey Johnstone"
    ],
    "correctAnswer": "Bernie Taupin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Sleeping with the Past",
      "Songwriter: Bernie Taupin",
      "Album dedications",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21852",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Lee Dorsey hit inspired Durban Deep on Sleeping with the Past?",
    "answers": [
      "Ride Your Pony",
      "Get Out of My Life, Woman",
      "Everything I Do Gonna Be Funky",
      "Working in the Coal Mine"
    ],
    "correctAnswer": "Working in the Coal Mine",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Sleeping with the Past",
      "Song: Durban Deep",
      "Related artist: Lee Dorsey",
      "Related song: Working in the Coal Mine",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21853",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which non-album track backed the original 1989 Healing Hands single?",
    "answers": [
      "Dancing in the End Zone",
      "Love Is a Cannibal",
      "Rope Around a Fool",
      "Dreamboat"
    ],
    "correctAnswer": "Dancing in the End Zone",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1989",
      "1980s",
      "Song: Healing Hands",
      "Song: Dancing in the End Zone",
      "B-sides",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21854",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which non-album track was the B-side of the original 1989 Sacrifice single?",
    "answers": [
      "Dancing in the End Zone",
      "Love Is a Cannibal",
      "Rope Around a Fool",
      "Cold Highway"
    ],
    "correctAnswer": "Love Is a Cannibal",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1989",
      "1980s",
      "Song: Sacrifice",
      "Song: Love Is a Cannibal",
      "B-sides",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21855",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which American vocal group inspired Club at the End of the Street?",
    "answers": [
      "The Four Seasons",
      "The Beach Boys",
      "The Drifters",
      "The Everly Brothers"
    ],
    "correctAnswer": "The Drifters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Club at the End of the Street",
      "Related act: The Drifters",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21856",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from Sleeping with the Past was inspired by Ray Charles, according to Bernie Taupin?",
    "answers": [
      "Blue Avenue",
      "Whispers",
      "Sacrifice",
      "Amazes Me"
    ],
    "correctAnswer": "Amazes Me",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Sleeping with the Past",
      "Song: Amazes Me",
      "Related artist: Ray Charles",
      "Songwriter: Bernie Taupin",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21857",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Sleeping with the Past song did Elton describe as having a musical feel reminiscent of Joni Mitchell?",
    "answers": [
      "Blue Avenue",
      "Durban Deep",
      "Healing Hands",
      "Whispers"
    ],
    "correctAnswer": "Blue Avenue",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Sleeping with the Past",
      "Song: Blue Avenue",
      "Related artist: Joni Mitchell",
      "Musical influences",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21858",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country gave Club at the End of the Street a number one singles chart placing in 1990?",
    "answers": [
      "United Kingdom",
      "Denmark",
      "United States",
      "Australia"
    ],
    "correctAnswer": "Denmark",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "1990",
      "1990s",
      "Song: Club at the End of the Street",
      "Danish charts",
      "Number-one singles",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21859",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many weeks did Sleeping with the Past spend at number one in the UK?",
    "answers": [
      "2",
      "8",
      "5",
      "12"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "Album: Sleeping with the Past",
      "UK Albums Chart",
      "Number-one albums",
      "Chart duration",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-30"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21860",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the name of Elton John's 1986 Australian orchestral concert tour?",
    "answers": [
      "Jump Up! Tour",
      "Breaking Hearts Tour",
      "One Night Only",
      "Tour de Force"
    ],
    "correctAnswer": "Tour de Force",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "1986",
      "1980s",
      "Tour: Tour de Force",
      "Australian tours",
      "Orchestral concerts",
      "Source: https://www.eltonjohn.com/stories/hereandthere-liveinaus-fact",
      "Source: https://www.eltonjohn.com/timelines/1980s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21861",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who conducted the Melbourne Symphony Orchestra on Elton John's 1986 Australian tour?",
    "answers": [
      "James Newton Howard",
      "Paul Buckmaster",
      "John Williams",
      "George Martin"
    ],
    "correctAnswer": "James Newton Howard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "1986",
      "1980s",
      "Tour: Tour de Force",
      "Melbourne Symphony Orchestra",
      "Conductor: James Newton Howard",
      "Australian tours",
      "Source: https://www.eltonjohn.com/stories/hereandthere-liveinaus-fact"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21862",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which venue was Elton John's 1987 Live in Australia album recorded?",
    "answers": [
      "Melbourne Town Hall",
      "Sydney Entertainment Centre",
      "Perth Entertainment Centre",
      "Brisbane Festival Hall"
    ],
    "correctAnswer": "Sydney Entertainment Centre",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "1987",
      "1980s",
      "Album: Live in Australia",
      "Venue: Sydney Entertainment Centre",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/stories/hereandthere-liveinaus-fact"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21863",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many concerts made up Elton John's 1986 Australian orchestral tour?",
    "answers": [
      "12",
      "18",
      "26",
      "40"
    ],
    "correctAnswer": "26",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "1986",
      "1980s",
      "Tour: Tour de Force",
      "Australian tours",
      "Show counts",
      "Source: https://www.eltonjohn.com/stories/hereandthere-liveinaus-fact"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21864",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the first single released from Elton John's Live in Australia album?",
    "answers": [
      "Tiny Dancer",
      "Your Song",
      "The King Must Die",
      "Candle in the Wind"
    ],
    "correctAnswer": "Candle in the Wind",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: Live in Australia",
      "Song: Candle in the Wind",
      "Live singles",
      "Source: https://www.eltonjohn.com/stories/hereandthere-liveinaus-fact"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21865",
    "category": "Music",
    "topic": "Elton John",
    "question": "What did members of the Melbourne Symphony Orchestra hold up during Elton John's performance of Candle in the Wind in Sydney in 1986?",
    "answers": [
      "Lit candles",
      "White roses",
      "Small flags",
      "Handkerchiefs"
    ],
    "correctAnswer": "Lit candles",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "1986",
      "1980s",
      "Song: Candle in the Wind",
      "Melbourne Symphony Orchestra",
      "Sydney",
      "Concert traditions",
      "Source: https://www.eltonjohn.com/stories/hereandthere-liveinaus-fact"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21866",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Scottish comedian introduced Elton John on stage at Live Aid in 1985?",
    "answers": [
      "Stanley Baxter",
      "Billy Connolly",
      "Billy McColl",
      "Rikki Fulton"
    ],
    "correctAnswer": "Billy Connolly",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Concerts",
      "1985",
      "1980s",
      "Live Aid",
      "Related person: Billy Connolly",
      "Concert introductions",
      "Source: https://www.eltonjohn.com/timelines/1980s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21867",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which classical composer did Elton John dress as during his 1986 Australian orchestral concerts?",
    "answers": [
      "Beethoven",
      "Bach",
      "Mozart",
      "Chopin"
    ],
    "correctAnswer": "Mozart",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Concerts",
      "1986",
      "1980s",
      "Tour: Tour de Force",
      "Related composer: Mozart",
      "Stage costumes",
      "Australian tours",
      "Source: https://www.eltonjohn.com/timelines/1980s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21868",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did George Michael sing during Elton John's Live Aid set in 1985, with Elton accompanying him?",
    "answers": [
      "Rocket Man",
      "Nikita",
      "Wrap Her Up",
      "Don't Let the Sun Go Down on Me"
    ],
    "correctAnswer": "Don't Let the Sun Go Down on Me",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1985",
      "1980s",
      "Live Aid",
      "Song: Don't Let the Sun Go Down on Me",
      "Co-subject: George Michael",
      "Source: https://www.radiox.co.uk/features/live-aid-1985-line-up-setlist-headliners-bill/",
      "Source: https://www.eltonjohn.com/stories/in-honour-of-george-michael-1963-2016",
      "Source: https://www.eltonjohn.com/stories/diamond-moments%3A-dont-let-the-sun-go-down-on-me"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21869",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opened Elton John's set at the 1985 Live Aid concert?",
    "answers": [
      "I'm Still Standing",
      "Bennie and the Jets",
      "Rocket Man",
      "Your Song"
    ],
    "correctAnswer": "I'm Still Standing",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "1985",
      "1980s",
      "Live Aid",
      "Song: I'm Still Standing",
      "Opening songs",
      "Setlists",
      "Source: https://www.radiox.co.uk/features/live-aid-1985-line-up-setlist-headliners-bill/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21870",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John box set opens with the Bluesology recording Come Back Baby?",
    "answers": [
      "To Be Continued…",
      "Jewel Box",
      "Rare Masters",
      "Diamonds"
    ],
    "correctAnswer": "To Be Continued…",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Compilations",
      "UK music",
      "Box set: To Be Continued…",
      "Song: Come Back Baby",
      "Related act: Bluesology",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/to-be-continued"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21871",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which producer worked on four recordings made exclusively for Elton John's To Be Continued… box set?",
    "answers": [
      "Greg Penny",
      "Don Was",
      "Chris Thomas",
      "Phil Ramone"
    ],
    "correctAnswer": "Don Was",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Compilations",
      "UK music",
      "Box set: To Be Continued…",
      "Producer: Don Was",
      "Exclusive recordings",
      "Source: https://www.eltonjohn.com/discography/to-be-continued"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21872",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year was the UK edition of To Be Continued… released?",
    "answers": [
      "1989",
      "1993",
      "1991",
      "1995"
    ],
    "correctAnswer": "1991",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Compilations",
      "UK music",
      "1991",
      "1990s",
      "Box set: To Be Continued…",
      "UK releases",
      "Source: https://www.eltonjohn.com/discography/to-be-continued"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21873",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which BBC radio presenter helped revive interest in Sacrifice in 1990?",
    "answers": [
      "Simon Bates",
      "John Peel",
      "Gary Davies",
      "Steve Wright"
    ],
    "correctAnswer": "Steve Wright",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "1990",
      "1990s",
      "Song: Sacrifice",
      "BBC Radio",
      "Radio presenter: Steve Wright",
      "Radio airplay",
      "Source: https://www.eltonjohn.com/stories/diamond-moments-sacrifice"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21874",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which charity benefited from the 1990 double A-side release of Sacrifice and Healing Hands?",
    "answers": [
      "Terrence Higgins Trust",
      "Comic Relief",
      "Band Aid Trust",
      "Children in Need"
    ],
    "correctAnswer": "Terrence Higgins Trust",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Singles",
      "1990",
      "1990s",
      "Song: Sacrifice",
      "Song: Healing Hands",
      "Double A-sides",
      "Charity singles",
      "Terrence Higgins Trust",
      "Source: https://www.eltonjohn.com/stories/diamond-moments-sacrifice"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21875",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1990 Elton John hit won the Ivor Novello Award for Best Song Musically and Lyrically in 1991?",
    "answers": [
      "Club at the End of the Street",
      "Sacrifice",
      "You Gotta Love Someone",
      "Healing Hands"
    ],
    "correctAnswer": "Sacrifice",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "1990",
      "1991",
      "1990s",
      "Song: Sacrifice",
      "Ivor Novello Awards",
      "Best Song Musically and Lyrically",
      "Source: https://www.eltonjohn.com/stories/diamond-moments-sacrifice"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21876",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the working title of Elton John's The Last Song?",
    "answers": [
      "A Final Goodbye",
      "Last Goodbye",
      "Song for ’92",
      "Song for Guy"
    ],
    "correctAnswer": "Song for ’92",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Song titles",
      "UK music",
      "Song: The Last Song",
      "Working titles",
      "Song for ’92",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21877",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Eurythmics-associated percussionist shares a songwriting credit on Runaway Train?",
    "answers": [
      "Ray Cooper",
      "Steve Ferrone",
      "Nigel Olsson",
      "Olle Romo"
    ],
    "correctAnswer": "Olle Romo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Runaway Train",
      "Songwriter: Olle Romo",
      "Related act: Eurythmics",
      "Joint songwriting",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21878",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Paris studio was used for the main recording sessions for The One?",
    "answers": [
      "Studio Guillaume Tell",
      "Studio Davout",
      "Studio Ferber",
      "Studio de la Grande Armée"
    ],
    "correctAnswer": "Studio Guillaume Tell",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The One",
      "Studio Guillaume Tell",
      "Paris",
      "Recording studios",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21879",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who designed the packaging for Elton John's 1992 album The One?",
    "answers": [
      "Giorgio Armani",
      "Gianni Versace",
      "Jean Paul Gaultier",
      "Vivienne Westwood"
    ],
    "correctAnswer": "Gianni Versace",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Album artwork",
      "1992",
      "1990s",
      "Album: The One",
      "Designer: Gianni Versace",
      "Album packaging",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21880",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who photographed Elton for the cover of The One?",
    "answers": [
      "David Bailey",
      "Anton Corbijn",
      "Patrick Demarchelier",
      "Annie Leibovitz"
    ],
    "correctAnswer": "Patrick Demarchelier",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Album artwork",
      "UK music",
      "Album: The One",
      "Photographer: Patrick Demarchelier",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21881",
    "category": "Music",
    "topic": "Elton John",
    "question": "To which friend did Elton dedicate his album The One?",
    "answers": [
      "Dee Murray",
      "Ryan White",
      "Gianni Versace",
      "Vance Buck"
    ],
    "correctAnswer": "Vance Buck",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Album dedications",
      "Album: The One",
      "Related person: Vance Buck",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21882",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from The One was first performed live at a benefit for Dee Murray's family in Nashville?",
    "answers": [
      "The North",
      "The Last Song",
      "Simple Life",
      "Runaway Train"
    ],
    "correctAnswer": "The North",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The One",
      "Song: The North",
      "Related musician: Dee Murray",
      "Benefit concerts",
      "Nashville",
      "Live premieres",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21883",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these outtakes from The One sessions appeared on the title track's CD single?",
    "answers": [
      "Building a Bird",
      "Fat Boys and Ugly Girls",
      "Red",
      "Dreamboat"
    ],
    "correctAnswer": "Fat Boys and Ugly Girls",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The One",
      "Song: Fat Boys and Ugly Girls",
      "CD singles",
      "Outtakes",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21884",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which recording first appeared on the UK edition of To Be Continued… before being included on The One?",
    "answers": [
      "Whitewash County",
      "The North",
      "Understanding Women",
      "Sweat It Out"
    ],
    "correctAnswer": "Understanding Women",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Box set: To Be Continued…",
      "Album: The One",
      "Song: Understanding Women",
      "UK releases",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21885",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrument did Elton himself play for the solo on the studio recording of Runaway Train?",
    "answers": [
      "Harmonica",
      "Electric guitar",
      "Saxophone",
      "Organ"
    ],
    "correctAnswer": "Organ",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Runaway Train",
      "Organ",
      "Instrumental solos",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21886",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which city did Elton's 1992–93 The One Tour begin?",
    "answers": [
      "Oslo",
      "London",
      "Paris",
      "Stockholm"
    ],
    "correctAnswer": "Oslo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Tours",
      "UK music",
      "1992",
      "1990s",
      "Tour: The One Tour",
      "Oslo",
      "Tour opening dates",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21887",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which city did The One Tour finish in June 1993?",
    "answers": [
      "Athens",
      "Istanbul",
      "Rome",
      "Madrid"
    ],
    "correctAnswer": "Istanbul",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Tours",
      "UK music",
      "1993",
      "1990s",
      "Tour: The One Tour",
      "Istanbul",
      "Tour closing dates",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21888",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which charity was supported by Elton's final concert of his seven-night Madison Square Garden run in October 1992?",
    "answers": [
      "Amnesty International",
      "Save the Children",
      "Elizabeth Taylor AIDS Foundation",
      "Oxfam"
    ],
    "correctAnswer": "Elizabeth Taylor AIDS Foundation",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Charity concerts",
      "1992",
      "1990s",
      "Venue: Madison Square Garden",
      "Benefit concerts",
      "Elizabeth Taylor AIDS Foundation",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21889",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which John Lennon song did Lionel Richie perform with Elton at the October 1992 Madison Square Garden benefit?",
    "answers": [
      "Jealous Guy",
      "Mind Games",
      "Woman",
      "Imagine"
    ],
    "correctAnswer": "Imagine",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1992",
      "1990s",
      "Venue: Madison Square Garden",
      "Song: Imagine",
      "Co-subject: Lionel Richie",
      "Songwriter: John Lennon",
      "Benefit concerts",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21890",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which single from The One gave Elton a 24th consecutive year with a US Billboard Hot 100 top 40 hit?",
    "answers": [
      "Simple Life",
      "Runaway Train",
      "The Last Song",
      "The One"
    ],
    "correctAnswer": "Simple Life",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "Album: The One",
      "Song: Simple Life",
      "Billboard Hot 100",
      "US charts",
      "Chart records",
      "Source: https://www.eltonjohn.com/stories/the-one-30-facts-for-30-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21891",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Pink Floyd guitarist played on Elton John's Understanding Women?",
    "answers": [
      "Roger Waters",
      "David Gilmour",
      "Syd Barrett",
      "Snowy White"
    ],
    "correctAnswer": "David Gilmour",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Understanding Women",
      "Guest musician: David Gilmour",
      "Related act: Pink Floyd",
      "Guitar",
      "Source: https://www.eltonjohn.com/discography/the-one"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21892",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did The One reach on the original UK albums chart?",
    "answers": [
      "1",
      "5",
      "2",
      "10"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The One",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-one"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21893",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original US Billboard 200 peak of The One?",
    "answers": [
      "1",
      "3",
      "15",
      "8"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The One",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-one"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21894",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who sang Teardrops with Elton on his 1993 album Duets?",
    "answers": [
      "k.d. lang",
      "Bonnie Raitt",
      "Gladys Knight",
      "Kiki Dee"
    ],
    "correctAnswer": "k.d. lang",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "1993",
      "1990s",
      "Album: Duets",
      "Song: Teardrops",
      "Co-subject: k.d. lang",
      "Duets",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21895",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which hip-hop duo collaborated with Elton on When I Think About Love (I Think About You)?",
    "answers": [
      "Kris Kross",
      "P.M. Dawn",
      "Outkast",
      "Eric B. & Rakim"
    ],
    "correctAnswer": "P.M. Dawn",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: When I Think About Love (I Think About You)",
      "Co-subject: P.M. Dawn",
      "Hip hop",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21896",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which rock and roll pioneer sang The Power with Elton on Duets?",
    "answers": [
      "Chuck Berry",
      "Jerry Lee Lewis",
      "Little Richard",
      "Fats Domino"
    ],
    "correctAnswer": "Little Richard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: The Power",
      "Co-subject: Little Richard",
      "Rock and roll",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21897",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Eagles member sang Shakey Ground with Elton on Duets?",
    "answers": [
      "Glenn Frey",
      "Joe Walsh",
      "Timothy B. Schmit",
      "Don Henley"
    ],
    "correctAnswer": "Don Henley",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: Shakey Ground",
      "Co-subject: Don Henley",
      "Related act: Eagles",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21898",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer wrote and performed If You Were Me with Elton on Duets?",
    "answers": [
      "Chris Rea",
      "Nik Kershaw",
      "Paul Young",
      "Don Henley"
    ],
    "correctAnswer": "Chris Rea",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: If You Were Me",
      "Co-subject: Chris Rea",
      "Songwriting",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21899",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country singer joined Elton on A Woman's Needs?",
    "answers": [
      "Dolly Parton",
      "Tammy Wynette",
      "Reba McEntire",
      "Emmylou Harris"
    ],
    "correctAnswer": "Tammy Wynette",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: A Woman's Needs",
      "Co-subject: Tammy Wynette",
      "Country music",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21900",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which British singer collaborated with Elton on Old Friend?",
    "answers": [
      "Paul Young",
      "Chris Rea",
      "Nik Kershaw",
      "Cliff Richard"
    ],
    "correctAnswer": "Nik Kershaw",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: Old Friend",
      "Co-subject: Nik Kershaw",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21901",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which soul singer joined Elton on Go On and On?",
    "answers": [
      "Dionne Warwick",
      "Patti LaBelle",
      "Aretha Franklin",
      "Gladys Knight"
    ],
    "correctAnswer": "Gladys Knight",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: Go On and On",
      "Co-subject: Gladys Knight",
      "Soul music",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21902",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Canadian singer joined Elton for Born to Lose on Duets?",
    "answers": [
      "Leonard Cohen",
      "Neil Young",
      "Bryan Adams",
      "Gordon Lightfoot"
    ],
    "correctAnswer": "Leonard Cohen",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: Born to Lose",
      "Co-subject: Leonard Cohen",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21903",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Bonnie Raitt record with Elton for Duets?",
    "answers": [
      "True Love",
      "Love Letters",
      "Teardrops",
      "Born to Lose"
    ],
    "correctAnswer": "Love Letters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: Love Letters",
      "Co-subject: Bonnie Raitt",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21904",
    "category": "Music",
    "topic": "Elton John",
    "question": "What is the title of the solo track that closes Duets?",
    "answers": [
      "Old Friend",
      "The Power",
      "Duets for One",
      "Love Letters"
    ],
    "correctAnswer": "Duets for One",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: Duets",
      "Song: Duets for One",
      "Closing tracks",
      "Solo recordings",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21905",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of Elton and Kiki Dee's True Love?",
    "answers": [
      "1",
      "5",
      "10",
      "2"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Song: True Love",
      "Co-subject: Kiki Dee",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/duets"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21906",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original planned title of Made in England?",
    "answers": [
      "Believe",
      "Belfast",
      "Latitude",
      "Blessed"
    ],
    "correctAnswer": "Believe",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Album history",
      "UK music",
      "Album: Made in England",
      "Working titles",
      "Believe",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21907",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London recording facility was used for the Made in England sessions?",
    "answers": [
      "Abbey Road",
      "AIR Lyndhurst",
      "Trident",
      "Olympic"
    ],
    "correctAnswer": "AIR Lyndhurst",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Made in England",
      "AIR Lyndhurst",
      "Recording studios",
      "London",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21908",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which former Beatles producer arranged the horns and strings for Latitude?",
    "answers": [
      "Phil Spector",
      "Glyn Johns",
      "George Martin",
      "Geoff Emerick"
    ],
    "correctAnswer": "George Martin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Song: Latitude",
      "Arranger: George Martin",
      "Related act: The Beatles",
      "Orchestral arrangements",
      "Horn arrangements",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21909",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which outtake from Made in England was later recorded by Nigel Olsson for Move the Universe?",
    "answers": [
      "Red",
      "Live Like Horses",
      "House",
      "Building a Bird"
    ],
    "correctAnswer": "Building a Bird",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Made in England",
      "Song: Building a Bird",
      "Related album: Move the Universe",
      "Related artist: Nigel Olsson",
      "Outtakes",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21910",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which French AIDS charity album featured the Made in England outtake Red?",
    "answers": [
      "Sol En Si",
      "Red Hot + Blue",
      "Red Hot + Rio",
      "The Glory of Gershwin"
    ],
    "correctAnswer": "Sol En Si",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charity recordings",
      "UK music",
      "Album: Made in England",
      "Song: Red",
      "Album: Sol En Si",
      "Charity albums",
      "Outtakes",
      "France",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21911",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1995 Elton John album was delayed following the success of The Lion King soundtrack?",
    "answers": [
      "The Big Picture",
      "Made in England",
      "Duets",
      "The One"
    ],
    "correctAnswer": "Made in England",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Release history",
      "UK music",
      "1995",
      "1990s",
      "Album: Made in England",
      "Album: The Lion King",
      "Film soundtracks",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21912",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed Elton John's 1995 Believe music video?",
    "answers": [
      "Howard Greenhalgh",
      "Russell Mulcahy",
      "Marcus Nispel",
      "David Mallet"
    ],
    "correctAnswer": "Marcus Nispel",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Music videos",
      "UK music",
      "1995",
      "1990s",
      "Song: Believe",
      "Director: Marcus Nispel",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21913",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which photographer's montages helped inspire the visual style of Elton's Believe video?",
    "answers": [
      "Helmut Newton",
      "David Bailey",
      "Richard Avedon",
      "Scott Mutter"
    ],
    "correctAnswer": "Scott Mutter",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Music videos",
      "Song: Believe",
      "Photographer: Scott Mutter",
      "Photomontage",
      "Visual inspiration",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21914",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Made in England single was accompanied by a video directed by Howard Greenhalgh?",
    "answers": [
      "Please",
      "Believe",
      "Blessed",
      "Made in England"
    ],
    "correctAnswer": "Please",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Music videos",
      "UK music",
      "Album: Made in England",
      "Song: Please",
      "Director: Howard Greenhalgh",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21915",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of Believe in 1995?",
    "answers": [
      "1",
      "15",
      "5",
      "25"
    ],
    "correctAnswer": "15",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1995",
      "1990s",
      "Song: Believe",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21916",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Made in England single reached number two on the US Billboard Adult Contemporary chart?",
    "answers": [
      "Please",
      "Made in England",
      "Blessed",
      "Believe"
    ],
    "correctAnswer": "Blessed",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Made in England",
      "Song: Blessed",
      "Billboard Adult Contemporary",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/made-in-england-25-fun-facts-for-25-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21917",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who co-produced Made in England with Elton John?",
    "answers": [
      "Chris Thomas",
      "Don Was",
      "Gus Dudgeon",
      "Greg Penny"
    ],
    "correctAnswer": "Greg Penny",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Made in England",
      "Producer: Greg Penny",
      "Co-production",
      "Source: https://www.eltonjohn.com/discography/made-in-england"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21918",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of Made in England?",
    "answers": [
      "3",
      "1",
      "7",
      "13"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Made in England",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/made-in-england"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21919",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year did Elton establish the Elton John AIDS Foundation?",
    "answers": [
      "1985",
      "1992",
      "1989",
      "1997"
    ],
    "correctAnswer": "1992",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charity",
      "UK music",
      "1992",
      "1990s",
      "Elton John AIDS Foundation",
      "Charity foundations",
      "Source: https://www.eltonjohnaidsfoundation.org/about-us/our-history/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21920",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year were Elton John and Bernie Taupin inducted into the Songwriters Hall of Fame?",
    "answers": [
      "1988",
      "1995",
      "1992",
      "2000"
    ],
    "correctAnswer": "1992",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1992",
      "1990s",
      "Songwriter: Bernie Taupin",
      "Songwriters Hall of Fame",
      "Inductions",
      "Source: https://www.eltonjohn.com/elton-john",
      "Source: https://www.songhall.org/shof-gala/1992-award-and-induction-ceremony"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21921",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Swedish music prize did Elton John receive in 1995?",
    "answers": [
      "Grammis Award",
      "Nordic Music Prize",
      "Swedish Music Hall of Fame Award",
      "Polar Music Prize"
    ],
    "correctAnswer": "Polar Music Prize",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1995",
      "1990s",
      "Polar Music Prize",
      "Award winners",
      "Source: https://www.eltonjohn.com/elton-john",
      "Source: https://www.polarmusicprize.org/laureates/elton-john/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21922",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year did Elton John win the BRIT Award for Best British Male Artist?",
    "answers": [
      "1991",
      "1985",
      "1998",
      "2002"
    ],
    "correctAnswer": "1991",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1991",
      "1990s",
      "BRIT Awards",
      "Best British Male Artist",
      "Award winners",
      "Source: https://www.eltonjohn.com/elton-john",
      "Source: https://www.brits.co.uk/history/the-brits-1991/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21923",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who inducted Elton John into the Rock and Roll Hall of Fame in 1994?",
    "answers": [
      "Eric Clapton",
      "Axl Rose",
      "Billy Joel",
      "Sting"
    ],
    "correctAnswer": "Axl Rose",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "1994",
      "1990s",
      "Rock & Roll Hall of Fame",
      "Inductions",
      "Related artist: Axl Rose",
      "Source: https://www.eltonjohn.com/timelines/1990s",
      "Source: https://rockhall.com/inductees/elton-john/?flavour=mobile"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21924",
    "category": "Music",
    "topic": "Elton John",
    "question": "To which family member did Elton dedicate his 1995 Academy Award?",
    "answers": [
      "His mother Sheila",
      "His father Stanley",
      "His grandmother Ivy Sewell",
      "His stepfather Fred"
    ],
    "correctAnswer": "His grandmother Ivy Sewell",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "1995",
      "1990s",
      "Academy Awards",
      "Award dedications",
      "Family",
      "Related person: Ivy Sewell",
      "Source: https://www.eltonjohn.com/timelines/1990s",
      "Source: https://www.eltonjohn.com/stories/the-lion-king-reborn"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21925",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many songs from The Lion King were nominated for Best Original Song at the 1995 Oscars?",
    "answers": [
      "1",
      "2",
      "5",
      "3"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1995",
      "1990s",
      "Film: The Lion King",
      "Academy Awards",
      "Best Original Song",
      "Award nominations",
      "Source: https://www.eltonjohn.com/timelines/1990s",
      "Source: https://www.oscars.org/oscars/ceremonies/1995"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21926",
    "category": "Music",
    "topic": "Elton John",
    "question": "To which late fashion designer did Elton John dedicate The Big Picture?",
    "answers": [
      "Gianni Versace",
      "Alexander McQueen",
      "Gianfranco Ferré",
      "Christian Dior"
    ],
    "correctAnswer": "Gianni Versace",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Album dedications",
      "Album: The Big Picture",
      "Related designer: Gianni Versace",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21927",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's 1997 album The Big Picture?",
    "answers": [
      "Greg Penny",
      "Chris Thomas",
      "Gus Dudgeon",
      "Patrick Leonard"
    ],
    "correctAnswer": "Chris Thomas",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1997",
      "1990s",
      "Album: The Big Picture",
      "Producer: Chris Thomas",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21928",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of The Big Picture?",
    "answers": [
      "1",
      "5",
      "3",
      "12"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The Big Picture",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21929",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard 200 peak of The Big Picture?",
    "answers": [
      "2",
      "5",
      "18",
      "9"
    ],
    "correctAnswer": "9",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The Big Picture",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21930",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1997 recording by Elton John topped the Billboard Adult Contemporary chart?",
    "answers": [
      "Something About the Way You Look Tonight",
      "Recover Your Soul",
      "If the River Can Bend",
      "Live Like Horses"
    ],
    "correctAnswer": "Something About the Way You Look Tonight",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1997",
      "1990s",
      "Song: Something About the Way You Look Tonight",
      "Billboard Adult Contemporary",
      "US charts",
      "Number-one singles",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21931",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which founding member of Art of Noise contributed orchestral arrangements to The Big Picture?",
    "answers": [
      "Trevor Horn",
      "Anne Dudley",
      "J. J. Jeczalik",
      "Paul Morley"
    ],
    "correctAnswer": "Anne Dudley",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The Big Picture",
      "Arranger: Anne Dudley",
      "Related act: Art of Noise",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/the-big-picture",
      "Source: https://www.annedudley.co.uk/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21932",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens the original eleven-track edition of The Big Picture?",
    "answers": [
      "Live Like Horses",
      "January",
      "Long Way from Happiness",
      "Wicked Dreams"
    ],
    "correctAnswer": "Long Way from Happiness",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Big Picture",
      "Song: Long Way from Happiness",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21933",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Wicked ___.",
    "answers": [
      "Ways",
      "Games",
      "World",
      "Dreams"
    ],
    "correctAnswer": "Dreams",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Wicked Dreams",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-big-picture"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21934",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which memorial fund benefited from Elton John's 1997 version of Candle in the Wind?",
    "answers": [
      "Diana, Princess of Wales Memorial Fund",
      "Prince's Trust",
      "Terrence Higgins Trust",
      "Royal British Legion"
    ],
    "correctAnswer": "Diana, Princess of Wales Memorial Fund",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Honours",
      "UK music",
      "1997",
      "1990s",
      "Song: Candle in the Wind",
      "Diana, Princess of Wales Memorial Fund",
      "Charity singles",
      "Memorials",
      "Source: https://www.eltonjohn.com/timelines/1990s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21935",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which royal residence was Elton John knighted in February 1998?",
    "answers": [
      "Windsor Castle",
      "Buckingham Palace",
      "St James's Palace",
      "Kensington Palace"
    ],
    "correctAnswer": "Buckingham Palace",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Honours",
      "1998",
      "1990s",
      "Buckingham Palace",
      "Knighthoods",
      "Source: https://www.eltonjohn.com/timelines/1990s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21936",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London venue hosted Elton John's elaborate fiftieth birthday party in April 1997?",
    "answers": [
      "Royal Albert Hall",
      "Alexandra Palace",
      "Hammersmith Palais",
      "The Savoy"
    ],
    "correctAnswer": "Hammersmith Palais",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Career",
      "1997",
      "1990s",
      "Venue: Hammersmith Palais",
      "London",
      "Birthday celebrations",
      "Source: https://www.eltonjohn.com/stories/eltons-birthday-celebrations-through-the-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21937",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer performed Another Pyramid on Elton John and Tim Rice's 1999 Aida concept album?",
    "answers": [
      "Phil Collins",
      "Bryan Adams",
      "Peter Gabriel",
      "Sting"
    ],
    "correctAnswer": "Sting",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: Another Pyramid",
      "Guest vocalist: Sting",
      "Songwriter: Tim Rice",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21938",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two singers performed Easy as Life on the 1999 Aida concept album?",
    "answers": [
      "Tina Turner and Angélique Kidjo",
      "Diana Ross and Gladys Knight",
      "Cher and Celine Dion",
      "Kiki Dee and Bonnie Raitt"
    ],
    "correctAnswer": "Tina Turner and Angélique Kidjo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: Easy as Life",
      "Guest vocalist: Tina Turner",
      "Guest vocalist: Angélique Kidjo",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21939",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which girl group recorded My Strongest Suit for Elton John and Tim Rice's Aida concept album?",
    "answers": [
      "All Saints",
      "Spice Girls",
      "B*Witched",
      "Eternal"
    ],
    "correctAnswer": "Spice Girls",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: My Strongest Suit",
      "Guest act: Spice Girls",
      "Songwriter: Tim Rice",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21940",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who duetted with Elton John on I Know the Truth for the 1999 Aida concept album?",
    "answers": [
      "Whitney Houston",
      "Mariah Carey",
      "Janet Jackson",
      "Toni Braxton"
    ],
    "correctAnswer": "Janet Jackson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: I Know the Truth",
      "Co-subject: Janet Jackson",
      "Duets",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21941",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which American vocal group recorded Not Me for the 1999 Aida concept album?",
    "answers": [
      "Backstreet Boys",
      "98 Degrees",
      "All-4-One",
      "Boyz II Men"
    ],
    "correctAnswer": "Boyz II Men",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: Not Me",
      "Guest act: Boyz II Men",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21942",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country singer recorded Amneris' Letter for the 1999 Aida concept album?",
    "answers": [
      "Shania Twain",
      "Faith Hill",
      "Dolly Parton",
      "Trisha Yearwood"
    ],
    "correctAnswer": "Shania Twain",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: Amneris' Letter",
      "Guest vocalist: Shania Twain",
      "Country music",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21943",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer performed Like Father, Like Son on the 1999 Aida concept album?",
    "answers": [
      "Seal",
      "Lenny Kravitz",
      "Michael Bolton",
      "Robbie Williams"
    ],
    "correctAnswer": "Lenny Kravitz",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Concept albums",
      "Song: Like Father, Like Son",
      "Guest vocalist: Lenny Kravitz",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21944",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the Billboard Adult Contemporary chart peak of Written in the Stars by Elton John and LeAnn Rimes?",
    "answers": [
      "1",
      "5",
      "2",
      "15"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Chart achievements",
      "UK music",
      "Musical: Aida",
      "Song: Written in the Stars",
      "Co-subject: LeAnn Rimes",
      "Billboard Adult Contemporary",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21945",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did A Step Too Far reach on the Billboard Adult Contemporary chart in July 1999?",
    "answers": [
      "2",
      "7",
      "25",
      "15"
    ],
    "correctAnswer": "15",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Chart achievements",
      "UK music",
      "1999",
      "1990s",
      "Musical: Aida",
      "Song: A Step Too Far",
      "Billboard Adult Contemporary",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida-2"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21946",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which composer's opera provided the basis for Elton John and Tim Rice's musical Aida?",
    "answers": [
      "Giuseppe Verdi",
      "Giacomo Puccini",
      "Gioachino Rossini",
      "Richard Wagner"
    ],
    "correctAnswer": "Giuseppe Verdi",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "Musical: Aida",
      "Opera",
      "Composer: Giuseppe Verdi",
      "Songwriter: Tim Rice",
      "Adaptations",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21947",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Grammy category did the original Broadway cast recording of Aida win in 2001?",
    "answers": [
      "Best Pop Vocal Album",
      "Best Musical Show Album",
      "Best Compilation Soundtrack Album",
      "Best Contemporary Folk Album"
    ],
    "correctAnswer": "Best Musical Show Album",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "2001",
      "2000s",
      "Musical: Aida",
      "Cast recordings",
      "Broadway",
      "Grammy Awards",
      "Best Musical Show Album",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida",
      "Source: https://www.grammy.com/awards/categories/best-musical-show-album/2001/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21948",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens the original Broadway cast recording of Elton John and Tim Rice's Aida?",
    "answers": [
      "Another Pyramid",
      "My Strongest Suit",
      "Every Story Is a Love Story",
      "Elaborate Lives"
    ],
    "correctAnswer": "Every Story Is a Love Story",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "Musical: Aida",
      "Song: Every Story Is a Love Story",
      "Cast recordings",
      "Broadway",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/elton-john-and-tim-rices-aida"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21949",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John and Tim Rice musical won the 2000 Tony Award for Original Musical Score?",
    "answers": [
      "The Lion King",
      "Billy Elliot",
      "Lestat",
      "Aida"
    ],
    "correctAnswer": "Aida",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "UK music",
      "2000",
      "2000s",
      "Musical: Aida",
      "Songwriter: Tim Rice",
      "Tony Awards",
      "Original Musical Score",
      "Source: https://www.tonyawards.com/winners/year/2000/category/any/show/any/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21950",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which performer won the 2000 Tony Award for leading actress in a musical for Aida?",
    "answers": [
      "Heather Headley",
      "Sherie Rene Scott",
      "Audra McDonald",
      "Idina Menzel"
    ],
    "correctAnswer": "Heather Headley",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "2000",
      "2000s",
      "Musical: Aida",
      "Actor: Heather Headley",
      "Tony Awards",
      "Leading Actress in a Musical",
      "Source: https://www.tonyawards.com/winners/year/2000/category/any/show/any/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21951",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed the 1999 film The Muse, for which Elton John composed the soundtrack?",
    "answers": [
      "Rob Reiner",
      "Albert Brooks",
      "Barry Levinson",
      "James L. Brooks"
    ],
    "correctAnswer": "Albert Brooks",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "1999",
      "1990s",
      "Film: The Muse",
      "Director: Albert Brooks",
      "Source: https://www.eltonjohn.com/discography/the-muse"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21952",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of Elton John's longtime keyboard players arranged the orchestral music for The Muse soundtrack?",
    "answers": [
      "James Newton Howard",
      "Fred Mandel",
      "Guy Babylon",
      "Kim Bullard"
    ],
    "correctAnswer": "Guy Babylon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Muse",
      "Arranger: Guy Babylon",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/the-muse"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21953",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which producer remixed the title song on Elton John's soundtrack album The Muse?",
    "answers": [
      "Timbaland",
      "Dr. Dre",
      "Rodney Jerkins",
      "Jermaine Dupri"
    ],
    "correctAnswer": "Jermaine Dupri",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Muse",
      "Song: The Muse",
      "Remixer: Jermaine Dupri",
      "Remixes",
      "Source: https://www.eltonjohn.com/discography/the-muse"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21954",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John soundtrack consists mainly of instrumental cues and includes Driving to Universal and The Cookie Factory?",
    "answers": [
      "The Muse",
      "Friends",
      "The Road to El Dorado",
      "The Lion King"
    ],
    "correctAnswer": "The Muse",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Muse",
      "Track: Driving to Universal",
      "Track: The Cookie Factory",
      "Instrumentals",
      "Film scores",
      "Source: https://www.eltonjohn.com/discography/the-muse"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21955",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's soundtrack album The Road to El Dorado?",
    "answers": [
      "Chris Thomas",
      "Patrick Leonard",
      "Greg Penny",
      "Phil Ramone"
    ],
    "correctAnswer": "Patrick Leonard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Road to El Dorado",
      "Producer: Patrick Leonard",
      "Source: https://www.eltonjohn.com/discography/the-road-to-el-dorado"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21956",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who sang with Elton John on It's Tough to Be a God on The Road to El Dorado soundtrack album?",
    "answers": [
      "Phil Collins",
      "Tim Rice",
      "Randy Newman",
      "Hans Zimmer"
    ],
    "correctAnswer": "Randy Newman",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Road to El Dorado",
      "Song: It's Tough to Be a God",
      "Co-subject: Randy Newman",
      "Duets",
      "Source: https://www.eltonjohn.com/discography/the-road-to-el-dorado"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21957",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who arranged the orchestral music on Elton John's The Road to El Dorado soundtrack album?",
    "answers": [
      "Guy Babylon",
      "Del Newman",
      "Paul Buckmaster",
      "Jeremy Lubbock"
    ],
    "correctAnswer": "Jeremy Lubbock",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Road to El Dorado",
      "Arranger: Jeremy Lubbock",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/the-road-to-el-dorado"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21958",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song on The Road to El Dorado soundtrack album is subtitled Theme from El Dorado?",
    "answers": [
      "Someday Out of the Blue",
      "The Trail We Blaze",
      "Friends Never Say Goodbye",
      "Without Question"
    ],
    "correctAnswer": "Someday Out of the Blue",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: The Road to El Dorado",
      "Song: Someday Out of the Blue",
      "Song subtitles",
      "Source: https://www.eltonjohn.com/discography/the-road-to-el-dorado"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21959",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title from The Road to El Dorado: The Trail We ___.",
    "answers": [
      "Follow",
      "Blaze",
      "Leave",
      "Find"
    ],
    "correctAnswer": "Blaze",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Missing words",
      "UK music",
      "Film: The Road to El Dorado",
      "Song: The Trail We Blaze",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-road-to-el-dorado"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21960",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who photographed the covers of Elton John's One Night Only live album?",
    "answers": [
      "David Bailey",
      "Herb Ritts",
      "David LaChapelle",
      "Anton Corbijn"
    ],
    "correctAnswer": "David LaChapelle",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: One Night Only",
      "Photographer: David LaChapelle",
      "Album artwork",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21961",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's 2000 live album One Night Only?",
    "answers": [
      "Patrick Leonard",
      "Chris Thomas",
      "Don Was",
      "Phil Ramone"
    ],
    "correctAnswer": "Phil Ramone",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "2000",
      "2000s",
      "Album: One Night Only",
      "Producer: Phil Ramone",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues",
      "Source: https://www.qobuz.com/us-en/album/one-night-only-elton-john/0073145483342"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21962",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which drummer returned to record with Elton John on the One Night Only live album in 2000?",
    "answers": [
      "Nigel Olsson",
      "Roger Pope",
      "Charlie Morgan",
      "Steve Ferrone"
    ],
    "correctAnswer": "Nigel Olsson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "2000",
      "2000s",
      "Album: One Night Only",
      "Live musician: Nigel Olsson",
      "Drums",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21963",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who sang Your Song with Elton John on his 2000 One Night Only live album?",
    "answers": [
      "Bryan Adams",
      "Ronan Keating",
      "George Michael",
      "Robbie Williams"
    ],
    "correctAnswer": "Ronan Keating",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "2000",
      "2000s",
      "Album: One Night Only",
      "Song: Your Song",
      "Co-subject: Ronan Keating",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21964",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer joined Elton John for Saturday Night's Alright (For Fighting) on One Night Only?",
    "answers": [
      "Pink",
      "Tina Turner",
      "Anastacia",
      "Cher"
    ],
    "correctAnswer": "Anastacia",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: One Night Only",
      "Song: Saturday Night's Alright (For Fighting)",
      "Co-subject: Anastacia",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21965",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer joined Elton John for I Guess That's Why They Call It the Blues on One Night Only?",
    "answers": [
      "Janet Jackson",
      "Alicia Keys",
      "Dionne Warwick",
      "Mary J. Blige"
    ],
    "correctAnswer": "Mary J. Blige",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: One Night Only",
      "Song: I Guess That's Why They Call It the Blues",
      "Co-subject: Mary J. Blige",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21966",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Canadian singer joined Elton John for Sad Songs (Say So Much) on One Night Only?",
    "answers": [
      "Bryan Adams",
      "Neil Young",
      "Michael Bublé",
      "Corey Hart"
    ],
    "correctAnswer": "Bryan Adams",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: One Night Only",
      "Song: Sad Songs (Say So Much)",
      "Co-subject: Bryan Adams",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21967",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of One Night Only: The Greatest Hits?",
    "answers": [
      "1",
      "7",
      "3",
      "15"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "Album: One Night Only: The Greatest Hits",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/sleeping-with-the-past-and-one-night-only-conclude-eltons-2017-vinyl-reissues"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21968",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year was Elton John honoured as MusiCares Person of the Year?",
    "answers": [
      "1995",
      "2005",
      "2000",
      "2010"
    ],
    "correctAnswer": "2000",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "2000",
      "2000s",
      "MusiCares Person of the Year",
      "Award winners",
      "Source: https://www.eltonjohn.com/elton-john",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21969",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's 2001 album Songs from the West Coast?",
    "answers": [
      "Patrick Leonard",
      "Greg Penny",
      "Chris Thomas",
      "Matt Still"
    ],
    "correctAnswer": "Patrick Leonard",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "2001",
      "2000s",
      "Album: Songs from the West Coast",
      "Producer: Patrick Leonard",
      "Source: https://www.eltonjohn.com/discography/songs-from-the-west-coast"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21970",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which arranger from Elton John's early career returned to work on Songs from the West Coast?",
    "answers": [
      "Del Newman",
      "Paul Buckmaster",
      "George Martin",
      "Jeremy Lubbock"
    ],
    "correctAnswer": "Paul Buckmaster",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Songs from the West Coast",
      "Arranger: Paul Buckmaster",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/songs-from-the-west-coast"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21971",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of Songs from the West Coast?",
    "answers": [
      "1",
      "5",
      "2",
      "12"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Songs from the West Coast",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/songs-from-the-west-coast"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21972",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which single from Songs from the West Coast received a Grammy nomination for Best Male Pop Vocal Performance in 2002?",
    "answers": [
      "Original Sin",
      "This Train Don't Stop There Anymore",
      "Dark Diamond",
      "I Want Love"
    ],
    "correctAnswer": "I Want Love",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "2002",
      "2000s",
      "Album: Songs from the West Coast",
      "Song: I Want Love",
      "Grammy Awards",
      "Best Male Pop Vocal Performance",
      "Award nominations",
      "Source: https://www.eltonjohn.com/discography/songs-from-the-west-coast",
      "Source: https://www.grammy.com/songs/i-want-love/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21973",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens Songs from the West Coast?",
    "answers": [
      "The Emperor's New Clothes",
      "Dark Diamond",
      "American Triangle",
      "Birds"
    ],
    "correctAnswer": "The Emperor's New Clothes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Songs from the West Coast",
      "Song: The Emperor's New Clothes",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/songs-from-the-west-coast"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21974",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Ballad of the Boy in the Red ___.",
    "answers": [
      "Coat",
      "Shoes",
      "Hat",
      "Car"
    ],
    "correctAnswer": "Shoes",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Ballad of the Boy in the Red Shoes",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/songs-from-the-west-coast"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21975",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed Elton John's I Want Love music video?",
    "answers": [
      "David LaChapelle",
      "Sophie Muller",
      "Sam Taylor-Wood",
      "Michel Gondry"
    ],
    "correctAnswer": "Sam Taylor-Wood",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Music videos",
      "UK music",
      "Song: I Want Love",
      "Director: Sam Taylor-Wood",
      "Source: https://www.eltonjohn.com/timelines/2000s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21976",
    "category": "Music",
    "topic": "Elton John",
    "question": "At the 2001 Grammy Awards, whose chorus vocals did Elton John perform during Eminem's Stan?",
    "answers": [
      "Faith Evans",
      "Mary J. Blige",
      "Christina Aguilera",
      "Dido"
    ],
    "correctAnswer": "Dido",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live performances",
      "UK music",
      "2001",
      "2000s",
      "Grammy Awards",
      "Song: Stan",
      "Co-subject: Eminem",
      "Related artist: Dido",
      "Source: https://www.eltonjohn.com/timelines/2000s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21977",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which photographer and director collaborated with Elton on the concept for his Red Piano residency?",
    "answers": [
      "David LaChapelle",
      "Herb Ritts",
      "Anton Corbijn",
      "David Bailey"
    ],
    "correctAnswer": "David LaChapelle",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "Residency: The Red Piano",
      "Director: David LaChapelle",
      "Concert production",
      "Source: https://www.eltonjohn.com/timelines/2000s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21978",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which London theatre did Billy Elliot the Musical officially open in May 2005?",
    "answers": [
      "Palace Theatre",
      "Victoria Palace Theatre",
      "London Palladium",
      "Theatre Royal Drury Lane"
    ],
    "correctAnswer": "Victoria Palace Theatre",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "2005",
      "2000s",
      "Musical: Billy Elliot",
      "Venue: Victoria Palace Theatre",
      "West End",
      "Theatre premieres",
      "Source: https://www.eltonjohn.com/timelines/2000s"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21979",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which actress and singer plays the young concertgoer in Elton John's Original Sin video?",
    "answers": [
      "Hilary Duff",
      "Britney Spears",
      "Mandy Moore",
      "Jessica Simpson"
    ],
    "correctAnswer": "Mandy Moore",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Music videos",
      "Song: Original Sin",
      "Actor: Mandy Moore",
      "Music video casting",
      "Source: https://www.youtube.com/watch?v=8R6Qbq3sQeM",
      "Source: https://www.advocate.com/arts-entertainment/entertainment-news/2002/03/06/stunt-casting-continues-new-elton-john-video-3325"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21980",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which classic Hollywood actress appeared alongside Elton and Mandy Moore in the Original Sin video?",
    "answers": [
      "Sophia Loren",
      "Jane Fonda",
      "Julie Andrews",
      "Elizabeth Taylor"
    ],
    "correctAnswer": "Elizabeth Taylor",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Music videos",
      "Song: Original Sin",
      "Actor: Elizabeth Taylor",
      "Actor: Mandy Moore",
      "Music video casting",
      "Source: https://www.youtube.com/watch?v=8R6Qbq3sQeM",
      "Source: https://www.advocate.com/arts-entertainment/entertainment-news/2002/03/06/stunt-casting-continues-new-elton-john-video-3325"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21981",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 2004 album did Elton John produce entirely himself?",
    "answers": [
      "Peachtree Road",
      "The Captain & the Kid",
      "Songs from the West Coast",
      "The Union"
    ],
    "correctAnswer": "Peachtree Road",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "2004",
      "2000s",
      "Album: Peachtree Road",
      "Self-production",
      "Source: https://www.eltonjohn.com/discography/peachtree-road",
      "Source: https://store.eltonjohn.com/products/peachtree-road-cd",
      "Source: https://www.mixonline.com/recording/sir-elton-john-stops-tree-sound-375135"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21982",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which American city inspired the name of Elton John's Peachtree Road album?",
    "answers": [
      "Memphis",
      "Atlanta",
      "Nashville",
      "New Orleans"
    ],
    "correctAnswer": "Atlanta",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Peachtree Road",
      "Atlanta",
      "Album title origins",
      "Source: https://www.eltonjohn.com/discography/peachtree-road"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21983",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who arranged the vocals on Peachtree Road?",
    "answers": [
      "Bruce Johnston",
      "Paul Buckmaster",
      "Andraé Crouch",
      "Graham Nash"
    ],
    "correctAnswer": "Andraé Crouch",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Peachtree Road",
      "Arranger: Andraé Crouch",
      "Vocal arrangements",
      "Source: https://www.eltonjohn.com/discography/peachtree-road"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21984",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which musician supplied the orchestral arrangements on Peachtree Road?",
    "answers": [
      "James Newton Howard",
      "Del Newman",
      "David Foster",
      "Guy Babylon"
    ],
    "correctAnswer": "Guy Babylon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Peachtree Road",
      "Arranger: Guy Babylon",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/discography/peachtree-road"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21985",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original US Billboard 200 peak of Peachtree Road?",
    "answers": [
      "17",
      "3",
      "8",
      "25"
    ],
    "correctAnswer": "17",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Peachtree Road",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/peachtree-road"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21986",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Peachtree Road track mentions the Mississippi city where Elvis Presley was born in its title?",
    "answers": [
      "Answer in the Sky",
      "Porch Swing in Tupelo",
      "Freaks in Love",
      "Weight of the World"
    ],
    "correctAnswer": "Porch Swing in Tupelo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Albums",
      "Album: Peachtree Road",
      "Song: Porch Swing in Tupelo",
      "Tupelo",
      "Related artist: Elvis Presley",
      "Source: https://www.eltonjohn.com/discography/peachtree-road",
      "Source: https://elvispresleybirthplace.com/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21987",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: All That I'm Allowed (I'm ___).",
    "answers": [
      "Grateful",
      "Hopeful",
      "Thankful",
      "Sorry"
    ],
    "correctAnswer": "Thankful",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: All That I'm Allowed (I'm Thankful)",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/peachtree-road"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21988",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1975 album is continued by Elton John's 2006 album The Captain & the Kid?",
    "answers": [
      "Rock of the Westies",
      "Caribou",
      "Blue Moves",
      "Captain Fantastic and the Brown Dirt Cowboy"
    ],
    "correctAnswer": "Captain Fantastic and the Brown Dirt Cowboy",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "1975",
      "2006",
      "1970s",
      "2000s",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Album: The Captain & the Kid",
      "Album sequels",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21989",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who co-produced The Captain & the Kid with Elton John?",
    "answers": [
      "Matt Still",
      "Patrick Leonard",
      "T Bone Burnett",
      "Greg Penny"
    ],
    "correctAnswer": "Matt Still",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The Captain & the Kid",
      "Producer: Matt Still",
      "Co-production",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21990",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John album was the first to feature both him and Bernie Taupin on its front cover?",
    "answers": [
      "Captain Fantastic and the Brown Dirt Cowboy",
      "The Captain & the Kid",
      "The Union",
      "Peachtree Road"
    ],
    "correctAnswer": "The Captain & the Kid",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Album artwork",
      "UK music",
      "Album: The Captain & the Kid",
      "Related person: Bernie Taupin",
      "Cover photography",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21991",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from The Captain & the Kid was issued as a radio single and reached number 19 on the US adult contemporary chart?",
    "answers": [
      "Tinderbox",
      "Old '67",
      "The Bridge",
      "Blues Never Fade Away"
    ],
    "correctAnswer": "The Bridge",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The Captain & the Kid",
      "Song: The Bridge",
      "Radio singles",
      "Billboard Adult Contemporary",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21992",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of The Captain & the Kid?",
    "answers": [
      "1",
      "3",
      "12",
      "6"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The Captain & the Kid",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21993",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which US president is named in the opening track of The Captain & the Kid?",
    "answers": [
      "Richard Nixon",
      "Jimmy Carter",
      "Gerald Ford",
      "Ronald Reagan"
    ],
    "correctAnswer": "Richard Nixon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Albums",
      "Album: The Captain & the Kid",
      "Song: Postcards from Richard Nixon",
      "Related person: Richard Nixon",
      "Song references",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21994",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: Just Like Noah's ___.",
    "answers": [
      "Boat",
      "Ark",
      "Dove",
      "Dream"
    ],
    "correctAnswer": "Ark",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: Just Like Noah's Ark",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-captain-and-the-kid"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21995",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who wrote the lyrics for Elton John's Billy Elliot the Musical?",
    "answers": [
      "Tim Rice",
      "Bernie Taupin",
      "Lee Hall",
      "Stephen Daldry"
    ],
    "correctAnswer": "Lee Hall",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "Musical: Billy Elliot",
      "Lyricist: Lee Hall",
      "Songwriting",
      "Source: https://www.eltonjohn.com/discography/billy-elliot-the-musical"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21996",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of Elton John's own recording of Electricity in 2005?",
    "answers": [
      "1",
      "8",
      "15",
      "4"
    ],
    "correctAnswer": "4",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Chart achievements",
      "UK music",
      "2005",
      "2000s",
      "Musical: Billy Elliot",
      "Song: Electricity",
      "UK Singles Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/billy-elliot-the-musical"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21997",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who supplied the orchestrations for the original London cast recording of Billy Elliot the Musical?",
    "answers": [
      "Martin Koch",
      "Guy Babylon",
      "Steve Margoshes",
      "Paul Buckmaster"
    ],
    "correctAnswer": "Martin Koch",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "Musical: Billy Elliot",
      "Cast recordings",
      "Orchestrator: Martin Koch",
      "Source: https://www.eltonjohn.com/discography/billy-elliot-the-musical"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21998",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London recording facility was used for the original cast album of Billy Elliot the Musical?",
    "answers": [
      "Trident Studios",
      "Angel Recording Studios",
      "Abbey Road Studios",
      "Olympic Studios"
    ],
    "correctAnswer": "Angel Recording Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "Musical: Billy Elliot",
      "Cast recordings",
      "Angel Recording Studios",
      "London",
      "Source: https://www.eltonjohn.com/discography/billy-elliot-the-musical"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_21999",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens the original London cast recording of Billy Elliot the Musical?",
    "answers": [
      "Electricity",
      "Shine",
      "The Stars Look Down",
      "Solidarity"
    ],
    "correctAnswer": "The Stars Look Down",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "UK music",
      "Musical: Billy Elliot",
      "Cast recordings",
      "Song: The Stars Look Down",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/billy-elliot-the-musical"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22000",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John musical won Best New Musical at the 2006 Laurence Olivier Awards?",
    "answers": [
      "Aida",
      "Lestat",
      "The Lion King",
      "Billy Elliot the Musical"
    ],
    "correctAnswer": "Billy Elliot the Musical",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "UK music",
      "2006",
      "2000s",
      "Musical: Billy Elliot",
      "Olivier Awards",
      "Best New Musical",
      "Source: https://officiallondontheatre.com/news/billy-gets-the-big-one-71571/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22001",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which three young actors jointly won the 2006 Olivier Award for their leading performances in Billy Elliot the Musical?",
    "answers": [
      "James Lomas, George Maguire and Liam Mower",
      "Tom Holland, Layton Williams and Dean McCarthy",
      "Jamie Bell, Stuart Wells and Adam Cooper",
      "Hugh Panaro, Jim Stanek and Drew Sarich"
    ],
    "correctAnswer": "James Lomas, George Maguire and Liam Mower",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "2006",
      "2000s",
      "Musical: Billy Elliot",
      "Olivier Awards",
      "Actor: James Lomas",
      "Actor: George Maguire",
      "Actor: Liam Mower",
      "Source: https://playbill.com/article/billy-elliot-and-hedda-gabler-top-2006-olivier-awards-com-131075",
      "Source: https://officiallondontheatre.com/news/billy-gets-the-big-one-71571/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22002",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which author created the vampire characters on which Elton John and Bernie Taupin's musical Lestat is based?",
    "answers": [
      "Stephen King",
      "Anne Rice",
      "Bram Stoker",
      "Mary Shelley"
    ],
    "correctAnswer": "Anne Rice",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "Musical: Lestat",
      "Author: Anne Rice",
      "Literary adaptations",
      "Songwriter: Bernie Taupin",
      "Source: https://www.ibdb.com/broadway-production/lestat-402876"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22003",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who wrote the book for the musical Lestat?",
    "answers": [
      "Lee Hall",
      "Tim Rice",
      "Linda Woolverton",
      "Julie Taymor"
    ],
    "correctAnswer": "Linda Woolverton",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "Musical: Lestat",
      "Writer: Linda Woolverton",
      "Musical books",
      "Source: https://www.ibdb.com/broadway-production/lestat-402876"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22004",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which theatre hosted the original 2006 Broadway production of Lestat?",
    "answers": [
      "Gershwin Theatre",
      "New Amsterdam Theatre",
      "Majestic Theatre",
      "Palace Theatre"
    ],
    "correctAnswer": "Palace Theatre",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "2006",
      "2000s",
      "Musical: Lestat",
      "Broadway",
      "Venue: Palace Theatre",
      "Source: https://www.ibdb.com/broadway-production/lestat-402876"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22005",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played the title character in Elton John and Bernie Taupin's original musical production of Lestat?",
    "answers": [
      "Hugh Panaro",
      "Michael Crawford",
      "Colm Wilkinson",
      "John Barrowman"
    ],
    "correctAnswer": "Hugh Panaro",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "Musical: Lestat",
      "Actor: Hugh Panaro",
      "Songwriter: Bernie Taupin",
      "Stage casting",
      "Source: https://playbill.com/article/hugh-panaro-is-lestat-in-broadway-bound-elton-john-bernie-taupin-musical-full-cast-unveiled-com-127643",
      "Source: https://www.ibdb.com/broadway-production/lestat-402876"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22006",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which costume designer received a Tony nomination for the 2006 musical Lestat?",
    "answers": [
      "Bob Mackie",
      "Susan Hilferty",
      "William Ivey Long",
      "Catherine Zuber"
    ],
    "correctAnswer": "Susan Hilferty",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "2006",
      "2000s",
      "Musical: Lestat",
      "Tony Awards",
      "Award nominations",
      "Costume designer: Susan Hilferty",
      "Source: https://playbill.com/article/elton-john-and-bernie-taupins-lestat-to-close-on-broadway-may-28-com-132762",
      "Source: https://www.tonyawards.com/nominees/year/2006/category/any/show/any/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22007",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which actress received a Tony nomination for her performance in Lestat?",
    "answers": [
      "Heather Headley",
      "Idina Menzel",
      "Carolee Carmello",
      "Sutton Foster"
    ],
    "correctAnswer": "Carolee Carmello",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Awards",
      "Musical: Lestat",
      "Tony Awards",
      "Award nominations",
      "Actor: Carolee Carmello",
      "Source: https://playbill.com/article/elton-john-and-bernie-taupins-lestat-to-close-on-broadway-may-28-com-132762",
      "Source: https://www.tonyawards.com/nominees/year/2006/category/any/show/any/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22008",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Las Vegas casino did Elton John begin his Red Piano residency in 2004?",
    "answers": [
      "MGM Grand",
      "The Venetian",
      "Bellagio",
      "Caesars Palace"
    ],
    "correctAnswer": "Caesars Palace",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2004",
      "2000s",
      "Residency: The Red Piano",
      "Venue: Caesars Palace",
      "Las Vegas",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22009",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opened the regular Red Piano concert set list?",
    "answers": [
      "Bennie and the Jets",
      "Rocket Man",
      "Your Song",
      "Philadelphia Freedom"
    ],
    "correctAnswer": "Bennie and the Jets",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "Residency: The Red Piano",
      "Song: Bennie and the Jets",
      "Setlists",
      "Opening songs",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22010",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who played bass in Elton John's Red Piano residency band?",
    "answers": [
      "Dee Murray",
      "Bob Birch",
      "Matt Bissonette",
      "Kenny Passarelli"
    ],
    "correctAnswer": "Bob Birch",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "Residency: The Red Piano",
      "Live musician: Bob Birch",
      "Bass guitar",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22011",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year did Elton John receive the Kennedy Center Honor?",
    "answers": [
      "1998",
      "2000",
      "2004",
      "2008"
    ],
    "correctAnswer": "2004",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Honours",
      "UK music",
      "2004",
      "2000s",
      "Kennedy Center Honors",
      "Award winners",
      "Source: https://www.eltonjohn.com/elton-john",
      "Source: https://www.ram.ac.uk/profile/elton-john"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22012",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which award did Billboard present to Elton John in 2006 for his live performance career?",
    "answers": [
      "Icon Award",
      "Century Award",
      "Artist of the Decade Award",
      "Legend of Live Award"
    ],
    "correctAnswer": "Legend of Live Award",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Honours",
      "UK music",
      "2006",
      "2000s",
      "Billboard",
      "Legend of Live Award",
      "Award winners",
      "Source: https://www.eltonjohn.com/elton-john",
      "Source: https://www.ram.ac.uk/profile/elton-john"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22013",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opened Elton John's sixtieth birthday concert in 2007?",
    "answers": [
      "Sixty Years On",
      "Your Song",
      "The Greatest Discovery",
      "Rocket Man"
    ],
    "correctAnswer": "Sixty Years On",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2007",
      "2000s",
      "Song: Sixty Years On",
      "Birthday concerts",
      "Opening songs",
      "Setlists",
      "Source: https://www.eltonjohn.com/stories/eltons-birthday-celebrations-through-the-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22014",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which New York concert venue hosted Elton John's sixtieth birthday performance, which was also his sixtieth appearance there?",
    "answers": [
      "Radio City Music Hall",
      "Madison Square Garden",
      "Carnegie Hall",
      "Beacon Theatre"
    ],
    "correctAnswer": "Madison Square Garden",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "Venue: Madison Square Garden",
      "New York",
      "Birthday concerts",
      "Concert milestones",
      "Source: https://www.eltonjohn.com/stories/eltons-birthday-celebrations-through-the-years"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22015",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John and Leon Russell's 2010 album The Union?",
    "answers": [
      "Matt Still",
      "Greg Penny",
      "T Bone Burnett",
      "Patrick Leonard"
    ],
    "correctAnswer": "T Bone Burnett",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "2010",
      "2010s",
      "Album: The Union",
      "Co-subject: Leon Russell",
      "Producer: T Bone Burnett",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22016",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from The Union was nominated for a 2011 Grammy for Best Pop Collaboration with Vocals?",
    "answers": [
      "Hey Ahab",
      "Monkey Suit",
      "When Love Is Dying",
      "If It Wasn't for Bad"
    ],
    "correctAnswer": "If It Wasn't for Bad",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Award nominations",
      "UK music",
      "2011",
      "2010s",
      "Album: The Union",
      "Song: If It Wasn't for Bad",
      "Grammy Awards",
      "Best Pop Collaboration with Vocals",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22017",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Canadian musician contributed vocals to Gone to Shiloh on The Union?",
    "answers": [
      "Neil Young",
      "Bryan Adams",
      "Leonard Cohen",
      "Gordon Lightfoot"
    ],
    "correctAnswer": "Neil Young",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Vocal credits",
      "UK music",
      "Album: The Union",
      "Song: Gone to Shiloh",
      "Guest vocalist: Neil Young",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22018",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Los Angeles recording studio hosted the sessions for The Union?",
    "answers": [
      "Sunset Sound",
      "The Village",
      "Capitol Studios",
      "Sound City"
    ],
    "correctAnswer": "The Village",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The Union",
      "The Village",
      "Recording studios",
      "Los Angeles",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22019",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard 200 peak of The Union?",
    "answers": [
      "1",
      "6",
      "3",
      "12"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The Union",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22020",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song on The Union is titled after a pioneering country singer?",
    "answers": [
      "Gone to Shiloh",
      "Hey Ahab",
      "Monkey Suit",
      "Jimmie Rodgers' Dream"
    ],
    "correctAnswer": "Jimmie Rodgers' Dream",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Albums",
      "Album: The Union",
      "Song: Jimmie Rodgers' Dream",
      "Related artist: Jimmie Rodgers",
      "Country music",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-union",
      "Source: https://wstesting.countrymusichalloffame.org/hall-of-fame/jimmie-rodgers"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22021",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these songs was included as a deluxe-edition bonus track on The Union?",
    "answers": [
      "Mandalay Again",
      "Hey Ahab",
      "Monkey Suit",
      "A Dream Come True"
    ],
    "correctAnswer": "Mandalay Again",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Union",
      "Song: Mandalay Again",
      "Bonus tracks",
      "Deluxe editions",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22022",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the title from The Union: Eight Hundred Dollar ___.",
    "answers": [
      "Suit",
      "Shoes",
      "Car",
      "Watch"
    ],
    "correctAnswer": "Shoes",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Album: The Union",
      "Song: Eight Hundred Dollar Shoes",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-union"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22023",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Neil Young song did Elton John and Leon Russell perform at the 2010 MusiCares tribute to Young?",
    "answers": [
      "Heart of Gold",
      "Harvest Moon",
      "Helpless",
      "Old Man"
    ],
    "correctAnswer": "Helpless",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live performances",
      "UK music",
      "2010",
      "2010s",
      "Song: Helpless",
      "Co-subject: Leon Russell",
      "Songwriter: Neil Young",
      "MusiCares",
      "Tribute concerts",
      "Source: https://www.eltonjohn.com/stories/in-honor-of-leon-russell-1942-2016"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22024",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which closing track on The Union did Leon Russell write as a tribute to Elton and manager Johnny Barbis?",
    "answers": [
      "Never Too Old (To Hold Somebody)",
      "When Love Is Dying",
      "I Should Have Sent Roses",
      "In the Hands of Angels"
    ],
    "correctAnswer": "In the Hands of Angels",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Union",
      "Song: In the Hands of Angels",
      "Songwriter: Leon Russell",
      "Related person: Johnny Barbis",
      "Closing tracks",
      "Tribute songs",
      "Source: https://www.eltonjohn.com/stories/in-honor-of-leon-russell-1942-2016"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22025",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which television programme featured the final performance of Elton John and Leon Russell's joint 2010–2011 concert run?",
    "answers": [
      "Saturday Night Live",
      "The Tonight Show",
      "Later... with Jools Holland",
      "The Late Show"
    ],
    "correctAnswer": "Saturday Night Live",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Television performances",
      "UK music",
      "2010–2011",
      "2010s",
      "Co-subject: Leon Russell",
      "TV programme: Saturday Night Live",
      "Source: https://www.eltonjohn.com/stories/in-honor-of-leon-russell-1942-2016"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22026",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year did Elton John induct Leon Russell into the Rock and Roll Hall of Fame?",
    "answers": [
      "2007",
      "2011",
      "2013",
      "2015"
    ],
    "correctAnswer": "2011",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Honours",
      "2011",
      "2010s",
      "Rock & Roll Hall of Fame",
      "Related artist: Leon Russell",
      "Inductions",
      "Source: https://www.eltonjohn.com/stories/in-honor-of-leon-russell-1942-2016"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22027",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who duetted with Elton on Crocodile Rock for the Gnomeo & Juliet soundtrack?",
    "answers": [
      "Lady Gaga",
      "Kylie Minogue",
      "Nelly Furtado",
      "Shakira"
    ],
    "correctAnswer": "Nelly Furtado",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: Gnomeo & Juliet",
      "Song: Crocodile Rock",
      "Co-subject: Nelly Furtado",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/gnomeo-juliet-turns-10"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22028",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer duetted with Elton on Hello Hello in the film Gnomeo & Juliet, although the soundtrack album used his solo version?",
    "answers": [
      "Nelly Furtado",
      "Pink",
      "Adele",
      "Lady Gaga"
    ],
    "correctAnswer": "Lady Gaga",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: Gnomeo & Juliet",
      "Song: Hello Hello",
      "Co-subject: Lady Gaga",
      "Duets",
      "Alternate versions",
      "Source: https://www.eltonjohn.com/stories/gnomeo-juliet-turns-10"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22029",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song written by Elton John and Bernie Taupin for Gnomeo & Juliet has a gardening-themed title?",
    "answers": [
      "Love Builds a Garden",
      "Flowers in the Window",
      "Garden Party",
      "The Garden of Eden"
    ],
    "correctAnswer": "Love Builds a Garden",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: Gnomeo & Juliet",
      "Song: Love Builds a Garden",
      "Songwriter: Bernie Taupin",
      "Song titles",
      "Source: https://www.eltonjohn.com/stories/gnomeo-juliet-turns-10"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22030",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer collaborated on the unused Gnomeo & Juliet song The Sky Is Falling?",
    "answers": [
      "Kate Nash",
      "Lily Allen",
      "Duffy",
      "Amy Winehouse"
    ],
    "correctAnswer": "Lily Allen",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: Gnomeo & Juliet",
      "Song: The Sky Is Falling",
      "Co-subject: Lily Allen",
      "Unused recordings",
      "Source: https://www.eltonjohn.com/stories/gnomeo-juliet-turns-10"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22031",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which lyricist wrote the words to several unused Elton John songs for Gnomeo & Juliet, including Adventure?",
    "answers": [
      "Gary Osborne",
      "Lee Hall",
      "Tim Rice",
      "Don Black"
    ],
    "correctAnswer": "Tim Rice",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "Film: Gnomeo & Juliet",
      "Song: Adventure",
      "Lyricist: Tim Rice",
      "Unused songs",
      "Source: https://www.eltonjohn.com/stories/gnomeo-juliet-turns-10"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22032",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 2008 film features Elton John's recording The Drover's Ballad?",
    "answers": [
      "The Duchess",
      "The Reader",
      "The Curious Case of Benjamin Button",
      "Australia"
    ],
    "correctAnswer": "Australia",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Film soundtracks",
      "UK music",
      "2008",
      "2000s",
      "Film: Australia",
      "Song: The Drover's Ballad",
      "Source: https://www.eltonjohn.com/stories/gnomeo-juliet-turns-10"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22033",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Australian electronic music duo collaborated with Elton on Good Morning to the Night?",
    "answers": [
      "Pnau",
      "The Presets",
      "Empire of the Sun",
      "The Avalanches"
    ],
    "correctAnswer": "Pnau",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Remixes",
      "UK music",
      "Album: Good Morning to the Night",
      "Co-subject: Pnau",
      "Electronic music",
      "Source: https://www.eltonjohn.com/discography/good-morning-to-the-night",
      "Source: https://www.officialcharts.com/chart-news/elton-john-reinvented-by-pnau-and-heading-for-number-1-__2262/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22034",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did Good Morning to the Night reach on the UK albums chart in 2012?",
    "answers": [
      "3",
      "1",
      "7",
      "12"
    ],
    "correctAnswer": "1",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "2012",
      "2010s",
      "Album: Good Morning to the Night",
      "UK Albums Chart",
      "Number-one albums",
      "Source: https://www.eltonjohn.com/discography/good-morning-to-the-night",
      "Source: https://www.officialcharts.com/albums/elton-john-vs-pnau-good-morning-to-the-night/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22035",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two members of Pnau share songwriting credits on Good Morning to the Night?",
    "answers": [
      "Luke Steele and Chris Taylor",
      "Julian Hamilton and Kim Moyes",
      "Nick Littlemore and Peter Mayes",
      "Robbie Chater and Tony Di Blasi"
    ],
    "correctAnswer": "Nick Littlemore and Peter Mayes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Remixes",
      "UK music",
      "Album: Good Morning to the Night",
      "Co-subject: Pnau",
      "Songwriter: Nick Littlemore",
      "Songwriter: Peter Mayes",
      "Source: https://www.eltonjohn.com/discography/good-morning-to-the-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22036",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many tracks were on the original Good Morning to the Night album?",
    "answers": [
      "6",
      "10",
      "12",
      "8"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Remixes",
      "UK music",
      "Album: Good Morning to the Night",
      "Track counts",
      "Source: https://www.eltonjohn.com/discography/good-morning-to-the-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22037",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these is a track on Elton John and Pnau's Good Morning to the Night?",
    "answers": [
      "Black Icy Stare",
      "Dark Diamond",
      "Blue Avenue",
      "Whitewash County"
    ],
    "correctAnswer": "Black Icy Stare",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Remixes",
      "UK music",
      "Album: Good Morning to the Night",
      "Song: Black Icy Stare",
      "Album tracks",
      "Source: https://www.eltonjohn.com/discography/good-morning-to-the-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22038",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1974 Elton John B-side is sampled at the start of Pnau's Black Icy Stare?",
    "answers": [
      "Sick City",
      "Cold Highway",
      "House of Cards",
      "Jack Rabbit"
    ],
    "correctAnswer": "Cold Highway",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Remixes",
      "UK music",
      "1974",
      "1970s",
      "Song: Black Icy Stare",
      "Song: Cold Highway",
      "Co-subject: Pnau",
      "Sampling",
      "B-sides",
      "Source: https://www.eltonjohn.com/stories/record-store-day-2018-clear-vinyl-release-of-elton-john-vs.-pnaus-good-morning-to-the-night-lp"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22039",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which soul musician played bass on Elton John's 2013 album The Diving Board?",
    "answers": [
      "Marcus Miller",
      "Nathan East",
      "Raphael Saadiq",
      "Bootsy Collins"
    ],
    "correctAnswer": "Raphael Saadiq",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "2013",
      "2010s",
      "Album: The Diving Board",
      "Guest musician: Raphael Saadiq",
      "Bass guitar",
      "Soul music",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22040",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Motown percussionist contributed to The Diving Board?",
    "answers": [
      "Benny Benjamin",
      "James Jamerson",
      "Eddie Willis",
      "Jack Ashford"
    ],
    "correctAnswer": "Jack Ashford",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The Diving Board",
      "Guest musician: Jack Ashford",
      "Percussion",
      "Related label: Motown",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22041",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opens the original edition of The Diving Board?",
    "answers": [
      "Oceans Away",
      "Home Again",
      "Voyeur",
      "My Quicksand"
    ],
    "correctAnswer": "Oceans Away",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Diving Board",
      "Song: Oceans Away",
      "Opening tracks",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22042",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many short instrumental tracks titled Dream appear on the original edition of The Diving Board?",
    "answers": [
      "1",
      "3",
      "2",
      "4"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Diving Board",
      "Track: Dream",
      "Instrumentals",
      "Track counts",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22043",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was included as a studio bonus track on the deluxe edition of The Diving Board?",
    "answers": [
      "Home Again",
      "Oceans Away",
      "Candlelit Bedroom",
      "Voyeur"
    ],
    "correctAnswer": "Candlelit Bedroom",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: The Diving Board",
      "Song: Candlelit Bedroom",
      "Bonus tracks",
      "Deluxe editions",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22044",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Los Angeles studio were the three live bonus tracks on The Diving Board recorded?",
    "answers": [
      "Sunset Sound",
      "The Village",
      "Sound City",
      "Capitol Studios"
    ],
    "correctAnswer": "Capitol Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: The Diving Board",
      "Capitol Studios",
      "Los Angeles",
      "Live recordings",
      "Bonus tracks",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22045",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of The Diving Board?",
    "answers": [
      "3",
      "1",
      "6",
      "12"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: The Diving Board",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22046",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title: A Town Called ___.",
    "answers": [
      "Hope",
      "Jubilee",
      "Mercy",
      "Freedom"
    ],
    "correctAnswer": "Jubilee",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Song: A Town Called Jubilee",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-diving-board"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22047",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrument manufacturer built the piano for Elton John's Million Dollar Piano residency?",
    "answers": [
      "Steinway & Sons",
      "Bösendorfer",
      "Yamaha",
      "Kawai"
    ],
    "correctAnswer": "Yamaha",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Concerts",
      "Residency: The Million Dollar Piano",
      "Yamaha",
      "Piano",
      "Instrument manufacturers",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22048",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song opened the original Million Dollar Piano set list?",
    "answers": [
      "Your Song",
      "Rocket Man",
      "Bennie and the Jets",
      "The Bitch Is Back"
    ],
    "correctAnswer": "The Bitch Is Back",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "Residency: The Million Dollar Piano",
      "Song: The Bitch Is Back",
      "Opening songs",
      "Setlists",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22049",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from The Union featured in the original Million Dollar Piano set list?",
    "answers": [
      "Hey Ahab",
      "Monkey Suit",
      "Gone to Shiloh",
      "If It Wasn't for Bad"
    ],
    "correctAnswer": "Hey Ahab",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "Residency: The Million Dollar Piano",
      "Album: The Union",
      "Song: Hey Ahab",
      "Setlists",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22050",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Elton originally perform in tribute to Elizabeth Taylor during the Million Dollar Piano residency?",
    "answers": [
      "Tiny Dancer",
      "Blue Eyes",
      "Levon",
      "Your Song"
    ],
    "correctAnswer": "Blue Eyes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Concerts",
      "Residency: The Million Dollar Piano",
      "Song: Blue Eyes",
      "Related actor: Elizabeth Taylor",
      "Tribute performances",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22051",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song replaced Blue Eyes in the Million Dollar Piano set list in October 2012?",
    "answers": [
      "Daniel",
      "Sacrifice",
      "Empty Garden (Hey Hey Johnny)",
      "Candle in the Wind"
    ],
    "correctAnswer": "Empty Garden (Hey Hey Johnny)",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2012",
      "2010s",
      "Residency: The Million Dollar Piano",
      "Song: Empty Garden (Hey Hey Johnny)",
      "Song: Blue Eyes",
      "Setlists",
      "Source: https://www.eltonjohn.com/stories/elton-says-goodbye-to-the-million-dollar-piano"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22052",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Kanye West track features Elton John on piano and backing vocals?",
    "answers": [
      "Power",
      "Runaway",
      "Lost in the World",
      "All of the Lights"
    ],
    "correctAnswer": "All of the Lights",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Song: All of the Lights",
      "Co-subject: Kanye West",
      "Piano",
      "Backing vocals",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22053",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Queens of the Stone Age track features Elton John playing piano?",
    "answers": [
      "Fairweather Friends",
      "My God Is the Sun",
      "I Sat by the Ocean",
      "The Vampyre of Time and Memory"
    ],
    "correctAnswer": "Fairweather Friends",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Song: Fairweather Friends",
      "Co-subject: Queens of the Stone Age",
      "Piano",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22054",
    "category": "Music",
    "topic": "Elton John",
    "question": "On the title track of which 2013 Fall Out Boy album did Elton John sing?",
    "answers": [
      "American Beauty/American Psycho",
      "Save Rock and Roll",
      "Folie à Deux",
      "Mania"
    ],
    "correctAnswer": "Save Rock and Roll",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2013",
      "2010s",
      "Album: Save Rock and Roll",
      "Song: Save Rock and Roll",
      "Co-subject: Fall Out Boy",
      "Guest vocals",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22055",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which track on Hurts' 2013 album Exile features Elton John on piano?",
    "answers": [
      "Miracle",
      "Blind",
      "Help",
      "The Road"
    ],
    "correctAnswer": "Help",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2013",
      "2010s",
      "Album: Exile",
      "Song: Help",
      "Co-subject: Hurts",
      "Piano",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22056",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which duet by Gary Barlow and Elton John was released as a UK single in January 2014?",
    "answers": [
      "Let Me Go",
      "Since I Saw You Last",
      "Jump",
      "Face to Face"
    ],
    "correctAnswer": "Face to Face",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2014",
      "2010s",
      "Song: Face to Face",
      "Co-subject: Gary Barlow",
      "Duets",
      "UK singles",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review",
      "Source: https://www.officialcharts.com/chart-news/gary-barlows-biggest-solo-hits-on-the-official-chart__31684/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22057",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which award was presented to Elton John as its inaugural recipient in September 2013?",
    "answers": [
      "BRITs Icon Award",
      "BRITs Rising Star Award",
      "BRIT Billion Award",
      "Mercury Prize"
    ],
    "correctAnswer": "BRITs Icon Award",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "2013",
      "2010s",
      "BRIT Awards",
      "BRITs Icon Award",
      "Award winners",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22058",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which American music festival did Elton John perform at in June 2014, his first US music festival appearance?",
    "answers": [
      "Coachella",
      "Bonnaroo",
      "Lollapalooza",
      "Austin City Limits"
    ],
    "correctAnswer": "Bonnaroo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Music festivals",
      "UK music",
      "2014",
      "2010s",
      "Bonnaroo",
      "US concerts",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22059",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the name of Elton John's weekly radio programme launched on Apple Music in 2015?",
    "answers": [
      "Rocket Radio",
      "The Elton Hour",
      "Rocket Hour",
      "Rocket Man Live"
    ],
    "correctAnswer": "Rocket Hour",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Radio",
      "UK music",
      "2015",
      "2010s",
      "Radio programme: Rocket Hour",
      "Apple Music",
      "Radio presenting",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22060",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who arranged the horns on Elton John's Wonderful Crazy Night album?",
    "answers": [
      "Gabriel Witcher",
      "Paul Buckmaster",
      "Del Newman",
      "Guy Babylon"
    ],
    "correctAnswer": "Gabriel Witcher",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Wonderful Crazy Night",
      "Arranger: Gabriel Witcher",
      "Horn arrangements",
      "Source: https://www.eltonjohn.com/discography/wonderful-crazy-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22061",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK albums chart peak of Wonderful Crazy Night?",
    "answers": [
      "1",
      "6",
      "3",
      "12"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Wonderful Crazy Night",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/wonderful-crazy-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22062",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Wonderful Crazy Night single became Elton John's 72nd entry on the Billboard Adult Contemporary chart?",
    "answers": [
      "Looking Up",
      "Blue Wonderful",
      "A Good Heart",
      "Claw Hammer"
    ],
    "correctAnswer": "A Good Heart",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Wonderful Crazy Night",
      "Song: A Good Heart",
      "Billboard Adult Contemporary",
      "Chart milestones",
      "Source: https://www.eltonjohn.com/discography/wonderful-crazy-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22063",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the standard ten-track edition of Wonderful Crazy Night?",
    "answers": [
      "Tambourine",
      "Guilty Pleasure",
      "Looking Up",
      "The Open Chord"
    ],
    "correctAnswer": "The Open Chord",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Wonderful Crazy Night",
      "Song: The Open Chord",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/discography/wonderful-crazy-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22064",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which track was included on the super deluxe edition of Wonderful Crazy Night but not the ordinary deluxe edition?",
    "answers": [
      "No Monsters",
      "Free and Easy",
      "England and America",
      "Claw Hammer"
    ],
    "correctAnswer": "No Monsters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Wonderful Crazy Night",
      "Song: No Monsters",
      "Bonus tracks",
      "Super deluxe editions",
      "Source: https://www.eltonjohn.com/discography/wonderful-crazy-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22065",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John title from Wonderful Crazy Night: Claw ___.",
    "answers": [
      "Hand",
      "Hammer",
      "Machine",
      "Mark"
    ],
    "correctAnswer": "Hammer",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing words",
      "UK music",
      "Album: Wonderful Crazy Night",
      "Song: Claw Hammer",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/wonderful-crazy-night"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22066",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which London international railway station did Elton John give a surprise piano performance in February 2016?",
    "answers": [
      "Paddington",
      "Waterloo",
      "St Pancras International",
      "Victoria"
    ],
    "correctAnswer": "St Pancras International",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2016",
      "2010s",
      "St Pancras International",
      "London",
      "Piano",
      "Surprise performances",
      "Source: https://www.eltonjohn.com/stories/elton-visits-with-fans-at-hmv-and-kings-cross-st-pancras"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22067",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two artists joined Elton John for the 2018 version of Bennie and the Jets on Revamp?",
    "answers": [
      "Lady Gaga and Sam Smith",
      "Ed Sheeran and Stormzy",
      "Miley Cyrus and Q-Tip",
      "Pink and Logic"
    ],
    "correctAnswer": "Pink and Logic",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "2018",
      "2010s",
      "Album: Revamp",
      "Song: Bennie and the Jets",
      "Co-subject: Pink",
      "Co-subject: Logic",
      "Alternate versions",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22068",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which band recorded We All Fall in Love Sometimes for the 2018 tribute album Revamp?",
    "answers": [
      "Coldplay",
      "The Killers",
      "Muse",
      "Keane"
    ],
    "correctAnswer": "Coldplay",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "2018",
      "2010s",
      "Album: Revamp",
      "Song: We All Fall in Love Sometimes",
      "Cover artist: Coldplay",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22069",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer covered I Guess That's Why They Call It the Blues on Revamp?",
    "answers": [
      "Ariana Grande",
      "Alessia Cara",
      "Dua Lipa",
      "Jess Glynne"
    ],
    "correctAnswer": "Alessia Cara",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Revamp",
      "Song: I Guess That's Why They Call It the Blues",
      "Cover artist: Alessia Cara",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22070",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which group covered Someone Saved My Life Tonight for Revamp?",
    "answers": [
      "Coldplay",
      "The Lumineers",
      "Mumford & Sons",
      "The Killers"
    ],
    "correctAnswer": "Mumford & Sons",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Revamp",
      "Song: Someone Saved My Life Tonight",
      "Cover artist: Mumford & Sons",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22071",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer recorded Daniel for the 2018 tribute album Revamp?",
    "answers": [
      "Ed Sheeran",
      "James Bay",
      "George Ezra",
      "Sam Smith"
    ],
    "correctAnswer": "Sam Smith",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "2018",
      "2010s",
      "Album: Revamp",
      "Song: Daniel",
      "Cover artist: Sam Smith",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22072",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which rapper and singer recorded Don't Go Breaking My Heart for Revamp?",
    "answers": [
      "Q-Tip and Demi Lovato",
      "Logic and Pink",
      "Jay-Z and Beyoncé",
      "Common and Alicia Keys"
    ],
    "correctAnswer": "Q-Tip and Demi Lovato",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Revamp",
      "Song: Don't Go Breaking My Heart",
      "Cover artist: Q-Tip",
      "Cover artist: Demi Lovato",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22073",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which band recorded Goodbye Yellow Brick Road for the 2018 tribute album Revamp?",
    "answers": [
      "Foo Fighters",
      "Queens of the Stone Age",
      "Pearl Jam",
      "The Black Keys"
    ],
    "correctAnswer": "Queens of the Stone Age",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "2018",
      "2010s",
      "Album: Revamp",
      "Song: Goodbye Yellow Brick Road",
      "Cover artist: Queens of the Stone Age",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22074",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer covered Sorry Seems to Be the Hardest Word for Revamp?",
    "answers": [
      "Jennifer Hudson",
      "Alicia Keys",
      "Mary J. Blige",
      "Toni Braxton"
    ],
    "correctAnswer": "Mary J. Blige",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Revamp",
      "Song: Sorry Seems to Be the Hardest Word",
      "Cover artist: Mary J. Blige",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22075",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John composition was the only song covered on both Revamp and Restoration in 2018?",
    "answers": [
      "Your Song",
      "Border Song",
      "Daniel",
      "Mona Lisas and Mad Hatters"
    ],
    "correctAnswer": "Mona Lisas and Mad Hatters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "2018",
      "2010s",
      "Album: Revamp",
      "Album: Restoration",
      "Song: Mona Lisas and Mad Hatters",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/eltonlive",
      "Source: https://www.eltonjohn.com/stories/revamp-out-now",
      "Source: https://us-store.eltonjohn.com/products/restoration-vinyl"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22076",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which member of Elton John's songwriting partnership was executive producer of the country tribute album Restoration?",
    "answers": [
      "Bernie Taupin",
      "Tim Rice",
      "Gary Osborne",
      "Lee Hall"
    ],
    "correctAnswer": "Bernie Taupin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Cover versions",
      "Album: Restoration",
      "Executive producer: Bernie Taupin",
      "Country music",
      "Tribute albums",
      "Source: https://www.eltonjohn.com/stories/wishing-bernie-taupin-a-very-happy-birthday"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22077",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country singer performed the final track, Border Song, on Restoration?",
    "answers": [
      "Vince Gill",
      "Willie Nelson",
      "Chris Stapleton",
      "Dierks Bentley"
    ],
    "correctAnswer": "Willie Nelson",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Restoration",
      "Song: Border Song",
      "Cover artist: Willie Nelson",
      "Country music",
      "Closing tracks",
      "Source: https://www.eltonjohn.com/stories/wishing-bernie-taupin-a-very-happy-birthday"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22078",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two singers recorded This Train Don't Stop There Anymore on Restoration?",
    "answers": [
      "Dolly Parton and Rhonda Vincent",
      "Miranda Lambert and Maren Morris",
      "Rosanne Cash and Emmylou Harris",
      "Kacey Musgraves and Lee Ann Womack"
    ],
    "correctAnswer": "Rosanne Cash and Emmylou Harris",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Restoration",
      "Song: This Train Don't Stop There Anymore",
      "Cover artist: Rosanne Cash",
      "Cover artist: Emmylou Harris",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/wishing-bernie-taupin-a-very-happy-birthday"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22079",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country duo recorded Take Me to the Pilot for Restoration?",
    "answers": [
      "Brooks & Dunn",
      "Dan + Shay",
      "Florida Georgia Line",
      "Brothers Osborne"
    ],
    "correctAnswer": "Brothers Osborne",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Restoration",
      "Song: Take Me to the Pilot",
      "Cover artist: Brothers Osborne",
      "Country music",
      "Source: https://www.eltonjohn.com/stories/wishing-bernie-taupin-a-very-happy-birthday"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22080",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Kacey Musgraves record for the 2018 Elton John tribute album Restoration?",
    "answers": [
      "Roy Rogers",
      "Honky Cat",
      "Border Song",
      "I Want Love"
    ],
    "correctAnswer": "Roy Rogers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "2018",
      "2010s",
      "Album: Restoration",
      "Song: Roy Rogers",
      "Cover artist: Kacey Musgraves",
      "Country music",
      "Source: https://us-store.eltonjohn.com/products/restoration-vinyl"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22081",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Dolly Parton and Rhonda Vincent record together for Restoration?",
    "answers": [
      "Believe",
      "Please",
      "Sacrifice",
      "Blessed"
    ],
    "correctAnswer": "Please",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Cover versions",
      "UK music",
      "Album: Restoration",
      "Song: Please",
      "Cover artist: Dolly Parton",
      "Cover artist: Rhonda Vincent",
      "Duets",
      "Source: https://us-store.eltonjohn.com/products/restoration-vinyl"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22082",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 2017 Elton John compilation celebrated the fiftieth anniversary of his songwriting partnership with Bernie Taupin?",
    "answers": [
      "Jewel Box",
      "Love Songs",
      "Diamonds",
      "Rare Masters"
    ],
    "correctAnswer": "Diamonds",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Compilations",
      "UK music",
      "2017",
      "2010s",
      "Album: Diamonds",
      "Songwriter: Bernie Taupin",
      "Anniversary releases",
      "Source: https://www.eltonjohn.com/stories/diamonds-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22083",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart debut position of Diamonds in 2017?",
    "answers": [
      "1",
      "2",
      "10",
      "5"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Compilations",
      "UK music",
      "2017",
      "2010s",
      "Album: Diamonds",
      "UK Albums Chart",
      "Chart debuts",
      "Source: https://www.eltonjohn.com/stories/10-things-about-diamonds"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22084",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John compilation was issued on a Dodgers-themed picture disc in 2022?",
    "answers": [
      "Diamonds",
      "Jewel Box",
      "Rare Masters",
      "Rocket Man: The Definitive Hits"
    ],
    "correctAnswer": "Diamonds",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Compilations",
      "UK music",
      "2022",
      "2020s",
      "Album: Diamonds",
      "Picture discs",
      "Vinyl editions",
      "Los Angeles Dodgers",
      "Source: https://www.eltonjohn.com/stories/10-things-about-diamonds"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22085",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which Pennsylvania city did Elton John's Farewell Yellow Brick Road tour begin in September 2018?",
    "answers": [
      "Philadelphia",
      "Allentown",
      "Pittsburgh",
      "Harrisburg"
    ],
    "correctAnswer": "Allentown",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2018",
      "2010s",
      "Tour: Farewell Yellow Brick Road",
      "Allentown",
      "Pennsylvania",
      "Tour opening dates",
      "Source: https://www.eltonjohn.com/stories/2018-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22086",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the title of the 2018 John Lewis Christmas advertisement featuring Elton John's Your Song?",
    "answers": [
      "The Long Wait",
      "The Bear and the Hare",
      "The Boy & the Piano",
      "The Man on the Moon"
    ],
    "correctAnswer": "The Boy & the Piano",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Advertising",
      "2018",
      "2010s",
      "Song: Your Song",
      "John Lewis",
      "Advertisement: The Boy & the Piano",
      "Christmas advertising",
      "Source: https://www.eltonjohn.com/stories/2018-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22087",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced the reimagined versions of Elton John's hits for the 2019 Rocketman soundtrack?",
    "answers": [
      "George Martin",
      "Greg Penny",
      "T Bone Burnett",
      "Giles Martin"
    ],
    "correctAnswer": "Giles Martin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "2019",
      "2010s",
      "Film: Rocketman",
      "Producer: Giles Martin",
      "Film soundtracks",
      "Re-recordings",
      "Source: https://www.eltonjohn.com/stories/rocketman-soundtrack"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22088",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which actor performed the duet (I'm Gonna) Love Me Again with Elton John for Rocketman?",
    "answers": [
      "Taron Egerton",
      "Jamie Bell",
      "Richard Madden",
      "Kit Connor"
    ],
    "correctAnswer": "Taron Egerton",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film soundtracks",
      "UK music",
      "Film: Rocketman",
      "Song: (I'm Gonna) Love Me Again",
      "Co-subject: Taron Egerton",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/rocketman-soundtrack"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22089",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Taron Egerton sing with Elton John at his 2019 concert in Hove?",
    "answers": [
      "Rocket Man",
      "Your Song",
      "Tiny Dancer",
      "Daniel"
    ],
    "correctAnswer": "Your Song",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2019",
      "2010s",
      "Song: Your Song",
      "Co-subject: Taron Egerton",
      "Hove",
      "Live performances",
      "Source: https://www.eltonjohn.com/stories/your-song-hove"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22090",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which piano from an earlier Las Vegas residency did Elton use during his performance at the 2020 Academy Awards?",
    "answers": [
      "The Million Dollar Piano",
      "The Rocket Piano",
      "The Red Piano",
      "The Crystal Piano"
    ],
    "correctAnswer": "The Red Piano",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "2020",
      "2020s",
      "Academy Awards",
      "Residency: The Red Piano",
      "Piano",
      "Award performances",
      "Source: https://www.eltonjohn.com/stories/oscars-2020"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22091",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer performed Will We Talk? with Elton John at his foundation's 2020 Academy Awards viewing party?",
    "answers": [
      "Lewis Capaldi",
      "George Ezra",
      "Tom Grennan",
      "Sam Fender"
    ],
    "correctAnswer": "Sam Fender",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "2020",
      "2020s",
      "Song: Will We Talk?",
      "Co-subject: Sam Fender",
      "Elton John AIDS Foundation",
      "Academy Awards",
      "Charity events",
      "Source: https://www.eltonjohn.com/stories/oscars-2020"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22092",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of the 2019 Rocketman soundtrack?",
    "answers": [
      "5",
      "1",
      "2",
      "12"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "2019",
      "2010s",
      "Film: Rocketman",
      "Film soundtracks",
      "UK Albums Chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22093",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which new Elton John song was written for the 2019 remake of The Lion King?",
    "answers": [
      "The Trail We Blaze",
      "Never Too Late",
      "Love Builds a Garden",
      "Someday Out of the Blue"
    ],
    "correctAnswer": "Never Too Late",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Film soundtracks",
      "UK music",
      "2019",
      "2010s",
      "Film: The Lion King",
      "Song: Never Too Late",
      "Remakes",
      "Source: https://www.eltonjohn.com/stories/happy-birthday-elton-a-decade-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22094",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the title of Elton John's 2019 autobiography?",
    "answers": [
      "Elton",
      "Rocket Man",
      "Me",
      "My Life in Music"
    ],
    "correctAnswer": "Me",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Books",
      "2019",
      "2010s",
      "Book: Me",
      "Autobiographies",
      "Source: https://www.eltonjohn.com/stories/me-out-now"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22095",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many CDs were included in the original Jewel Box collection released in 2020?",
    "answers": [
      "3",
      "5",
      "10",
      "8"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "2020",
      "2020s",
      "Box set: Jewel Box",
      "CD editions",
      "Disc counts",
      "Source: https://store.eltonjohn.com/collections/bestsellers/products/jewel-box-8cd-boxset"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22096",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which music journalist collaborated with Elton John on the track-by-track commentary for the Deep Cuts section of Jewel Box?",
    "answers": [
      "Alexis Petridis",
      "David Hepworth",
      "Paul Morley",
      "Nick Kent"
    ],
    "correctAnswer": "Alexis Petridis",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Rare recordings",
      "Box set: Jewel Box",
      "Deep Cuts",
      "Music journalism",
      "Writer: Alexis Petridis",
      "Sleeve notes",
      "Source: https://store.eltonjohn.com/collections/bestsellers/products/jewel-box-8cd-boxset"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22097",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which music writer provided the narrative for the Rarities section of Jewel Box?",
    "answers": [
      "Mark Ellen",
      "Daryl Easlea",
      "Simon Reynolds",
      "Jon Savage"
    ],
    "correctAnswer": "Daryl Easlea",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Rare recordings",
      "Box set: Jewel Box",
      "Music journalism",
      "Writer: Daryl Easlea",
      "Sleeve notes",
      "Source: https://store.eltonjohn.com/collections/bestsellers/products/jewel-box-8cd-boxset"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22098",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which years are covered by the two B-sides discs in Elton John's Jewel Box collection?",
    "answers": [
      "1965–1971",
      "1970–1975",
      "1976–2005",
      "1980–2010"
    ],
    "correctAnswer": "1976–2005",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Box set: Jewel Box",
      "1976–2005",
      "B-sides",
      "Compilation track listings",
      "Source: https://store.eltonjohn.com/collections/bestsellers/products/jewel-box-8cd-boxset"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22099",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Bluesology A-side made its first appearance on an Elton John album or collection with the release of Jewel Box?",
    "answers": [
      "Come Back Baby",
      "Lady Samantha",
      "Rock and Roll Madonna",
      "Mr. Frantic"
    ],
    "correctAnswer": "Mr. Frantic",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Box set: Jewel Box",
      "Related act: Bluesology",
      "Song: Mr. Frantic",
      "Archive releases",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22100",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the B-side of Elton John's first solo single?",
    "answers": [
      "Here's to the Next Time",
      "All Across the Havens",
      "Grey Seal",
      "Bad Side of the Moon"
    ],
    "correctAnswer": "Here's to the Next Time",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Debut singles",
      "Song: Here's to the Next Time",
      "B-sides",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22101",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song was the B-side of Elton John's second solo single?",
    "answers": [
      "Here's to the Next Time",
      "All Across the Havens",
      "Into the Old Man's Shoes",
      "Skyline Pigeon"
    ],
    "correctAnswer": "All Across the Havens",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Early singles",
      "Song: All Across the Havens",
      "B-sides",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22102",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrumental group featuring Elton John issued a Decca single of the Dick Barton theme in 1969?",
    "answers": [
      "Hookfoot",
      "Bluesology",
      "Bread and Beer Band",
      "Mr. Bloe"
    ],
    "correctAnswer": "Bread and Beer Band",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "1969",
      "1960s",
      "Related act: Bread and Beer Band",
      "Song: Dick Barton theme",
      "Decca Records",
      "Instrumentals",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22103",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which band recorded 71-75 New Oxford Street and Get Out of This Town on a 1971 single?",
    "answers": [
      "Hookfoot",
      "The Move",
      "The Nice",
      "Mr. Bloe"
    ],
    "correctAnswer": "Mr. Bloe",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Rare recordings",
      "1971",
      "1970s",
      "Related act: Mr. Bloe",
      "Song: 71-75 New Oxford Street",
      "Song: Get Out of This Town",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22104",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song intended for Tumbleweed Connection remained unreleased until the 2020 Jewel Box collection?",
    "answers": [
      "Rolling Western Union",
      "Amoreena",
      "Country Comfort",
      "Talking Old Soldiers"
    ],
    "correctAnswer": "Rolling Western Union",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "2020",
      "2020s",
      "Album: Tumbleweed Connection",
      "Box set: Jewel Box",
      "Song: Rolling Western Union",
      "Archive releases",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22105",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which early orchestral arranger worked on Elton John's demos of When the First Tear Shows and Tartan Coloured Lady?",
    "answers": [
      "Paul Buckmaster",
      "Zach Laurence",
      "Del Newman",
      "George Martin"
    ],
    "correctAnswer": "Zach Laurence",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "Song: When the First Tear Shows",
      "Song: Tartan Coloured Lady",
      "Arranger: Zach Laurence",
      "Orchestral arrangements",
      "Demos",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22106",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two rappers joined Elton John on Always Love You on The Lockdown Sessions?",
    "answers": [
      "Young Thug and Nicki Minaj",
      "Drake and Cardi B",
      "Travis Scott and Doja Cat",
      "Kendrick Lamar and Missy Elliott"
    ],
    "correctAnswer": "Young Thug and Nicki Minaj",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: Always Love You",
      "Co-subject: Young Thug",
      "Co-subject: Nicki Minaj",
      "Rap",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22107",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which American duo collaborated with Elton John on Learn to Fly?",
    "answers": [
      "Twenty One Pilots",
      "Surfaces",
      "The Chainsmokers",
      "MGMT"
    ],
    "correctAnswer": "Surfaces",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: Learn to Fly",
      "Co-subject: Surfaces",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22108",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer collaborated with Elton John on After All?",
    "answers": [
      "Shawn Mendes",
      "Sam Smith",
      "Charlie Puth",
      "George Ezra"
    ],
    "correctAnswer": "Charlie Puth",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: After All",
      "Co-subject: Charlie Puth",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22109",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Gorillaz song featuring Elton John and 6LACK appeared on The Lockdown Sessions?",
    "answers": [
      "Aries",
      "Désolé",
      "Momentary Bliss",
      "The Pink Phantom"
    ],
    "correctAnswer": "The Pink Phantom",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: The Pink Phantom",
      "Co-subject: Gorillaz",
      "Co-subject: 6LACK",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22110",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Pet Shop Boys song did Elton John record with Years & Years for The Lockdown Sessions?",
    "answers": [
      "It's a Sin",
      "West End Girls",
      "Being Boring",
      "Always on My Mind"
    ],
    "correctAnswer": "It's a Sin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: It's a Sin",
      "Co-subject: Years & Years",
      "Related act: Pet Shop Boys",
      "Cover versions",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22111",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Metallica song appears on The Lockdown Sessions in a recording led by Miley Cyrus?",
    "answers": [
      "Enter Sandman",
      "Nothing Else Matters",
      "One",
      "The Unforgiven"
    ],
    "correctAnswer": "Nothing Else Matters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: Nothing Else Matters",
      "Co-subject: Miley Cyrus",
      "Related act: Metallica",
      "Cover versions",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22112",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which British electronic musician collaborated with Elton John on Orbit?",
    "answers": [
      "Calvin Harris",
      "James Blake",
      "SG Lewis",
      "Fatboy Slim"
    ],
    "correctAnswer": "SG Lewis",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: Orbit",
      "Co-subject: SG Lewis",
      "Electronic music",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22113",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country singer recorded Beauty in the Bones with Elton John?",
    "answers": [
      "Luke Bryan",
      "Keith Urban",
      "Blake Shelton",
      "Jimmie Allen"
    ],
    "correctAnswer": "Jimmie Allen",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: Beauty in the Bones",
      "Co-subject: Jimmie Allen",
      "Country music",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22114",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Pearl Jam vocalist joined Elton John for E-Ticket?",
    "answers": [
      "Eddie Vedder",
      "Chris Cornell",
      "Scott Weiland",
      "Dave Grohl"
    ],
    "correctAnswer": "Eddie Vedder",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: E-Ticket",
      "Co-subject: Eddie Vedder",
      "Related act: Pearl Jam",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22115",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Fleetwood Mac singer recorded Stolen Car with Elton John?",
    "answers": [
      "Christine McVie",
      "Stevie Nicks",
      "Lindsey Buckingham",
      "Peter Green"
    ],
    "correctAnswer": "Stevie Nicks",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: Stolen Car",
      "Co-subject: Stevie Nicks",
      "Related act: Fleetwood Mac",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22116",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which country singer's recording of I'm Not Gonna Miss You closes The Lockdown Sessions in a duet version with Elton?",
    "answers": [
      "Kenny Rogers",
      "Johnny Cash",
      "Glen Campbell",
      "George Jones"
    ],
    "correctAnswer": "Glen Campbell",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Album: The Lockdown Sessions",
      "Song: I'm Not Gonna Miss You",
      "Co-subject: Glen Campbell",
      "Country music",
      "Duets",
      "Closing tracks",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22117",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK release year of The Lockdown Sessions?",
    "answers": [
      "2019",
      "2020",
      "2022",
      "2021"
    ],
    "correctAnswer": "2021",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Release history",
      "UK music",
      "2021",
      "2020s",
      "Album: The Lockdown Sessions",
      "UK releases",
      "Release years",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22118",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which video-conferencing platform was used for Elton John's remote recording session with Surfaces in March 2020?",
    "answers": [
      "Zoom",
      "Skype",
      "FaceTime",
      "Google Meet"
    ],
    "correctAnswer": "Zoom",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Recording credits",
      "2020",
      "2020s",
      "Co-subject: Surfaces",
      "Remote recording",
      "Zoom",
      "Source: https://www.eltonjohn.com/stories/the-lockdown-sessions:-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22119",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Paris landmark did Elton John and Charlie Puth perform After All for Global Citizen Live in 2021?",
    "answers": [
      "Arc de Triomphe",
      "Eiffel Tower",
      "Louvre",
      "Notre-Dame"
    ],
    "correctAnswer": "Eiffel Tower",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live performances",
      "UK music",
      "2021",
      "2020s",
      "Song: After All",
      "Co-subject: Charlie Puth",
      "Global Citizen Live",
      "Eiffel Tower",
      "Paris",
      "Source: https://www.eltonjohn.com/stories/the-lockdown-sessions:-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22120",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which electronic keyboard did Elton John use when composing After All at Charlie Puth's home?",
    "answers": [
      "Mellotron",
      "Hammond organ",
      "Fender Rhodes",
      "Clavinet"
    ],
    "correctAnswer": "Fender Rhodes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Songwriting",
      "UK music",
      "Song: After All",
      "Co-subject: Charlie Puth",
      "Fender Rhodes",
      "Keyboards",
      "Source: https://www.eltonjohn.com/stories/the-lockdown-sessions:-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22121",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which previously shelved early Elton John album received its first official release for Record Store Day in 2021?",
    "answers": [
      "Empty Sky",
      "Friends",
      "Rare Masters",
      "Regimental Sgt. Zippo"
    ],
    "correctAnswer": "Regimental Sgt. Zippo",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Rare recordings",
      "UK music",
      "2021",
      "2020s",
      "Album: Regimental Sgt. Zippo",
      "Record Store Day",
      "Archive releases",
      "Source: https://www.eltonjohn.com/stories/rsd-regimental-sgt-zippo"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22122",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which early Elton John guitarist produced sessions for the shelved Regimental Sgt. Zippo album?",
    "answers": [
      "Caleb Quaye",
      "Davey Johnstone",
      "Mick Ronson",
      "Eric Clapton"
    ],
    "correctAnswer": "Caleb Quaye",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Album: Regimental Sgt. Zippo",
      "Producer: Caleb Quaye",
      "Early recordings",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22123",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which early Elton John song was recorded in January 1968 with backing vocals added during the session for the orchestration of I've Been Loving You?",
    "answers": [
      "Lady Samantha",
      "Angel Tree",
      "Skyline Pigeon",
      "Come Back Baby"
    ],
    "correctAnswer": "Angel Tree",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "1968",
      "1960s",
      "Song: Angel Tree",
      "Song: I've Been Loving You",
      "Backing vocals",
      "Orchestral arrangements",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22124",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer joined Elton John on his 2022 single Hold Me Closer?",
    "answers": [
      "Dua Lipa",
      "Lady Gaga",
      "Britney Spears",
      "Kylie Minogue"
    ],
    "correctAnswer": "Britney Spears",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "2022",
      "2020s",
      "Song: Hold Me Closer",
      "Co-subject: Britney Spears",
      "Duets",
      "Source: https://www.officialcharts.com/songs/elton-john-britney-spears-hold-me-closer/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22125",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Gabriels vocalist joined Elton John for Are You Ready for Love at Glastonbury in 2023?",
    "answers": [
      "Brandon Flowers",
      "Stephen Sanchez",
      "Leon Bridges",
      "Jacob Lusk"
    ],
    "correctAnswer": "Jacob Lusk",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2023",
      "2020s",
      "Glastonbury Festival",
      "Song: Are You Ready for Love",
      "Co-subject: Jacob Lusk",
      "Related act: Gabriels",
      "Source: https://www.itv.com/news/westcountry/2023-06-25/elton-john-joined-by-special-guests-on-glastonburys-pyramid-stage"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22126",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer performed his own song Until I Found You during Elton John's Glastonbury set in 2023?",
    "answers": [
      "Stephen Sanchez",
      "Sam Fender",
      "Tom Grennan",
      "George Ezra"
    ],
    "correctAnswer": "Stephen Sanchez",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2023",
      "2020s",
      "Glastonbury Festival",
      "Song: Until I Found You",
      "Co-subject: Stephen Sanchez",
      "Guest performances",
      "Source: https://www.itv.com/news/westcountry/2023-06-25/elton-john-joined-by-special-guests-on-glastonburys-pyramid-stage"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22127",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who joined Elton John for Don't Go Breaking My Heart at Glastonbury in 2023?",
    "answers": [
      "Kiki Dee",
      "Rina Sawayama",
      "Dua Lipa",
      "Brandi Carlile"
    ],
    "correctAnswer": "Rina Sawayama",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2023",
      "2020s",
      "Glastonbury Festival",
      "Song: Don't Go Breaking My Heart",
      "Co-subject: Rina Sawayama",
      "Duets",
      "Source: https://www.itv.com/news/westcountry/2023-06-25/elton-john-joined-by-special-guests-on-glastonburys-pyramid-stage"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22128",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Killers frontman sang Tiny Dancer with Elton John at Glastonbury in 2023?",
    "answers": [
      "Dave Keuning",
      "Mark Stoermer",
      "Brandon Flowers",
      "Ronnie Vannucci Jr."
    ],
    "correctAnswer": "Brandon Flowers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2023",
      "2020s",
      "Glastonbury Festival",
      "Song: Tiny Dancer",
      "Co-subject: Brandon Flowers",
      "Related act: The Killers",
      "Source: https://www.abc.net.au/news/2023-06-26/glastonbury-2023-elton-john-special-guests-cate-blanchett/102522698",
      "Source: https://www.itv.com/news/westcountry/2023-06-25/elton-john-joined-by-special-guests-on-glastonburys-pyramid-stage"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22129",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Stockholm arena hosted the final concert of Elton John's Farewell Yellow Brick Road tour?",
    "answers": [
      "Avicii Arena",
      "Friends Arena",
      "Cirkus",
      "Tele2 Arena"
    ],
    "correctAnswer": "Tele2 Arena",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Tour: Farewell Yellow Brick Road",
      "Venue: Tele2 Arena",
      "Stockholm",
      "Final concerts",
      "Source: https://www.eltonjohn.com/stories/2023the-year-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22130",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Rolling Stones album released in 2023 features Elton John on piano on Get Close and Live by the Sword?",
    "answers": [
      "Hackney Diamonds",
      "Blue & Lonesome",
      "A Bigger Bang",
      "Bridges to Babylon"
    ],
    "correctAnswer": "Hackney Diamonds",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2023",
      "2020s",
      "Co-subject: The Rolling Stones",
      "Album: Hackney Diamonds",
      "Song: Get Close",
      "Song: Live by the Sword",
      "Piano",
      "Source: https://www.eltonjohn.com/stories/2023the-year-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22131",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Elton John perform at Bernie Taupin's Rock and Roll Hall of Fame induction in 2023?",
    "answers": [
      "Your Song",
      "Tiny Dancer",
      "Daniel",
      "Rocket Man"
    ],
    "correctAnswer": "Tiny Dancer",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2023",
      "2020s",
      "Song: Tiny Dancer",
      "Songwriter: Bernie Taupin",
      "Rock & Roll Hall of Fame",
      "Award performances",
      "Source: https://www.eltonjohn.com/stories/2023the-year-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22132",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Irish singer's Guiding Light was re-recorded with Elton John, Ed Sheeran and Keith Urban in 2023?",
    "answers": [
      "Damien Rice",
      "Hozier",
      "Foy Vance",
      "Glen Hansard"
    ],
    "correctAnswer": "Foy Vance",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2023",
      "2020s",
      "Song: Guiding Light",
      "Co-subject: Foy Vance",
      "Co-subject: Ed Sheeran",
      "Co-subject: Keith Urban",
      "Re-recordings",
      "Source: https://www.eltonjohn.com/stories/2023the-year-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22133",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 2023 Dolly Parton album features her duet with Elton John on Don't Let the Sun Go Down on Me?",
    "answers": [
      "Pure & Simple",
      "Blue Smoke",
      "Better Day",
      "Rockstar"
    ],
    "correctAnswer": "Rockstar",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2023",
      "2020s",
      "Album: Rockstar",
      "Song: Don't Let the Sun Go Down on Me",
      "Co-subject: Dolly Parton",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/2023the-year-in-review"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22134",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which concert special earned Elton John the Emmy that completed his EGOT in 2024?",
    "answers": [
      "Elton John Live: Farewell from Dodger Stadium",
      "Elton 60",
      "The Red Piano",
      "One Night Only"
    ],
    "correctAnswer": "Elton John Live: Farewell from Dodger Stadium",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "2024",
      "2020s",
      "Concert special: Elton John Live: Farewell from Dodger Stadium",
      "Emmy Awards",
      "EGOT",
      "Award winners",
      "Source: https://www.eltonjohn.com/stories/elton-reaches-milestone-egot-status-after-monumental-win-at-the-2024-emmy-awards"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22135",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which fashion house designed Elton John's wardrobe for the Farewell Yellow Brick Road tour?",
    "answers": [
      "Versace",
      "Gucci",
      "Prada",
      "Dior"
    ],
    "correctAnswer": "Gucci",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Stage costumes",
      "Tour: Farewell Yellow Brick Road",
      "Designer: Gucci",
      "Source: https://www.eltonjohn.com/stories/farewell-yellow-brick-road-memories-of-my-life-on-tour-set-for-release"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22136",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who wrote the foreword to Elton John's Farewell Yellow Brick Road: Memories of My Life on Tour?",
    "answers": [
      "Bernie Taupin",
      "Ray Cooper",
      "David Furnish",
      "Davey Johnstone"
    ],
    "correctAnswer": "David Furnish",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Books",
      "Book: Farewell Yellow Brick Road: Memories of My Life on Tour",
      "Related person: David Furnish",
      "Forewords",
      "Source: https://www.eltonjohn.com/stories/farewell-yellow-brick-road-memories-of-my-life-on-tour-set-for-release"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22137",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John and Brandi Carlile's Who Believes in Angels?",
    "answers": [
      "T Bone Burnett",
      "Greg Penny",
      "Giles Martin",
      "Andrew Watt"
    ],
    "correctAnswer": "Andrew Watt",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Who Believes in Angels?",
      "Co-subject: Brandi Carlile",
      "Producer: Andrew Watt",
      "Source: https://www.eltonjohn.com/stories/who-believes-in-angels-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22138",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which Los Angeles studio was Who Believes in Angels? recorded in 2023?",
    "answers": [
      "Sunset Sound",
      "Capitol Studios",
      "Sound City",
      "The Village"
    ],
    "correctAnswer": "Sunset Sound",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "2023",
      "2020s",
      "Album: Who Believes in Angels?",
      "Sunset Sound",
      "Recording studios",
      "Los Angeles",
      "Source: https://www.eltonjohn.com/stories/who-believes-in-angels-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22139",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which American singer-songwriter is named in the opening song of Who Believes in Angels?",
    "answers": [
      "Carole King",
      "Laura Nyro",
      "Joni Mitchell",
      "Carly Simon"
    ],
    "correctAnswer": "Laura Nyro",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Albums",
      "Album: Who Believes in Angels?",
      "Song: The Rose of Laura Nyro",
      "Related artist: Laura Nyro",
      "Song titles",
      "Source: https://www.eltonjohn.com/stories/who-believes-in-angels-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22140",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song on Who Believes in Angels? grew from a guitar riff Andrew Watt had written at the age of 16?",
    "answers": [
      "Swing for the Fences",
      "Never Too Late",
      "The River Man",
      "A Little Light"
    ],
    "correctAnswer": "The River Man",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "UK music",
      "Album: Who Believes in Angels?",
      "Song: The River Man",
      "Related musician: Andrew Watt",
      "Guitar riffs",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/who-believes-in-angels-song-by-song"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22141",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which numbered UK chart-topping album for Elton John was Who Believes in Angels?",
    "answers": [
      "7th",
      "8th",
      "12th",
      "10th"
    ],
    "correctAnswer": "10th",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "Album: Who Believes in Angels?",
      "UK Albums Chart",
      "Number-one albums",
      "Chart milestones",
      "Source: https://www.eltonjohn.com/stories/six-elton-john-albums-in-2025-the-most-of-any-year"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22142",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which West End musical featuring songs by Elton John issued its original London cast recording in September 2025?",
    "answers": [
      "The Devil Wears Prada",
      "Tammy Faye",
      "Billy Elliot",
      "Aida"
    ],
    "correctAnswer": "The Devil Wears Prada",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "2025",
      "2020s",
      "Musical: The Devil Wears Prada",
      "Cast recordings",
      "West End",
      "Source: https://www.eltonjohn.com/stories/six-elton-john-albums-in-2025-the-most-of-any-year"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22143",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two lyricists worked on Elton John's The Devil Wears Prada musical?",
    "answers": [
      "Tim Rice and Lee Hall",
      "Shaina Taub and Mark Sonnenblick",
      "Bernie Taupin and Gary Osborne",
      "Alan Menken and Stephen Schwartz"
    ],
    "correctAnswer": "Shaina Taub and Mark Sonnenblick",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Musical theatre",
      "Musical: The Devil Wears Prada",
      "Lyricist: Shaina Taub",
      "Lyricist: Mark Sonnenblick",
      "Songwriting",
      "Source: https://www.eltonjohn.com/stories/six-elton-john-albums-in-2025-the-most-of-any-year"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22144",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London theatre supplied the recordings for Who Believes in Angels? Live, issued in November 2025?",
    "answers": [
      "Royal Albert Hall",
      "Theatre Royal Drury Lane",
      "London Palladium",
      "Victoria Palace Theatre"
    ],
    "correctAnswer": "London Palladium",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "2025",
      "2020s",
      "Album: Who Believes in Angels? Live",
      "Venue: London Palladium",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/stories/six-elton-john-albums-in-2025-the-most-of-any-year"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22145",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 2025 Spinal Tap album features Elton John on two songs?",
    "answers": [
      "Break Like the Wind",
      "Back from the Dead",
      "Smell the Glove",
      "The End Continues"
    ],
    "correctAnswer": "The End Continues",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "2025",
      "2020s",
      "Album: The End Continues",
      "Co-subject: Spinal Tap",
      "Guest performances",
      "Source: https://www.eltonjohn.com/stories/six-elton-john-albums-in-2025-the-most-of-any-year"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22146",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Sam Fender song released on the deluxe People Watching album features Elton John on piano?",
    "answers": [
      "Talk to You",
      "People Watching",
      "Seventeen Going Under",
      "Hypersonic Missiles"
    ],
    "correctAnswer": "Talk to You",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "UK music",
      "Song: Talk to You",
      "Album: People Watching",
      "Co-subject: Sam Fender",
      "Piano",
      "Deluxe editions",
      "Source: https://www.eltonjohn.com/stories/six-elton-john-albums-in-2025-the-most-of-any-year"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22147",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which songwriting organisation named Elton John its first-ever President in 2026?",
    "answers": [
      "Songwriters Hall of Fame",
      "The Ivors Academy",
      "The Recording Academy",
      "British Phonographic Industry"
    ],
    "correctAnswer": "The Ivors Academy",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Honours",
      "2026",
      "2020s",
      "The Ivors Academy",
      "Songwriting organisations",
      "Appointments",
      "Source: https://www.umusicpub.com/us/news/elton-john-rosalia-and-lily-allen-honoured-at-the-71st-ivor-novello-awards"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22148",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which London venue did Elton John inaugurate with a concert on 28 September 2026?",
    "answers": [
      "ABBA Arena",
      "The O2",
      "Apple Music Hall",
      "Roundhouse"
    ],
    "correctAnswer": "Apple Music Hall",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2026",
      "2020s",
      "Venue: Apple Music Hall",
      "London",
      "Venue openings",
      "Source: https://music.apple.com/us/album/apple-music-live/6828442730"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22149",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which month of 2026 was Elton John's Apple Music Live album released?",
    "answers": [
      "June",
      "August",
      "December",
      "October"
    ],
    "correctAnswer": "October",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Live albums",
      "UK music",
      "2026",
      "2020s",
      "Album: Apple Music Live",
      "Release dates",
      "Source: https://music.apple.com/us/album/apple-music-live/6828442730"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22150",
    "category": "Music",
    "topic": "Elton John",
    "question": "At which former London power station did Elton John perform at the launch of Apple Music Hall in 2026?",
    "answers": [
      "Battersea",
      "Bankside",
      "Lots Road",
      "Greenwich"
    ],
    "correctAnswer": "Battersea",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Concerts",
      "UK music",
      "2026",
      "2020s",
      "Venue: Apple Music Hall",
      "Battersea Power Station",
      "London",
      "Venue openings",
      "Source: https://www.nme.com/news/music/watch-elton-john-open-apple-music-hall-london-livestream-battersea-power-station-3971308",
      "Source: https://www.apple.com/newsroom/2026/09/apple-opens-apple-music-hall-a-state-of-the-art-live-music-venue-in-london/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22151",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Irish singer collaborated with Elton John on a new version of Step Into Christmas in November 2026?",
    "answers": [
      "Enya",
      "CMAT",
      "Sinéad O'Connor",
      "Imelda May"
    ],
    "correctAnswer": "CMAT",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Singles",
      "UK music",
      "2026",
      "2020s",
      "Song: Step Into Christmas",
      "Co-subject: CMAT",
      "Christmas music",
      "Alternate versions",
      "Source: https://www.the-independent.com/arts-entertainment/music/news/elton-john-christmas-song-cmat-amazon-charts-b3079562.html"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22152",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John studio album received an expanded anniversary edition on 20 November 2026?",
    "answers": [
      "Blue Moves",
      "Caribou",
      "Rock of the Westies",
      "Honky Château"
    ],
    "correctAnswer": "Rock of the Westies",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Reissues",
      "UK music",
      "2026",
      "2020s",
      "Album: Rock of the Westies",
      "Anniversary editions",
      "Release dates",
      "Source: https://store.eltonjohn.com/collections/rock-of-the-westies/products/rock-of-the-westies-50th-anniversary-edition-2cd?currency=GBP"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22153",
    "category": "Music",
    "topic": "Elton John",
    "question": "What type of previously unreleased recordings formed the bonus CD of the 2026 Rock of the Westies anniversary edition?",
    "answers": [
      "Live orchestral recordings",
      "Instrumental remixes",
      "Radio interviews",
      "Piano and vocal versions"
    ],
    "correctAnswer": "Piano and vocal versions",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Reissues",
      "UK music",
      "2026",
      "2020s",
      "Album: Rock of the Westies",
      "Anniversary editions",
      "Bonus discs",
      "Piano",
      "Vocal recordings",
      "Source: https://store.eltonjohn.com/collections/rock-of-the-westies/products/rock-of-the-westies-50th-anniversary-edition-2cd?currency=GBP"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22154",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which duet with Kiki Dee appeared on the B-side of the original Don't Go Breaking My Heart single?",
    "answers": [
      "Snow Queen",
      "True Love",
      "Act of War",
      "Wrap Her Up"
    ],
    "correctAnswer": "Snow Queen",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Snow Queen",
      "Song: Don't Go Breaking My Heart",
      "Co-subject: Kiki Dee",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides",
      "Source: https://www.45cat.com/record/rokn512"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22155",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer inspired the lyrics of Elton John and Kiki Dee's Snow Queen?",
    "answers": [
      "Diana Ross",
      "Cher",
      "Tina Turner",
      "Dusty Springfield"
    ],
    "correctAnswer": "Cher",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "B-sides",
      "Song: Snow Queen",
      "Co-subject: Kiki Dee",
      "Related artist: Cher",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22156",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which French singer recorded Les Aveux and Donner Pour Donner with Elton John?",
    "answers": [
      "Françoise Hardy",
      "Sylvie Vartan",
      "France Gall",
      "Dalida"
    ],
    "correctAnswer": "France Gall",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Les Aveux",
      "Song: Donner Pour Donner",
      "Co-subject: France Gall",
      "Duets",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22157",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which English-language Elton John single was adapted from the French song J'veux d'la tendresse?",
    "answers": [
      "Little Jeannie",
      "Blue Eyes",
      "Part-Time Love",
      "Nobody Wins"
    ],
    "correctAnswer": "Nobody Wins",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Nobody Wins",
      "Related song: J'veux d'la tendresse",
      "Song adaptations",
      "French-language songs",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22158",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from the A Single Man sessions was released as the B-side of Little Jeannie?",
    "answers": [
      "Conquer the Sun",
      "Steal Away Child",
      "White Man Danger",
      "Tactics"
    ],
    "correctAnswer": "Conquer the Sun",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Album: A Single Man",
      "Song: Little Jeannie",
      "Song: Conquer the Sun",
      "Archive recordings",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22159",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song backed Elton John's Empty Garden (Hey Hey Johnny) single and featured in the film Summer Lovers?",
    "answers": [
      "The Retreat",
      "Take Me Down to the Ocean",
      "Fools in Fashion",
      "Love So Cold"
    ],
    "correctAnswer": "Take Me Down to the Ocean",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Empty Garden (Hey Hey Johnny)",
      "Song: Take Me Down to the Ocean",
      "Film: Summer Lovers",
      "Film soundtracks",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22160",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Toto guitarist contributed to Elton John's B-side The Retreat?",
    "answers": [
      "David Paich",
      "Steve Porcaro",
      "Steve Lukather",
      "Jeff Porcaro"
    ],
    "correctAnswer": "Steve Lukather",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: The Retreat",
      "Guest musician: Steve Lukather",
      "Related act: Toto",
      "Guitar",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22161",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Toto keyboard player contributed organ to The Retreat?",
    "answers": [
      "Steve Porcaro",
      "Steve Lukather",
      "Bobby Kimball",
      "David Paich"
    ],
    "correctAnswer": "David Paich",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: The Retreat",
      "Guest musician: David Paich",
      "Related act: Toto",
      "Organ",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22162",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1990 Elton John B-side was co-produced by James Newton Howard?",
    "answers": [
      "Medicine Man",
      "Love Is a Cannibal",
      "Dancing in the End Zone",
      "Rope Around a Fool"
    ],
    "correctAnswer": "Medicine Man",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "1990",
      "1990s",
      "Song: Medicine Man",
      "Producer: James Newton Howard",
      "Co-production",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22163",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which of these Elton John B-sides is an instrumental?",
    "answers": [
      "Lonely Boy",
      "Highlander",
      "Billy and the Kids",
      "Lord of the Flies"
    ],
    "correctAnswer": "Highlander",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: Highlander",
      "Instrumentals",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22164",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which keyboard player devised the theremin part for Elton John's I Know Why I'm in Love?",
    "answers": [
      "Fred Mandel",
      "Kim Bullard",
      "Guy Babylon",
      "James Newton Howard"
    ],
    "correctAnswer": "Guy Babylon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "B-sides",
      "UK music",
      "Song: I Know Why I'm in Love",
      "Musician: Guy Babylon",
      "Theremin",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22165",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which pianist declined the opportunity to record Elton John's Big Man in a Little Suit?",
    "answers": [
      "Bruce Hornsby",
      "Ben Folds",
      "Rick Wakeman",
      "Billy Joel"
    ],
    "correctAnswer": "Billy Joel",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "B-sides",
      "Song: Big Man in a Little Suit",
      "Related artist: Billy Joel",
      "Unrealised recordings",
      "Source: https://www.eltonjohn.com/stories/jewel-box-b-sides"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22166",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who photographed the cover of Elton John's self-titled 1970 album?",
    "answers": [
      "Roger Stowell",
      "David Larkham",
      "Mick Rock",
      "David Bailey"
    ],
    "correctAnswer": "Roger Stowell",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Album artwork",
      "UK music",
      "1970",
      "1970s",
      "Album: Elton John (1970)",
      "Photographer: Roger Stowell",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22167",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Crosby, Stills, Nash & Young album inspired the textured sleeve of Elton John's self-titled 1970 album?",
    "answers": [
      "4 Way Street",
      "Déjà Vu",
      "CSN",
      "American Dream"
    ],
    "correctAnswer": "Déjà Vu",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Album artwork",
      "1970",
      "1970s",
      "Album: Elton John (1970)",
      "Related album: Déjà Vu",
      "Related act: Crosby, Stills, Nash & Young",
      "Sleeve inspiration",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22168",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song backed the original UK release of Elton John's Border Song in March 1970?",
    "answers": [
      "Grey Seal",
      "Lady Samantha",
      "Bad Side of the Moon",
      "Rock and Roll Madonna"
    ],
    "correctAnswer": "Bad Side of the Moon",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "1970",
      "1970s",
      "Song: Border Song",
      "Song: Bad Side of the Moon",
      "B-sides",
      "UK releases",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22169",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which country did Elton John's Border Song first enter a national singles chart in August 1970?",
    "answers": [
      "United States",
      "United Kingdom",
      "Australia",
      "Canada"
    ],
    "correctAnswer": "Canada",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1970",
      "1970s",
      "Song: Border Song",
      "Canadian charts",
      "Chart debuts",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22170",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard Hot 100 peak of Border Song during its original 1970 run?",
    "answers": [
      "92",
      "8",
      "25",
      "48"
    ],
    "correctAnswer": "92",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Chart achievements",
      "UK music",
      "1970",
      "1970s",
      "Song: Border Song",
      "Billboard Hot 100",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22171",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which label released Elton John's self-titled 1970 album in the United States?",
    "answers": [
      "Rocket",
      "UNI",
      "Geffen",
      "Island"
    ],
    "correctAnswer": "UNI",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Record labels",
      "UK music",
      "1970",
      "1970s",
      "Album: Elton John (1970)",
      "UNI Records",
      "US releases",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22172",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song replaced I Need You to Turn To on the original German edition of Elton John's self-titled album?",
    "answers": [
      "Bad Side of the Moon",
      "Grey Seal",
      "Rock and Roll Madonna",
      "Lady Samantha"
    ],
    "correctAnswer": "Rock and Roll Madonna",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "International editions",
      "UK music",
      "Album: Elton John (1970)",
      "Song: I Need You to Turn To",
      "Song: Rock and Roll Madonna",
      "German editions",
      "Track listings",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22173",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which guitarist's Royal Albert Hall concert supplied the crowd sounds for Elton John's Rock and Roll Madonna?",
    "answers": [
      "Eric Clapton",
      "Jeff Beck",
      "Jimmy Page",
      "Jimi Hendrix"
    ],
    "correctAnswer": "Jimi Hendrix",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "Song: Rock and Roll Madonna",
      "Related artist: Jimi Hendrix",
      "Venue: Royal Albert Hall",
      "Sound effects",
      "Concert recordings",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22174",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which bass player contributed to the original 1970 recording of Grey Seal?",
    "answers": [
      "Herbie Flowers",
      "Dee Murray",
      "Kenny Passarelli",
      "Bob Birch"
    ],
    "correctAnswer": "Herbie Flowers",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "1970",
      "1970s",
      "Song: Grey Seal",
      "Guest musician: Herbie Flowers",
      "Bass guitar",
      "Early versions",
      "Source: https://www.eltonjohn.com/stories/50-years-on-remembering-the-elton-john-album-part-3"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22175",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who engineered the 1967–1968 recording sessions for Regimental Sgt. Zippo?",
    "answers": [
      "Ken Scott",
      "Frank Owen",
      "David Hentschel",
      "Phil Ramone"
    ],
    "correctAnswer": "Frank Owen",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "1967–1968",
      "1960s",
      "Album: Regimental Sgt. Zippo",
      "Engineer: Frank Owen",
      "Recording credits",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22176",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Tom Jones hit featured backing vocals by Elton John in December 1967?",
    "answers": [
      "It's Not Unusual",
      "Green, Green Grass of Home",
      "Delilah",
      "Help Yourself"
    ],
    "correctAnswer": "Delilah",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "1967",
      "1960s",
      "Song: Delilah",
      "Co-subject: Tom Jones",
      "Backing vocals",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22177",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 1968 song was officially released for the first time on Regimental Sgt. Zippo in 2021, having been omitted from Jewel Box?",
    "answers": [
      "Nina",
      "Angel Tree",
      "Turn to Me",
      "You'll Be Sorry to See Me Go"
    ],
    "correctAnswer": "You'll Be Sorry to See Me Go",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "1968",
      "2021",
      "1960s",
      "2020s",
      "Album: Regimental Sgt. Zippo",
      "Box set: Jewel Box",
      "Song: You'll Be Sorry to See Me Go",
      "Archive releases",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22178",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which musician composed the music for Sitting Doing Nothing, for which Elton John wrote the lyrics?",
    "answers": [
      "Caleb Quaye",
      "Bernie Taupin",
      "Gary Osborne",
      "Steve Brown"
    ],
    "correctAnswer": "Caleb Quaye",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "Song: Sitting Doing Nothing",
      "Co-subject: Caleb Quaye",
      "Joint songwriting",
      "Lyrics",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22179",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which band featuring Nigel Olsson recorded Elton John and Bernie Taupin's Turn to Me in 1969?",
    "answers": [
      "Hookfoot",
      "Plastic Penny",
      "Bluesology",
      "Spencer Davis Group"
    ],
    "correctAnswer": "Plastic Penny",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "1969",
      "1960s",
      "Song: Turn to Me",
      "Songwriter: Bernie Taupin",
      "Related act: Plastic Penny",
      "Related musician: Nigel Olsson",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22180",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which county contains the village that inspired the title When I Was Tealby Abbey?",
    "answers": [
      "Kent",
      "Norfolk",
      "Lincolnshire",
      "Somerset"
    ],
    "correctAnswer": "Lincolnshire",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Early recordings",
      "Song: When I Was Tealby Abbey",
      "Lincolnshire",
      "Song inspiration",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22181",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which drummer played on the original sessions for Regimental Sgt. Zippo?",
    "answers": [
      "Nigel Olsson",
      "Roger Pope",
      "Ray Cooper",
      "Dave Hynes"
    ],
    "correctAnswer": "Dave Hynes",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Early recordings",
      "UK music",
      "Album: Regimental Sgt. Zippo",
      "Musician: Dave Hynes",
      "Drums",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22182",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Beatles album influenced the title of Elton John's Regimental Sgt. Zippo?",
    "answers": [
      "Sgt. Pepper's Lonely Hearts Club Band",
      "Revolver",
      "Rubber Soul",
      "Abbey Road"
    ],
    "correctAnswer": "Sgt. Pepper's Lonely Hearts Club Band",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Early recordings",
      "Album: Regimental Sgt. Zippo",
      "Related album: Sgt. Pepper's Lonely Hearts Club Band",
      "Related act: The Beatles",
      "Album title origins",
      "Source: https://www.eltonjohn.com/stories/regimental-sgt.-zippo-in-detail"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22183",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which music paper carried the Liberty Records talent advertisement that led to Elton John meeting Bernie Taupin?",
    "answers": [
      "Melody Maker",
      "New Musical Express",
      "Record Mirror",
      "Sounds"
    ],
    "correctAnswer": "New Musical Express",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Career",
      "Liberty Records",
      "New Musical Express",
      "Advertising",
      "Songwriter: Bernie Taupin",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22184",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which Hertfordshire town did Bluesology record their early single Come Back Baby?",
    "answers": [
      "Watford",
      "St Albans",
      "Rickmansworth",
      "Hertford"
    ],
    "correctAnswer": "Rickmansworth",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Recording credits",
      "UK music",
      "Related act: Bluesology",
      "Song: Come Back Baby",
      "Rickmansworth",
      "Hertfordshire",
      "Recording locations",
      "Source: https://www.eltonjohn.com/stories/jewel-box-rarities"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22185",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John album was nominated for Album of the Year at the 1975 Grammy Awards?",
    "answers": [
      "Caribou",
      "Honky Château",
      "Blue Moves",
      "Rock of the Westies"
    ],
    "correctAnswer": "Caribou",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1975",
      "1970s",
      "Album: Caribou",
      "Grammy Awards",
      "Album of the Year",
      "Award nominations",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22186",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which autobiographical Elton John album received an Album of the Year Grammy nomination in 1976?",
    "answers": [
      "A Single Man",
      "Captain Fantastic and the Brown Dirt Cowboy",
      "Empty Sky",
      "Peachtree Road"
    ],
    "correctAnswer": "Captain Fantastic and the Brown Dirt Cowboy",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1976",
      "1970s",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Grammy Awards",
      "Album of the Year",
      "Award nominations",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22187",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John single earned a Grammy nomination for Best R&B Vocal Performance, Male, in 1980?",
    "answers": [
      "Part-Time Love",
      "Little Jeannie",
      "Mama Can't Buy You Love",
      "Song for Guy"
    ],
    "correctAnswer": "Mama Can't Buy You Love",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1980",
      "1980s",
      "Song: Mama Can't Buy You Love",
      "Grammy Awards",
      "Best R&B Vocal Performance, Male",
      "Award nominations",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22188",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John video release was nominated for Video of the Year at the 1983 Grammy Awards?",
    "answers": [
      "To Russia with Elton",
      "One Night Only",
      "Live in Australia",
      "Visions: Elton John"
    ],
    "correctAnswer": "Visions: Elton John",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1983",
      "1980s",
      "Video release: Visions: Elton John",
      "Grammy Awards",
      "Video of the Year",
      "Award nominations",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22189",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Breaking Hearts track earned Elton John a nomination for Best Rock Vocal Performance, Male, at the 1985 Grammy Awards?",
    "answers": [
      "Restless",
      "Passengers",
      "In Neon",
      "Burning Buildings"
    ],
    "correctAnswer": "Restless",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1985",
      "1980s",
      "Album: Breaking Hearts",
      "Song: Restless",
      "Grammy Awards",
      "Best Rock Vocal Performance, Male",
      "Award nominations",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22190",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which collaborative charity single earned Elton John his first competitive Grammy win in 1987?",
    "answers": [
      "Do They Know It's Christmas?",
      "That's What Friends Are For",
      "We Are the World",
      "Don't Give Up"
    ],
    "correctAnswer": "That's What Friends Are For",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1987",
      "1980s",
      "Song: That's What Friends Are For",
      "Grammy Awards",
      "Award winners",
      "Charity singles",
      "Collaborations",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22191",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which instrumental composition by Elton John, recorded by James Galway, won the 1992 Grammy for Best Instrumental Composition?",
    "answers": [
      "Reverie",
      "Highlander",
      "Basque",
      "Out of the Blue"
    ],
    "correctAnswer": "Basque",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "UK music",
      "1992",
      "1990s",
      "Song: Basque",
      "Co-subject: James Galway",
      "Grammy Awards",
      "Best Instrumental Composition",
      "Award winners",
      "Instrumentals",
      "Source: https://www.grammy.com/artists/elton-john/12074/",
      "Source: https://www.grammy.com/awards/categories/best-instrumental-composition/1992/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22192",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from Made in England earned Elton John a 1996 Grammy nomination for Best Male Pop Vocal Performance?",
    "answers": [
      "Blessed",
      "Please",
      "Latitude",
      "Believe"
    ],
    "correctAnswer": "Believe",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: Believe",
      "Album: Made in England",
      "Grammy Awards",
      "Award nominations",
      "1996",
      "1990s",
      "Best Male Pop Vocal Performance",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22193",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which vocal group performed Philadelphia Freedom with Elton John at the 2000 Grammy Awards?",
    "answers": [
      "Backstreet Boys",
      "NSYNC",
      "Boyzone",
      "Westlife"
    ],
    "correctAnswer": "Backstreet Boys",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: Philadelphia Freedom",
      "Co-subject: Backstreet Boys",
      "Grammy Awards",
      "Live performances",
      "2000",
      "2000s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22194",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which 2001 Elton John studio album was nominated for Best Pop Vocal Album at the 2002 Grammys?",
    "answers": [
      "The Big Picture",
      "Songs from the West Coast",
      "Peachtree Road",
      "The Captain & the Kid"
    ],
    "correctAnswer": "Songs from the West Coast",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Album: Songs from the West Coast",
      "Grammy Awards",
      "Award nominations",
      "Best Pop Vocal Album",
      "2001",
      "2002",
      "2000s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22195",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John song earned a 2003 Grammy nomination for Best Male Pop Vocal Performance?",
    "answers": [
      "Dark Diamond",
      "I Want Love",
      "Original Sin",
      "American Triangle"
    ],
    "correctAnswer": "Original Sin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: Original Sin",
      "Grammy Awards",
      "Award nominations",
      "Best Male Pop Vocal Performance",
      "2003",
      "2000s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22196",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer collaborated with Elton John on a version of Sorry Seems to Be the Hardest Word nominated for a Grammy in 2005?",
    "answers": [
      "Stevie Wonder",
      "Tony Bennett",
      "Billy Joel",
      "Ray Charles"
    ],
    "correctAnswer": "Ray Charles",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: Sorry Seems to Be the Hardest Word",
      "Co-subject: Ray Charles",
      "Grammy Awards",
      "Award nominations",
      "Duets",
      "2005",
      "2000s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22197",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Lil Nas X album featuring Elton John was nominated for Album of the Year in 2022?",
    "answers": [
      "Montero",
      "7",
      "Dreamboy",
      "Industry Baby"
    ],
    "correctAnswer": "Montero",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Album: Montero",
      "Related artist: Lil Nas X",
      "Grammy Awards",
      "Award nominations",
      "Album of the Year",
      "2022",
      "2020s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22198",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which category was Elton John and Brandi Carlile's Who Believes in Angels? nominated at the 2026 Grammy Awards?",
    "answers": [
      "Best Country Album",
      "Best Traditional Pop Vocal Album",
      "Best Rock Album",
      "Best Folk Album"
    ],
    "correctAnswer": "Best Traditional Pop Vocal Album",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Album: Who Believes in Angels?",
      "Co-subject: Brandi Carlile",
      "Grammy Awards",
      "Award nominations",
      "Best Traditional Pop Vocal Album",
      "2026",
      "2020s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22199",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song from the documentary Elton John: Never Too Late was nominated for Best Song Written for Visual Media at the 2026 Grammys?",
    "answers": [
      "Swing for the Fences",
      "The River Man",
      "Never Too Late",
      "A Little Light"
    ],
    "correctAnswer": "Never Too Late",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: Never Too Late",
      "Film: Elton John: Never Too Late",
      "Grammy Awards",
      "Award nominations",
      "Film soundtracks",
      "Best Song Written for Visual Media",
      "2026",
      "2020s",
      "Source: https://www.grammy.com/artists/elton-john/12074/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22200",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John and Bernie Taupin song from Mona Lisa Smile was nominated for a Golden Globe in 2004?",
    "answers": [
      "Believe",
      "The Last Song",
      "The Trail We Blaze",
      "The Heart of Every Girl"
    ],
    "correctAnswer": "The Heart of Every Girl",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: The Heart of Every Girl",
      "Film: Mona Lisa Smile",
      "Co-subject: Bernie Taupin",
      "Golden Globe Awards",
      "Award nominations",
      "Film soundtracks",
      "2004",
      "2000s",
      "Source: https://goldenglobes.com/person/elton-john/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22201",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Gnomeo & Juliet song earned a 2012 Golden Globe nomination for Elton John?",
    "answers": [
      "Hello Hello",
      "Love Builds a Garden",
      "Crocodile Rock",
      "Rocket Man"
    ],
    "correctAnswer": "Hello Hello",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Awards",
      "Song: Hello Hello",
      "Film: Gnomeo & Juliet",
      "Golden Globe Awards",
      "Award nominations",
      "Film soundtracks",
      "2012",
      "2010s",
      "Source: https://goldenglobes.com/person/elton-john/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22202",
    "category": "Music",
    "topic": "Elton John",
    "question": "Across how many different decades had Elton John achieved UK Top 10 singles when he set a new Official Charts record in October 2021?",
    "answers": [
      "4",
      "6",
      "5",
      "7"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "UK music",
      "UK singles chart",
      "Official Charts",
      "Chart records",
      "Top 10 singles",
      "2021",
      "2020s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22203",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed the 2005 music video for 2Pac's Ghetto Gospel, featuring an Elton John sample?",
    "answers": [
      "Hype Williams",
      "Nzingha Stewart",
      "Director X",
      "Paul Hunter"
    ],
    "correctAnswer": "Nzingha Stewart",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Music videos",
      "Song: Ghetto Gospel",
      "Related artist: 2Pac",
      "Director: Nzingha Stewart",
      "Music video directors",
      "Sampling",
      "2005",
      "2000s",
      "Source: https://www.dailymotion.com/video/x5ih55x",
      "Source: https://www.imdb.com/title/tt11891008/fullcredits/",
      "Source: https://mubi.com/en/us/films/2pac-ghetto-gospel-mv"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22204",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which two British rappers appeared on the 2009 UK Top 3 version of Tiny Dancer?",
    "answers": [
      "Dizzee Rascal and Wiley",
      "Tinie Tempah and Example",
      "Tinchy Stryder and Kano",
      "Ironik and Chipmunk"
    ],
    "correctAnswer": "Ironik and Chipmunk",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Tiny Dancer",
      "Related artist: Ironik",
      "Related artist: Chipmunk",
      "UK singles chart",
      "Cover versions",
      "2009",
      "2000s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22205",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which production team produced Blue's 2002 recording of Sorry Seems to Be the Hardest Word featuring Elton John?",
    "answers": [
      "Stock Aitken Waterman",
      "The Neptunes",
      "StarGate",
      "The Underdogs"
    ],
    "correctAnswer": "StarGate",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Production",
      "Song: Sorry Seems to Be the Hardest Word",
      "Co-subject: Blue",
      "Producer: StarGate",
      "Cover versions",
      "2002",
      "2000s",
      "Source: https://www.youtube.com/watch?v=hTRXTOmFMtg",
      "Source: https://www.qobuz.com/fr-fr/album/one-love-blue/0724354394355"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22206",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which opera singer duetted with Elton John on the 1996 UK Top 10 single Live Like Horses?",
    "answers": [
      "Plácido Domingo",
      "Luciano Pavarotti",
      "José Carreras",
      "Andrea Bocelli"
    ],
    "correctAnswer": "Luciano Pavarotti",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Live Like Horses",
      "Co-subject: Luciano Pavarotti",
      "Duets",
      "UK singles chart",
      "1996",
      "1990s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22207",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of Sad Songs (Say So Much)?",
    "answers": [
      "1",
      "3",
      "7",
      "12"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Sad Songs (Say So Much)",
      "UK singles chart",
      "Chart positions",
      "UK music",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22208",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of Blue Eyes?",
    "answers": [
      "2",
      "4",
      "16",
      "8"
    ],
    "correctAnswer": "8",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Blue Eyes",
      "UK singles chart",
      "Chart positions",
      "UK music",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22209",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of Elton John's version of Pinball Wizard?",
    "answers": [
      "7",
      "1",
      "3",
      "15"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Pinball Wizard",
      "UK singles chart",
      "Chart positions",
      "Cover versions",
      "UK music",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22210",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which charity single by LadBaby, Ed Sheeran and Elton John topped the UK chart at Christmas 2021?",
    "answers": [
      "We Built This City",
      "Sausage Rolls for Everyone",
      "I Love Sausage Rolls",
      "Don't Stop Me Eatin'"
    ],
    "correctAnswer": "Sausage Rolls for Everyone",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Sausage Rolls for Everyone",
      "Co-subject: LadBaby",
      "Co-subject: Ed Sheeran",
      "UK singles chart",
      "Christmas number ones",
      "Charity singles",
      "2021",
      "2020s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-and-britney-spears-hold-me-closer-earns-uks-highest-new-entry-of-the-week-as-eltons-diamonds-crosses-1-million-milestone__37323/",
      "Source: https://www.officialcharts.com/songs/ladbaby-ft-sheeranelton-john-sausage-rolls-for-everyone/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22211",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which position did Hold Me Closer enter the UK singles chart at in September 2022?",
    "answers": [
      "1",
      "5",
      "3",
      "9"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Hold Me Closer",
      "UK singles chart",
      "Chart debuts",
      "Chart positions",
      "2022",
      "2020s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-and-britney-spears-hold-me-closer-earns-uks-highest-new-entry-of-the-week-as-eltons-diamonds-crosses-1-million-milestone__37323/",
      "Source: https://www.officialcharts.com/songs/elton-john-britney-spears-hold-me-closer/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22212",
    "category": "Music",
    "topic": "Elton John",
    "question": "In which year did Elton John's 2017 compilation Diamonds first top the UK albums chart?",
    "answers": [
      "2017",
      "2020",
      "2023",
      "2025"
    ],
    "correctAnswer": "2025",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Album: Diamonds",
      "Compilation albums",
      "UK albums chart",
      "Number-one albums",
      "2017",
      "2025",
      "2020s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-diamonds-number-1-album/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22213",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which three actors shared the 2009 Tony Award for leading actor in a musical for Billy Elliot?",
    "answers": [
      "David Alvarez, Trent Kowalik and Kiril Kulish",
      "James Lomas, George Maguire and Liam Mower",
      "Hugh Panaro, Jim Stanek and Drew Sarich",
      "Jamie Bell, Stuart Wells and Adam Cooper"
    ],
    "correctAnswer": "David Alvarez, Trent Kowalik and Kiril Kulish",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Billy Elliot",
      "Tony Awards",
      "Award winners",
      "Related person: David Alvarez",
      "Related person: Trent Kowalik",
      "Related person: Kiril Kulish",
      "2009",
      "2000s",
      "Source: https://www.tonyawards.com/history/year-by-year/2009/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22214",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Scissor Sisters member wrote lyrics for Elton John's Tammy Faye musical?",
    "answers": [
      "Ana Matronic",
      "Jake Shears",
      "Babydaddy",
      "Del Marquis"
    ],
    "correctAnswer": "Jake Shears",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Co-subject: Jake Shears",
      "Lyricists",
      "Related act: Scissor Sisters",
      "Songwriting partnerships",
      "Source: https://almeida.co.uk/whats-on/tammy-faye/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22215",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who wrote the book for Elton John's musical Tammy Faye?",
    "answers": [
      "Lee Hall",
      "Tim Rice",
      "James Graham",
      "Linda Woolverton"
    ],
    "correctAnswer": "James Graham",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Co-subject: James Graham",
      "Musical theatre book writers",
      "Source: https://almeida.co.uk/whats-on/tammy-faye/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22216",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which theatre staged the world premiere of Tammy Faye in 2022?",
    "answers": [
      "Victoria Palace Theatre",
      "London Palladium",
      "Palace Theatre",
      "Almeida Theatre"
    ],
    "correctAnswer": "Almeida Theatre",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Venue: Almeida Theatre",
      "World premieres",
      "London theatre",
      "2022",
      "2020s",
      "Source: https://almeida.co.uk/whats-on/tammy-faye/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22217",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed the original production of Tammy Faye?",
    "answers": [
      "Rupert Goold",
      "Stephen Daldry",
      "Julie Taymor",
      "Trevor Nunn"
    ],
    "correctAnswer": "Rupert Goold",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Director: Rupert Goold",
      "Stage directors",
      "Original productions",
      "Source: https://almeida.co.uk/whats-on/tammy-faye/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22218",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who originated the title role in Elton John's musical Tammy Faye?",
    "answers": [
      "Heather Headley",
      "Katie Brayben",
      "Carolee Carmello",
      "Sherie Rene Scott"
    ],
    "correctAnswer": "Katie Brayben",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Related person: Katie Brayben",
      "Original casts",
      "Stage actors",
      "Source: https://almeida.co.uk/whats-on/tammy-faye/",
      "Source: https://www.whatsonstage.com/news/lead-casting-and-details-confirmed-for-tammy-faye-on-broadway_1586631/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22219",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who originally played Jim Bakker in the 2022 London production of Tammy Faye?",
    "answers": [
      "Christian Borle",
      "Michael Cerveris",
      "Andrew Rannells",
      "Hugh Panaro"
    ],
    "correctAnswer": "Andrew Rannells",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Related person: Andrew Rannells",
      "Character: Jim Bakker",
      "London theatre",
      "Original casts",
      "2022",
      "2020s",
      "Source: https://almeida.co.uk/whats-on/tammy-faye/",
      "Source: https://www.whatsonstage.com/news/lead-casting-and-details-confirmed-for-tammy-faye-on-broadway_1586631/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22220",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which actor played Jim Bakker in the Broadway production of Tammy Faye?",
    "answers": [
      "Andrew Rannells",
      "Michael Cerveris",
      "David Hyde Pierce",
      "Christian Borle"
    ],
    "correctAnswer": "Christian Borle",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Musical theatre",
      "Musical: Tammy Faye",
      "Related person: Christian Borle",
      "Character: Jim Bakker",
      "Broadway",
      "Stage actors",
      "Source: https://almeida.co.uk/whats-on/tammy-faye-broadway/",
      "Source: https://broadwaydirect.com/tammy-faye-announces-full-broadway-cast/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22221",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which named Songwriters Hall of Fame award was presented to Elton John and Bernie Taupin in 2013?",
    "answers": [
      "Johnny Mercer Award",
      "Hal David Starlight Award",
      "Abe Olman Award",
      "Towering Song Award"
    ],
    "correctAnswer": "Johnny Mercer Award",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Honours",
      "Songwriters Hall of Fame",
      "Johnny Mercer Award",
      "Co-subject: Bernie Taupin",
      "Award winners",
      "2013",
      "2010s",
      "Source: https://www.ram.ac.uk/profile/elton-john"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22222",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which French cultural honour was Elton John awarded in 1993?",
    "answers": [
      "Grand Cross of the Legion of Honour",
      "Officer of Arts and Letters",
      "Officer of the National Order of Merit",
      "Commander of Academic Palms"
    ],
    "correctAnswer": "Officer of Arts and Letters",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Honours",
      "France",
      "Order of Arts and Letters",
      "Cultural honours",
      "1993",
      "1990s",
      "Source: https://www.ram.ac.uk/profile/elton-john"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22223",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which lesser-known song from Blue Moves was sampled in Elton John and Dua Lipa's Cold Heart?",
    "answers": [
      "Where's the Shoorah?",
      "Crazy Water",
      "Boogie Pilgrim",
      "Shoulder Holster"
    ],
    "correctAnswer": "Where's the Shoorah?",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Song: Cold Heart",
      "Song: Where's the Shoorah?",
      "Album: Blue Moves",
      "Co-subject: Dua Lipa",
      "Sampling",
      "Source: https://www.eltonjohn.com/stories/cold-heart-pnau-remix-ten-facts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22224",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who directed and designed the animated music video for Cold Heart?",
    "answers": [
      "Giles Martin",
      "Raman Djafari",
      "David LaChapelle",
      "Russell Mulcahy"
    ],
    "correctAnswer": "Raman Djafari",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Song: Cold Heart",
      "Director: Raman Djafari",
      "Music videos",
      "Animation",
      "Music video directors",
      "Source: https://www.eltonjohn.com/stories/cold-heart-pnau-remix-ten-facts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22225",
    "category": "Music",
    "topic": "Elton John",
    "question": "For which Cirque du Soleil production did Elton John and Nick Littlemore co-write Whenever?",
    "answers": [
      "O",
      "Mystère",
      "Zarkana",
      "Kà"
    ],
    "correctAnswer": "Zarkana",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Song: Whenever",
      "Co-subject: Nick Littlemore",
      "Related act: Cirque du Soleil",
      "Production: Zarkana",
      "Songwriting partnerships",
      "Source: https://www.eltonjohn.com/stories/cold-heart-pnau-remix-ten-facts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22226",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Dua Lipa song did Elton perform with her at his virtual AIDS Foundation Oscars party in 2021?",
    "answers": [
      "Levitating",
      "Physical",
      "New Rules",
      "Love Again"
    ],
    "correctAnswer": "Love Again",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Song: Love Again",
      "Co-subject: Dua Lipa",
      "Elton John AIDS Foundation",
      "Live performances",
      "Charity events",
      "2021",
      "2020s",
      "Source: https://www.eltonjohn.com/stories/cold-heart-pnau-remix-ten-facts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22227",
    "category": "Music",
    "topic": "Elton John",
    "question": "At what position did Cold Heart enter the UK singles chart in August 2021?",
    "answers": [
      "33",
      "1",
      "9",
      "15"
    ],
    "correctAnswer": "33",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Cold Heart",
      "UK singles chart",
      "Chart debuts",
      "Chart positions",
      "2021",
      "2020s",
      "Source: https://www.officialcharts.com/songs/elton-john-dua-lipa-cold-heart/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22228",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer collaborated with Elton John on the UK number one Merry Christmas in 2021?",
    "answers": [
      "Sam Smith",
      "Ed Sheeran",
      "George Ezra",
      "Harry Styles"
    ],
    "correctAnswer": "Ed Sheeran",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Merry Christmas",
      "Co-subject: Ed Sheeran",
      "UK singles chart",
      "Number-one singles",
      "Christmas songs",
      "2021",
      "2020s",
      "Source: https://www.officialcharts.com/artist/21478/elton-john/",
      "Source: https://www.eltonjohn.com/stories/10-things-about-diamonds"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22229",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was Your Song's UK singles chart peak during its first chart run in 1971?",
    "answers": [
      "4",
      "1",
      "7",
      "12"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Your Song",
      "UK singles chart",
      "Chart positions",
      "1971",
      "1970s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22230",
    "category": "Music",
    "topic": "Elton John",
    "question": "What position did Rocket Man reach in the UK singles chart on its original 1972 release?",
    "answers": [
      "1",
      "5",
      "9",
      "2"
    ],
    "correctAnswer": "2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Rocket Man",
      "UK singles chart",
      "Chart positions",
      "1972",
      "1970s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22231",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of Crocodile Rock?",
    "answers": [
      "5",
      "1",
      "2",
      "8"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Crocodile Rock",
      "UK singles chart",
      "Chart positions",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22232",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of Daniel in 1973?",
    "answers": [
      "1",
      "4",
      "8",
      "12"
    ],
    "correctAnswer": "4",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Daniel",
      "UK singles chart",
      "Chart positions",
      "1973",
      "1970s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22233",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of I'm Still Standing in 1983?",
    "answers": [
      "1",
      "7",
      "4",
      "10"
    ],
    "correctAnswer": "4",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: I'm Still Standing",
      "UK singles chart",
      "Chart positions",
      "1983",
      "1980s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22234",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original UK singles chart peak of Nikita in 1985?",
    "answers": [
      "1",
      "7",
      "12",
      "3"
    ],
    "correctAnswer": "3",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Nikita",
      "UK singles chart",
      "Chart positions",
      "1985",
      "1980s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22235",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of the 1987 live version of Candle in the Wind?",
    "answers": [
      "5",
      "1",
      "2",
      "9"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Candle in the Wind",
      "UK singles chart",
      "Chart positions",
      "Live recordings",
      "1987",
      "1980s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22236",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of Elton John's 1992 single The One?",
    "answers": [
      "2",
      "10",
      "5",
      "15"
    ],
    "correctAnswer": "10",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: The One",
      "UK singles chart",
      "Chart positions",
      "1992",
      "1990s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22237",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of the 1994 version of Don't Go Breaking My Heart with RuPaul?",
    "answers": [
      "1",
      "3",
      "7",
      "12"
    ],
    "correctAnswer": "7",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Don't Go Breaking My Heart",
      "Co-subject: RuPaul",
      "Duets",
      "UK singles chart",
      "Chart positions",
      "1994",
      "1990s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22238",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK singles chart peak of I Want Love in 2001?",
    "answers": [
      "1",
      "4",
      "16",
      "9"
    ],
    "correctAnswer": "9",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: I Want Love",
      "UK singles chart",
      "Chart positions",
      "2001",
      "2000s",
      "Source: https://www.officialcharts.com/chart-news/elton-john-sets-new-official-uk-chart-record-as-the-first-artist-to-score-a-top-10-single-in-six-different-decades__34213/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22239",
    "category": "Music",
    "topic": "Elton John",
    "question": "How many weeks did Honky Château originally spend at number one on the US Billboard 200?",
    "answers": [
      "5",
      "2",
      "8",
      "12"
    ],
    "correctAnswer": "5",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Honky Château",
      "Billboard 200",
      "US charts",
      "Number-one albums",
      "Chart duration",
      "Source: https://www.eltonjohn.com/discography/honky-chateau-2",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22240",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song closes the original Honky Château album?",
    "answers": [
      "Amy",
      "Hercules",
      "Mona Lisas and Mad Hatters",
      "Salvation"
    ],
    "correctAnswer": "Hercules",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Honky Château",
      "Song: Hercules",
      "Album tracks",
      "Track sequencing",
      "Source: https://www.eltonjohn.com/discography/honky-chateau-2",
      "Source: https://www.eltonjohn.com/stories/the-making-of-honky-chateau"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22241",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Elton John album became the first album by any artist to debut at number one on the Billboard 200?",
    "answers": [
      "Honky Château",
      "Caribou",
      "Captain Fantastic and the Brown Dirt Cowboy",
      "Goodbye Yellow Brick Road"
    ],
    "correctAnswer": "Captain Fantastic and the Brown Dirt Cowboy",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Billboard 200",
      "US charts",
      "Chart records",
      "Number-one albums",
      "Chart debuts",
      "Source: https://www.eltonjohn.com/discography/captain-fantastic-and-the-brown-dirt-cowboy"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22242",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who arranged the orchestral parts on Captain Fantastic and the Brown Dirt Cowboy?",
    "answers": [
      "Paul Buckmaster",
      "Del Newman",
      "George Martin",
      "Gene Page"
    ],
    "correctAnswer": "Gene Page",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Captain Fantastic and the Brown Dirt Cowboy",
      "Arranger: Gene Page",
      "Orchestral arrangements",
      "Recording credits",
      "Source: https://www.eltonjohn.com/discography/captain-fantastic-and-the-brown-dirt-cowboy"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22243",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Tell Me When the ___ Blows.",
    "answers": [
      "Whistle",
      "Wind",
      "Storm",
      "Horn"
    ],
    "correctAnswer": "Whistle",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing title",
      "Song: Tell Me When the Whistle Blows",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/captain-fantastic-and-the-brown-dirt-cowboy"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22244",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Tower of ___.",
    "answers": [
      "London",
      "Babel",
      "Power",
      "Gold"
    ],
    "correctAnswer": "Babel",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing title",
      "Song: Tower of Babel",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/captain-fantastic-and-the-brown-dirt-cowboy"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22245",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard Hot 100 peak of Elton John's original Sorry Seems to Be the Hardest Word?",
    "answers": [
      "1",
      "3",
      "6",
      "12"
    ],
    "correctAnswer": "6",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Charts",
      "Song: Sorry Seems to Be the Hardest Word",
      "Billboard Hot 100",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22246",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Toronto recording studio was used for the Blue Moves sessions?",
    "answers": [
      "Manta Sound",
      "Metalworks",
      "Phase One",
      "Eastern Sound"
    ],
    "correctAnswer": "Eastern Sound",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Blue Moves",
      "Recording studio: Eastern Sound",
      "Toronto",
      "Canada",
      "Recording sessions",
      "Source: https://www.eltonjohn.com/discography/blue-moves",
      "Source: https://www.eltonjohn.com/stories/blue-moves-celebrates-an-anniversary"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22247",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Between Seventeen and ___.",
    "answers": [
      "Twenty",
      "Thirty",
      "Nineteen",
      "Eighteen"
    ],
    "correctAnswer": "Twenty",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing title",
      "Song: Between Seventeen and Twenty",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22248",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Shoulder ___.",
    "answers": [
      "Blade",
      "Holster",
      "Pad",
      "Strap"
    ],
    "correctAnswer": "Holster",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing title",
      "Song: Shoulder Holster",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/blue-moves"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22249",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the UK albums chart peak of The Fox?",
    "answers": [
      "2",
      "6",
      "12",
      "20"
    ],
    "correctAnswer": "12",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: The Fox",
      "UK albums chart",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/the-fox",
      "Source: https://www.officialcharts.com/albums/elton-john-the-fox/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22250",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Heels of the ___.",
    "answers": [
      "Night",
      "Storm",
      "World",
      "Wind"
    ],
    "correctAnswer": "Wind",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing title",
      "Song: Heels of the Wind",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/the-fox"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22251",
    "category": "Music",
    "topic": "Elton John",
    "question": "Who produced Elton John's Jump Up! album?",
    "answers": [
      "Chris Thomas",
      "Gus Dudgeon",
      "Clive Franks",
      "Patrick Leonard"
    ],
    "correctAnswer": "Chris Thomas",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Jump Up!",
      "Producer: Chris Thomas",
      "Recording credits",
      "Music production",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22252",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the original US Billboard 200 peak of Jump Up!?",
    "answers": [
      "3",
      "17",
      "8",
      "25"
    ],
    "correctAnswer": "17",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Jump Up!",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22253",
    "category": "Music",
    "topic": "Elton John",
    "question": "Complete the Elton John song title: Spiteful ___.",
    "answers": [
      "Heart",
      "Man",
      "Child",
      "Woman"
    ],
    "correctAnswer": "Child",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Missing title",
      "Song: Spiteful Child",
      "Missing words",
      "Song titles",
      "Source: https://www.eltonjohn.com/discography/jump-up"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22254",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Sydney recording studio was used for overdubs on Elton John's Breaking Hearts?",
    "answers": [
      "Albert Studios",
      "Trafalgar Studios",
      "Paradise Studios",
      "301 Studios"
    ],
    "correctAnswer": "301 Studios",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Breaking Hearts",
      "Recording studio: 301 Studios",
      "Sydney",
      "Australia",
      "Overdubs",
      "Recording sessions",
      "Source: https://www.eltonjohn.com/discography/breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22255",
    "category": "Music",
    "topic": "Elton John",
    "question": "What was the US Billboard 200 peak of Breaking Hearts?",
    "answers": [
      "20",
      "2",
      "7",
      "35"
    ],
    "correctAnswer": "20",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Albums",
      "Album: Breaking Hearts",
      "Billboard 200",
      "US charts",
      "Chart positions",
      "Source: https://www.eltonjohn.com/discography/breaking-hearts"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22256",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer joined Elton John on Chosen Family on The Lockdown Sessions?",
    "answers": [
      "Dua Lipa",
      "Rina Sawayama",
      "Miley Cyrus",
      "Stevie Nicks"
    ],
    "correctAnswer": "Rina Sawayama",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Album: The Lockdown Sessions",
      "Song: Chosen Family",
      "Co-subject: Rina Sawayama",
      "Duets",
      "Source: https://thelockdownsessions.eltonjohn.com/",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22257",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which Lil Nas X track appeared on Elton John's The Lockdown Sessions?",
    "answers": [
      "Industry Baby",
      "Holiday",
      "One of Me",
      "Panini"
    ],
    "correctAnswer": "One of Me",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Album: The Lockdown Sessions",
      "Song: One of Me",
      "Co-subject: Lil Nas X",
      "Album tracks",
      "Source: https://thelockdownsessions.eltonjohn.com/",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22258",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which singer collaborated with Elton John on Finish Line?",
    "answers": [
      "Lionel Richie",
      "Billy Joel",
      "Smokey Robinson",
      "Stevie Wonder"
    ],
    "correctAnswer": "Stevie Wonder",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Album: The Lockdown Sessions",
      "Song: Finish Line",
      "Co-subject: Stevie Wonder",
      "Duets",
      "Source: https://thelockdownsessions.eltonjohn.com/",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_22259",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which song did Elton John and Brandi Carlile record for The Lockdown Sessions?",
    "answers": [
      "Simple Things",
      "The River Man",
      "A Little Light",
      "Never Too Late"
    ],
    "correctAnswer": "Simple Things",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Elton John",
      "Artist: Elton John",
      "Pop/Rock",
      "Collaborations",
      "Album: The Lockdown Sessions",
      "Song: Simple Things",
      "Co-subject: Brandi Carlile",
      "Duets",
      "Source: https://thelockdownsessions.eltonjohn.com/",
      "Source: https://store.eltonjohn.com/products/the-lockdown-sessions-cd"
    ],
    "dailyEligible": true
  },
  {
    "id": "musicpic_00143",
    "category": "Music",
    "topic": "Elton John",
    "question": "Which British singer and pianist is shown in this 1971 portrait taken in the Netherlands?",
    "answers": [
      "Randy Newman",
      "Elton John",
      "Billy Joel",
      "Gilbert O'Sullivan"
    ],
    "correctAnswer": "Elton John",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Picture Identification",
      "Picture Round",
      "Depicted person: Elton John",
      "Portraits",
      "Piano",
      "Netherlands",
      "1971",
      "1970s"
    ],
    "picture": {
      "file": "pp_944e45ed6f7b.jpg"
    },
    "dailyEligible": true
  },
  {
    "id": "musicpic_00144",
    "category": "Music",
    "topic": "Bernie Taupin",
    "question": "Which lyricist is pictured at the 2011 Tribeca premiere of the documentary The Union?",
    "answers": [
      "Bernie Taupin",
      "Tom Robinson",
      "Gary Osborne",
      "Tim Rice"
    ],
    "correctAnswer": "Bernie Taupin",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Picture Identification",
      "Picture Round",
      "Depicted person: Bernie Taupin",
      "Related artist: Elton John",
      "Lyricists",
      "Songwriting partnerships",
      "Film: The Union",
      "Tribeca Film Festival",
      "2011",
      "2010s"
    ],
    "picture": {
      "file": "pp_90087bb74dbf.jpg"
    },
    "dailyEligible": true
  },
  {
    "id": "musicpic_00145",
    "category": "Music",
    "topic": "Davey Johnstone",
    "question": "Which guitarist from Elton John's touring band is shown playing a Les Paul in this 2008 photograph?",
    "answers": [
      "Davey Johnstone",
      "Steve Lukather",
      "Caleb Quaye",
      "Mick Ronson"
    ],
    "correctAnswer": "Davey Johnstone",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Picture Identification",
      "Picture Round",
      "Depicted person: Davey Johnstone",
      "Related artist: Elton John",
      "Touring musicians",
      "Guitar",
      "Les Paul",
      "2008",
      "2000s"
    ],
    "picture": {
      "file": "pp_4e68ca5eb781.jpg"
    },
    "dailyEligible": true
  },
  {
    "id": "musicpic_00146",
    "category": "Music",
    "topic": "Nigel Olsson",
    "question": "Which drummer is pictured at Elton John's 2007 concert in Birmingham, Alabama?",
    "answers": [
      "Charlie Morgan",
      "Roger Pope",
      "Nigel Olsson",
      "Jeff Porcaro"
    ],
    "correctAnswer": "Nigel Olsson",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Picture Identification",
      "Picture Round",
      "Depicted person: Nigel Olsson",
      "Related artist: Elton John",
      "Touring musicians",
      "Drums",
      "Concert photography",
      "Birmingham, Alabama",
      "2007",
      "2000s"
    ],
    "picture": {
      "file": "pp_18ac690a6097.jpg"
    },
    "dailyEligible": true
  },
  {
    "id": "musicpic_00147",
    "category": "Music",
    "topic": "Ray Cooper",
    "question": "Which percussionist is playing the congas in this photograph from Elton John's 2010 visit to Hawaii?",
    "answers": [
      "Luis Conte",
      "Ralph MacDonald",
      "Ray Cooper",
      "John Mahon"
    ],
    "correctAnswer": "Ray Cooper",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Picture Identification",
      "Picture Round",
      "Depicted person: Ray Cooper",
      "Related artist: Elton John",
      "Touring musicians",
      "Percussion",
      "Congas",
      "Concert photography",
      "Hawaii",
      "2010",
      "2010s"
    ],
    "picture": {
      "file": "pp_2bd9e7d96a22.jpg"
    },
    "dailyEligible": true
  }
];
module.exports = questions;
