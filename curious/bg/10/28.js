/* Curious Learners (NEP-B, ages 8–11) · BG 10.28 · Thunder Power and the Endless-Milk Cows
   Source: https://vedabase.io/en/library/bg/10/28/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/28",{
 "title": "Thunder Power and the Endless-Milk Cows",
 "source": "https://vedabase.io/en/library/bg/10/28/",
 "hook": "In Kṛṣṇa’s own land there are cows that give milk as much as anyone wants, and they never run out!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says of weapons He is the thunderbolt; among cows He is the surabhi; of causes for good children He is Kandarpa; and of serpents Vāsuki."
 },
 "facts": [
  {
   "q": "What does dhenu mean?",
   "opts": [
    "Cow",
    "Horse",
    "Bird"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says among dhenu He is the surabhi.",
   "src": "Verse"
  },
  {
   "q": "What does vajra mean?",
   "opts": [
    "The mighty thunderbolt",
    "A flower",
    "A cup"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names the vajra.",
   "src": "Verse"
  },
  {
   "q": "Who herds the surabhi cows, according to the purport?",
   "opts": [
    "The Lord Himself",
    "Nobody",
    "A demigod"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says the Lord herds the surabhi cows in Kṛṣṇaloka.",
   "src": "Purport"
  },
  {
   "q": "Who is chief of the serpents?",
   "opts": [
    "Vāsuki",
    "Ananta",
    "Garuḍa"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of serpents He is Vāsuki.",
   "src": "Verse"
  }
 ],
 "words": [
  {
   "clue": "Cow",
   "tiles": [
    "dhe",
    "nu"
   ],
   "extra": [
    "vaj",
    "ra"
   ],
   "word": "dhenu",
   "means": "cow"
  },
  {
   "clue": "The mighty thunderbolt",
   "tiles": [
    "vaj",
    "ra"
   ],
   "extra": [
    "dhe",
    "nu"
   ],
   "word": "vajra",
   "means": "the mighty thunderbolt"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The thunderbolt represents Kṛṣṇa’s mighty power.",
   "The surabhi cows of Kṛṣṇaloka give unlimited milk, and the Lord herds them.",
   "Kandarpa represents Kṛṣṇa as the desire to beget good children, not selfish pleasure.",
   "Vāsuki is the chief of serpents."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Endless Milk",
  "intro": "Investigate the surabhi cows.",
  "done": "🕵️ Cases solved! Kṛṣṇa’s cows never run out.",
  "cases": [
   {
    "lvl": 1,
    "case": "How much milk do surabhi cows give?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "As much as anyone wants",
      "ok": true
     },
     {
      "t": "One cup",
      "msg": "Unlimited."
     },
     {
      "t": "None",
      "msg": "Unlimited."
     }
    ],
    "clue": "Kṛṣṇa’s cows never run out.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "Who herds the surabhi cows?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Kṛṣṇa Himself",
      "ok": true
     },
     {
      "t": "A demigod",
      "msg": "Kṛṣṇa."
     },
     {
      "t": "Nobody",
      "msg": "Kṛṣṇa."
     }
    ],
    "clue": "Kṛṣṇa is the cowherd.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Thunder roars in the sky.",
    "ask": "What can it remind us of?",
    "opts": [
     {
      "t": "Kṛṣṇa’s mighty power",
      "ok": true
     },
     {
      "t": "Nothing",
      "msg": "Kṛṣṇa’s power."
     },
     {
      "t": "A toy to play with",
      "msg": "A power, not a toy."
     }
    ],
    "clue": "Thunder shows Kṛṣṇa’s power.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Cows and thunder",
  "intro": "Remember Kṛṣṇa the cowherd. Choose one mission.",
  "options": [
   "Cow care: thank the cows for milk before you drink it.",
   "Thunder reminder: next time it thunders, say “Kṛṣṇa’s power!”",
   "Cowherd art: draw Kṛṣṇa herding the surabhi cows."
  ]
 },
 "puppy": {
  "focus": "dhenu",
  "focusMeans": "cow",
  "link": "Chant to Gopāla, the cowherd."
 },
 "blueprint": {
  "intro": "Map BG 10.28.",
  "done": "🧩 Blueprint complete! You logged thunder and the endless-milk cows.",
  "slots": [
   {
    "q": "Of weapons",
    "a": "The thunderbolt",
    "src": "Verse"
   },
   {
    "q": "Among cows",
    "a": "The surabhi",
    "src": "Verse"
   },
   {
    "q": "Of serpents",
    "a": "Vāsuki",
    "src": "Verse"
   },
   {
    "q": "Surabhi cows give",
    "a": "Unlimited milk",
    "src": "Purport"
   },
   {
    "q": "The surabhi’s cowherd",
    "a": "Kṛṣṇa Himself",
    "src": "Purport"
   }
  ],
  "extra": [
   "Surabhi milk runs out",
   "Thunder is a toy"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.28.",
 "anchors": {
  "c": "āyudhānām ahaṁ vajraṁ dhenūnām asmi kāmadhuk, “of weapons the thunderbolt, among cows the surabhi”.",
  "a": "The purport on Kṛṣṇaloka’s cows: the detective cases.",
  "r": "prajanaś cāsmi kandarpaḥ sarpāṇām asmi vāsukiḥ, “Kandarpa among causes of birth, of serpents Vāsuki”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.28, Kṛṣṇa says: Of weapons I am the thunderbolt; among cows I am the surabhi. Of causes for procreation I am Kandarpa, the god of love, and of serpents I am Vāsuki.",
   "In the purport, Śrīla Prabhupāda explains that the thunderbolt represents Kṛṣṇa’s power, describes the surabhi cows of Kṛṣṇaloka that the Lord herds, and explains that Kandarpa represents Kṛṣṇa as the desire to beget good children, as opposed to sense gratification. Vāsuki is the chief of serpents.",
   "Approach for ages 8–11 (C-A-R): learners focus on the surabhi cows and on thunder as Kṛṣṇa’s power, never a weapon to play with. Kandarpa is for grown-ups to explain.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
