// quiz_pack820.js
// PuzzlePilot Big Quiz - Pack 820
// Music - Almost Alone
// 8 questions; IDs music_17396–music_17403
// HELD on music-audit-index; do not connect to live bank before approval.

const questions = [
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "Who was the vocalist of the synth duo Almost Alone?",
    "answers": [
      "Matthew Wilson",
      "Simon Chandler",
      "Mark Hollis",
      "David Sylvian"
    ],
    "correctAnswer": "Matthew Wilson",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "Personnel",
      "Source: https://www.nts.live/artists/58607-almost-alone",
      "Source: https://www.youtube.com/watch?v=Ws5BqGkwDlo"
    ],
    "dailyEligible": true,
    "id": "music_17396"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "Which member of Almost Alone played synthesisers and handled programming?",
    "answers": [
      "Matthew Wilson",
      "Martin Gore",
      "Neil Arthur",
      "Simon Chandler"
    ],
    "correctAnswer": "Simon Chandler",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "Personnel",
      "Source: https://www.nts.live/artists/58607-almost-alone",
      "Source: https://www.youtube.com/watch?v=Ws5BqGkwDlo"
    ],
    "dailyEligible": true,
    "id": "music_17397"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "In which English county did the members of Almost Alone meet at school?",
    "answers": [
      "Surrey",
      "Hampshire",
      "Kent",
      "Essex"
    ],
    "correctAnswer": "Kent",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "History",
      "Source: https://www.nts.live/artists/58607-almost-alone"
    ],
    "dailyEligible": true,
    "id": "music_17398"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "What was the B-side of Almost Alone's single Blue City?",
    "answers": [
      "Deny",
      "It's So Sad",
      "Dancing to Kill",
      "Garden Path"
    ],
    "correctAnswer": "It's So Sad",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "B-sides",
      "Source: https://www.nts.live/artists/58607-almost-alone",
      "Source: https://www.andys80s.com/playlistA.html"
    ],
    "dailyEligible": true,
    "id": "music_17399"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "At which studio did Almost Alone record Blue City?",
    "answers": [
      "Blackwing Studios",
      "Abbey Road Studios",
      "Trident Studios",
      "Sarm West Studios"
    ],
    "correctAnswer": "Blackwing Studios",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "Production",
      "Source: https://www.nts.live/artists/58607-almost-alone"
    ],
    "dailyEligible": true,
    "id": "music_17400"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "Which 2015 Medical Records compilation included Almost Alone's Blue City?",
    "answers": [
      "Distant Waves II",
      "Some Bizzare Album",
      "Methods of Dance",
      "Electroconvulsive Therapy Vol. 3"
    ],
    "correctAnswer": "Electroconvulsive Therapy Vol. 3",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "Compilations",
      "Source: https://medicalrecords.bandcamp.com/album/electroconvulsive-therapy-vol-3-obscure-singles-circa-83-86-mr-049-2"
    ],
    "dailyEligible": true,
    "id": "music_17401"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "Which previously unreleased Almost Alone track appeared on Distant Waves II in 2017?",
    "answers": [
      "It's So Sad",
      "Garden Path",
      "Dancing to Kill",
      "Blue City"
    ],
    "correctAnswer": "Dancing to Kill",
    "difficulty": "Hard",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "Compilations",
      "Source: https://deadwaxrecords.bandcamp.com/album/distant-waves-ii-dw015"
    ],
    "dailyEligible": true,
    "id": "music_17402"
  },
  {
    "category": "Music",
    "topic": "Almost Alone",
    "question": "Which musical style is most closely associated with Almost Alone?",
    "answers": [
      "Traditional jazz",
      "Synth-pop",
      "Country rock",
      "Ska punk"
    ],
    "correctAnswer": "Synth-pop",
    "difficulty": "Medium",
    "tags": [
      "Music",
      "Almost Alone",
      "Artist: Almost Alone",
      "1980s",
      "Genre",
      "Source: https://www.nts.live/artists/58607-almost-alone",
      "Source: https://medicalrecords.bandcamp.com/album/electroconvulsive-therapy-vol-3-obscure-singles-circa-83-86-mr-049-2"
    ],
    "dailyEligible": true,
    "id": "music_17403"
  }
];
const ids=new Set(),texts=new Set();
for(const q of questions){const k=q.question.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'');if(ids.has(q.id)||texts.has(k)||q.answers.length!==4||new Set(q.answers).size!==4||!q.answers.includes(q.correctAnswer)||!q.tags.includes('Artist: Almost Alone'))throw new Error('Pack 820 validation: '+q.id);ids.add(q.id);texts.add(k);}
module.exports=questions;
