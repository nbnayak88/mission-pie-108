/* Curious Learners (NEP-B, ages 8–11) · BG 09.21 · Good-Deed Points Run Out
   Source: https://vedabase.io/en/library/bg/9/21/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/9/21",{
 "title": "Good-Deed Points Run Out",
 "source": "https://vedabase.io/en/library/bg/9/21/",
 "hook": "Arcade tokens give you rides, but when they run out, the fun stops. Kṛṣṇa says heavenly enjoyment ends when good-deed points run out.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Clear",
  "scene": "Kṛṣṇa says when they have enjoyed heavenly pleasures and the results of their pious deeds are used up, they return to this world; those who seek enjoyment through the Vedas only go and come back."
 },
 "facts": [
  {
   "q": "What does svarga mean?",
   "opts": [
    "The heavenly planets",
    "A river",
    "A school"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of svarga-loka.",
   "src": "Verse"
  },
  {
   "q": "What does gatāgatam mean?",
   "opts": [
    "Going and coming back",
    "Staying forever",
    "Never moving"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says they get gatāgatam.",
   "src": "Verse"
  },
  {
   "q": "What picture does the purport use?",
   "opts": [
    "A ferris wheel",
    "A straight road",
    "A locked box"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda compares it to revolving on a ferris wheel.",
   "src": "Purport"
  },
  {
   "q": "What place does one never fall from, according to the purport?",
   "opts": [
    "The spiritual world",
    "The heavenly planets",
    "The moon"
   ],
   "a": 0,
   "fact": "The purport says one never falls from the spiritual world.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The heavenly planets",
   "tiles": [
    "svar",
    "ga"
   ],
   "extra": [
    "tāga",
    "tam"
   ],
   "word": "svarga",
   "means": "the heavenly planets"
  },
  {
   "clue": "Going and coming back",
   "tiles": [
    "ga",
    "tāga",
    "tam"
   ],
   "extra": [
    "svar",
    "ka"
   ],
   "word": "gatāgatam",
   "means": "going and coming back"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Higher planets give longer life and better enjoyment.",
   "One returns when the pious credit is used up.",
   "Without knowing Kṛṣṇa as the cause of all causes, one goes round and round, as on a ferris wheel.",
   "One who reaches the spiritual world never falls."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: The Ferris Wheel",
  "intro": "Follow the ferris wheel and find the exit.",
  "done": "🔗 Chain complete! You found the exit to Kṛṣṇa.",
  "chains": [
   {
    "lvl": 1,
    "start": "Someone collects good-deed points.",
    "links": [
     {
      "opts": [
       {
        "t": "They ride up to heavenly planets",
        "ok": true
       },
       {
        "t": "They stay on earth",
        "msg": "They go up."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "The points run out",
        "ok": true
       },
       {
        "t": "Points last forever",
        "msg": "They run out."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "They come back down",
        "ok": true
       },
       {
        "t": "They stay up forever",
        "msg": "They come back."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Knowing Kṛṣṇa is the exit off the wheel",
        "ok": true
       },
       {
        "t": "There’s no exit",
        "msg": "Kṛṣṇa is the exit."
       }
      ]
     }
    ],
    "end": "Good-deed points run out; Kṛṣṇa’s love lasts.",
    "src": "Verse and purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Ferris wheel",
  "intro": "Find the exit to Kṛṣṇa. Choose one mission.",
  "options": [
   "Ferris wheel sketch: draw a ferris wheel with an exit gate labelled “Kṛṣṇa”.",
   "Token test: think of something fun that ended, and something that never ends: Kṛṣṇa’s love.",
   "Do good for Kṛṣṇa: do good deeds as offerings, not just for points."
  ]
 },
 "puppy": {
  "focus": "gatāgatam",
  "focusMeans": "going and coming",
  "link": "Chanting is the exit from going round."
 },
 "blueprint": {
  "intro": "Map BG 9.21.",
  "done": "🧩 Blueprint complete! You mapped good-deed points run out.",
  "slots": [
   {
    "q": "Heavenly pleasures end when",
    "a": "Pious results are used up",
    "src": "Verse"
   },
   {
    "q": "Then they",
    "a": "Return to this world",
    "src": "Verse"
   },
   {
    "q": "Seeking enjoyment gives only",
    "a": "Going and coming",
    "src": "Verse"
   },
   {
    "q": "It is like",
    "a": "A ferris wheel",
    "src": "Purport"
   },
   {
    "q": "One never falls from",
    "a": "The spiritual world",
    "src": "Purport"
   }
  ],
  "extra": [
   "Points last forever",
   "There’s no exit"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 9.21.",
 "anchors": {
  "c": "te taṁ bhuktvā svarga-lokaṁ viśālaṁ kṣīṇe puṇye martya-lokaṁ viśanti, “having enjoyed heaven, when merit is spent, they return”.",
  "a": "The purport’s ferris wheel: the chain.",
  "r": "gatāgataṁ kāma-kāmā labhante, “desiring enjoyment, they get going and coming”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 9.21, Kṛṣṇa says: When they have thus enjoyed vast heavenly sense pleasure and the results of their pious activities are exhausted, they return to this mortal planet again. Thus those who seek sense enjoyment by adhering to the principles of the three Vedas achieve only repeated birth and death.",
   "In the purport, Śrīla Prabhupāda explains that higher planets give longer life and better sense enjoyment, but one returns when pious credit is exhausted; without understanding Kṛṣṇa as the cause of all causes, one revolves as on a ferris wheel, instead of reaching the spiritual world, from which one never falls.",
   "Approach for ages 8–11 (C-A-R): learners use the ferris-wheel picture and think of pious credit as “good-deed points”. Repeated birth and death is not dwelt on.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
