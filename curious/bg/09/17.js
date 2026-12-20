/* Curious Learners (NEP-B, ages 8–11) · BG 09.17 · The Family Tree of Everything
   Source: https://vedabase.io/en/library/bg/9/17/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/9/17",{
 "title": "The Family Tree of Everything",
 "source": "https://vedabase.io/en/library/bg/9/17/",
 "hook": "Draw a family tree and keep going up. Who is at the very top? Kṛṣṇa says He is the father, mother, support and grandsire of the whole universe.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Warm",
  "scene": "Kṛṣṇa says He is the father, mother, support and grandsire of this universe; the object of knowledge, the purifier and oṁ; and the Ṛg, Sāma and Yajur Vedas."
 },
 "facts": [
  {
   "q": "What does pitā mean?",
   "opts": [
    "Father",
    "Friend",
    "Teacher"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says He is the pitā.",
   "src": "Verse"
  },
  {
   "q": "What does mātā mean?",
   "opts": [
    "Mother",
    "Sister",
    "Aunt"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says He is the mātā.",
   "src": "Verse"
  },
  {
   "q": "Who are our parents and grandparents, according to the purport?",
   "opts": [
    "Parts of Kṛṣṇa",
    "Separate from Kṛṣṇa",
    "Strangers"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says those who appear as father, mother and grandparents are parts of Kṛṣṇa.",
   "src": "Purport"
  },
  {
   "q": "What do all the Vedas aim at, according to the purport?",
   "opts": [
    "Kṛṣṇa",
    "Money",
    "Nothing"
   ],
   "a": 0,
   "fact": "The purport says all the Vedas aim at Kṛṣṇa.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Father",
   "tiles": [
    "pi",
    "tā"
   ],
   "extra": [
    "mā",
    "ka"
   ],
   "word": "pitā",
   "means": "father"
  },
  {
   "clue": "Mother",
   "tiles": [
    "mā",
    "tā"
   ],
   "extra": [
    "pi",
    "ka"
   ],
   "word": "mātā",
   "means": "mother"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Everything is manifested by Kṛṣṇa’s energy.",
   "Those who appear as our father, mother, grandparents and creator are parts of Kṛṣṇa.",
   "All the Vedas aim at Kṛṣṇa.",
   "Oṁ (praṇava), prominent in all four Vedas, is Kṛṣṇa."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: Up the Family Tree",
  "intro": "Climb the family tree to the top.",
  "done": "🔗 Chain complete! Kṛṣṇa is at the top of the family tree.",
  "chains": [
   {
    "lvl": 1,
    "start": "Start with me.",
    "links": [
     {
      "opts": [
       {
        "t": "My parents",
        "ok": true
       },
       {
        "t": "Nobody",
        "msg": "My parents."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "My grandparents",
        "ok": true
       },
       {
        "t": "Nobody",
        "msg": "My grandparents."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Brahmā, the creator of beings",
        "ok": true
       },
       {
        "t": "Nobody",
        "msg": "Brahmā."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Kṛṣṇa, the grandsire of all",
        "ok": true
       },
       {
        "t": "Brahmā is the top",
        "msg": "Kṛṣṇa is above Brahmā."
       }
      ]
     }
    ],
    "end": "Kṛṣṇa is everyone’s family.",
    "src": "Verse and purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Family tree",
  "intro": "Find Kṛṣṇa at the top. Choose one mission.",
  "options": [
   "Family tree: draw your family tree with Kṛṣṇa at the very top.",
   "Missing someone: if you miss someone, remember Kṛṣṇa is their family and yours.",
   "Vedas list: write the names Ṛg, Sāma and Yajur Veda."
  ]
 },
 "puppy": {
  "focus": "pitā, mātā",
  "focusMeans": "father, mother",
  "link": "Chant to the Parent of all."
 },
 "blueprint": {
  "intro": "Map BG 9.17.",
  "done": "🧩 Blueprint complete! You mapped the family tree of everything.",
  "slots": [
   {
    "q": "Kṛṣṇa is the universe’s",
    "a": "Father, mother, grandsire",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa is the",
    "a": "Purifier and oṁ",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa is the",
    "a": "Ṛg, Sāma and Yajur Vedas",
    "src": "Verse"
   },
   {
    "q": "Our parents are",
    "a": "Parts of Kṛṣṇa",
    "src": "Purport"
   },
   {
    "q": "All the Vedas aim at",
    "a": "Kṛṣṇa",
    "src": "Purport"
   }
  ],
  "extra": [
   "Brahmā is the very top",
   "The Vedas aim at money"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 9.17.",
 "anchors": {
  "c": "pitāham asya jagato mātā dhātā pitāmahaḥ, “I am the father, mother, support and grandsire of this world”.",
  "a": "The purport on parents as parts of Kṛṣṇa: the chain.",
  "r": "vedyaṁ pavitram oṁkāra ṛk sāma yajur eva ca, “the object of knowledge, the purifier, oṁ, the Ṛg, Sāma and Yajur”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 9.17, Kṛṣṇa says: I am the father of this universe, the mother, the support and the grandsire. I am the object of knowledge, the purifier and the syllable oṁ. I am also the Ṛg, the Sāma and the Yajur Vedas.",
   "In the purport, Śrīla Prabhupāda explains that everything is manifested by Kṛṣṇa’s energy; those who appear as our father, mother, grandparents and creator are parts of Kṛṣṇa. All the Vedas aim at Kṛṣṇa, and oṁ (praṇava), prominent in all four Vedas, is Kṛṣṇa.",
   "Approach for ages 8–11 (C-A-R): learners see Kṛṣṇa as everyone’s family. If a child is missing someone, this can be a gentle comfort.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
