/* Curious Learners (NEP-B, ages 8–11) · BG 14.16 · What Kind of Fruit?
   Source: https://vedabase.io/en/library/bg/14/16/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/14/16",{
 "title": "What Kind of Fruit?",
 "source": "https://vedabase.io/en/library/bg/14/16/",
 "hook": "Plant a mango seed, get mangoes. Plant a thorn seed, get thorns. Kṛṣṇa says each mode’s actions grow their own kind of fruit.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: the result of good action is pure and in goodness; action in passion results in misery; and action in ignorance results in foolishness."
 },
 "facts": [
  {
   "q": "What does phala mean?",
   "opts": [
    "Fruit, result",
    "Seed only",
    "Root"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of the phala of action.",
   "src": "Verse"
  },
  {
   "q": "What does sukṛta mean?",
   "opts": [
    "A good deed",
    "A mistake",
    "A game"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of sukṛta actions.",
   "src": "Verse"
  },
  {
   "q": "Is satisfaction from passion lasting, according to the purport?",
   "opts": [
    "No, temporary",
    "Yes, forever",
    "Half"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says satisfaction in passion is temporary.",
   "src": "Purport"
  },
  {
   "q": "What example does the purport give for passion?",
   "opts": [
    "The hard labour of building a skyscraper",
    "Planting a flower",
    "Singing"
   ],
   "a": 0,
   "fact": "The purport gives the example of building a skyscraper.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Fruit, result",
   "tiles": [
    "pha",
    "la"
   ],
   "extra": [
    "su",
    "kṛ"
   ],
   "word": "phala",
   "means": "fruit, result"
  },
  {
   "clue": "A good deed",
   "tiles": [
    "su",
    "kṛ",
    "ta"
   ],
   "extra": [
    "pha",
    "la"
   ],
   "word": "sukṛta",
   "means": "a good deed"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Good action in goodness brings pure results; the sages stay happy.",
   "Action in passion is miserable, its satisfaction temporary, like the labour of building a skyscraper.",
   "Action in ignorance brings distress and further confusion, including through harming other living beings.",
   "Kindness and offering to Kṛṣṇa bring the best fruit."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: Seeds and Fruits",
  "intro": "Follow each seed to its fruit.",
  "done": "🔗 Chain complete! Plant good seeds.",
  "chains": [
   {
    "lvl": 1,
    "start": "Plant a seed of kindness.",
    "links": [
     {
      "opts": [
       {
        "t": "Help someone gently",
        "ok": true
       },
       {
        "t": "Ignore them",
        "msg": "Help gently."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "They feel happy, and so do you",
        "ok": true
       },
       {
        "t": "Everyone feels sad",
        "msg": "Happy."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "A sweet fruit grows",
        "ok": true
       },
       {
        "t": "Thorns grow",
        "msg": "Sweet fruit."
       }
      ]
     }
    ],
    "end": "Good seeds, good fruit.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "start": "Plant a seed of hurry and grabbing.",
    "links": [
     {
      "opts": [
       {
        "t": "Rush to grab the most",
        "ok": true
       },
       {
        "t": "Share calmly",
        "msg": "Rushing."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Short happiness, then stress",
        "ok": true
       },
       {
        "t": "Lasting peace",
        "msg": "Short, then stress."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Swap the seed: offer it to Kṛṣṇa next time",
        "ok": true
       },
       {
        "t": "Keep rushing",
        "msg": "Offer it."
       }
      ]
     }
    ],
    "end": "Swap seeds for better fruit.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Seed planter",
  "intro": "Plant good seeds. Choose one mission.",
  "options": [
   "Kindness seed: plant one kindness today and watch what grows.",
   "Fruit chart: draw three trees with different fruits for the three modes.",
   "Offer the seed: before an activity, offer it to Kṛṣṇa."
  ]
 },
 "puppy": {
  "focus": "sukṛta",
  "focusMeans": "good deed",
  "link": "Chanting is the best good deed."
 },
 "blueprint": {
  "intro": "Map BG 14.16.",
  "done": "🧩 Blueprint complete! You mapped seeds and fruits.",
  "slots": [
   {
    "q": "Good action brings",
    "a": "Pure results",
    "src": "Verse"
   },
   {
    "q": "Passion brings",
    "a": "Misery",
    "src": "Verse"
   },
   {
    "q": "Ignorance brings",
    "a": "Foolishness",
    "src": "Verse"
   },
   {
    "q": "Satisfaction in passion is",
    "a": "Temporary",
    "src": "Purport"
   },
   {
    "q": "Example for passion",
    "a": "Building a skyscraper",
    "src": "Purport"
   }
  ],
  "extra": [
   "Any seed gives mangoes",
   "Passion’s joy lasts forever"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 14.16.",
 "anchors": {
  "c": "karmaṇaḥ sukṛtasyāhuḥ sāttvikaṁ nirmalaṁ phalam, “the fruit of good action is pure, in goodness”.",
  "a": "The purport on the skyscraper: the chain.",
  "r": "rajasas tu phalaṁ duḥkham ajñānaṁ tamasaḥ phalam, “the fruit of passion is misery, of ignorance foolishness”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 14.16, Kṛṣṇa says: The result of pious action is pure and is said to be in the mode of goodness. But action done in the mode of passion results in misery, and action performed in the mode of ignorance results in foolishness.",
   "In the purport, Śrīla Prabhupāda explains that pious action in goodness brings pure results and the sages remain happy; that action in passion is miserable and its satisfaction temporary (the example of the labour of building a skyscraper); that action in ignorance brings present distress and future degradation, including through harming other living beings (with a discussion of animal killing and the protection of cows and brāhmaṇas); and that in this age Kṛṣṇa consciousness is the easiest way to save humanity.",
   "Approach for ages 8–11 (C-A-R): learners use the picture of seeds and fruits, focusing on kindness and offering to Kṛṣṇa. The lesson gives no rules about food.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
