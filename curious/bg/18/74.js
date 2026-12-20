/* Curious Learners (NEP-B, ages 8–11) · BG 18.74 · A Sky Full of Stars
   Source: https://vedabase.io/en/library/bg/18/74/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/74",{
 "title": "A Sky Full of Stars",
 "source": "https://vedabase.io/en/library/bg/18/74/",
 "hook": "Lying under a sky full of stars can give you goosebumps of wonder. Sañjaya says this conversation was so wonderful that his hair stood on end!",
 "briefing": {
  "speaker": "Sañjaya",
  "listener": "Dhṛtarāṣṭra",
  "place": "the palace in Hastināpura",
  "mood": "Amazed",
  "scene": "Sañjaya says: thus I have heard the conversation of two great souls, Kṛṣṇa and Arjuna. So wonderful is that message that my hair is standing on end."
 },
 "facts": [
  {
   "q": "What does adbhuta mean?",
   "opts": [
    "Wonderful, amazing",
    "Boring",
    "Ordinary"
   ],
   "a": 0,
   "fact": "Sañjaya says adbhutam.",
   "src": "Verse"
  },
  {
   "q": "What does mahātmā mean?",
   "opts": [
    "A great soul",
    "A tiny thing",
    "A building"
   ],
   "a": 0,
   "fact": "Sañjaya calls Kṛṣṇa and Arjuna mahātmās.",
   "src": "Verse"
  },
  {
   "q": "Who had asked Sañjaya what was happening, according to the purport?",
   "opts": [
    "Dhṛtarāṣṭra",
    "Arjuna",
    "Kṛṣṇa"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says Dhṛtarāṣṭra had asked.",
   "src": "Purport"
  },
  {
   "q": "Who gave Sañjaya this study, according to the purport?",
   "opts": [
    "His spiritual master, Vyāsa",
    "Nobody",
    "A king"
   ],
   "a": 0,
   "fact": "The purport says Vyāsa impressed it on him.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Wonderful, amazing",
   "tiles": [
    "ad",
    "bhu",
    "ta"
   ],
   "extra": [
    "ma",
    "hāt"
   ],
   "word": "adbhuta",
   "means": "wonderful, amazing"
  },
  {
   "clue": "A great soul",
   "tiles": [
    "ma",
    "hāt",
    "mā"
   ],
   "extra": [
    "ad",
    "bhu"
   ],
   "word": "mahātmā",
   "means": "a great soul"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Dhṛtarāṣṭra had asked Sañjaya what was happening at Kurukṣetra.",
   "The study was given to Sañjaya by his spiritual master, Vyāsa.",
   "Such a conversation between two great souls had never happened before.",
   "It fills the heart with wonder."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Wonder Clues",
  "intro": "Find the wonder.",
  "done": "🕵️ Cases solved! Goosebumps of wonder!",
  "cases": [
   {
    "lvl": 1,
    "case": "Who are the two great souls?",
    "ask": "Think.",
    "opts": [
     {
      "t": "Kṛṣṇa and Arjuna",
      "ok": true
     },
     {
      "t": "Two kings",
      "msg": "Kṛṣṇa and Arjuna."
     },
     {
      "t": "Two strangers",
      "msg": "Kṛṣṇa and Arjuna."
     }
    ],
    "clue": "Two great souls.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "How did Sañjaya feel?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Amazed: his hair stood on end",
      "ok": true
     },
     {
      "t": "Bored",
      "msg": "Amazed."
     },
     {
      "t": "Sleepy",
      "msg": "Amazed."
     }
    ],
    "clue": "Goosebumps of wonder.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Who gave Sañjaya this vision?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "His spiritual master, Vyāsa",
      "ok": true
     },
     {
      "t": "Dhṛtarāṣṭra",
      "msg": "Vyāsa."
     },
     {
      "t": "Nobody",
      "msg": "Vyāsa."
     }
    ],
    "clue": "Thank your teachers.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Sky of stars",
  "intro": "Feel the wonder. Choose one mission.",
  "options": [
   "Wonder walk: on a clear night, look at the stars with a grown-up and remember Kṛṣṇa.",
   "Journey celebration: celebrate how far your family has come through the Gītā.",
   "Goosebumps list: write your three most amazing moments from the Gītā."
  ]
 },
 "puppy": {
  "focus": "adbhuta",
  "focusMeans": "wonderful",
  "link": "The name is wonderful."
 },
 "blueprint": {
  "intro": "Map BG 18.74.",
  "done": "🧩 Blueprint complete! You mapped a sky full of stars.",
  "slots": [
   {
    "q": "Sañjaya heard",
    "a": "Two great souls",
    "src": "Verse"
   },
   {
    "q": "They were",
    "a": "Kṛṣṇa and Arjuna",
    "src": "Verse"
   },
   {
    "q": "Sañjaya felt",
    "a": "Hair standing on end",
    "src": "Verse"
   },
   {
    "q": "Who had asked",
    "a": "Dhṛtarāṣṭra",
    "src": "Purport"
   },
   {
    "q": "Who gave the study",
    "a": "Vyāsa",
    "src": "Purport"
   }
  ],
  "extra": [
   "The Gītā is boring",
   "Sañjaya was sleepy"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.74.",
 "anchors": {
  "c": "ity ahaṁ vāsudevasya pārthasya ca mahātmanaḥ, “thus I heard Vāsudeva and the great soul Pārtha”.",
  "a": "The purport on Vyāsa giving the study: the detective cases.",
  "r": "saṁvādam imam aśrauṣam adbhutaṁ roma-harṣaṇam, “this wonderful conversation that makes my hair stand on end”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.74, Sañjaya says: Thus have I heard the conversation of two great souls, Kṛṣṇa and Arjuna. And so wonderful is that message that my hair is standing on end.",
   "In the purport, Śrīla Prabhupāda explains that Dhṛtarāṣṭra had asked Sañjaya what was happening at Kurukṣetra, and the study was impressed upon Sañjaya by his spiritual master Vyāsa. Such an important conversation between two great souls never took place before and will not again; the Supreme Personality of Godhead speaks of Himself and His energies to His devotee Arjuna. Following Arjuna’s footsteps to understand Kṛṣṇa makes life happy and successful. Wherever there is Kṛṣṇa and Arjuna, there is victory.",
   "Approach for ages 8–11 (C-A-R): this is a lovely moment to celebrate how far your family has come through the Gītā together.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
