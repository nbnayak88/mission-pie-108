/* Curious Learners (NEP-B, ages 8–11) · BG 11.28 · Every River Reaches the Ocean
   Source: https://vedabase.io/en/library/bg/11/28/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/11/28",{
 "title": "Every River Reaches the Ocean",
 "source": "https://vedabase.io/en/library/bg/11/28/",
 "hook": "Follow any river, and you’ll end up at the same place: the ocean. Arjuna uses this picture for everything finally resting in Kṛṣṇa.",
 "briefing": {
  "speaker": "Arjuna",
  "listener": "Kṛṣṇa",
  "place": "Arjuna’s chariot",
  "mood": "Thoughtful",
  "scene": "Arjuna says: as the many waves of the rivers flow into the ocean, so all these great people enter into You."
 },
 "facts": [
  {
   "q": "What does nadī mean?",
   "opts": [
    "A river",
    "A mountain",
    "A bird"
   ],
   "a": 0,
   "fact": "Arjuna speaks of nadīs.",
   "src": "Verse"
  },
  {
   "q": "What does samudra mean?",
   "opts": [
    "The ocean",
    "A pond",
    "A cloud"
   ],
   "a": 0,
   "fact": "The rivers flow into the samudra.",
   "src": "Verse"
  },
  {
   "q": "Where do all rivers end up?",
   "opts": [
    "The ocean",
    "A desert",
    "Nowhere"
   ],
   "a": 0,
   "fact": "Arjuna says they flow into the ocean.",
   "src": "Verse"
  },
  {
   "q": "What is Kṛṣṇa compared to in this verse?",
   "opts": [
    "The ocean",
    "A river",
    "A boat"
   ],
   "a": 0,
   "fact": "Kṛṣṇa is compared to the ocean.",
   "src": "Verse"
  }
 ],
 "words": [
  {
   "clue": "A river",
   "tiles": [
    "na",
    "dī"
   ],
   "extra": [
    "sa",
    "mud"
   ],
   "word": "nadī",
   "means": "a river"
  },
  {
   "clue": "The ocean",
   "tiles": [
    "sa",
    "mud",
    "ra"
   ],
   "extra": [
    "na",
    "dī"
   ],
   "word": "samudra",
   "means": "the ocean"
  }
 ],
 "purport": {
  "intro": "This verse has no purport. Our lesson draws only on the translation.",
  "points": [
   "Many rivers flow into the ocean.",
   "Their waves rush forward.",
   "So everything finally enters into Kṛṣṇa.",
   "Kṛṣṇa is like the ocean where everything comes to rest."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: River to Ocean",
  "intro": "Follow the water.",
  "done": "🔗 Chain complete! Everything rests in Kṛṣṇa.",
  "chains": [
   {
    "lvl": 1,
    "start": "Rain falls on a mountain.",
    "links": [
     {
      "opts": [
       {
        "t": "It forms a stream",
        "ok": true
       },
       {
        "t": "It disappears forever",
        "msg": "It forms a stream."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Streams join into a river",
        "ok": true
       },
       {
        "t": "They stay apart forever",
        "msg": "They join."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "The river reaches the ocean",
        "ok": true
       },
       {
        "t": "It stops halfway",
        "msg": "It reaches the ocean."
       }
      ]
     }
    ],
    "end": "Every river reaches the ocean.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "start": "Picture Kṛṣṇa as the ocean.",
    "links": [
     {
      "opts": [
       {
        "t": "Many rivers",
        "ok": true
       },
       {
        "t": "One river only",
        "msg": "Many."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "All flow to Him",
        "ok": true
       },
       {
        "t": "Some escape",
        "msg": "All flow to Him."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Everything finally rests in Him",
        "ok": true
       },
       {
        "t": "Nothing rests",
        "msg": "In Kṛṣṇa."
       }
      ]
     }
    ],
    "end": "Kṛṣṇa is the final resting place.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: River map",
  "intro": "Follow rivers to the ocean. Choose one mission.",
  "options": [
   "River map: on a map, follow one river to the ocean.",
   "Water art: draw many rivers flowing into one big ocean labelled “Kṛṣṇa”.",
   "Gaṅgā link: remember 10.31: Kṛṣṇa is the Gaṅgā among rivers."
  ]
 },
 "puppy": {
  "focus": "samudra",
  "focusMeans": "ocean",
  "link": "Kṛṣṇa’s name is an ocean."
 },
 "blueprint": {
  "intro": "Map BG 11.28.",
  "done": "🧩 Blueprint complete! You mapped river to ocean.",
  "slots": [
   {
    "q": "Many",
    "a": "Rivers",
    "src": "Verse"
   },
   {
    "q": "Their waves",
    "a": "Flow forward",
    "src": "Verse"
   },
   {
    "q": "They enter",
    "a": "The ocean",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa is like",
    "a": "The ocean",
    "src": "Verse"
   },
   {
    "q": "Everything finally",
    "a": "Rests in Kṛṣṇa",
    "src": "Verse"
   }
  ],
  "extra": [
   "Rivers flow nowhere",
   "Something is outside Kṛṣṇa"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 11.28.",
 "anchors": {
  "c": "yathā nadīnāṁ bahavo ’mbu-vegāḥ, “as the many waves of the rivers”.",
  "a": "The river picture: the chain.",
  "r": "samudram evābhimukhā dravanti, “rush toward the ocean”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 11.28, Arjuna says: As the many waves of the rivers flow into the ocean, so do all these great warriors enter blazing into Your mouths.",
   "This verse has no purport. Our lesson draws only on the translation.",
   "Approach for ages 8–11 (C-A-R): the verse describes warriors entering the universal form’s blazing mouths, which refers to their deaths in the coming battle. Learners use only the river-and-ocean picture. Please do not describe the warriors’ fate to young children.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
