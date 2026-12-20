/* Curious Learners (NEP-B, ages 8–11) · BG 16.06 · Two Kinds of Players
   Source: https://vedabase.io/en/library/bg/16/6/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/16/6",{
 "title": "Two Kinds of Players",
 "source": "https://vedabase.io/en/library/bg/16/6/",
 "hook": "In any game, some players follow the rulebook and some make up their own rules. Kṛṣṇa says there are two kinds of beings in this world.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: there are two kinds of created beings in this world: the divine and the other kind. I have explained the divine qualities at length; now hear from Me about the others."
 },
 "facts": [
  {
   "q": "What does śṛṇu mean?",
   "opts": [
    "Listen, hear",
    "Run",
    "Hide"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says me śṛṇu, hear from Me.",
   "src": "Verse"
  },
  {
   "q": "What does daiva mean?",
   "opts": [
    "Divine, godly",
    "Lazy",
    "Loud"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of the daiva kind.",
   "src": "Verse"
  },
  {
   "q": "How do those with divine qualities live, according to the purport?",
   "opts": [
    "A regulated life following scripture and authorities",
    "Whimsically",
    "Without any rules"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says they follow a regulated life.",
   "src": "Purport"
  },
  {
   "q": "What is the only criterion, according to the purport?",
   "opts": [
    "Following scriptural principles",
    "Being rich",
    "Being famous"
   ],
   "a": 0,
   "fact": "The purport says the criterion is obedience to scriptural principles.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Listen, hear",
   "tiles": [
    "śṛ",
    "ṇu"
   ],
   "extra": [
    "dai",
    "va"
   ],
   "word": "śṛṇu",
   "means": "listen, hear"
  },
  {
   "clue": "Divine, godly",
   "tiles": [
    "dai",
    "va"
   ],
   "extra": [
    "śṛ",
    "ṇu"
   ],
   "word": "daiva",
   "means": "divine, godly"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Having assured Arjuna, Kṛṣṇa turns to the other nature.",
   "Those with divine qualities follow a regulated life according to scripture and authorities.",
   "Others act on whim.",
   "The only criterion is following scriptural principles."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Rulebook Players",
  "intro": "Spot the rulebook player.",
  "done": "🕵️ Cases solved! You follow the rulebook kindly.",
  "cases": [
   {
    "lvl": 1,
    "case": "A player changes the rules whenever she starts losing.",
    "ask": "Rulebook or whim?",
    "opts": [
     {
      "t": "Whim",
      "ok": true
     },
     {
      "t": "Rulebook",
      "msg": "Whim."
     },
     {
      "t": "Neither",
      "msg": "Whim."
     }
    ],
    "clue": "Whim spoils the game.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "A player checks the rulebook when unsure.",
    "ask": "Rulebook or whim?",
    "opts": [
     {
      "t": "Rulebook",
      "ok": true
     },
     {
      "t": "Whim",
      "msg": "Rulebook."
     },
     {
      "t": "Neither",
      "msg": "Rulebook."
     }
    ],
    "clue": "Follow good guidance.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "What is the criterion for divine qualities?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Following scriptural principles",
      "ok": true
     },
     {
      "t": "Being rich",
      "msg": "Following scripture."
     },
     {
      "t": "Being popular",
      "msg": "Following scripture."
     }
    ],
    "clue": "Kṛṣṇa’s book is the rulebook.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Rulebook",
  "intro": "Follow good guidance. Choose one mission.",
  "options": [
   "Ask why: ask a grown-up kindly why one rule at home exists.",
   "Rulebook art: draw the Gītā as a rulebook for a happy game.",
   "Fair game: play a game following all the rules."
  ]
 },
 "puppy": {
  "focus": "śṛṇu",
  "focusMeans": "listen",
  "link": "Listen to the name."
 },
 "blueprint": {
  "intro": "Map BG 16.6.",
  "done": "🧩 Blueprint complete! You mapped two kinds of players.",
  "slots": [
   {
    "q": "Two kinds of beings",
    "a": "Divine and the other",
    "src": "Verse"
   },
   {
    "q": "Divine qualities",
    "a": "Already explained",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa now says",
    "a": "Hear about the others",
    "src": "Verse"
   },
   {
    "q": "Divine ones follow",
    "a": "Scripture and authorities",
    "src": "Purport"
   },
   {
    "q": "The criterion",
    "a": "Following scriptural principles",
    "src": "Purport"
   }
  ],
  "extra": [
   "Make up rules when losing",
   "Being rich is the criterion"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 16.6.",
 "anchors": {
  "c": "dvau bhūta-sargau loke ’smin daiva āsura eva ca, “in this world there are two kinds of beings: divine and the other”.",
  "a": "The purport on regulated life: the detective cases.",
  "r": "daivo vistaraśaḥ prokta āsuraṁ pārtha me śṛṇu, “the divine I have explained at length; now hear of the other, Pārtha”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 16.6, Kṛṣṇa says: O son of Pṛthā, in this world there are two kinds of created beings. One is called the divine and the other demoniac. I have already explained to you at length the divine qualities. Now hear from Me of the demoniac.",
   "In the purport, Śrīla Prabhupāda explains that, having assured Arjuna, Kṛṣṇa turns to the demoniac nature; that those with divine qualities follow a regulated life according to scripture and authorities, while others act whimsically; that the only criterion is obedience to scriptural principles; and that the Vedas describe both the demigods and the demons as born of Prajāpati, differing only in whether they obey the Vedic injunctions.",
   "Approach for ages 8–11 (C-A-R): learners treat this as following good guidance, like a rulebook, and are encouraged to ask “why?” kindly. The coming verses describe the other qualities in more detail; we keep them as habits to avoid, never as labels for any child.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
