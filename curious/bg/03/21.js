/* Curious Learners (NEP-B, ages 8–11) · BG 03.21 · Footsteps of Great Devotees
   Source: https://vedabase.io/en/library/bg/3/21/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/3/21",{
 "title": "Footsteps of Great Devotees",
 "source": "https://vedabase.io/en/library/bg/3/21/",
 "hook": "Children copy what grown-ups do more than what they say. Kṛṣṇa says the whole world follows great people. Whom will you follow?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wise",
  "scene": "Kṛṣṇa says whatever a great man does, common people follow; whatever standards he sets, the world pursues."
 },
 "facts": [
  {
   "q": "What do common people do?",
   "opts": [
    "Follow what great people do",
    "Ignore great people",
    "Do the opposite"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says common people follow the actions of great people.",
   "src": "Verse"
  },
  {
   "q": "Who is an ācārya, according to the purport?",
   "opts": [
    "A teacher who behaves properly before teaching",
    "Anyone who talks",
    "A king only"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says Lord Caitanya taught that a teacher should behave properly before teaching; such a teacher is an ācārya.",
   "src": "Purport"
  },
  {
   "q": "Can a leader who smokes teach others to stop smoking?",
   "opts": [
    "No",
    "Yes",
    "Only on weekends"
   ],
   "a": 0,
   "fact": "The purport says a leader who smokes cannot teach others to stop.",
   "src": "Purport"
  },
  {
   "q": "What should teachers follow?",
   "opts": [
    "Śāstra (scripture), not invented rules",
    "Their own whims",
    "Fashion"
   ],
   "a": 0,
   "fact": "The purport says teachers must follow śāstra, not invent rules.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "A respectable leader",
   "tiles": [
    "śreṣ",
    "ṭhaḥ"
   ],
   "extra": [
    "a",
    "nu"
   ],
   "word": "śreṣṭhaḥ",
   "means": "a respectable leader"
  },
  {
   "clue": "Follows in the footsteps",
   "tiles": [
    "a",
    "nu",
    "var",
    "ta",
    "te"
   ],
   "extra": [
    "śreṣ",
    "ṭhaḥ"
   ],
   "word": "anuvartate",
   "means": "follows in the footsteps"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "People need leaders who teach by practical behaviour; a leader who smokes cannot teach others to stop.",
   "Lord Caitanya taught that a teacher should behave properly before teaching; such a teacher is an ācārya.",
   "Teachers must follow scripture, not invent rules. The Bhāgavatam says to follow in the footsteps of great devotees.",
   "Kings, parents and schoolteachers are natural leaders with great responsibility."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Footsteps",
  "intro": "Find the footsteps to follow in each case.",
  "done": "🕵️ Cases solved! You know whose footsteps to follow.",
  "cases": [
   {
    "lvl": 1,
    "case": "A younger cousin copies everything Rohan does.",
    "ask": "What does the verse teach Rohan?",
    "opts": [
     {
      "t": "His actions set an example that others follow",
      "ok": true
     },
     {
      "t": "Nobody is watching",
      "msg": "Others follow."
     },
     {
      "t": "Only words matter",
      "msg": "Actions teach more."
     }
    ],
    "clue": "Common people follow great people.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Prahlāda kept singing about the Lord with kindness.",
    "ask": "What can we follow?",
    "opts": [
     {
      "t": "His singing and kindness",
      "ok": true
     },
     {
      "t": "Nothing",
      "msg": "Great devotees are examples."
     },
     {
      "t": "Only his fame",
      "msg": "Follow his devotion."
     }
    ],
    "clue": "Follow in the footsteps of great devotees.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "A teacher tells students to be punctual but is always late.",
    "ask": "What does the purport say about such a teacher?",
    "opts": [
     {
      "t": "A teacher must behave properly before teaching",
      "ok": true
     },
     {
      "t": "Words alone are enough",
      "msg": "Behaviour teaches."
     },
     {
      "t": "Students should copy the lateness",
      "msg": "Follow scripture’s standards."
     }
    ],
    "clue": "An ācārya teaches by example.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Footstep follower",
  "intro": "Follow great devotees and set a good example. Choose one mission.",
  "options": [
   "Devotee hero: pick a great devotee and copy one quality this week.",
   "Practise first: do yourself what you ask others to do.",
   "Family thanks: thank a parent or teacher whose example you follow."
  ]
 },
 "puppy": {
  "focus": "anuvartate",
  "focusMeans": "follows",
  "link": "Follow the great devotees who chanted; take each name as they did."
 },
 "blueprint": {
  "intro": "Map BG 3.21.",
  "done": "🧩 Blueprint complete! You mapped the footsteps of great devotees.",
  "slots": [
   {
    "q": "Common people",
    "a": "Follow great people",
    "src": "Verse"
   },
   {
    "q": "The world pursues",
    "a": "The standards they set",
    "src": "Verse"
   },
   {
    "q": "An ācārya",
    "a": "Behaves properly before teaching",
    "src": "Purport"
   },
   {
    "q": "Teachers follow",
    "a": "Scripture",
    "src": "Purport"
   },
   {
    "q": "Natural leaders",
    "a": "Kings, parents, teachers",
    "src": "Purport"
   }
  ],
  "extra": [
   "Words alone teach",
   "Invent your own rules"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 3.21.",
 "anchors": {
  "c": "yad yad ācarati śreṣṭhas tat tad evetaro janaḥ, “whatever the great do, others do”.",
  "a": "The purport on the ācārya teaching by example: the detective cases.",
  "r": "sa yat pramāṇaṁ kurute lokas tad anuvartate, “the world follows his standard”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 3.21, Kṛṣṇa says that whatever action a great man performs, common men follow, and whatever standards he sets by exemplary acts, all the world pursues.",
   "In the purport, Śrīla Prabhupāda explains that people need leaders who teach by practical behaviour; a leader who smokes cannot teach others to stop smoking. Lord Caitanya said a teacher should behave properly before teaching, and such a teacher is an ācārya. Teachers must follow śāstra, such as the Manu-saṁhitā, not invent rules. The Bhāgavatam says to follow in the footsteps of great devotees. Kings, fathers and schoolteachers are natural leaders with great responsibility, so they must know the standard books of moral and spiritual codes.",
   "Approach for ages 8–11 (C-A-R): this verse speaks strongly to parents and teachers: children copy what we do more than what we say. Devotee stories are kept gentle; Prahlāda is remembered for his singing and kindness, without the frightening parts of his story.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
