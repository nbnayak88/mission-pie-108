/* Curious Learners (NEP-B, ages 8–11) · BG 15.14 · The Fire in Your Tummy
   Source: https://vedabase.io/en/library/bg/15/14/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/15/14",{
 "title": "The Fire in Your Tummy",
 "source": "https://vedabase.io/en/library/bg/15/14/",
 "hook": "You eat lunch, and somehow it turns into energy to run and play. Who does that? Kṛṣṇa says: I am the fire of digestion in every body!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says: I am the fire of digestion in all living beings, and I join with the breath going in and out to digest the four kinds of food."
 },
 "facts": [
  {
   "q": "What does anna mean?",
   "opts": [
    "Food",
    "Water",
    "Air"
   ],
   "a": 0,
   "fact": "Kṛṣṇa digests the four kinds of anna.",
   "src": "Verse"
  },
  {
   "q": "What does prāṇa mean?",
   "opts": [
    "The breath of life",
    "A rock",
    "A song"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says prāṇāpāna, the breath in and out.",
   "src": "Verse"
  },
  {
   "q": "What are the four kinds of food, according to the purport?",
   "opts": [
    "Drunk, chewed, licked and sucked",
    "Hot, cold, big, small",
    "Red, blue, green, yellow"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda names foods drunk, chewed, licked and sucked.",
   "src": "Purport"
  },
  {
   "q": "Are we independent even in eating, according to the purport?",
   "opts": [
    "No",
    "Yes",
    "Sometimes"
   ],
   "a": 0,
   "fact": "The purport says we are not independent even in eating.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Food",
   "tiles": [
    "an",
    "na"
   ],
   "extra": [
    "prā",
    "ṇa"
   ],
   "word": "anna",
   "means": "food"
  },
  {
   "clue": "The breath of life",
   "tiles": [
    "prā",
    "ṇa"
   ],
   "extra": [
    "an",
    "na"
   ],
   "word": "prāṇa",
   "means": "the breath of life"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "According to Āyurveda, a fire in the stomach digests food; it represents the Lord.",
   "We are not independent even in eating.",
   "The Lord produces food and digests it.",
   "The four kinds of food are drunk, chewed, licked and sucked."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Food Detective",
  "intro": "Sort the four kinds of food.",
  "done": "🕵️ Cases solved! Kṛṣṇa digests them all.",
  "cases": [
   {
    "lvl": 1,
    "case": "A glass of milk.",
    "ask": "Which kind?",
    "opts": [
     {
      "t": "Drunk",
      "ok": true
     },
     {
      "t": "Chewed",
      "msg": "Drunk."
     },
     {
      "t": "Licked",
      "msg": "Drunk."
     }
    ],
    "clue": "Drunk.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "An apple.",
    "ask": "Which kind?",
    "opts": [
     {
      "t": "Chewed",
      "ok": true
     },
     {
      "t": "Drunk",
      "msg": "Chewed."
     },
     {
      "t": "Sucked",
      "msg": "Chewed."
     }
    ],
    "clue": "Chewed.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Who turns food into energy?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Kṛṣṇa, the fire of digestion",
      "ok": true
     },
     {
      "t": "The plate",
      "msg": "Kṛṣṇa."
     },
     {
      "t": "Nobody",
      "msg": "Kṛṣṇa."
     }
    ],
    "clue": "Thank Kṛṣṇa after meals.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Tummy thanks",
  "intro": "Thank Kṛṣṇa for digestion. Choose one mission.",
  "options": [
   "Meal thanks: say thank you to Kṛṣṇa before and after a meal.",
   "Four kinds: find one example of each kind of food at home.",
   "Energy check: after eating, notice your energy and thank Kṛṣṇa."
  ]
 },
 "puppy": {
  "focus": "prāṇa",
  "focusMeans": "breath of life",
  "link": "Each breath can carry His name."
 },
 "blueprint": {
  "intro": "Map BG 15.14.",
  "done": "🧩 Blueprint complete! You mapped the fire in your tummy.",
  "slots": [
   {
    "q": "Kṛṣṇa is",
    "a": "The fire of digestion",
    "src": "Verse"
   },
   {
    "q": "He joins with",
    "a": "The breath in and out",
    "src": "Verse"
   },
   {
    "q": "He digests",
    "a": "Four kinds of food",
    "src": "Verse"
   },
   {
    "q": "Four kinds",
    "a": "Drunk, chewed, licked, sucked",
    "src": "Purport"
   },
   {
    "q": "We are not independent",
    "a": "Even in eating",
    "src": "Purport"
   }
  ],
  "extra": [
   "We digest all by ourselves",
   "Food turns into energy by chance"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 15.14.",
 "anchors": {
  "c": "ahaṁ vaiśvānaro bhūtvā prāṇināṁ deham āśritaḥ, “I am the fire of digestion in the bodies of all beings”.",
  "a": "The purport on the four kinds of food: the detective cases.",
  "r": "pacāmy annaṁ catur-vidham, “I digest the four kinds of food”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 15.14, Kṛṣṇa says: I am the fire of digestion in the bodies of all living entities, and I join with the air of life, outgoing and incoming, to digest the four kinds of foodstuff.",
   "In the purport, Śrīla Prabhupāda explains that, according to Āyurveda, a fire in the stomach digests food and represents the Lord (citing the Bṛhad-āraṇyaka Upaniṣad and Vedānta-sūtra); that we are not independent even in eating; that the Lord produces and digests food; and that the four kinds of food are drunk, chewed, licked and sucked.",
   "Approach for ages 8–11 (C-A-R): this lesson is about gratitude and gives no rules about what children should eat. Any food mentioned is just an example.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
