/* Curious Learners (NEP-B, ages 8–11) · BG 15.01 · The Tree With Roots in the Sky
   Source: https://vedabase.io/en/library/bg/15/1/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/15/1",{
 "title": "The Tree With Roots in the Sky",
 "source": "https://vedabase.io/en/library/bg/15/1/",
 "hook": "Imagine a tree with its roots up in the sky and its branches hanging down! Kṛṣṇa says the material world is like that.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says: there is an imperishable banyan tree with its roots upward and its branches down, whose leaves are the Vedic hymns. One who knows this tree knows the Vedas."
 },
 "facts": [
  {
   "q": "What does aśvattha mean?",
   "opts": [
    "The banyan tree",
    "A river",
    "A horse"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of the aśvattha.",
   "src": "Verse"
  },
  {
   "q": "What does parṇa mean?",
   "opts": [
    "A leaf",
    "A root",
    "A fruit"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says the parṇas are the Vedic hymns.",
   "src": "Verse"
  },
  {
   "q": "What is the purpose of the Vedas, according to the purport?",
   "opts": [
    "To understand Kṛṣṇa",
    "To win arguments",
    "To collect leaves"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says the purpose of the Vedas is to understand Kṛṣṇa.",
   "src": "Purport"
  },
  {
   "q": "What is the material world like, according to the purport?",
   "opts": [
    "A reflection of the real, spiritual world",
    "The original",
    "Nothing"
   ],
   "a": 0,
   "fact": "The purport says the material world is a reflection of the spiritual world.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The banyan tree",
   "tiles": [
    "aś",
    "vat",
    "tha"
   ],
   "extra": [
    "par",
    "ṇa"
   ],
   "word": "aśvattha",
   "means": "the banyan tree"
  },
  {
   "clue": "A leaf",
   "tiles": [
    "par",
    "ṇa"
   ],
   "extra": [
    "aś",
    "vat"
   ],
   "word": "parṇa",
   "means": "a leaf"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The purpose of the Vedas is to understand Kṛṣṇa.",
   "Material entanglement is like a banyan tree on which workers hop from branch to branch.",
   "Its roots begin at Brahmaloka; its fruits are religion, wealth, enjoyment and liberation.",
   "The material world is a reflection of the real, spiritual world, like a tree reflected in water."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Real or Reflection?",
  "intro": "Investigate the upside-down tree.",
  "done": "🕵️ Cases solved! The real tree is in the spiritual world.",
  "cases": [
   {
    "lvl": 1,
    "case": "You see a tree upside down in a still pond.",
    "ask": "Is it the real tree?",
    "opts": [
     {
      "t": "No, it’s a reflection",
      "ok": true
     },
     {
      "t": "Yes, the real one",
      "msg": "A reflection."
     },
     {
      "t": "A different tree",
      "msg": "A reflection."
     }
    ],
    "clue": "Reflections are upside down.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "What are the leaves of this tree?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "The Vedic hymns",
      "ok": true
     },
     {
      "t": "Paper",
      "msg": "The Vedic hymns."
     },
     {
      "t": "Coins",
      "msg": "The Vedic hymns."
     }
    ],
    "clue": "The leaves are the Vedas.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "What is the Vedas’ real purpose?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "To understand Kṛṣṇa",
      "ok": true
     },
     {
      "t": "To collect facts only",
      "msg": "To understand Kṛṣṇa."
     },
     {
      "t": "To win",
      "msg": "To understand Kṛṣṇa."
     }
    ],
    "clue": "The Vedas point to Kṛṣṇa.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Upside-down tree",
  "intro": "Explore reflections. Choose one mission.",
  "options": [
   "Mirror drawing: draw a tree, then its upside-down reflection beneath it.",
   "Leaf verses: write a Gītā verse on a paper leaf.",
   "Chapter 15 map: start a map with the upside-down tree at the top."
  ]
 },
 "puppy": {
  "focus": "parṇa",
  "focusMeans": "leaf",
  "link": "Every name is a leaf of the Veda."
 },
 "blueprint": {
  "intro": "Map BG 15.1.",
  "done": "🧩 Blueprint complete! You mapped the tree with roots in the sky.",
  "slots": [
   {
    "q": "The tree has roots",
    "a": "Upward",
    "src": "Verse"
   },
   {
    "q": "Its branches",
    "a": "Hang down",
    "src": "Verse"
   },
   {
    "q": "Its leaves are",
    "a": "The Vedic hymns",
    "src": "Verse"
   },
   {
    "q": "The Vedas’ purpose",
    "a": "Understanding Kṛṣṇa",
    "src": "Purport"
   },
   {
    "q": "The material world is",
    "a": "A reflection",
    "src": "Purport"
   }
  ],
  "extra": [
   "The reflection is the real tree",
   "The Vedas are about nothing"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 15.1.",
 "anchors": {
  "c": "ūrdhva-mūlam adhaḥ-śākham aśvatthaṁ prāhur avyayam, “they speak of an imperishable banyan with roots up and branches down”.",
  "a": "The purport on reflection: the detective cases.",
  "r": "chandāṁsi yasya parṇāni yas taṁ veda sa veda-vit, “its leaves are the hymns; who knows it knows the Vedas”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 15.1, the Supreme Personality of Godhead says: It is said that there is an imperishable banyan tree that has its roots upward and its branches down and whose leaves are the Vedic hymns. One who knows this tree is the knower of the Vedas.",
   "In the purport, Śrīla Prabhupāda explains that the purpose of the Vedas is to understand Kṛṣṇa; that material entanglement is like a banyan tree on which fruitive workers hop from branch to branch; that the roots begin at Brahmaloka and the fruits are religion, economic development, sense gratification and liberation; that the material world is like the upside-down reflection of the real tree in the spiritual world, held in place by desire; that the Sāṅkhya analysis differs from the spiritual variety of the real world; and that knowing how to get out of the reflected tree is real Vedic knowledge.",
   "Approach for ages 8–11 (C-A-R): Chapter 15 is “The Yoga of the Supreme Person”. Learners use the picture of a tree reflected in still water. Grown-ups supervise any play near water.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
