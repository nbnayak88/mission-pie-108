/* Curious Learners (NEP-B, ages 8–11) · BG 10.23 · Four More Wonders
   Source: https://vedabase.io/en/library/bg/10/23/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/23",{
 "title": "Four More Wonders",
 "source": "https://vedabase.io/en/library/bg/10/23/",
 "hook": "Lord Śiva, the treasurer Kuvera, fire, and the golden Mount Meru: four more treasures for your log!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says of the Rudras He is Lord Śiva, of the Yakṣas the lord of wealth Kuvera, of the Vasus fire, and of mountains Meru."
 },
 "facts": [
  {
   "q": "What is Meru?",
   "opts": [
    "The great treasure mountain",
    "A river",
    "A tree"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of mountains He is Meru.",
   "src": "Verse"
  },
  {
   "q": "What does pāvakaḥ mean?",
   "opts": [
    "Fire",
    "Water",
    "Air"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of the Vasus He is pāvakaḥ, fire.",
   "src": "Verse"
  },
  {
   "q": "Who is Kuvera, according to the purport?",
   "opts": [
    "The demigods’ treasurer",
    "A warrior",
    "A cook"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says Kuvera is the demigods’ treasurer.",
   "src": "Purport"
  },
  {
   "q": "What is Mount Meru famous for, according to the purport?",
   "opts": [
    "Its natural resources",
    "Its snow only",
    "Nothing"
   ],
   "a": 0,
   "fact": "The purport says Meru is famed for its natural resources.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The great treasure mountain",
   "tiles": [
    "Me",
    "ru"
   ],
   "extra": [
    "pā",
    "va"
   ],
   "word": "Meru",
   "means": "the great treasure mountain"
  },
  {
   "clue": "Fire",
   "tiles": [
    "pā",
    "va",
    "kaḥ"
   ],
   "extra": [
    "Me",
    "ru"
   ],
   "word": "pāvakaḥ",
   "means": "fire"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Śaṅkara (Lord Śiva) is the chief of the eleven Rudras, the Lord’s incarnation in charge of the mode of ignorance.",
   "Kuvera is the demigods’ treasurer and represents the Lord.",
   "Fire (Agni) is chief of the Vasus.",
   "Mount Meru is famed for its natural resources."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Wonder Matching",
  "intro": "Match each group to its chief.",
  "done": "🕵️ Cases solved! Four more treasures logged.",
  "cases": [
   {
    "lvl": 1,
    "case": "Of mountains, which is Kṛṣṇa?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Meru",
      "ok": true
     },
     {
      "t": "A small hill",
      "msg": "Meru."
     },
     {
      "t": "A sand dune",
      "msg": "Meru."
     }
    ],
    "clue": "Meru is Kṛṣṇa’s opulence.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Of the Rudras, which is Kṛṣṇa?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Lord Śiva",
      "ok": true
     },
     {
      "t": "Indra",
      "msg": "Lord Śiva."
     },
     {
      "t": "Kuvera",
      "msg": "Lord Śiva."
     }
    ],
    "clue": "Lord Śiva is chief of the Rudras.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Who is the treasurer of the demigods?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Kuvera",
      "ok": true
     },
     {
      "t": "Agni",
      "msg": "Kuvera."
     },
     {
      "t": "Meru",
      "msg": "Kuvera."
     }
    ],
    "clue": "Kuvera keeps the treasures.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Wonder log",
  "intro": "Add four wonders. Choose one mission.",
  "options": [
   "Treasure log: add Śiva, Kuvera, fire and Meru to your log.",
   "Mountain drawing: draw golden Mount Meru.",
   "Fire safety: watch a grown-up light a lamp and remember only grown-ups handle fire."
  ]
 },
 "puppy": {
  "focus": "Meru",
  "focusMeans": "treasure mountain",
  "link": "The name is a mountain of treasure."
 },
 "blueprint": {
  "intro": "Map BG 10.23.",
  "done": "🧩 Blueprint complete! You logged four more wonders.",
  "slots": [
   {
    "q": "Of the Rudras",
    "a": "Lord Śiva",
    "src": "Verse"
   },
   {
    "q": "Lord of wealth",
    "a": "Kuvera",
    "src": "Verse"
   },
   {
    "q": "Of the Vasus",
    "a": "Fire",
    "src": "Verse"
   },
   {
    "q": "Of mountains",
    "a": "Meru",
    "src": "Verse"
   },
   {
    "q": "Kuvera is",
    "a": "Treasurer of the demigods",
    "src": "Purport"
   }
  ],
  "extra": [
   "Kuvera is a mountain",
   "Children light fires"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.23.",
 "anchors": {
  "c": "rudrāṇāṁ śaṅkaraś cāsmi vitteśo yakṣa-rakṣasām, “of the Rudras I am Śiva, the lord of wealth among the Yakṣas”.",
  "a": "The purport on Kuvera and Meru: the detective cases.",
  "r": "vasūnāṁ pāvakaś cāsmi meruḥ śikhariṇām aham, “of the Vasus fire, of mountains Meru”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.23, Kṛṣṇa says: Of all the Rudras I am Lord Śiva, of the Yakṣas and Rākṣasas I am the Lord of wealth [Kuvera], of the Vasus I am fire [Agni], and of mountains I am Meru.",
   "In the purport, Śrīla Prabhupāda explains that Śaṅkara is the chief of the eleven Rudras and the Lord’s incarnation in charge of the mode of ignorance; Kuvera, leader of the Yakṣas and Rākṣasas, is the demigods’ treasurer and represents the Lord; and Meru is famed for its natural resources.",
   "Approach for ages 8–11 (C-A-R): learners see these as wonders that show Kṛṣṇa’s greatness. Rākṣasas are kept out of the children’s activities, and only grown-ups light fire.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
