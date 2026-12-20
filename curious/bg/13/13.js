/* Curious Learners (NEP-B, ages 8–11) · BG 13.13 · The Soul Has No Birthday
   Source: https://vedabase.io/en/library/bg/13/13/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/13/13",{
 "title": "The Soul Has No Birthday",
 "source": "https://vedabase.io/en/library/bg/13/13/",
 "hook": "You have a birthday, but did you know the real you, the soul, has no beginning at all? Kṛṣṇa calls this knowledge a taste of nectar.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Joyful",
  "scene": "Kṛṣṇa says: I shall now explain the knowable, knowing which you will taste the eternal. Brahman, the spirit, beginningless and subordinate to Me, lies beyond the cause and effect of this material world."
 },
 "facts": [
  {
   "q": "What does amṛta mean?",
   "opts": [
    "Nectar, the sweet and eternal",
    "Bitter",
    "Short"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says you will taste amṛta.",
   "src": "Verse"
  },
  {
   "q": "What does anādi mean?",
   "opts": [
    "Without beginning",
    "With a beginning",
    "Very new"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says the spirit is anādi.",
   "src": "Verse"
  },
  {
   "q": "Is the living entity eternal, according to the purport?",
   "opts": [
    "Yes, confirmed by the Kaṭha Upaniṣad",
    "No",
    "Only for a while"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says the living entity is eternal, as the Kaṭha Upaniṣad confirms.",
   "src": "Purport"
  },
  {
   "q": "What are living beings eternally, according to the purport?",
   "opts": [
    "Servants of the Lord",
    "Owners of everything",
    "Machines"
   ],
   "a": 0,
   "fact": "The purport says living beings are eternally servants of the Lord.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Nectar, the sweet and eternal",
   "tiles": [
    "a",
    "mṛ",
    "ta"
   ],
   "extra": [
    "nā",
    "di"
   ],
   "word": "amṛta",
   "means": "nectar, the sweet and eternal"
  },
  {
   "clue": "Without beginning",
   "tiles": [
    "a",
    "nā",
    "di"
   ],
   "extra": [
    "mṛ",
    "ta"
   ],
   "word": "anādi",
   "means": "without beginning"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The Lord now describes the knowable: the soul, then the Supersoul.",
   "The living entity has no beginning and is eternal (Kaṭha Upaniṣad).",
   "The Lord is the chief knower and master of the modes.",
   "Living beings are eternally servants of the Lord."
  ]
 },
 "battle": {
  "type": "duel",
  "title": "Logic Duel: Beginning or No Beginning?",
  "intro": "True or false? At Level 2, use the purport.",
  "done": "🧠 Duel complete! The soul has no beginning.",
  "rounds": [
   {
    "lvl": 1,
    "claim": "Your body has a birthday.",
    "verdict": true,
    "why": [
     {
      "t": "Bodies begin.",
      "ok": true
     },
     {
      "t": "Bodies are eternal.",
      "msg": "Bodies begin."
     },
     {
      "t": "Nobody has birthdays.",
      "msg": "Bodies do."
     }
    ],
    "explain": "Bodies begin; the soul doesn’t.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "claim": "The soul has a birthday too.",
    "verdict": false,
    "why": [
     {
      "t": "Kṛṣṇa calls the spirit anādi, beginningless.",
      "ok": true
     },
     {
      "t": "Yes, same day.",
      "msg": "No beginning."
     },
     {
      "t": "It’s 10 years old.",
      "msg": "It has no beginning."
     }
    ],
    "explain": "The soul is eternal.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "claim": "Living beings are eternally servants of the Lord.",
    "verdict": true,
    "why": [
     {
      "t": "The purport says so.",
      "ok": true
     },
     {
      "t": "They are masters.",
      "msg": "Servants."
     },
     {
      "t": "Only sometimes.",
      "msg": "Eternally."
     }
    ],
    "explain": "Serving Kṛṣṇa is our eternal nature.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Nectar knowledge",
  "intro": "Taste the nectar. Choose one mission.",
  "options": [
   "Birthday card: make a card for your soul that says “No beginning, belongs to Kṛṣṇa!”",
   "Eternal list: list things that change and one thing that never begins or ends.",
   "Share the secret: tell someone the soul has no beginning."
  ]
 },
 "puppy": {
  "focus": "amṛta",
  "focusMeans": "nectar",
  "link": "The name is nectar."
 },
 "blueprint": {
  "intro": "Map BG 13.13.",
  "done": "🧩 Blueprint complete! You mapped the soul has no birthday.",
  "slots": [
   {
    "q": "Knowing this, one tastes",
    "a": "The eternal",
    "src": "Verse"
   },
   {
    "q": "The spirit is",
    "a": "Beginningless",
    "src": "Verse"
   },
   {
    "q": "It is beyond",
    "a": "Material cause and effect",
    "src": "Verse"
   },
   {
    "q": "Eternity confirmed by",
    "a": "The Kaṭha Upaniṣad",
    "src": "Purport"
   },
   {
    "q": "Living beings are eternally",
    "a": "Servants of the Lord",
    "src": "Purport"
   }
  ],
  "extra": [
   "The soul has a birthday",
   "The soul is the master"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 13.13.",
 "anchors": {
  "c": "jñeyaṁ yat tat pravakṣyāmi yaj jñātvāmṛtam aśnute, “I will explain the knowable, knowing which one tastes the eternal”.",
  "a": "The purport on the eternal soul: the duel.",
  "r": "anādi mat-paraṁ brahma na sat tan nāsad ucyate, “beginningless spirit, subordinate to Me, beyond cause and effect”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 13.13, Kṛṣṇa says: I shall now explain the knowable, knowing which you will taste the eternal. Brahman, the spirit, beginningless and subordinate to Me, lies beyond the cause and effect of this material world.",
   "In the purport, Śrīla Prabhupāda explains that the Lord now describes the knowable, the individual soul and then the Supersoul; that the living entity has no beginning and is eternal, as the Kaṭha Upaniṣad confirms; that the Lord is the chief knower and master of the modes; that living beings are eternally servants of the Lord; and that the Brahman here refers to the individual soul, distinct from the Supreme.",
   "Approach for ages 8–11 (C-A-R): learners hear the eternal nature of the soul as a joyful, reassuring “sweet secret” about belonging to Kṛṣṇa.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
