/* Curious Learners (NEP-B, ages 8–11) · BG 10.41 · The Wow Detector
   Source: https://vedabase.io/en/library/bg/10/41/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/41",{
 "title": "The Wow Detector",
 "source": "https://vedabase.io/en/library/bg/10/41/",
 "hook": "A rainbow. A peacock. A beautiful song. Every time you say “wow!”, Kṛṣṇa says you are seeing a spark of His splendour.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Joyful",
  "scene": "Kṛṣṇa says all opulent, beautiful and glorious creations spring from just a spark of His splendour."
 },
 "facts": [
  {
   "q": "What does śrīmat mean?",
   "opts": [
    "Beautiful",
    "Ugly",
    "Plain"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of śrīmat, beautiful things.",
   "src": "Verse"
  },
  {
   "q": "What does aṁśa mean?",
   "opts": [
    "A little part, a spark",
    "The whole",
    "Nothing"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says they come from an aṁśa of His splendour.",
   "src": "Verse"
  },
  {
   "q": "Does this include spiritual and material beauty, according to the purport?",
   "opts": [
    "Both",
    "Only material",
    "Only spiritual"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says any glorious existence, spiritual or material, is from Kṛṣṇa.",
   "src": "Purport"
  },
  {
   "q": "What does anything extraordinarily opulent represent, according to the purport?",
   "opts": [
    "Kṛṣṇa",
    "Nothing",
    "Luck"
   ],
   "a": 0,
   "fact": "The purport says it represents Kṛṣṇa.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Beautiful",
   "tiles": [
    "śrī",
    "mat"
   ],
   "extra": [
    "aṁ",
    "śa"
   ],
   "word": "śrīmat",
   "means": "beautiful"
  },
  {
   "clue": "A little part, a spark",
   "tiles": [
    "aṁ",
    "śa"
   ],
   "extra": [
    "śrī",
    "mat"
   ],
   "word": "aṁśa",
   "means": "a little part, a spark"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Any glorious or beautiful existence is a fragment of Kṛṣṇa’s opulence.",
   "This is true of spiritual and material things.",
   "Anything extraordinarily opulent represents Kṛṣṇa.",
   "It is only a spark of His full splendour."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Wow Detector",
  "intro": "Trace each wow to its source.",
  "done": "🕵️ Cases solved! Your wow detector works.",
  "cases": [
   {
    "lvl": 1,
    "case": "You see a rainbow and say “wow!”",
    "ask": "Where does its beauty come from?",
    "opts": [
     {
      "t": "A spark of Kṛṣṇa’s splendour",
      "ok": true
     },
     {
      "t": "Nowhere",
      "msg": "Kṛṣṇa."
     },
     {
      "t": "Only the rain",
      "msg": "Kṛṣṇa’s splendour too."
     }
    ],
    "clue": "Every wow points to Kṛṣṇa.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Is the rainbow all of Kṛṣṇa’s splendour?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "No, only a spark",
      "ok": true
     },
     {
      "t": "Yes, all of it",
      "msg": "Only a spark."
     },
     {
      "t": "More than Kṛṣṇa",
      "msg": "Only a spark."
     }
    ],
    "clue": "Kṛṣṇa is far greater.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Does this include spiritual beauty too?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Yes, spiritual and material",
      "ok": true
     },
     {
      "t": "Only material",
      "msg": "Both."
     },
     {
      "t": "Neither",
      "msg": "Both."
     }
    ],
    "clue": "All beauty comes from Kṛṣṇa.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Wow detector",
  "intro": "Turn wows into Kṛṣṇa reminders. Choose one mission.",
  "options": [
   "Wow list: write five wows you saw today and add “a spark of Kṛṣṇa”.",
   "Wow art: draw your favourite wow with a little spark on it.",
   "Wow share: tell a family member one wow and where it comes from."
  ]
 },
 "puppy": {
  "focus": "aṁśa",
  "focusMeans": "a spark",
  "link": "Each name is full of Kṛṣṇa."
 },
 "blueprint": {
  "intro": "Map BG 10.41.",
  "done": "🧩 Blueprint complete! You mapped the wow detector.",
  "slots": [
   {
    "q": "Beautiful things come from",
    "a": "A spark of Kṛṣṇa",
    "src": "Verse"
   },
   {
    "q": "Glorious things",
    "a": "Spring from His splendour",
    "src": "Verse"
   },
   {
    "q": "This includes",
    "a": "Spiritual and material beauty",
    "src": "Purport"
   },
   {
    "q": "Extraordinary opulence",
    "a": "Represents Kṛṣṇa",
    "src": "Purport"
   },
   {
    "q": "One wow is",
    "a": "Only a spark",
    "src": "Verse"
   }
  ],
  "extra": [
   "Beauty comes from nowhere",
   "A rainbow is all of Kṛṣṇa"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.41.",
 "anchors": {
  "c": "yad yad vibhūtimat sattvaṁ śrīmad ūrjitam eva vā, “whatever is opulent, beautiful and glorious”.",
  "a": "The purport on spiritual and material beauty: the detective cases.",
  "r": "tat tad evāvagaccha tvaṁ mama tejo-’ṁśa-sambhavam, “know it springs from a spark of My splendour”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.41, Kṛṣṇa says: Know that all opulent, beautiful and glorious creations spring from but a spark of My splendor.",
   "In the purport, Śrīla Prabhupāda explains that any glorious or beautiful existence, spiritual or material, is a fragmental manifestation of Kṛṣṇa’s opulence, and anything extraordinarily opulent represents Him.",
   "Approach for ages 8–11 (C-A-R): learners turn every “wow” into a Kṛṣṇa reminder.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
