/* Curious Learners (NEP-B, ages 8–11) · BG 18.70 · Study as an Offering
   Source: https://vedabase.io/en/library/bg/18/70/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/70",{
 "title": "Study as an Offering",
 "source": "https://vedabase.io/en/library/bg/18/70/",
 "hook": "Some people offer flowers or songs to Kṛṣṇa. Kṛṣṇa says studying the Gītā is an offering too: worship with your intelligence!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Encouraging",
  "scene": "Kṛṣṇa says: and I declare that one who studies this sacred conversation of ours worships Me with his intelligence."
 },
 "facts": [
  {
   "q": "What does saṁvāda mean?",
   "opts": [
    "A conversation",
    "A race",
    "A meal"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says dharmyaṁ saṁvādam.",
   "src": "Verse"
  },
  {
   "q": "What does yajña mean here?",
   "opts": [
    "An offering, worship",
    "A party",
    "A test"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says jñāna-yajñena.",
   "src": "Verse"
  },
  {
   "q": "What does one worship Kṛṣṇa with by studying?",
   "opts": [
    "Intelligence",
    "Money",
    "Noise"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says by the sacrifice of knowledge.",
   "src": "Verse"
  },
  {
   "q": "Whose conversation is it?",
   "opts": [
    "Kṛṣṇa and Arjuna’s",
    "Two kings’",
    "Strangers’"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says “ours”.",
   "src": "Verse"
  }
 ],
 "words": [
  {
   "clue": "A conversation",
   "tiles": [
    "saṁ",
    "vā",
    "da"
   ],
   "extra": [
    "yaj",
    "ña"
   ],
   "word": "saṁvāda",
   "means": "a conversation"
  },
  {
   "clue": "An offering, worship",
   "tiles": [
    "yaj",
    "ña"
   ],
   "extra": [
    "saṁ",
    "vā"
   ],
   "word": "yajña",
   "means": "an offering, worship"
  }
 ],
 "purport": {
  "intro": "Śrīla Prabhupāda gives no separate purport for this verse.",
  "points": [
   "The Gītā is the sacred conversation of Kṛṣṇa and Arjuna.",
   "Studying it is a sacrifice of knowledge.",
   "Through study we worship Kṛṣṇa with our intelligence.",
   "Every bit of study is an offering."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Study Offerings",
  "intro": "Spot the study offering.",
  "done": "🕵️ Cases solved! Your study is worship.",
  "cases": [
   {
    "lvl": 1,
    "case": "Leela learns one Gītā line by heart.",
    "ask": "Offering?",
    "opts": [
     {
      "t": "Yes: worship with intelligence",
      "ok": true
     },
     {
      "t": "No",
      "msg": "Yes."
     },
     {
      "t": "Only if perfect",
      "msg": "Yes."
     }
    ],
    "clue": "Every line counts.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Raj draws a picture of a verse.",
    "ask": "Offering?",
    "opts": [
     {
      "t": "Yes: study can be drawing too",
      "ok": true
     },
     {
      "t": "No",
      "msg": "Yes."
     },
     {
      "t": "Only reading counts",
      "msg": "Drawing counts too."
     }
    ],
    "clue": "Many ways to study.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "What does studying offer to Kṛṣṇa?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Our intelligence",
      "ok": true
     },
     {
      "t": "Our money",
      "msg": "Our intelligence."
     },
     {
      "t": "Nothing",
      "msg": "Our intelligence."
     }
    ],
    "clue": "Knowledge sacrifice.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Study offering",
  "intro": "Offer your study. Choose one mission.",
  "options": [
   "Verse a day: learn one line this week and offer it to Kṛṣṇa.",
   "Verse art: draw your favourite verse from this course.",
   "Study circle: talk about a verse with your family."
  ]
 },
 "puppy": {
  "focus": "saṁvāda",
  "focusMeans": "conversation",
  "link": "Chanting is our conversation with Kṛṣṇa."
 },
 "blueprint": {
  "intro": "Map BG 18.70.",
  "done": "🧩 Blueprint complete! You mapped study as an offering.",
  "slots": [
   {
    "q": "The Gītā is",
    "a": "A sacred conversation",
    "src": "Verse"
   },
   {
    "q": "Between",
    "a": "Kṛṣṇa and Arjuna",
    "src": "Verse"
   },
   {
    "q": "Studying it is",
    "a": "Worship",
    "src": "Verse"
   },
   {
    "q": "We worship with",
    "a": "Intelligence",
    "src": "Verse"
   },
   {
    "q": "Study can be",
    "a": "Reading, memorising, drawing",
    "src": "Verse"
   }
  ],
  "extra": [
   "Only perfect study counts",
   "Study isn’t worship"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.70.",
 "anchors": {
  "c": "adhyeṣyate ca ya imaṁ dharmyaṁ saṁvādam āvayoḥ, “one who studies this sacred conversation of ours”.",
  "a": "Study as worship: the detective cases.",
  "r": "jñāna-yajñena tenāham iṣṭaḥ syām iti me matiḥ, “worships Me by the sacrifice of knowledge: that is My view”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.70, Krishna says: And I declare that he who studies this sacred conversation of ours worships Me by his intelligence.",
   "Śrīla Prabhupāda gives no separate purport for this verse.",
   "Approach for ages 8–11 (C-A-R): ‘study’ can be listening, memorising a line, drawing a verse or talking about it; keep it short and joyful.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
