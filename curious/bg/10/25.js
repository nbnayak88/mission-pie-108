/* Curious Learners (NEP-B, ages 8–11) · BG 10.25 · The Sound Offering
   Source: https://vedabase.io/en/library/bg/10/25/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/25",{
 "title": "The Sound Offering",
 "source": "https://vedabase.io/en/library/bg/10/25/",
 "hook": "Some offerings need flowers, fire or food. One needs only your voice. Kṛṣṇa says chanting His names is the best offering of all.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Peaceful",
  "scene": "Kṛṣṇa says of great sages He is Bhṛgu, of vibrations the transcendental oṁ, of sacrifices the chanting of the holy names (japa), and of immovable things the Himālayas."
 },
 "facts": [
  {
   "q": "What does japa mean?",
   "opts": [
    "Softly chanting the holy names",
    "Shouting",
    "Sleeping"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of sacrifices He is japa.",
   "src": "Verse"
  },
  {
   "q": "Which mountains are the steadiest, according to the verse?",
   "opts": [
    "The Himālayas",
    "Small hills",
    "Sand dunes"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of immovable things He is the Himālayas.",
   "src": "Verse"
  },
  {
   "q": "Which is the purest sacrifice, according to the purport?",
   "opts": [
    "Chanting Hare Kṛṣṇa",
    "A huge feast",
    "A long trip"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says chanting the Hare Kṛṣṇa mantra is the purest sacrifice.",
   "src": "Purport"
  },
  {
   "q": "Who is Bhṛgu, according to the purport?",
   "opts": [
    "The most powerful of Brahmā’s sons",
    "A king",
    "A river"
   ],
   "a": 0,
   "fact": "The purport says Bhṛgu is the most powerful son of Brahmā.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Softly chanting the holy names",
   "tiles": [
    "ja",
    "pa"
   ],
   "extra": [
    "Hi",
    "mā"
   ],
   "word": "japa",
   "means": "softly chanting the holy names"
  },
  {
   "clue": "The tallest, steadiest mountains",
   "tiles": [
    "Hi",
    "mā",
    "la",
    "ya"
   ],
   "extra": [
    "ja",
    "pa"
   ],
   "word": "Himālaya",
   "means": "the tallest, steadiest mountains"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Bhṛgu is the most powerful of Brahmā’s sons.",
   "Oṁkāra represents Kṛṣṇa.",
   "Chanting the Hare Kṛṣṇa mantra is the purest sacrifice.",
   "The Himālayas, never moving, represent Kṛṣṇa’s steadiness."
  ]
 },
 "battle": {
  "type": "duel",
  "title": "Logic Duel: The Best Offering",
  "intro": "True or false? At Level 2, use the purport.",
  "done": "🧠 Duel complete! Japa is the best offering.",
  "rounds": [
   {
    "lvl": 1,
    "claim": "Anyone can offer japa, even a child.",
    "verdict": true,
    "why": [
     {
      "t": "Japa needs only your voice and heart.",
      "ok": true
     },
     {
      "t": "Only rich people.",
      "msg": "Anyone."
     },
     {
      "t": "Only grown-ups.",
      "msg": "Children too."
     }
    ],
    "explain": "Everyone can chant.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "claim": "The Himālayas move around a lot.",
    "verdict": false,
    "why": [
     {
      "t": "Kṛṣṇa calls them the steadiest of immovable things.",
      "ok": true
     },
     {
      "t": "Yes, they walk.",
      "msg": "They stay steady."
     },
     {
      "t": "They float.",
      "msg": "They stay."
     }
    ],
    "explain": "Be steady like the Himālayas.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "claim": "Chanting Hare Kṛṣṇa is the purest sacrifice.",
    "verdict": true,
    "why": [
     {
      "t": "The purport says so.",
      "ok": true
     },
     {
      "t": "Only big rituals count.",
      "msg": "Chanting is purest."
     },
     {
      "t": "Chanting is weak.",
      "msg": "It is purest."
     }
    ],
    "explain": "The holy name is the purest offering.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Sound offering",
  "intro": "Offer your voice. Choose one mission.",
  "options": [
   "Japa round: chant one round softly with a grown-up.",
   "Steady sit: sit as steady as the Himālayas for one minute of chanting.",
   "Oṁ card: draw the oṁ sign and decorate it."
  ]
 },
 "puppy": {
  "focus": "japa",
  "focusMeans": "soft chanting",
  "link": "Today the timer is your japa."
 },
 "blueprint": {
  "intro": "Map BG 10.25.",
  "done": "🧩 Blueprint complete! You mapped the sound offering.",
  "slots": [
   {
    "q": "Of great sages",
    "a": "Bhṛgu",
    "src": "Verse"
   },
   {
    "q": "Of vibrations",
    "a": "Oṁ",
    "src": "Verse"
   },
   {
    "q": "Of sacrifices",
    "a": "Japa",
    "src": "Verse"
   },
   {
    "q": "Of immovable things",
    "a": "The Himālayas",
    "src": "Verse"
   },
   {
    "q": "Purest sacrifice",
    "a": "Chanting Hare Kṛṣṇa",
    "src": "Purport"
   }
  ],
  "extra": [
   "Japa is only for grown-ups",
   "Mountains move"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.25.",
 "anchors": {
  "c": "maharṣīṇāṁ bhṛgur ahaṁ girām asmy ekam akṣaram, “of great sages I am Bhṛgu, of vibrations the one syllable oṁ”.",
  "a": "The purport on the purest sacrifice: the duel.",
  "r": "yajñānāṁ japa-yajño ’smi sthāvarāṇāṁ himālayaḥ, “of sacrifices I am japa, of immovable things the Himālayas”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.25, Kṛṣṇa says: Of the great sages I am Bhṛgu; of vibrations I am the transcendental oṁ. Of sacrifices I am the chanting of the holy names [japa], and of immovable things I am the Himālayas.",
   "In the purport, Śrīla Prabhupāda explains that Bhṛgu is the most powerful of Brahmā’s sons, oṁkāra represents Kṛṣṇa, and chanting the Hare Kṛṣṇa mantra is the purest sacrifice. He contrasts it with animal sacrifices recommended in some scriptures, noting that chanting involves no violence. The Himālayas, never movable, are greater than Meru.",
   "Approach for ages 8–11 (C-A-R): learners treat japa as their own special offering. Other kinds of sacrifice in the purport are for grown-ups to explain.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
