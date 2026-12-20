/* Curious Learners (NEP-B, ages 8–11) · BG 04.28 · Many Ways of Giving
   Source: https://vedabase.io/en/library/bg/4/28/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/4/28",{
 "title": "Many Ways of Giving",
 "source": "https://vedabase.io/en/library/bg/4/28/",
 "hook": "Some people give money, some give effort, some study hard. Kṛṣṇa lists many kinds of sacrifice. Which have you seen?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Listing",
  "scene": "Kṛṣṇa says, with strict vows, some are enlightened by giving possessions, some by austerities, some by mystic yoga, and some by studying the Vedas."
 },
 "facts": [
  {
   "q": "What is dravya-yajña?",
   "opts": [
    "Sacrifice of possessions, giving",
    "Sleeping",
    "Playing"
   ],
   "a": 0,
   "fact": "The verse mentions dravya-yajña, sacrifice of possessions.",
   "src": "Verse"
  },
  {
   "q": "What is svādhyāya?",
   "opts": [
    "Study of the Vedas",
    "Cooking",
    "Travelling"
   ],
   "a": 0,
   "fact": "The verse mentions svādhyāya, study of the Vedas.",
   "src": "Verse"
  },
  {
   "q": "What examples of charity does the purport give?",
   "opts": [
    "Free kitchens, schools, hospitals and guest houses",
    "Toy shops",
    "Parties"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda gives examples like free kitchens, guest houses, schools and hospitals.",
   "src": "Purport"
  },
  {
   "q": "What kind of sacrifice is pilgrimage, according to the purport?",
   "opts": [
    "Yoga-yajña",
    "Dravya-yajña",
    "Svādhyāya"
   ],
   "a": 0,
   "fact": "The purport places mystic yoga and pilgrimage under yoga-yajña.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Sacrifice of possessions, giving",
   "tiles": [
    "drav",
    "ya",
    "yaj",
    "ña"
   ],
   "extra": [
    "svā",
    "dhyā"
   ],
   "word": "dravya-yajña",
   "means": "sacrifice of possessions, giving"
  },
  {
   "clue": "Study of the Vedas",
   "tiles": [
    "svā",
    "dhyā",
    "ya"
   ],
   "extra": [
    "drav",
    "yaj"
   ],
   "word": "svādhyāya",
   "means": "study of the Vedas"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Charity (dravya-yajña) includes rest houses, free kitchens, guest houses, orphanages, schools, hospitals and old-age homes.",
   "Austerity (tapo-yajña) includes strict vows like cāturmāsya.",
   "Mystic yoga and pilgrimage are yoga-yajña; Vedic study is svādhyāya-yajña.",
   "These seek a higher status; the highest is offering everything to Kṛṣṇa."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Name the Sacrifice",
  "intro": "Match each act to its kind of sacrifice.",
  "done": "🕵️ Cases solved! You can name many ways of giving.",
  "cases": [
   {
    "lvl": 1,
    "case": "A family donates to a free kitchen.",
    "ask": "Which kind is this?",
    "opts": [
     {
      "t": "Dravya-yajña, giving possessions",
      "ok": true
     },
     {
      "t": "Svādhyāya",
      "msg": "That’s study."
     },
     {
      "t": "Yoga-yajña",
      "msg": "That’s yoga or pilgrimage."
     }
    ],
    "clue": "Charity is dravya-yajña.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "A student studies the Gītā every day.",
    "ask": "Which kind is this?",
    "opts": [
     {
      "t": "Svādhyāya, study of the Vedas",
      "ok": true
     },
     {
      "t": "Dravya-yajña",
      "msg": "That’s giving things."
     },
     {
      "t": "Tapo-yajña",
      "msg": "That’s austerity."
     }
    ],
    "clue": "Study is svādhyāya-yajña.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "A grown-up goes on pilgrimage to holy places.",
    "ask": "Which kind does the purport call this?",
    "opts": [
     {
      "t": "Yoga-yajña",
      "ok": true
     },
     {
      "t": "Svādhyāya",
      "msg": "That’s study."
     },
     {
      "t": "Dravya-yajña",
      "msg": "That’s giving things."
     }
    ],
    "clue": "Pilgrimage is yoga-yajña.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Way of giving",
  "intro": "Try a way of giving. Choose one mission.",
  "options": [
   "Donate: give a toy or book in good condition to someone who needs it.",
   "Study: read one Gītā verse with its meaning each day.",
   "Help a charity: help a family member with a food drive or temple kitchen."
  ]
 },
 "puppy": {
  "focus": "svādhyāya",
  "focusMeans": "study",
  "link": "Chanting is study and offering together."
 },
 "blueprint": {
  "intro": "Map the kinds of sacrifice in BG 4.28.",
  "done": "🧩 Blueprint complete! You mapped many ways of giving.",
  "slots": [
   {
    "q": "Giving possessions",
    "a": "Dravya-yajña",
    "src": "Verse"
   },
   {
    "q": "Strict vows and austerities",
    "a": "Tapo-yajña",
    "src": "Purport"
   },
   {
    "q": "Mystic yoga and pilgrimage",
    "a": "Yoga-yajña",
    "src": "Purport"
   },
   {
    "q": "Study of the Vedas",
    "a": "Svādhyāya-yajña",
    "src": "Verse"
   },
   {
    "q": "Charity examples",
    "a": "Free kitchens, schools, hospitals",
    "src": "Purport"
   }
  ],
  "extra": [
   "Only money counts",
   "Study isn’t a sacrifice"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 4.28.",
 "anchors": {
  "c": "dravya-yajñās tapo-yajñā yoga-yajñās tathāpare, “sacrifices of possessions, austerity and yoga”.",
  "a": "The purport’s examples of charity: the detective cases.",
  "r": "svādhyāya-jñāna-yajñāś ca yatayaḥ saṁśita-vratāḥ, “and study, by those with strict vows”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 4.28, Kṛṣṇa says that, having accepted strict vows, some become enlightened by sacrificing their possessions, others by severe austerities, by the eightfold mystic yoga, or by studying the Vedas to advance in transcendental knowledge.",
   "In the purport, Śrīla Prabhupāda describes charity (dravya-yajña) such as dharma-śālās, free kitchens, guest houses, orphanages, schools, hospitals and old-age homes; austerities (tapo-yajña) such as cāndrāyaṇa and cāturmāsya, which involve strict vows about shaving, foods, eating once a day and not travelling; mystic yoga and pilgrimage (yoga-yajña); and Vedic study (svādhyāya-yajña). These seek a higher status in this world, whereas Kṛṣṇa consciousness is direct service to the Lord, attainable only by the mercy of the Lord and His bona fide devotees.",
   "Approach for ages 8–11 (C-A-R): learners meet simple, safe examples of each kind of sacrifice. The vows about food and fasting are described for grown-ups only; the lesson sets no food rules for children.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
