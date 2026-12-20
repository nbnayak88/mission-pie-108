/* Curious Learners (NEP-B, ages 8–11) · BG 10.31 · Wind, Rāma, Sea Giant and Gaṅgā
   Source: https://vedabase.io/en/library/bg/10/31/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/31",{
 "title": "Wind, Rāma, Sea Giant and Gaṅgā",
 "source": "https://vedabase.io/en/library/bg/10/31/",
 "hook": "The fresh wind cleans the air, and Mother Gaṅgā flows pure. Kṛṣṇa says these purifiers are His opulence.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Fresh",
  "scene": "Kṛṣṇa says of purifiers He is the wind, of the wielders of weapons Rāma, of fishes the makara, and of flowing rivers the Ganges."
 },
 "facts": [
  {
   "q": "What does pavanaḥ mean?",
   "opts": [
    "The wind",
    "Fire",
    "Stone"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of purifiers He is pavanaḥ.",
   "src": "Verse"
  },
  {
   "q": "What is Jāhnavī?",
   "opts": [
    "The holy Ganges river",
    "A mountain",
    "A tree"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of rivers He is Jāhnavī.",
   "src": "Verse"
  },
  {
   "q": "Among the protectors, whom does Kṛṣṇa name?",
   "opts": [
    "Lord Rāma",
    "Indra",
    "Kuvera"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names Lord Rāma.",
   "src": "Verse"
  },
  {
   "q": "What is the makara, according to the purport?",
   "opts": [
    "One of the biggest sea creatures",
    "A small fish",
    "A bird"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says the makara is one of the biggest aquatics.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The wind",
   "tiles": [
    "pa",
    "va",
    "naḥ"
   ],
   "extra": [
    "Jāh",
    "na"
   ],
   "word": "pavanaḥ",
   "means": "the wind"
  },
  {
   "clue": "The holy Ganges river",
   "tiles": [
    "Jāh",
    "na",
    "vī"
   ],
   "extra": [
    "pa",
    "va"
   ],
   "word": "Jāhnavī",
   "means": "the holy Ganges river"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The wind is the greatest purifier.",
   "Lord Rāma is the greatest protector.",
   "The makara is one of the biggest creatures in the sea.",
   "The Ganges is the greatest of rivers."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: The Purifiers",
  "intro": "Follow how Kṛṣṇa’s purifiers work.",
  "done": "🔗 Chain complete! You followed the purifiers.",
  "chains": [
   {
    "lvl": 1,
    "start": "The air feels stuffy.",
    "links": [
     {
      "opts": [
       {
        "t": "Open the window: the wind comes in",
        "ok": true
       },
       {
        "t": "Close everything",
        "msg": "Let the wind in."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "The room feels fresh",
        "ok": true
       },
       {
        "t": "It feels worse",
        "msg": "Fresh."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Remember Kṛṣṇa as the wind",
        "ok": true
       },
       {
        "t": "Forget Kṛṣṇa",
        "msg": "Remember Him."
       }
      ]
     }
    ],
    "end": "The wind purifies, like Kṛṣṇa.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "start": "Four best things.",
    "links": [
     {
      "opts": [
       {
        "t": "Best purifier: the wind",
        "ok": true
       },
       {
        "t": "Mud",
        "msg": "The wind."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Greatest protector: Lord Rāma",
        "ok": true
       },
       {
        "t": "Nobody",
        "msg": "Lord Rāma."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Greatest river: the Gaṅgā",
        "ok": true
       },
       {
        "t": "A puddle",
        "msg": "The Gaṅgā."
       }
      ]
     }
    ],
    "end": "Each best thing points to Kṛṣṇa.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Fresh and pure",
  "intro": "Notice Kṛṣṇa’s purifiers. Choose one mission.",
  "options": [
   "Fresh air: open a window and breathe normally, thinking of Kṛṣṇa.",
   "Gaṅgā art: draw the Gaṅgā flowing from the mountains.",
   "Rāma the protector: tell a short story of Lord Rāma protecting someone."
  ]
 },
 "puppy": {
  "focus": "pavanaḥ",
  "focusMeans": "the wind",
  "link": "The name freshens the heart like wind."
 },
 "blueprint": {
  "intro": "Map BG 10.31.",
  "done": "🧩 Blueprint complete! You logged wind, Rāma, sea giant and Gaṅgā.",
  "slots": [
   {
    "q": "Of purifiers",
    "a": "The wind",
    "src": "Verse"
   },
   {
    "q": "Of protectors",
    "a": "Lord Rāma",
    "src": "Verse"
   },
   {
    "q": "Of fishes",
    "a": "The makara",
    "src": "Verse"
   },
   {
    "q": "Of rivers",
    "a": "The Gaṅgā",
    "src": "Verse"
   },
   {
    "q": "The makara is",
    "a": "One of the biggest sea creatures",
    "src": "Purport"
   }
  ],
  "extra": [
   "Mud is the best purifier",
   "A puddle is greatest"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.31.",
 "anchors": {
  "c": "pavanaḥ pavatām asmi rāmaḥ śastra-bhṛtām aham, “of purifiers I am the wind, of weapon-bearers Rāma”.",
  "a": "The purport on the makara: the chain.",
  "r": "jhaṣāṇāṁ makaraś cāsmi srotasām asmi jāhnavī, “of fishes the makara, of rivers the Ganges”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.31, Kṛṣṇa says: Of purifiers I am the wind, of the wielders of weapons I am Rāma, of fishes I am the shark, and of flowing rivers I am the Ganges.",
   "In the purport, Śrīla Prabhupāda explains that of all aquatics the shark (makara) is one of the biggest and certainly the most dangerous to man, and so represents Kṛṣṇa.",
   "Approach for ages 8–11 (C-A-R): learners know Lord Rāma as the greatest protector, without weapons play, and the makara as a sea giant, without fear.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
