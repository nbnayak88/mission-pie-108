/* Curious Learners (NEP-B, ages 8–11) · BG 11.40 · Bows From Every Side
   Source: https://vedabase.io/en/library/bg/11/40/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/11/40",{
 "title": "Bows From Every Side",
 "source": "https://vedabase.io/en/library/bg/11/40/",
 "hook": "Turn around in a full circle. Front, side, back, other side: Arjuna bows to Kṛṣṇa from every direction!",
 "briefing": {
  "speaker": "Arjuna",
  "listener": "Kṛṣṇa",
  "place": "Arjuna’s chariot",
  "mood": "Loving",
  "scene": "Arjuna says: obeisances to You from the front, from behind and from all sides! O unbounded power, master of limitless might, You are all-pervading, and so You are everything!"
 },
 "facts": [
  {
   "q": "What does purastāt mean?",
   "opts": [
    "In front",
    "Behind",
    "Above"
   ],
   "a": 0,
   "fact": "Arjuna bows purastāt.",
   "src": "Verse"
  },
  {
   "q": "What does pṛṣṭhataḥ mean?",
   "opts": [
    "Behind",
    "In front",
    "Below"
   ],
   "a": 0,
   "fact": "Arjuna bows pṛṣṭhataḥ.",
   "src": "Verse"
  },
  {
   "q": "Why does Arjuna bow from all sides, according to the purport?",
   "opts": [
    "Out of loving ecstasy",
    "Because he is lost",
    "For exercise"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says out of loving ecstasy.",
   "src": "Purport"
  },
  {
   "q": "Who created even the demigods, according to the purport?",
   "opts": [
    "The Lord",
    "The demigods themselves",
    "Nobody"
   ],
   "a": 0,
   "fact": "The purport quotes the Viṣṇu Purāṇa that the Lord creates even the demigods.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "In front",
   "tiles": [
    "pu",
    "ras",
    "tāt"
   ],
   "extra": [
    "pṛṣ",
    "ṭha"
   ],
   "word": "purastāt",
   "means": "in front"
  },
  {
   "clue": "Behind",
   "tiles": [
    "pṛṣ",
    "ṭha",
    "taḥ"
   ],
   "extra": [
    "pu",
    "ras"
   ],
   "word": "pṛṣṭhataḥ",
   "means": "behind"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Arjuna bows from all sides out of loving ecstasy for Kṛṣṇa, his friend.",
   "He accepts Kṛṣṇa as master of all potencies.",
   "Kṛṣṇa is all-pervading.",
   "The Viṣṇu Purāṇa says even the demigods are created by the Lord."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Directions Detective",
  "intro": "Find Kṛṣṇa in each direction.",
  "done": "🕵️ Cases solved! Kṛṣṇa is on every side.",
  "cases": [
   {
    "lvl": 1,
    "case": "You face forward.",
    "ask": "Is Kṛṣṇa there?",
    "opts": [
     {
      "t": "Yes, He is all-pervading",
      "ok": true
     },
     {
      "t": "No",
      "msg": "Yes."
     },
     {
      "t": "Only behind",
      "msg": "Everywhere."
     }
    ],
    "clue": "Kṛṣṇa is in front.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "You turn around.",
    "ask": "Is Kṛṣṇa there too?",
    "opts": [
     {
      "t": "Yes, behind as well",
      "ok": true
     },
     {
      "t": "No",
      "msg": "Yes."
     },
     {
      "t": "Only in front",
      "msg": "Everywhere."
     }
    ],
    "clue": "Kṛṣṇa is behind too.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Why did Arjuna bow from every side?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Out of loving ecstasy",
      "ok": true
     },
     {
      "t": "Because he was lost",
      "msg": "Out of love."
     },
     {
      "t": "For exercise",
      "msg": "Out of love."
     }
    ],
    "clue": "Love bows everywhere.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Every side",
  "intro": "Bow in every direction. Choose one mission.",
  "options": [
   "Circle of bows: clear a space and bow to the front, sides and back.",
   "Direction art: draw Kṛṣṇa in the centre and arrows to every side.",
   "All-pervading: say “You are everything, Kṛṣṇa” three times."
  ]
 },
 "puppy": {
  "focus": "purastāt",
  "focusMeans": "in front",
  "link": "Chant to Kṛṣṇa in front of you."
 },
 "blueprint": {
  "intro": "Map BG 11.40.",
  "done": "🧩 Blueprint complete! You mapped bows from every side.",
  "slots": [
   {
    "q": "Arjuna bows from",
    "a": "Front, behind, all sides",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa’s power is",
    "a": "Unbounded",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa is",
    "a": "All-pervading, everything",
    "src": "Verse"
   },
   {
    "q": "Arjuna bows out of",
    "a": "Loving ecstasy",
    "src": "Purport"
   },
   {
    "q": "Even demigods are",
    "a": "Created by the Lord",
    "src": "Purport"
   }
  ],
  "extra": [
   "Kṛṣṇa is only in front",
   "Bowing from habit only"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 11.40.",
 "anchors": {
  "c": "namaḥ purastād atha pṛṣṭhatas te namo ’stu te sarvata eva sarva, “obeisances from front and behind, from all sides, O everything”.",
  "a": "The purport on loving ecstasy: the detective cases.",
  "r": "ananta-vīryāmita-vikramas tvaṁ sarvaṁ samāpnoṣi tato ’si sarvaḥ, “unbounded power, You pervade all, so You are all”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 11.40, Arjuna says: Obeisances to You from the front, from behind and from all sides! O unbounded power, You are the master of limitless might! You are all-pervading, and thus You are everything!",
   "In the purport, Śrīla Prabhupāda explains that Arjuna offers respects from all sides out of loving ecstasy for Kṛṣṇa, his friend, accepting Him as the master of all potencies and superior to all the warriors on the battlefield, and he quotes the Viṣṇu Purāṇa that even the demigods are created by the Lord.",
   "Approach for ages 8–11 (C-A-R): the circle of bows uses simple, safe turning; please clear a little space so children don’t bump into furniture.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
