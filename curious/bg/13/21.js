/* Curious Learners (NEP-B, ages 8–11) · BG 13.21 · Two Friendly Birds
   Source: https://vedabase.io/en/library/bg/13/21/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/13/21",{
 "title": "Two Friendly Birds",
 "source": "https://vedabase.io/en/library/bg/13/21/",
 "hook": "Two birds sit on one tree. One pecks at the fruits; the other just watches as a loving friend. The Vedas say that is you and Kṛṣṇa!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: nature is the cause of all material causes and effects, while the living being is the cause of the various sufferings and enjoyments in this world."
 },
 "facts": [
  {
   "q": "What does sukha mean?",
   "opts": [
    "Happiness",
    "Sadness",
    "Sleep"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of sukha and duḥkha.",
   "src": "Verse"
  },
  {
   "q": "What does duḥkha mean?",
   "opts": [
    "Sadness, distress",
    "Happiness",
    "Food"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of duḥkha.",
   "src": "Verse"
  },
  {
   "q": "What does the purport compare soul and Supersoul to?",
   "opts": [
    "Two friendly birds in one tree",
    "Two fish",
    "Two stones"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda cites the Vedas: two friendly birds in one tree.",
   "src": "Purport"
  },
  {
   "q": "Do happiness and distress belong to the soul’s original nature, according to the purport?",
   "opts": [
    "No, they belong to the body",
    "Yes",
    "Sometimes"
   ],
   "a": 0,
   "fact": "The purport says they belong to the body, not the soul’s nature.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Happiness",
   "tiles": [
    "su",
    "kha"
   ],
   "extra": [
    "duḥ",
    "ka"
   ],
   "word": "sukha",
   "means": "happiness"
  },
  {
   "clue": "Sadness, distress",
   "tiles": [
    "duḥ",
    "kha"
   ],
   "extra": [
    "su",
    "ka"
   ],
   "word": "duḥkha",
   "means": "sadness, distress"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Material nature provides many kinds of bodies according to the soul’s desires.",
   "Once in a body, one acts according to that body.",
   "Happiness and distress belong to the body, not the soul’s original nature.",
   "The soul and Supersoul are like two friendly birds in one tree."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: The Two Birds",
  "intro": "Investigate the two birds.",
  "done": "🕵️ Cases solved! Kṛṣṇa is the friend bird beside you.",
  "cases": [
   {
    "lvl": 1,
    "case": "One bird pecks at the fruits of the tree.",
    "ask": "Who is that?",
    "opts": [
     {
      "t": "The individual soul",
      "ok": true
     },
     {
      "t": "The Supersoul",
      "msg": "The individual soul."
     },
     {
      "t": "A cat",
      "msg": "The individual soul."
     }
    ],
    "clue": "The soul tastes the fruits.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "The other bird watches as a loving friend.",
    "ask": "Who is that?",
    "opts": [
     {
      "t": "Kṛṣṇa, the Supersoul",
      "ok": true
     },
     {
      "t": "Another soul",
      "msg": "The Supersoul."
     },
     {
      "t": "A stranger",
      "msg": "The Supersoul."
     }
    ],
    "clue": "Kṛṣṇa is always beside you.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Do happiness and sadness belong to the soul’s true nature?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "No, to the body",
      "ok": true
     },
     {
      "t": "Yes",
      "msg": "To the body."
     },
     {
      "t": "Only sadness",
      "msg": "To the body."
     }
    ],
    "clue": "The soul’s nature is joyful.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Friend bird",
  "intro": "Remember your friend inside. Choose one mission.",
  "options": [
   "Two-bird art: draw two birds in one tree, labelled “me” and “Kṛṣṇa”.",
   "Share a feeling: tell a trusted grown-up one happy and one sad feeling today.",
   "Turn to the friend: when you feel low, say “Kṛṣṇa, You’re here.”"
  ]
 },
 "puppy": {
  "focus": "sukha",
  "focusMeans": "happiness",
  "link": "The name brings real happiness."
 },
 "blueprint": {
  "intro": "Map BG 13.21.",
  "done": "🧩 Blueprint complete! You mapped two friendly birds.",
  "slots": [
   {
    "q": "Nature causes",
    "a": "Material causes and effects",
    "src": "Verse"
   },
   {
    "q": "The living being causes",
    "a": "His own enjoyments and sufferings",
    "src": "Verse"
   },
   {
    "q": "Bodies are given",
    "a": "According to desires",
    "src": "Purport"
   },
   {
    "q": "Happiness and distress belong to",
    "a": "The body",
    "src": "Purport"
   },
   {
    "q": "Soul and Supersoul are like",
    "a": "Two friendly birds",
    "src": "Purport"
   }
  ],
  "extra": [
   "Kṛṣṇa leaves us alone",
   "Sadness is the soul’s nature"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 13.21.",
 "anchors": {
  "c": "kārya-kāraṇa-kartṛtve hetuḥ prakṛtir ucyate, “nature is the cause of causes and effects”.",
  "a": "The two birds in the purport: the detective cases.",
  "r": "puruṣaḥ sukha-duḥkhānāṁ bhoktṛtve hetur ucyate, “the living being is the cause of enjoying happiness and distress”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 13.21, Kṛṣṇa says: Nature is said to be the cause of all material causes and effects, whereas the living entity is the cause of the various sufferings and enjoyments in this world.",
   "In the purport, Śrīla Prabhupāda explains that material nature provides the many species of bodies according to the living entity’s desires; that once in a body one acts according to that body; that happiness and distress belong to the body, not to the soul’s original nature; and, citing the Vedas, that the individual soul and the Supersoul are like two friendly birds in the same tree, the Lord accompanying the soul in every circumstance.",
   "Approach for ages 8–11 (C-A-R): the lesson does not present hard feelings or bodily circumstances as punishment. It offers comfort: Kṛṣṇa is always present, and children can share feelings with a trusted grown-up.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
