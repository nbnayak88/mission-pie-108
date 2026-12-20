/* Curious Learners (NEP-B, ages 8–11) · BG 05.13 · The City With Nine Gates
   Source: https://vedabase.io/en/library/bg/5/13/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/5/13",{
 "title": "The City With Nine Gates",
 "source": "https://vedabase.io/en/library/bg/5/13/",
 "hook": "Your body is like a city with gates. Who lives inside? Kṛṣṇa says the soul can live there happily.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Calm",
  "scene": "Kṛṣṇa says when the soul controls its nature and mentally renounces all actions, it lives happily in the city of nine gates, the body."
 },
 "facts": [
  {
   "q": "What does nava-dvāre mean?",
   "opts": [
    "In the nine gates",
    "In nine rooms",
    "In nine towns"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of the city of nava-dvāre, nine gates.",
   "src": "Verse"
  },
  {
   "q": "What does dehī mean?",
   "opts": [
    "The soul who lives in the body",
    "The house",
    "The gate"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of the dehī, the soul in the body.",
   "src": "Verse"
  },
  {
   "q": "Which gates are on the face?",
   "opts": [
    "Two eyes, two nostrils, two ears and one mouth",
    "Only the eyes",
    "Only the mouth"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda lists the gates including two eyes, two nostrils, two ears and one mouth.",
   "src": "Purport"
  },
  {
   "q": "What revives the soul’s real position, according to the purport?",
   "opts": [
    "Kṛṣṇa consciousness",
    "Forgetting",
    "Sleeping"
   ],
   "a": 0,
   "fact": "The purport says Kṛṣṇa consciousness revives the soul’s real position.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "In the nine gates",
   "tiles": [
    "na",
    "va",
    "dvā",
    "re"
   ],
   "extra": [
    "de",
    "hī"
   ],
   "word": "nava-dvāre",
   "means": "in the nine gates"
  },
  {
   "clue": "The soul who lives in the body",
   "tiles": [
    "de",
    "hī"
   ],
   "extra": [
    "na",
    "va"
   ],
   "word": "dehī",
   "means": "the soul who lives in the body"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The body’s activities run automatically by the modes of nature.",
   "The soul suffers by forgetting its superior nature and identifying with the body.",
   "Kṛṣṇa consciousness revives its real position, and it lives happily in the city of nine gates.",
   "Śvetāśvatara Upaniṣad 3.18 describes the Lord within the body as well."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Who Lives in the City?",
  "intro": "Explore the city of nine gates.",
  "done": "🕵️ Cases solved! You know who lives happily in the city.",
  "cases": [
   {
    "lvl": 1,
    "case": "A child counts the gates on their face.",
    "ask": "How many are there?",
    "opts": [
     {
      "t": "Seven: two eyes, two nostrils, two ears and one mouth",
      "ok": true
     },
     {
      "t": "Two",
      "msg": "There are more."
     },
     {
      "t": "Twenty",
      "msg": "Count again."
     }
    ],
    "clue": "The face has seven of the body’s nine gates.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "Who is the resident of the body-city?",
    "ask": "According to the verse, who lives there?",
    "opts": [
     {
      "t": "The soul (dehī)",
      "ok": true
     },
     {
      "t": "The body itself",
      "msg": "The soul lives in it."
     },
     {
      "t": "Nobody",
      "msg": "The soul lives there."
     }
    ],
    "clue": "The soul lives in the city of nine gates.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "A soul forgets who it is and thinks it is only the body.",
    "ask": "What revives its happiness?",
    "opts": [
     {
      "t": "Kṛṣṇa consciousness",
      "ok": true
     },
     {
      "t": "More forgetting",
      "msg": "Remembering Kṛṣṇa revives it."
     },
     {
      "t": "Ignoring the body",
      "msg": "Kṛṣṇa consciousness revives it."
     }
    ],
    "clue": "Kṛṣṇa consciousness revives the soul’s real position.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: City care",
  "intro": "Care for your city and its resident. Choose one mission.",
  "options": [
   "City map: draw a body-city with seven gates on the face and the soul inside with Kṛṣṇa.",
   "Gate guard: use your gates (eyes, ears, mouth) for good things today.",
   "Rest and care: take good care of your body-city: sleep, wash and rest."
  ]
 },
 "puppy": {
  "focus": "dehī",
  "focusMeans": "the soul in the body",
  "link": "You live in the city; welcome the names through your ears."
 },
 "blueprint": {
  "intro": "Map BG 5.13.",
  "done": "🧩 Blueprint complete! You mapped the city with nine gates.",
  "slots": [
   {
    "q": "The body is",
    "a": "A city with nine gates",
    "src": "Verse"
   },
   {
    "q": "Its resident",
    "a": "The soul",
    "src": "Verse"
   },
   {
    "q": "Gates on the face",
    "a": "Eyes, nostrils, ears, mouth",
    "src": "Purport"
   },
   {
    "q": "The soul suffers by",
    "a": "Identifying with the body",
    "src": "Purport"
   },
   {
    "q": "Revives the soul’s position",
    "a": "Kṛṣṇa consciousness",
    "src": "Purport"
   }
  ],
  "extra": [
   "The body is the soul",
   "No one lives inside"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 5.13.",
 "anchors": {
  "c": "sarva-karmāṇi manasā sannyasyāste sukhaṁ vaśī, “renouncing all actions in mind, the self-controlled lives happily”.",
  "a": "The purport on the gates and the soul’s position: the detective cases.",
  "r": "nava-dvāre pure dehī naiva kurvan na kārayan, “the soul in the nine-gated city”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 5.13, Kṛṣṇa says that when the embodied living being controls his nature and mentally renounces all actions, he resides happily in the city of nine gates, the material body, neither working nor causing work to be done.",
   "In the purport, Śrīla Prabhupāda explains that the body’s activities run automatically by the modes of nature, while the soul suffers by forgetting his superior nature and identifying with the body. Kṛṣṇa consciousness revives his real position, and he lives happily in the city of nine gates: two eyes, two nostrils, two ears, one mouth, the anus and the genitals. Citing Śvetāśvatara Upaniṣad 3.18, he explains that the Lord within is the controller, and one who identifies with Him is free even in the body.",
   "Approach for ages 8–11 (C-A-R): we name only the gates of the face and present the soul as living happily inside with Kṛṣṇa. Bodily needs like tiredness and rest are treated as real and cared for.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
