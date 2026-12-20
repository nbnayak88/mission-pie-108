/* Curious Learners (NEP-B, ages 8–11) · BG 10.21 · Sky Treasures
   Source: https://vedabase.io/en/library/bg/10/21/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/21",{
 "title": "Sky Treasures",
 "source": "https://vedabase.io/en/library/bg/10/21/",
 "hook": "Look up! The sun, the moon, the wind: Kṛṣṇa names them as His opulences. Start your treasure log!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says of the Ādityas He is Viṣṇu, of lights the radiant sun, of the Maruts Marīci, and among the stars the moon."
 },
 "facts": [
  {
   "q": "What does raviḥ mean?",
   "opts": [
    "The sun",
    "The moon",
    "A star"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of lights He is raviḥ.",
   "src": "Verse"
  },
  {
   "q": "What does śaśī mean?",
   "opts": [
    "The moon",
    "The sun",
    "The wind"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says among stars He is śaśī.",
   "src": "Verse"
  },
  {
   "q": "How many Ādityas are there, according to the purport?",
   "opts": [
    "Twelve",
    "Two",
    "Fifty"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says Kṛṣṇa is the chief of the twelve Ādityas.",
   "src": "Purport"
  },
  {
   "q": "What does Marīci control, according to the purport?",
   "opts": [
    "The fifty winds",
    "The oceans",
    "The mountains"
   ],
   "a": 0,
   "fact": "The purport says Marīci controls the fifty winds.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The sun",
   "tiles": [
    "ra",
    "viḥ"
   ],
   "extra": [
    "śa",
    "śī"
   ],
   "word": "raviḥ",
   "means": "the sun"
  },
  {
   "clue": "The moon",
   "tiles": [
    "śa",
    "śī"
   ],
   "extra": [
    "ra",
    "viḥ"
   ],
   "word": "śaśī",
   "means": "the moon"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Kṛṣṇa is the chief of the twelve Ādityas, as Viṣṇu.",
   "The sun is the chief luminary, the Lord’s glowing eye (Brahma-saṁhitā).",
   "Marīci controls the fifty winds.",
   "The moon is chief of the stars; Vedic literature accepts one sun, whose light the moon and stars reflect."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Sky Treasure Hunt",
  "intro": "Find Kṛṣṇa’s opulence in the sky.",
  "done": "🕵️ Cases solved! Sky treasures logged.",
  "cases": [
   {
    "lvl": 1,
    "case": "Among all lights, which is Kṛṣṇa?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "The radiant sun",
      "ok": true
     },
     {
      "t": "A candle",
      "msg": "The sun."
     },
     {
      "t": "A lamp",
      "msg": "The sun."
     }
    ],
    "clue": "The sun is Kṛṣṇa’s opulence.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Among the stars, which is Kṛṣṇa?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "The moon",
      "ok": true
     },
     {
      "t": "Any small star",
      "msg": "The moon."
     },
     {
      "t": "The sun",
      "msg": "Among stars, the moon."
     }
    ],
    "clue": "The moon is Kṛṣṇa’s opulence.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Who controls the fifty winds?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Marīci",
      "ok": true
     },
     {
      "t": "Indra",
      "msg": "Marīci."
     },
     {
      "t": "Nobody",
      "msg": "Marīci."
     }
    ],
    "clue": "Marīci, chief of the Maruts.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Sky treasures",
  "intro": "Log Kṛṣṇa’s sky treasures. Choose one mission.",
  "options": [
   "Treasure log: add sun, moon and wind to your Kṛṣṇa treasure log.",
   "Moon watch: look at the moon tonight and say “Kṛṣṇa’s opulence.”",
   "Wind feel: feel the wind and remember Marīci."
  ]
 },
 "puppy": {
  "focus": "raviḥ",
  "focusMeans": "the sun",
  "link": "Let the name shine like the sun."
 },
 "blueprint": {
  "intro": "Map BG 10.21.",
  "done": "🧩 Blueprint complete! You logged the sky treasures.",
  "slots": [
   {
    "q": "Of the Ādityas",
    "a": "Viṣṇu",
    "src": "Verse"
   },
   {
    "q": "Of lights",
    "a": "The sun",
    "src": "Verse"
   },
   {
    "q": "Of the Maruts",
    "a": "Marīci",
    "src": "Verse"
   },
   {
    "q": "Among stars",
    "a": "The moon",
    "src": "Verse"
   },
   {
    "q": "Number of Ādityas",
    "a": "Twelve",
    "src": "Purport"
   }
  ],
  "extra": [
   "The moon is chief of lights",
   "Winds have no controller"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.21.",
 "anchors": {
  "c": "ādityānām ahaṁ viṣṇur jyotiṣāṁ ravir aṁśumān, “of the Ādityas I am Viṣṇu, of lights the radiant sun”.",
  "a": "The purport on the Ādityas and Marīci: the detective cases.",
  "r": "marīcir marutām asmi nakṣatrāṇām ahaṁ śaśī, “of the Maruts Marīci, among stars the moon”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.21, Kṛṣṇa says: Of the Ādityas I am Viṣṇu, of lights I am the radiant sun, of the Maruts I am Marīci, and among the stars I am the moon.",
   "In the purport, Śrīla Prabhupāda explains that Kṛṣṇa is the chief of the twelve Ādityas, the sun is the chief luminary and the Lord’s glowing eye (Brahma-saṁhitā), Marīci controls the fifty winds, and the moon is the chief of the stars. He notes that Vedic literature accepts one sun, and that the moon and stars shine by reflecting it.",
   "Approach for ages 8–11 (C-A-R): learners make the sun, moon and wind everyday Kṛṣṇa reminders.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
