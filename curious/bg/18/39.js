/* Curious Learners (NEP-B, ages 8–11) · BG 18.39 · The Couch Magnet
   Source: https://vedabase.io/en/library/bg/18/39/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/39",{
 "title": "The Couch Magnet",
 "source": "https://vedabase.io/en/library/bg/18/39/",
 "hook": "Ever felt a couch pulling you in, so you lie there doing nothing for hours? Kṛṣṇa describes happiness that comes from too much sleep and laziness.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Gentle",
  "scene": "Kṛṣṇa says: happiness that is blind to self-realisation, which is illusion from beginning to end, and which comes from too much sleep, laziness and illusion, is in ignorance."
 },
 "facts": [
  {
   "q": "What does nidrā mean?",
   "opts": [
    "Sleep",
    "Running",
    "Singing"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names nidrā.",
   "src": "Verse"
  },
  {
   "q": "What does ālasya mean?",
   "opts": [
    "Laziness",
    "Energy",
    "Kindness"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names ālasya.",
   "src": "Verse"
  },
  {
   "q": "Who is in ignorance, according to the purport?",
   "opts": [
    "One who takes pleasure in laziness and sleep",
    "One who rests when tired",
    "One who serves"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says one who takes pleasure in laziness and sleep.",
   "src": "Purport"
  },
  {
   "q": "Is there happiness at the beginning or end for such a person, according to the purport?",
   "opts": [
    "No",
    "Yes, both",
    "Only at the end"
   ],
   "a": 0,
   "fact": "The purport says there is none at either end.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Sleep",
   "tiles": [
    "ni",
    "drā"
   ],
   "extra": [
    "ā",
    "las"
   ],
   "word": "nidrā",
   "means": "sleep"
  },
  {
   "clue": "Laziness",
   "tiles": [
    "ā",
    "las",
    "ya"
   ],
   "extra": [
    "ni",
    "drā"
   ],
   "word": "ālasya",
   "means": "laziness"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "One who takes pleasure in laziness and sleep is in ignorance.",
   "So is one who has no idea how to act.",
   "For such a person everything is illusion.",
   "There is no happiness at the beginning or the end."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Rest or Couch Magnet?",
  "intro": "Tell healthy rest from the couch magnet.",
  "done": "🕵️ Cases solved! Rest well, then shine.",
  "cases": [
   {
    "lvl": 1,
    "case": "You sleep a full night so you can learn and play.",
    "ask": "Healthy rest or couch magnet?",
    "opts": [
     {
      "t": "Healthy rest",
      "ok": true
     },
     {
      "t": "Couch magnet",
      "msg": "Healthy rest."
     },
     {
      "t": "Laziness",
      "msg": "Healthy rest."
     }
    ],
    "clue": "Sleep is good.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "You lie on the couch all day, skipping every job, though you aren’t tired or unwell.",
    "ask": "Healthy rest or couch magnet?",
    "opts": [
     {
      "t": "Couch magnet",
      "ok": true
     },
     {
      "t": "Healthy rest",
      "msg": "Couch magnet."
     },
     {
      "t": "Service",
      "msg": "Couch magnet."
     }
    ],
    "clue": "Get up and shine.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Does laziness give happiness at the start or end?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Neither",
      "ok": true
     },
     {
      "t": "Both",
      "msg": "Neither."
     },
     {
      "t": "Only the start",
      "msg": "Neither."
     }
    ],
    "clue": "Choose bright activity.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Beat the magnet",
  "intro": "Balance rest and activity. Choose one mission.",
  "options": [
   "Sleep and shine: go to bed on time, then do one bright thing in the morning.",
   "Get-up game: when the couch pulls you, get up for a quick job or a dance.",
   "Balance chart: draw a day with rest, play, study, help and chanting."
  ]
 },
 "puppy": {
  "focus": "nidrā",
  "focusMeans": "sleep",
  "link": "Wake up to the name."
 },
 "blueprint": {
  "intro": "Map BG 18.39.",
  "done": "🧩 Blueprint complete! You mapped the couch magnet.",
  "slots": [
   {
    "q": "Such happiness is blind to",
    "a": "Self-realisation",
    "src": "Verse"
   },
   {
    "q": "It comes from",
    "a": "Too much sleep and laziness",
    "src": "Verse"
   },
   {
    "q": "It is",
    "a": "In ignorance",
    "src": "Verse"
   },
   {
    "q": "Pleasure in laziness is",
    "a": "In ignorance",
    "src": "Purport"
   },
   {
    "q": "Happiness at start or end",
    "a": "None",
    "src": "Purport"
   }
  ],
  "extra": [
   "Rest is bad",
   "Laziness brings joy"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.39.",
 "anchors": {
  "c": "yad agre cānubandhe ca sukhaṁ mohanam ātmanaḥ, “happiness that is illusion from the beginning to the end”.",
  "a": "The purport on pleasure in laziness: the detective cases.",
  "r": "nidrālasya-pramādotthaṁ tat tāmasam udāhṛtam, “arising from sleep, laziness and illusion: that is called ignorance”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.39, Krishna says: And that happiness which is blind to self-realization, which is delusion from beginning to end and which arises from sleep, laziness and illusion is said to be of the nature of ignorance.",
   "In the purport, Śrīla Prabhupāda explains that one who takes pleasure in laziness and sleep is in ignorance, as is one who has no idea how to act and how not to act. For such a person everything is illusion, with no happiness at the beginning or the end; in passion there may be passing happiness at first and distress at the end, but in ignorance there is only distress from beginning to end.",
   "Approach for ages 8–11 (C-A-R): children need plenty of sleep and rest. We never shame rest or tiredness; we encourage bright, active times alongside it.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
