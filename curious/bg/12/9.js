/* Curious Learners (NEP-B, ages 8–11) · BG 12.09 · Plan B: Practise
   Source: https://vedabase.io/en/library/bg/12/9/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/12/9",{
 "title": "Plan B: Practise",
 "source": "https://vedabase.io/en/library/bg/12/9/",
 "hook": "Can’t keep your mind on Kṛṣṇa all the time yet? No problem. Plan B: practise! Like music, love grows with practice.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Encouraging",
  "scene": "Kṛṣṇa says: if you cannot fix your mind on Me without deviation, then follow the regulative principles of bhakti-yoga, and in this way develop a desire to attain Me."
 },
 "facts": [
  {
   "q": "What does abhyāsa mean?",
   "opts": [
    "Practice, doing it again and again",
    "Giving up",
    "Sleeping"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says abhyāsa-yoga.",
   "src": "Verse"
  },
  {
   "q": "What does citta mean?",
   "opts": [
    "The mind, the heart",
    "A toy",
    "A tree"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of fixing the citta.",
   "src": "Verse"
  },
  {
   "q": "Is love of God already in our hearts, according to the purport?",
   "opts": [
    "Yes, dormant in every heart",
    "No",
    "Only in some"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says love of God is dormant in every heart.",
   "src": "Purport"
  },
  {
   "q": "Which practices does the purport list?",
   "opts": [
    "Rising early, bathing, chanting, collecting flowers",
    "Staying up late",
    "Doing nothing"
   ],
   "a": 0,
   "fact": "The purport lists rising early, bathing, going to the temple, chanting and collecting flowers.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Practice, doing it again and again",
   "tiles": [
    "ab",
    "hyā",
    "sa"
   ],
   "extra": [
    "cit",
    "ta"
   ],
   "word": "abhyāsa",
   "means": "practice, doing it again and again"
  },
  {
   "clue": "The mind, the heart",
   "tiles": [
    "cit",
    "ta"
   ],
   "extra": [
    "ab",
    "hyā"
   ],
   "word": "citta",
   "means": "the mind, the heart"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Bhakti-yoga purifies the senses.",
   "Serving for pay is not love.",
   "Love of God is dormant in every heart and revived by purification.",
   "Practices under a spiritual master: rising early, bathing, going to the temple, chanting, collecting flowers, cooking for the Deity and hearing from pure devotees."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: Practice Grows Love",
  "intro": "Follow how practice wakes love.",
  "done": "🔗 Chain complete! Practice wakes the love already inside.",
  "chains": [
   {
    "lvl": 1,
    "start": "Love for Kṛṣṇa is sleeping in your heart.",
    "links": [
     {
      "opts": [
       {
        "t": "You practise a little every day",
        "ok": true
       },
       {
        "t": "You never practise",
        "msg": "Practise daily."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Your heart becomes purer",
        "ok": true
       },
       {
        "t": "It gets dirtier",
        "msg": "Purer."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "The sleeping love wakes up",
        "ok": true
       },
       {
        "t": "It stays asleep",
        "msg": "It wakes."
       }
      ]
     }
    ],
    "end": "Practice wakes dormant love.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "start": "Build a devotional morning.",
    "links": [
     {
      "opts": [
       {
        "t": "Rise early",
        "ok": true
       },
       {
        "t": "Sleep till noon",
        "msg": "Rise early."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Bathe",
        "ok": true
       },
       {
        "t": "Skip it",
        "msg": "Bathe."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Chant and collect flowers for Kṛṣṇa",
        "ok": true
       },
       {
        "t": "Watch TV",
        "msg": "Chant and collect flowers."
       }
      ]
     }
    ],
    "end": "A morning routine is abhyāsa.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Plan B",
  "intro": "Practise daily. Choose one mission.",
  "options": [
   "Morning routine: plan a 3-step Kṛṣṇa morning and try it tomorrow.",
   "Flower collector: pick (or draw) a flower for Kṛṣṇa.",
   "Plan card: add “Plan B: practise” to your plan card."
  ]
 },
 "puppy": {
  "focus": "abhyāsa",
  "focusMeans": "practice",
  "link": "Every round of chanting is practice."
 },
 "blueprint": {
  "intro": "Map BG 12.9.",
  "done": "🧩 Blueprint complete! You mapped Plan B.",
  "slots": [
   {
    "q": "If you can’t fix your mind",
    "a": "Practise",
    "src": "Verse"
   },
   {
    "q": "Follow",
    "a": "The regulative principles",
    "src": "Verse"
   },
   {
    "q": "Develop",
    "a": "A desire to reach Kṛṣṇa",
    "src": "Verse"
   },
   {
    "q": "Love of God is",
    "a": "Dormant in every heart",
    "src": "Purport"
   },
   {
    "q": "Practices include",
    "a": "Rising early, chanting, flowers",
    "src": "Purport"
   }
  ],
  "extra": [
   "Love can’t grow",
   "Serving for pay is love"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 12.9.",
 "anchors": {
  "c": "atha cittaṁ samādhātuṁ na śaknoṣi mayi sthiram, “if you cannot fix your mind steadily on Me”.",
  "a": "The purport on dormant love: the chain.",
  "r": "abhyāsa-yogena tato mām icchāptuṁ dhanañjaya, “then by practice desire to reach Me, Dhanañjaya”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 12.9, Kṛṣṇa says: My dear Arjuna, O winner of wealth, if you cannot fix your mind upon Me without deviation, then follow the regulative principles of bhakti-yoga. In this way develop a desire to attain Me.",
   "In the purport, Śrīla Prabhupāda explains that bhakti-yoga purifies the senses; that serving for pay is not love; that love of God is dormant in every heart and is revived by purification; and he lists the regulative practices under a spiritual master: rising early, bathing, going to the temple, chanting, collecting flowers, cooking for the Deity, taking prasādam and hearing from pure devotees.",
   "Approach for ages 8–11 (C-A-R): the chain shows a simple child-friendly morning. Families can adapt it to their own routine.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
