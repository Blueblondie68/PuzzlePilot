'use strict';

const questions = [
  {
    "id": "music_23502",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "In which Welsh town did Tom Jones grow up?",
    "answers": [
      "Merthyr Tydfil",
      "Caerphilly",
      "Bridgend",
      "Pontypridd"
    ],
    "correctAnswer": "Pontypridd",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early life",
      "Source: https://www.tomjones.com/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23503",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "In which year was Tom Jones born?",
    "answers": [
      "1940",
      "1935",
      "1945",
      "1950"
    ],
    "correctAnswer": "1940",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early life",
      "Source: https://www.tomjones.com/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23504",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "What was the occupation of Tom Jones's father?",
    "answers": [
      "Postman",
      "Coal miner",
      "Railway porter",
      "Shipbuilder"
    ],
    "correctAnswer": "Coal miner",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early life",
      "Source: https://www.tomjones.com/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23505",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which of these illnesses kept Tom Jones at home for a lengthy period as a child?",
    "answers": [
      "Measles",
      "Whooping cough",
      "Tuberculosis",
      "Scarlet fever"
    ],
    "correctAnswer": "Tuberculosis",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early life",
      "Source: https://www.tomjones.com/blog?offset=1371774344000"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23506",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which type of factory did Tom Jones work in before becoming famous?",
    "answers": [
      "Shoe factory",
      "Glass factory",
      "Car factory",
      "Glove factory"
    ],
    "correctAnswer": "Glove factory",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early life",
      "Source: https://www.tomjones.com/blog?offset=1371774344000"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23507",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "At what age did Tom Jones leave school?",
    "answers": [
      "15",
      "12",
      "17",
      "19"
    ],
    "correctAnswer": "15",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early life",
      "Source: https://www.tomjones.com/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23508",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "What name did Tom Jones use when performing with the Senators?",
    "answers": [
      "Tommy Sands",
      "Tommy Scott",
      "Tommy Steele",
      "Tommy Bruce"
    ],
    "correctAnswer": "Tommy Scott",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early bands",
      "Source: https://www.allmusic.com/artist/tom-jones-mn0000609396/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23509",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which backing group accompanied Tom Jones when he performed as Tommy Scott?",
    "answers": [
      "The Dakotas",
      "The Shadows",
      "The Senators",
      "The Tornados"
    ],
    "correctAnswer": "The Senators",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Early bands",
      "Source: https://www.allmusic.com/artist/tom-jones-mn0000609396/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23510",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Who became Tom Jones's manager in the 1960s and helped launch his recording career?",
    "answers": [
      "Brian Epstein",
      "Larry Parnes",
      "Don Arden",
      "Gordon Mills"
    ],
    "correctAnswer": "Gordon Mills",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Management",
      "Source: https://www.biography.com/musicians/tom-jones"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23511",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which record label signed Tom Jones at the beginning of his solo career?",
    "answers": [
      "Decca",
      "Pye",
      "Columbia",
      "Parlophone"
    ],
    "correctAnswer": "Decca",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Record labels",
      "Source: https://www.tomjones.com/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23512",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "What was the title of Tom Jones's first single for Decca in 1964?",
    "answers": [
      "This and That",
      "Chills and Fever",
      "Once Upon a Time",
      "With These Hands"
    ],
    "correctAnswer": "Chills and Fever",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Singles",
      "Source: https://www.allmusic.com/artist/tom-jones-mn0000609396/biography"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23513",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which 1963 film starring Albert Finney inspired Gordon Mills's choice of stage name for his Welsh singer?",
    "answers": [
      "The Victors",
      "The Servant",
      "Tom Jones",
      "Billy Liar"
    ],
    "correctAnswer": "Tom Jones",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Stage name",
      "Source: https://www.biography.com/musicians/tom-jones"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23514",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which pirate radio station helped promote It's Not Unusual when Tom Jones was starting out?",
    "answers": [
      "Radio Luxembourg",
      "Radio 1",
      "Radio 2",
      "Radio Caroline"
    ],
    "correctAnswer": "Radio Caroline",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Radio",
      "Source: https://en.wikipedia.org/wiki/Tom_Jones_%28singer%29"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23515",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "What was the first Tom Jones single to reach number one on the UK Singles Chart?",
    "answers": [
      "It's Not Unusual",
      "Green, Green Grass of Home",
      "Delilah",
      "Help Yourself"
    ],
    "correctAnswer": "It's Not Unusual",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://historyofwales.cymru/en/people/tom-jones"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23516",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "On which American television variety show did Tom Jones sing It's Not Unusual in May 1965?",
    "answers": [
      "The Jackie Gleason Show",
      "The Ed Sullivan Show",
      "The Dean Martin Show",
      "The Andy Williams Show"
    ],
    "correctAnswer": "The Ed Sullivan Show",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Television",
      "Source: https://historyofwales.cymru/en/people/tom-jones"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23517",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "What was Tom Jones's debut UK studio album called?",
    "answers": [
      "From the Heart",
      "13 Smash Hits",
      "Along Came Tom Jones",
      "A-Tom-ic Jones"
    ],
    "correctAnswer": "Along Came Tom Jones",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Albums",
      "Source: https://shop.decca.com/products/the-complete-decca-studio-albums-collection-17cd-box-set"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23518",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which Tom Jones album title used a pun on the word atomic?",
    "answers": [
      "Tom",
      "This Is Tom Jones",
      "Close Up",
      "A-Tom-ic Jones"
    ],
    "correctAnswer": "A-Tom-ic Jones",
    "difficulty": "Easy",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Albums",
      "Source: https://shop.decca.com/products/the-complete-decca-studio-albums-collection-17cd-box-set"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23519",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which 1966 Tom Jones album reached number 23 on the UK Albums Chart?",
    "answers": [
      "From the Heart",
      "Delilah",
      "Help Yourself",
      "Close Up"
    ],
    "correctAnswer": "From the Heart",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23520",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which Grammy Award did Tom Jones win at the 1966 ceremony?",
    "answers": [
      "Best Male Country Vocal Performance",
      "Best New Artist",
      "Album of the Year",
      "Record of the Year"
    ],
    "correctAnswer": "Best New Artist",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Awards",
      "Source: https://www.grammy.com/artists/tom-jones/9834/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23521",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which Tom Jones single received a Best Contemporary Song Grammy nomination in 1966?",
    "answers": [
      "With These Hands",
      "Thunderball",
      "What's New Pussycat?",
      "It's Not Unusual"
    ],
    "correctAnswer": "What's New Pussycat?",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Awards",
      "Source: https://www.grammy.com/artists/tom-jones/9834/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23522",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Who wrote Green, Green Grass of Home, a UK number one for Tom Jones?",
    "answers": [
      "Jimmy Webb",
      "Kris Kristofferson",
      "Roger Miller",
      "Curly Putman"
    ],
    "correctAnswer": "Curly Putman",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Songwriting",
      "Source: https://historyofwales.cymru/en/people/tom-jones"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23523",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "For how many weeks did Tom Jones's Green, Green Grass of Home top the UK Singles Chart?",
    "answers": [
      "Seven",
      "Two",
      "Four",
      "Ten"
    ],
    "correctAnswer": "Seven",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23524",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which Tom Jones single was the UK Christmas number one in 1966?",
    "answers": [
      "Detroit City",
      "Green, Green Grass of Home",
      "Delilah",
      "I'm Coming Home"
    ],
    "correctAnswer": "Green, Green Grass of Home",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://historyofwales.cymru/en/people/tom-jones"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23525",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which of these Tom Jones singles reached number 35 on the UK Singles Chart in 1965?",
    "answers": [
      "Help Yourself",
      "Detroit City",
      "Thunderball",
      "Delilah"
    ],
    "correctAnswer": "Thunderball",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23526",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which Tom Jones single with a US city in its title reached number eight in the UK in 1967?",
    "answers": [
      "Kansas City",
      "New York, New York",
      "Memphis, Tennessee",
      "Detroit City"
    ],
    "correctAnswer": "Detroit City",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23527",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Complete the title of Tom Jones's 1967 single: Funny Familiar Forgotten ___.",
    "answers": [
      "Feelings",
      "Dreams",
      "Faces",
      "Memories"
    ],
    "correctAnswer": "Feelings",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "Missing title word",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23528",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which position did Tom Jones's I'll Never Fall in Love Again reach on the UK Singles Chart in 1967?",
    "answers": [
      "Number 10",
      "Number 2",
      "Number 1",
      "Number 6"
    ],
    "correctAnswer": "Number 2",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  },
  {
    "id": "music_23529",
    "category": "Music",
    "topic": "Tom Jones",
    "question": "Which 1967 Tom Jones single followed I'll Never Fall in Love Again into the UK chart and also peaked at number two?",
    "answers": [
      "Help Yourself",
      "This and That",
      "I'm Coming Home",
      "Detroit City"
    ],
    "correctAnswer": "I'm Coming Home",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Tom Jones",
      "Artist: Tom Jones",
      "Pop",
      "UK charts",
      "Source: https://www.officialcharts.com/artist/11640/tom-jones/"
    ],
    "dailyEligible": true
  }
];

module.exports = questions;
