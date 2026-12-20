/* Curious Learners (NEP-B, ages 8–11) · BG 07.15 · Four Traps on the Path
   Source: https://vedabase.io/en/library/bg/7/15/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/7/15",{
 "title": "Four Traps on the Path",
 "source": "https://vedabase.io/en/library/bg/7/15/",
 "hook": "A treasure map warns of traps. Kṛṣṇa describes four traps that stop people from turning to Him. Spot them so you can step around them!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Warning",
  "scene": "Kṛṣṇa names four kinds of people who do not surrender to Him: the grossly foolish, the lowest among people, those whose knowledge is stolen by illusion, and those with a demoniac, atheistic nature."
 },
 "facts": [
  {
   "q": "What does prapadyante mean?",
   "opts": [
    "Turn to, surrender",
    "Run away",
    "Sleep"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says such people na prapadyante, do not turn to Him.",
   "src": "Verse"
  },
  {
   "q": "What does jñānāḥ mean?",
   "opts": [
    "Knowledge",
    "Food",
    "Shoes"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of those whose jñānāḥ, knowledge, is stolen by illusion.",
   "src": "Verse"
  },
  {
   "q": "How many kinds of people does the verse describe?",
   "opts": [
    "Four",
    "Two",
    "Ten"
   ],
   "a": 0,
   "fact": "The verse lists four kinds.",
   "src": "Verse"
  },
  {
   "q": "What can uplift even one who neglects the human chance, according to the purport?",
   "opts": [
    "Hearing the Gītā",
    "Nothing",
    "More money"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says such people can be uplifted by hearing the Gītā.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Turn to, give themselves to",
   "tiles": [
    "pra",
    "pad",
    "yan",
    "te"
   ],
   "extra": [
    "jñā",
    "nāḥ"
   ],
   "word": "prapadyante",
   "means": "turn to, give themselves to"
  },
  {
   "clue": "Knowledge",
   "tiles": [
    "jñā",
    "nāḥ"
   ],
   "extra": [
    "pra",
    "pad"
   ],
   "word": "jñānāḥ",
   "means": "knowledge"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The purport asks why capable leaders do not surrender, and describes four traps.",
   "Trap 1: working hard only for the body, like an animal carrying heavy loads. Trap 2: wasting the human chance, though hearing the Gītā can uplift anyone.",
   "Trap 3: cleverness that denies Kṛṣṇa. Trap 4: openly refusing God.",
   "True authorities like Brahmā, Vyāsa and Lord Caitanya accept Kṛṣṇa as supreme."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Spot the Trap",
  "intro": "These are traps and habits, never labels for people. Spot each trap.",
  "done": "🕵️ Cases solved! You can step around the traps.",
  "cases": [
   {
    "lvl": 1,
    "case": "Someone works all day only for things and never thinks of Kṛṣṇa.",
    "ask": "Which trap is this like?",
    "opts": [
     {
      "t": "Working only for the body",
      "ok": true
     },
     {
      "t": "Openly refusing God",
      "msg": "It is working only for the body."
     },
     {
      "t": "No trap",
      "msg": "It is a trap."
     }
    ],
    "clue": "Step around: offer some work to Kṛṣṇa.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "Someone says, “I’m too clever to need Kṛṣṇa.”",
    "ask": "Which trap is this like?",
    "opts": [
     {
      "t": "Cleverness that denies Kṛṣṇa",
      "ok": true
     },
     {
      "t": "Working only for the body",
      "msg": "It is cleverness that denies."
     },
     {
      "t": "No trap",
      "msg": "It is a trap."
     }
    ],
    "clue": "Step around: let cleverness serve Kṛṣṇa.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "What can help anyone caught in a trap?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Hearing the Gītā",
      "ok": true
     },
     {
      "t": "Nothing",
      "msg": "Hearing helps."
     },
     {
      "t": "Mocking them",
      "msg": "Kindness and hearing help."
     }
    ],
    "clue": "Be kind; hearing the Gītā can lift anyone.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Trap map",
  "intro": "Spot traps for yourself, kindly. Choose one mission.",
  "options": [
   "Trap map: draw a path with four traps and a way around each.",
   "Kind to all: be kind to someone who thinks differently about God.",
   "Share a verse: share a short Gītā verse with someone who would like it."
  ]
 },
 "puppy": {
  "focus": "prapadyante",
  "focusMeans": "turn to",
  "link": "Turn to Kṛṣṇa with each name."
 },
 "blueprint": {
  "intro": "Map BG 7.15.",
  "done": "🧩 Blueprint complete! You mapped four traps on the path.",
  "slots": [
   {
    "q": "Kinds of people who don’t turn to Kṛṣṇa",
    "a": "Four",
    "src": "Verse"
   },
   {
    "q": "One kind has knowledge",
    "a": "Stolen by illusion",
    "src": "Verse"
   },
   {
    "q": "Hearing the Gītā can",
    "a": "Uplift anyone",
    "src": "Purport"
   },
   {
    "q": "True authorities accept Kṛṣṇa",
    "a": "Brahmā, Vyāsa, Lord Caitanya",
    "src": "Purport"
   },
   {
    "q": "These are",
    "a": "Traps, not labels",
    "src": "Lesson"
   }
  ],
  "extra": [
   "Mock people in traps",
   "Cleverness proves Kṛṣṇa isn’t needed"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 7.15.",
 "anchors": {
  "c": "na māṁ duṣkṛtino mūḍhāḥ prapadyante narādhamāḥ, “the foolish and lowest do not surrender to Me”.",
  "a": "The purport on the four kinds: the detective cases.",
  "r": "māyayāpahṛta-jñānā āsuraṁ bhāvam āśritāḥ, “their knowledge stolen by illusion, taking the demoniac nature”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 7.15, Kṛṣṇa says: Those miscreants who are grossly foolish, who are lowest among mankind, whose knowledge is stolen by illusion, and who partake of the atheistic nature of demons do not surrender unto Me.",
   "In the purport, Śrīla Prabhupāda asks why capable leaders do not surrender, and describes four classes: the mūḍhas (compared to a burden-carrying ass), the narādhamas (who neglect the human chance, yet can be uplifted by hearing the Gītā), the māyayāpahṛta-jñānāḥ (scholars who deny Kṛṣṇa’s supremacy), and the openly atheistic. He contrasts them with true authorities like Brahmā, Vyāsa and Lord Caitanya.",
   "Approach for ages 8–11 (C-A-R): we present the four kinds as traps or habits, never as labels for people, and stress kindness to everyone, including those who think differently. The harsher words of the verse are for grown-up study.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
