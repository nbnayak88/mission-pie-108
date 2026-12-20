/* Curious Learners (NEP-B, ages 8–11) · BG 18.30 · The Labelled Map
   Source: https://vedabase.io/en/library/bg/18/30/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/30",{
 "title": "The Labelled Map",
 "source": "https://vedabase.io/en/library/bg/18/30/",
 "hook": "A good map shows roads to take, roads to avoid, safe places and danger zones. Kṛṣṇa says understanding in goodness reads the map clearly.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Clear",
  "scene": "Kṛṣṇa says: that understanding by which one knows what should be done and not done, what to fear and what not to fear, what binds and what sets free, is in goodness."
 },
 "facts": [
  {
   "q": "What does abhaya mean?",
   "opts": [
    "No need to fear",
    "Fear",
    "Anger"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of bhaya and abhaya.",
   "src": "Verse"
  },
  {
   "q": "What does mokṣa mean?",
   "opts": [
    "Being set free",
    "Being trapped",
    "Being late"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of bandha and mokṣa.",
   "src": "Verse"
  },
  {
   "q": "What is pravṛtti, according to the purport?",
   "opts": [
    "Acting according to scripture",
    "Acting randomly",
    "Not acting"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda calls scriptural action pravṛtti.",
   "src": "Purport"
  },
  {
   "q": "What happens to one who doesn’t know the scriptural directions, according to the purport?",
   "opts": [
    "He gets entangled in action and reaction",
    "He becomes free",
    "Nothing"
   ],
   "a": 0,
   "fact": "The purport says he becomes entangled.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "No need to fear",
   "tiles": [
    "a",
    "bha",
    "ya"
   ],
   "extra": [
    "mok",
    "ṣa"
   ],
   "word": "abhaya",
   "means": "no need to fear"
  },
  {
   "clue": "Being set free",
   "tiles": [
    "mok",
    "ṣa"
   ],
   "extra": [
    "a",
    "bha"
   ],
   "word": "mokṣa",
   "means": "being set free"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Acting according to scripture is called pravṛtti.",
   "Actions not so directed should not be done.",
   "One who doesn’t know the directions gets entangled in action and reaction.",
   "Understanding in goodness reads the map clearly."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Read the Map",
  "intro": "Read the map well.",
  "done": "🕵️ Cases solved! You read the map clearly.",
  "cases": [
   {
    "lvl": 1,
    "case": "A busy road with no grown-up nearby.",
    "ask": "Map label?",
    "opts": [
     {
      "t": "Danger: wait for a grown-up",
      "ok": true
     },
     {
      "t": "Safe: run across",
      "msg": "Wait for a grown-up."
     },
     {
      "t": "Ignore it",
      "msg": "Wait for a grown-up."
     }
    ],
    "clue": "Real dangers need care.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Chanting Kṛṣṇa’s name.",
    "ask": "Map label?",
    "opts": [
     {
      "t": "Safe and freeing",
      "ok": true
     },
     {
      "t": "Danger",
      "msg": "Safe and freeing."
     },
     {
      "t": "Binding",
      "msg": "Freeing."
     }
    ],
    "clue": "No need to fear.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "What happens to one who ignores scripture’s map?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Gets entangled",
      "ok": true
     },
     {
      "t": "Gets free",
      "msg": "Gets entangled."
     },
     {
      "t": "Nothing",
      "msg": "Gets entangled."
     }
    ],
    "clue": "Follow the map.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Labelled map",
  "intro": "Label your map. Choose one mission.",
  "options": [
   "Map craft: draw a map of your neighbourhood marking safe places and places that need a grown-up.",
   "Do and don’t: list three things to do and three not to do, from the Gītā.",
   "Free list: write three things that make you feel free and happy in Kṛṣṇa."
  ]
 },
 "puppy": {
  "focus": "abhaya",
  "focusMeans": "no need to fear",
  "link": "The name is the safest place."
 },
 "blueprint": {
  "intro": "Map BG 18.30.",
  "done": "🧩 Blueprint complete! You mapped the labelled map.",
  "slots": [
   {
    "q": "Goodness knows",
    "a": "What to do and not do",
    "src": "Verse"
   },
   {
    "q": "It knows",
    "a": "What to fear and not fear",
    "src": "Verse"
   },
   {
    "q": "It knows",
    "a": "What binds and frees",
    "src": "Verse"
   },
   {
    "q": "Acting by scripture is",
    "a": "Pravṛtti",
    "src": "Purport"
   },
   {
    "q": "Not knowing scripture leads to",
    "a": "Entanglement",
    "src": "Purport"
   }
  ],
  "extra": [
   "No dangers exist",
   "Scripture doesn’t matter"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.30.",
 "anchors": {
  "c": "pravṛttiṁ ca nivṛttiṁ ca kāryākārye bhayābhaye, “what to do and not do, what to fear and not fear”.",
  "a": "The purport on pravṛtti: the detective cases.",
  "r": "bandhaṁ mokṣaṁ ca yā vetti buddhiḥ sā pārtha sāttvikī, “understanding that knows bondage and freedom is in goodness, Pārtha”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.30, Krishna says: O son of Pṛthā, that understanding by which one knows what ought to be done and what ought not to be done, what is to be feared and what is not to be feared, what is binding and what is liberating, is in the mode of goodness.",
   "In the purport, Śrīla Prabhupāda explains that performing actions in terms of scriptural directions is pravṛtti, and actions not so directed should not be performed. One who does not know the scriptural directions becomes entangled in action and reaction. Understanding that discriminates by intelligence is in goodness.",
   "Approach for ages 8–11 (C-A-R): ‘what to fear’ means real safety dangers with a grown-up present, like roads and deep water. We never use fear of Kṛṣṇa or punishment.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
