/* Curious Learners (NEP-B, ages 8–11) · BG 17.21 · The Grumble Meter
   Source: https://vedabase.io/en/library/bg/17/21/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/17/21",{
 "title": "The Grumble Meter",
 "source": "https://vedabase.io/en/library/bg/17/21/",
 "hook": "Some people give with a big smile. Others give with a grumble, or only to get something back. Kṛṣṇa describes giving with a grumble.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: charity given expecting a return, or for some reward, or given grudgingly, is in passion."
 },
 "facts": [
  {
   "q": "What does phala mean?",
   "opts": [
    "A reward, a fruit",
    "A bridge",
    "A song"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of phala.",
   "src": "Verse"
  },
  {
   "q": "What does rājasa mean?",
   "opts": [
    "In passion",
    "In goodness",
    "In sleep"
   ],
   "a": 0,
   "fact": "Kṛṣṇa calls it rājasam.",
   "src": "Verse"
  },
  {
   "q": "How is such charity sometimes given, according to the purport?",
   "opts": [
    "With difficulty and later regret",
    "Joyfully",
    "Freely"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says sometimes with difficulty and repentance.",
   "src": "Purport"
  },
  {
   "q": "Why do some give, according to the purport?",
   "opts": [
    "To reach heaven, or because they are made to",
    "Out of love for Kṛṣṇa",
    "For no reason"
   ],
   "a": 0,
   "fact": "The purport lists these reasons.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "A reward, a fruit",
   "tiles": [
    "pha",
    "la"
   ],
   "extra": [
    "rā",
    "ja"
   ],
   "word": "phala",
   "means": "a reward, a fruit"
  },
  {
   "clue": "In passion",
   "tiles": [
    "rā",
    "ja",
    "sa"
   ],
   "extra": [
    "pha",
    "la"
   ],
   "word": "rājasa",
   "means": "in passion"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Charity is sometimes given for elevation to heaven.",
   "Sometimes it is given with great difficulty and later regretted.",
   "Sometimes it is given only because one is made to.",
   "This is in the mode of passion."
  ]
 },
 "battle": {
  "type": "duel",
  "title": "Logic Duel: Smile or Grumble?",
  "intro": "True or false? At Level 2, use the purport.",
  "done": "🧠 Duel complete! Give with a smile.",
  "rounds": [
   {
    "lvl": 1,
    "claim": "Giving with a grumble is the best way.",
    "verdict": false,
    "why": [
     {
      "t": "Kṛṣṇa calls grudging giving passion.",
      "ok": true
     },
     {
      "t": "Yes, grumbling is fine.",
      "msg": "Give happily."
     },
     {
      "t": "It doesn’t matter.",
      "msg": "It does."
     }
    ],
    "explain": "Give with a smile.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "claim": "Giving to get something back is in passion.",
    "verdict": true,
    "why": [
     {
      "t": "Kṛṣṇa says so.",
      "ok": true
     },
     {
      "t": "It’s in goodness.",
      "msg": "Passion."
     },
     {
      "t": "It’s best.",
      "msg": "Passion."
     }
    ],
    "explain": "Give freely.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "claim": "Some give and later regret it.",
    "verdict": true,
    "why": [
     {
      "t": "The purport mentions repentance.",
      "ok": true
     },
     {
      "t": "Nobody regrets.",
      "msg": "Some do."
     },
     {
      "t": "Regret is good.",
      "msg": "Give happily instead."
     }
    ],
    "explain": "Give with a happy heart.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Happy giving",
  "intro": "Turn the grumble meter down. Choose one mission.",
  "options": [
   "Smile share: share something with a big smile today.",
   "Meter art: draw a grumble meter pointing to “happy”.",
   "Thank-you giving: give a small handmade gift and expect nothing back."
  ]
 },
 "puppy": {
  "focus": "phala",
  "focusMeans": "reward",
  "link": "Chant just for love."
 },
 "blueprint": {
  "intro": "Map BG 17.21.",
  "done": "🧩 Blueprint complete! You mapped the grumble meter.",
  "slots": [
   {
    "q": "Giving to get back is",
    "a": "In passion",
    "src": "Verse"
   },
   {
    "q": "Giving for reward is",
    "a": "In passion",
    "src": "Verse"
   },
   {
    "q": "Giving grudgingly is",
    "a": "In passion",
    "src": "Verse"
   },
   {
    "q": "Some give and later",
    "a": "Regret it",
    "src": "Purport"
   },
   {
    "q": "Some give to reach",
    "a": "Heaven",
    "src": "Purport"
   }
  ],
  "extra": [
   "Grumbling is fine",
   "Give to get more"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 17.21.",
 "anchors": {
  "c": "yat tu pratyupakārārthaṁ phalam uddiśya vā punaḥ, “given to get something back, or for a reward”.",
  "a": "The purport on regret: the duel.",
  "r": "dīyate ca parikliṣṭaṁ tad dānaṁ rājasaṁ smṛtam, “or given grudgingly: that is passion”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 17.21, Kṛṣṇa says: But charity performed with the expectation of some return, or with a desire for fruitive results, or in a grudging mood, is said to be charity in the mode of passion.",
   "In the purport, Śrīla Prabhupāda explains that charity is sometimes given for elevation to heaven, sometimes with great difficulty and later repentance, and sometimes under obligation or at a superior’s request; that many foundations give to institutions of sense gratification, which the Vedas do not recommend; and that only charity in goodness is recommended.",
   "Approach for ages 8–11 (C-A-R): learners focus on giving with a happy heart rather than grudgingly or for a return.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
