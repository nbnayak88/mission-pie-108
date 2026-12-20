/* Curious Learners (NEP-B, ages 8–11) · BG 03.14 · The Wheel of Rain and Grain
   Source: https://vedabase.io/en/library/bg/3/14/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/3/14",{
 "title": "The Wheel of Rain and Grain",
 "source": "https://vedabase.io/en/library/bg/3/14/",
 "hook": "Bread comes from wheat, wheat from rain, and rain from…? Kṛṣṇa traces a great wheel all the way back to duty.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wonder",
  "scene": "Kṛṣṇa says living bodies subsist on food grains, grains come from rain, rain from yajña, and yajña is born of prescribed duties."
 },
 "facts": [
  {
   "q": "What do all living bodies subsist on?",
   "opts": [
    "Food grains (anna)",
    "Stones",
    "Air only"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says all living bodies subsist on food grains.",
   "src": "Verse"
  },
  {
   "q": "Where do food grains come from?",
   "opts": [
    "Rain (parjanya)",
    "Shops",
    "Factories"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says grains are produced from rain.",
   "src": "Verse"
  },
  {
   "q": "Who is the beneficiary of all sacrifices, according to the purport?",
   "opts": [
    "The Lord, the yajña-puruṣa",
    "The demigods",
    "The farmer"
   ],
   "a": 0,
   "fact": "Citing Baladeva Vidyābhūṣaṇa, Śrīla Prabhupāda says the Lord, the yajña-puruṣa, is the beneficiary of all sacrifices.",
   "src": "Purport"
  },
  {
   "q": "What does offered food work like, according to the purport?",
   "opts": [
    "A vaccine against material contamination",
    "A sweet only",
    "A medicine for colds"
   ],
   "a": 0,
   "fact": "The purport says offered food nourishes spiritually, like a vaccine against material contamination.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Rain",
   "tiles": [
    "par",
    "jan",
    "yaḥ"
   ],
   "extra": [
    "an",
    "nāt"
   ],
   "word": "parjanyaḥ",
   "means": "rain"
  },
  {
   "clue": "From food grains",
   "tiles": [
    "an",
    "nāt"
   ],
   "extra": [
    "par",
    "jan"
   ],
   "word": "annāt",
   "means": "from food grains"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Citing Baladeva Vidyābhūṣaṇa: the Lord, the yajña-puruṣa, is the beneficiary of all sacrifices, and demigods like Indra, Candra and Varuṇa serve Him like limbs of a body.",
   "Worshipping Kṛṣṇa automatically honours them.",
   "Offered food nourishes spiritually, like a vaccine against material contamination.",
   "All life depends on the produce of fields, which depends on rain; so saṅkīrtana-yajña is recommended for this age."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: The Great Wheel",
  "intro": "Build the wheel Kṛṣṇa describes, step by step.",
  "done": "🔗 Chain complete! You traced the wheel of rain and grain.",
  "chains": [
   {
    "lvl": 1,
    "start": "People perform their prescribed duties.",
    "links": [
     {
      "opts": [
       {
        "t": "From duties, yajña is performed",
        "ok": true
       },
       {
        "t": "Duties stop yajña",
        "msg": "Yajña is born of duties."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "From yajña comes rain",
        "ok": true
       },
       {
        "t": "Rain comes from nowhere",
        "msg": "Kṛṣṇa links rain to yajña."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "From rain come food grains",
        "ok": true
       },
       {
        "t": "Grains grow without water",
        "msg": "Rain grows the grains."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "From grains, all living bodies are nourished",
        "ok": true
       },
       {
        "t": "Bodies need nothing",
        "msg": "They live on grains."
       }
      ]
     }
    ],
    "end": "The great wheel turns from duty to food.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Wheel watcher",
  "intro": "Watch the great wheel with wonder. Choose one mission.",
  "options": [
   "Seed to plate: grow a few seeds or sprouts and note how water helps them.",
   "Wheel poster: draw the wheel: duty → yajña → rain → grain → us.",
   "Thank the rain: on a rainy day, say thank you to Kṛṣṇa."
  ]
 },
 "puppy": {
  "focus": "parjanyaḥ",
  "focusMeans": "rain",
  "link": "Like gentle rain, let the names fall steadily on the mind."
 },
 "blueprint": {
  "intro": "Map the great wheel of BG 3.14.",
  "done": "🧩 Blueprint complete! You mapped the wheel of rain and grain.",
  "slots": [
   {
    "q": "Living bodies subsist on",
    "a": "Food grains",
    "src": "Verse"
   },
   {
    "q": "Grains come from",
    "a": "Rain",
    "src": "Verse"
   },
   {
    "q": "Rain comes from",
    "a": "Yajña",
    "src": "Verse"
   },
   {
    "q": "Yajña is born of",
    "a": "Prescribed duties",
    "src": "Verse"
   },
   {
    "q": "Beneficiary of all yajña",
    "a": "The yajña-puruṣa, the Lord",
    "src": "Purport"
   }
  ],
  "extra": [
   "Grains come from factories",
   "Rain has no connection to anything"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 3.14.",
 "anchors": {
  "c": "annād bhavanti bhūtāni parjanyād anna-sambhavaḥ, “beings live on grain, grain comes from rain”.",
  "a": "The purport on the yajña-puruṣa and offered food: the chain.",
  "r": "yajñād bhavati parjanyo yajñaḥ karma-samudbhavaḥ, “rain comes from yajña, yajña from duty”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 3.14, Kṛṣṇa explains that all living bodies subsist on food grains, which are produced from rains; rains are produced by performance of yajña, and yajña is born of prescribed duties.",
   "In the purport, Śrīla Prabhupāda cites Śrīla Baladeva Vidyābhūṣaṇa: the Lord, the yajña-puruṣa, is the beneficiary of all sacrifices, and the demigods, such as Indra, Candra and Varuṇa, serve Him like limbs of a body, managing air, light and water. Worshipping Kṛṣṇa automatically honors them. Offered food nourishes spiritually, like a vaccine against material contamination. All life depends on the produce of fields, which depends on rain, so saṅkīrtana-yajña is recommended for this age.",
   "Approach for ages 8–11 (C-A-R): learners wonder at the wheel and give thanks. The purport’s warnings about future bodies and about scarcity when sacrifice is neglected are kept for grown-ups; we never suggest that droughts or hunger happen because someone did something wrong.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
