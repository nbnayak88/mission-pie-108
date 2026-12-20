/* Curious Learners (NEP-B, ages 8–11) · BG 17.13 · The Missing Pieces
   Source: https://vedabase.io/en/library/bg/17/13/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/17/13",{
 "title": "The Missing Pieces",
 "source": "https://vedabase.io/en/library/bg/17/13/",
 "hook": "A puzzle with missing pieces never looks right. Kṛṣṇa lists the pieces a real offering needs. What happens when they’re all missing?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: a sacrifice done without regard for scripture, without sharing prasāda, without chanting, without thanking the priests and without faith is in the mode of ignorance."
 },
 "facts": [
  {
   "q": "What does mantra mean?",
   "opts": [
    "A sacred sound to chant",
    "A snack",
    "A rule"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of mantra-hīnam, without mantras.",
   "src": "Verse"
  },
  {
   "q": "What does dakṣiṇā mean?",
   "opts": [
    "A thank-you gift to those who lead",
    "A punishment",
    "A plate"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of adakṣiṇam, without dakṣiṇā.",
   "src": "Verse"
  },
  {
   "q": "What is faith in ignorance really, according to the purport?",
   "opts": [
    "Faithlessness",
    "Strong faith",
    "Love"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says it is actually faithlessness.",
   "src": "Purport"
  },
  {
   "q": "What do some do with money gained by worship, according to the purport?",
   "opts": [
    "Spend it on enjoyment",
    "Give it to Kṛṣṇa",
    "Save it for the temple"
   ],
   "a": 0,
   "fact": "The purport says they spend it on enjoyment.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "A sacred sound to chant",
   "tiles": [
    "man",
    "tra"
   ],
   "extra": [
    "dak",
    "ṣi"
   ],
   "word": "mantra",
   "means": "a sacred sound to chant"
  },
  {
   "clue": "A thank-you gift to those who lead",
   "tiles": [
    "dak",
    "ṣi",
    "ṇā"
   ],
   "extra": [
    "man",
    "tra"
   ],
   "word": "dakṣiṇā",
   "means": "a thank-you gift to those who lead"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Faith in ignorance is actually faithlessness.",
   "Some worship only to gain money and then spend it on enjoyment.",
   "Such ceremonial shows are not genuine religion.",
   "A real offering has guidance, chanting, sharing, thanks and faith."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: Five Pieces",
  "intro": "Put the five pieces of a real offering together.",
  "done": "🔗 Chain complete! Every piece is in place.",
  "chains": [
   {
    "lvl": 1,
    "start": "You want to make an offering to Kṛṣṇa.",
    "links": [
     {
      "opts": [
       {
        "t": "Follow good guidance",
        "ok": true
       },
       {
        "t": "Make it up",
        "msg": "Follow guidance."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Chant His names",
        "ok": true
       },
       {
        "t": "Stay silent",
        "msg": "Chant."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Share the prasāda",
        "ok": true
       },
       {
        "t": "Keep it all",
        "msg": "Share it."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Thank those who lead",
        "ok": true
       },
       {
        "t": "Forget them",
        "msg": "Thank them."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Offer with faith",
        "ok": true
       },
       {
        "t": "Without faith",
        "msg": "With faith."
       }
      ]
     }
    ],
    "end": "Five pieces make a complete offering.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Complete offering",
  "intro": "Put the pieces together. Choose one mission.",
  "options": [
   "Puzzle craft: cut a picture into five pieces and label each piece of an offering.",
   "Thank the leader: thank whoever leads kīrtana or pūjā at your home or temple.",
   "Share prasāda: share prasāda after an offering."
  ]
 },
 "puppy": {
  "focus": "mantra",
  "focusMeans": "sacred sound",
  "link": "The mahā-mantra is the heart of every offering."
 },
 "blueprint": {
  "intro": "Map BG 17.13.",
  "done": "🧩 Blueprint complete! You mapped the missing pieces.",
  "slots": [
   {
    "q": "Missing piece 1",
    "a": "Scripture’s guidance",
    "src": "Verse"
   },
   {
    "q": "Missing piece 2",
    "a": "Sharing prasāda",
    "src": "Verse"
   },
   {
    "q": "Missing pieces 3–4",
    "a": "Chanting and thanks",
    "src": "Verse"
   },
   {
    "q": "Missing piece 5",
    "a": "Faith",
    "src": "Verse"
   },
   {
    "q": "Faith in ignorance is really",
    "a": "Faithlessness",
    "src": "Purport"
   }
  ],
  "extra": [
   "Pieces don’t matter",
   "Shows are real religion"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 17.13.",
 "anchors": {
  "c": "vidhi-hīnam asṛṣṭānnaṁ mantra-hīnam adakṣiṇam, “without guidance, without sharing food, without mantras, without thanks”.",
  "a": "The purport on faithlessness: the chain.",
  "r": "śraddhā-virahitaṁ yajñaṁ tāmasaṁ paricakṣate, “a sacrifice without faith is called ignorance”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 17.13, Kṛṣṇa says: Any sacrifice performed without regard for the directions of scripture, without distribution of prasādam [spiritual food], without chanting of Vedic hymns and remunerations to the priests, and without faith is considered to be in the mode of ignorance.",
   "In the purport, Śrīla Prabhupāda explains that faith in the mode of ignorance is actually faithlessness; that some worship a demigod to gain money and then spend it on enjoyment, ignoring scriptural rules; that such ceremonial shows of religiosity are not genuine; and that they belong to darkness, produce a demoniac mentality and do not benefit human society.",
   "Approach for ages 8–11 (C-A-R): learners turn the verse’s list into the parts of a complete offering: guidance, chanting, sharing prasāda, thanking those who lead, and faith.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
