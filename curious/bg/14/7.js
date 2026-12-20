/* Curious Learners (NEP-B, ages 8–11) · BG 14.07 · The Red Light: One More Level
   Source: https://vedabase.io/en/library/bg/14/7/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/14/7",{
 "title": "The Red Light: One More Level",
 "source": "https://vedabase.io/en/library/bg/14/7/",
 "hook": "In a game, “just one more level!” can go on forever. Kṛṣṇa says the red light of passion is like that: endless wanting.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: the mode of passion is born of unlimited desires and longings, and because of this the embodied soul is bound to work for results."
 },
 "facts": [
  {
   "q": "What does rajas mean?",
   "opts": [
    "Passion, the busy mode",
    "Goodness",
    "Sleep"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says rajo rāgātmakam, passion is full of longing.",
   "src": "Verse"
  },
  {
   "q": "What does tṛṣṇā mean?",
   "opts": [
    "Thirst, endless wanting",
    "Fullness",
    "Peace"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says passion is born of tṛṣṇā.",
   "src": "Verse"
  },
  {
   "q": "What does passion make people long for, according to the purport?",
   "opts": [
    "More enjoyment, honour, home and family",
    "Nothing",
    "Silence"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda lists longing for sense enjoyment, honour, home and family.",
   "src": "Purport"
  },
  {
   "q": "What is the modern world largely in, according to the purport?",
   "opts": [
    "Passion",
    "Goodness",
    "Pure devotion"
   ],
   "a": 0,
   "fact": "The purport says modern civilisation is largely in passion.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Passion, the busy mode",
   "tiles": [
    "ra",
    "jas"
   ],
   "extra": [
    "tṛṣ",
    "ṇā"
   ],
   "word": "rajas",
   "means": "passion, the busy mode"
  },
  {
   "clue": "Thirst, endless wanting",
   "tiles": [
    "tṛṣ",
    "ṇā"
   ],
   "extra": [
    "ra",
    "jas"
   ],
   "word": "tṛṣṇā",
   "means": "thirst, endless wanting"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Passion is characterised by attraction and increasing longing.",
   "One longs for enjoyment, social honour, home and family.",
   "One works hard for these and becomes attached to results.",
   "The material world and modern civilisation are largely in passion."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: One More Level",
  "intro": "Follow the red light, then the way out.",
  "done": "🔗 Chain complete! Contentment calms the red light.",
  "chains": [
   {
    "lvl": 1,
    "start": "You finish a game level.",
    "links": [
     {
      "opts": [
       {
        "t": "You want one more",
        "ok": true
       },
       {
        "t": "You feel finished",
        "msg": "You want more."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Then another, and another",
        "ok": true
       },
       {
        "t": "It stops itself",
        "msg": "It keeps going."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "You stop, say thank you, and feel content",
        "ok": true
       },
       {
        "t": "Keep going forever",
        "msg": "Stop and be content."
       }
      ]
     }
    ],
    "end": "Gratitude calms endless wanting.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "start": "Passion at work.",
    "links": [
     {
      "opts": [
       {
        "t": "Longing for results grows",
        "ok": true
       },
       {
        "t": "It shrinks",
        "msg": "It grows."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "One works hard and gets attached",
        "ok": true
       },
       {
        "t": "One is free",
        "msg": "Attached."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Offering work to Kṛṣṇa loosens the knot",
        "ok": true
       },
       {
        "t": "Nothing helps",
        "msg": "Offer it."
       }
      ]
     }
    ],
    "end": "Offer the work, release the knot.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Red light check",
  "intro": "Practise contentment. Choose one mission.",
  "options": [
   "Enough list: write three things you already have that are enough.",
   "Stop on time: stop a game when time is up, without arguing.",
   "Thank-you jar: drop a thank-you note in a jar each day."
  ]
 },
 "puppy": {
  "focus": "tṛṣṇā",
  "focusMeans": "endless wanting",
  "link": "The name satisfies the heart."
 },
 "blueprint": {
  "intro": "Map BG 14.7.",
  "done": "🧩 Blueprint complete! You mapped the red light.",
  "slots": [
   {
    "q": "Passion is born of",
    "a": "Unlimited desires",
    "src": "Verse"
   },
   {
    "q": "It binds the soul to",
    "a": "Work for results",
    "src": "Verse"
   },
   {
    "q": "It longs for",
    "a": "Enjoyment, honour, home",
    "src": "Purport"
   },
   {
    "q": "One becomes attached to",
    "a": "Results",
    "src": "Purport"
   },
   {
    "q": "The modern world is largely in",
    "a": "Passion",
    "src": "Purport"
   }
  ],
  "extra": [
   "More is always better",
   "Wanting ends by itself"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 14.7.",
 "anchors": {
  "c": "rajo rāgātmakaṁ viddhi tṛṣṇā-saṅga-samudbhavam, “know passion is born of unlimited desires and longings”.",
  "a": "The purport on attachment to results: the chain.",
  "r": "tan nibadhnāti kaunteya karma-saṅgena dehinam, “it binds the embodied soul by attachment to work”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 14.7, Kṛṣṇa says: The mode of passion is born of unlimited desires and longings, O son of Kuntī, and because of this the embodied living entity is bound to material fruitive actions.",
   "In the purport, Śrīla Prabhupāda explains that passion is characterised by attraction (including attraction between men and women) and increasing longing for sense enjoyment, social honour, home and family; that one works hard for these and becomes attached to the results; that the material world and modern civilisation are largely in passion; and that if even those in goodness are not liberated, those entangled in passion are more so.",
   "Approach for ages 8–11 (C-A-R): learners picture passion as a “one more level” feeling, focusing on gratitude and contentment. The activities sort thoughts, never children.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
