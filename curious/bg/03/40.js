/* Curious Learners (NEP-B, ages 8–11) · BG 03.40 · Where Selfish Wanting Hides
   Source: https://vedabase.io/en/library/bg/3/40/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/3/40",{
 "title": "Where Selfish Wanting Hides",
 "source": "https://vedabase.io/en/library/bg/3/40/",
 "hook": "To defend a castle, you must know where the enemy hides. Kṛṣṇa reveals the three hiding places of selfish wanting.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Strategic",
  "scene": "Kṛṣṇa says the senses, the mind and the intelligence are the sitting places of kāma; through them it covers real knowledge and bewilders the soul."
 },
 "facts": [
  {
   "q": "What are the three sitting places of kāma?",
   "opts": [
    "Senses, mind and intelligence",
    "Hands, feet and head",
    "House, school and park"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names the senses, mind and intelligence.",
   "src": "Verse"
  },
  {
   "q": "Why does Kṛṣṇa reveal these positions, according to the purport?",
   "opts": [
    "So we can conquer the enemy",
    "To scare us",
    "For fun"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says Kṛṣṇa reveals the enemy’s strategic positions so we can conquer it.",
   "src": "Purport"
  },
  {
   "q": "What does the mind become, according to the purport?",
   "opts": [
    "A reservoir of sense-gratification ideas",
    "A library",
    "A garden"
   ],
   "a": 0,
   "fact": "The purport says the mind becomes a reservoir of sense-gratification ideas.",
   "src": "Purport"
  },
  {
   "q": "What does the purport call the intelligence?",
   "opts": [
    "The next-door neighbour of the soul",
    "The enemy",
    "The body"
   ],
   "a": 0,
   "fact": "The purport calls the intelligence the next-door neighbour of the soul.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The senses",
   "tiles": [
    "in",
    "dri",
    "yā",
    "ṇi"
   ],
   "extra": [
    "bud",
    "dhiḥ"
   ],
   "word": "indriyāṇi",
   "means": "the senses"
  },
  {
   "clue": "The intelligence",
   "tiles": [
    "bud",
    "dhiḥ"
   ],
   "extra": [
    "in",
    "dri"
   ],
   "word": "buddhiḥ",
   "means": "the intelligence"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Kṛṣṇa reveals the enemy’s strategic positions so we can conquer it.",
   "The mind, centre of the senses’ activity, becomes a reservoir of ideas for sense enjoyment.",
   "The intelligence, next-door neighbour of the soul, can become the capital of selfish tendencies, leading the soul to false ego and identification with matter.",
   "Śrīmad-Bhāgavatam 10.84.13 describes such false identification."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: The Three Rooms",
  "intro": "Find which room selfish wanting is hiding in.",
  "done": "🕵️ Cases solved! You know where selfish wanting hides, and how to fill the rooms with Kṛṣṇa.",
  "cases": [
   {
    "lvl": 1,
    "case": "Mira’s eyes keep looking at a chocolate on the table.",
    "ask": "Which room is it in?",
    "opts": [
     {
      "t": "The senses",
      "ok": true
     },
     {
      "t": "The intelligence",
      "msg": "It starts in the senses."
     },
     {
      "t": "Nowhere",
      "msg": "It’s in the senses."
     }
    ],
    "clue": "The senses are a sitting place of kāma.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Later, Mira can’t stop thinking about the chocolate.",
    "ask": "Which room now?",
    "opts": [
     {
      "t": "The mind",
      "ok": true
     },
     {
      "t": "The senses only",
      "msg": "It has moved to the mind."
     },
     {
      "t": "The soul",
      "msg": "The soul is pure."
     }
    ],
    "clue": "The mind becomes a reservoir of ideas.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Mira starts making clever excuses to take the chocolate without asking.",
    "ask": "Which room is it in now?",
    "opts": [
     {
      "t": "The intelligence",
      "ok": true
     },
     {
      "t": "The senses",
      "msg": "It’s now in the intelligence."
     },
     {
      "t": "The soul",
      "msg": "The soul stays pure."
     }
    ],
    "clue": "The intelligence can become the capital of selfish wanting.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Fill the rooms",
  "intro": "Fill each room with Kṛṣṇa. Choose one mission.",
  "options": [
   "Castle drawing: draw a castle with three rooms (senses, mind, intelligence) and fill each with a Kṛṣṇa activity.",
   "Senses room: use your eyes to look at Kṛṣṇa’s picture each morning.",
   "Mind room: memorise one Kṛṣṇa verse or song to fill the mind."
  ]
 },
 "puppy": {
  "focus": "buddhiḥ",
  "focusMeans": "intelligence",
  "link": "Use intelligence to notice wandering and steer back to the names."
 },
 "blueprint": {
  "intro": "Map the three hiding places of BG 3.40.",
  "done": "🧩 Blueprint complete! You mapped where selfish wanting hides.",
  "slots": [
   {
    "q": "First sitting place",
    "a": "The senses",
    "src": "Verse"
   },
   {
    "q": "Second sitting place",
    "a": "The mind",
    "src": "Verse"
   },
   {
    "q": "Third sitting place",
    "a": "The intelligence",
    "src": "Verse"
   },
   {
    "q": "The mind becomes",
    "a": "A reservoir of ideas",
    "src": "Purport"
   },
   {
    "q": "The intelligence is",
    "a": "The soul’s next-door neighbour",
    "src": "Purport"
   }
  ],
  "extra": [
   "The soul is a hiding place",
   "Kāma hides nowhere"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 3.40.",
 "anchors": {
  "c": "indriyāṇi mano buddhir asyādhiṣṭhānam ucyate, “the senses, mind and intelligence are its seats”.",
  "a": "The purport on the enemy’s strategic positions: the detective cases.",
  "r": "etair vimohayaty eṣa jñānam āvṛtya dehinam, “through them it covers knowledge and bewilders the soul”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 3.40, Kṛṣṇa says that the senses, the mind and the intelligence are the sitting places of this lust. Through them lust covers the real knowledge of the living entity and bewilders him.",
   "In the purport, Śrīla Prabhupāda explains that Kṛṣṇa reveals the enemy’s strategic positions so we can conquer it. The mind, the center of the senses’ activities, becomes a reservoir of sense-gratification ideas; the intelligence, next-door neighbour of the soul, becomes the capital of lustful propensities, leading the soul to false ego and identification with matter. He cites Śrīmad-Bhāgavatam 10.84.13 on such false identification.",
   "Approach for ages 8–11 (C-A-R): learners use the picture of a castle with three rooms and fill each with Kṛṣṇa. The Bhāgavatam’s comparison to animals is kept for grown-ups. We don’t set food rules; the chocolate is only an example of a thought that gets stuck.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
