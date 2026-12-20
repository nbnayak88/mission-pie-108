/* Curious Learners (NEP-B, ages 8–11) · BG 11.25 · “Please Be Kind to Me”
   Source: https://vedabase.io/en/library/bg/11/25/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/11/25",{
 "title": "“Please Be Kind to Me”",
 "source": "https://vedabase.io/en/library/bg/11/25/",
 "hook": "When you feel lost, what is the best thing to say? Arjuna says one word to Kṛṣṇa: “Prasīda! Please be kind to me.”",
 "briefing": {
  "speaker": "Arjuna",
  "listener": "Kṛṣṇa",
  "place": "Arjuna’s chariot",
  "mood": "Pleading",
  "scene": "Arjuna says: O Lord of lords, O refuge of the worlds, please be gracious to me. I cannot keep my balance, and in all directions I feel lost."
 },
 "facts": [
  {
   "q": "What does prasīda mean?",
   "opts": [
    "Please be kind, please be pleased",
    "Go away",
    "Hurry up"
   ],
   "a": 0,
   "fact": "Arjuna says prasīda.",
   "src": "Verse"
  },
  {
   "q": "What does nivāsa mean?",
   "opts": [
    "Home, shelter",
    "Road",
    "Ocean"
   ],
   "a": 0,
   "fact": "Arjuna calls Kṛṣṇa jagan-nivāsa, shelter of the worlds.",
   "src": "Verse"
  },
  {
   "q": "What does Arjuna call Kṛṣṇa?",
   "opts": [
    "Lord of lords",
    "A friend only",
    "A king"
   ],
   "a": 0,
   "fact": "Arjuna calls Him deveśa, Lord of lords.",
   "src": "Verse"
  },
  {
   "q": "How does Arjuna feel?",
   "opts": [
    "Lost in all directions",
    "Bored",
    "Sleepy"
   ],
   "a": 0,
   "fact": "Arjuna says he is bewildered in all directions.",
   "src": "Verse"
  }
 ],
 "words": [
  {
   "clue": "Please be kind, please be pleased",
   "tiles": [
    "pra",
    "sī",
    "da"
   ],
   "extra": [
    "ni",
    "vā"
   ],
   "word": "prasīda",
   "means": "please be kind, please be pleased"
  },
  {
   "clue": "Home, shelter",
   "tiles": [
    "ni",
    "vā",
    "sa"
   ],
   "extra": [
    "pra",
    "sī"
   ],
   "word": "nivāsa",
   "means": "home, shelter"
  }
 ],
 "purport": {
  "intro": "This verse has no purport. Our lesson draws only on the translation.",
  "points": [
   "Arjuna calls Kṛṣṇa Lord of lords and refuge of the worlds.",
   "He asks Kṛṣṇa to be gracious.",
   "He cannot keep his balance.",
   "He feels lost in all directions."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Feeling Lost",
  "intro": "Find the safe step.",
  "done": "🕵️ Cases solved! You know what to do when lost.",
  "cases": [
   {
    "lvl": 1,
    "case": "You lose your family in a big shop.",
    "ask": "What is a safe step?",
    "opts": [
     {
      "t": "Stay where you are and ask a shop worker for help",
      "ok": true
     },
     {
      "t": "Run outside alone",
      "msg": "Ask a safe helper."
     },
     {
      "t": "Hide",
      "msg": "Ask a safe helper."
     }
    ],
    "clue": "Ask a safe helper.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Arjuna feels lost.",
    "ask": "What does he ask Kṛṣṇa?",
    "opts": [
     {
      "t": "Please be kind to me",
      "ok": true
     },
     {
      "t": "Go away",
      "msg": "Please be kind."
     },
     {
      "t": "Nothing",
      "msg": "Please be kind."
     }
    ],
    "clue": "Ask Kṛṣṇa for kindness.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "What does “jagan-nivāsa” mean?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Shelter of the worlds",
      "ok": true
     },
     {
      "t": "A mountain",
      "msg": "Shelter of the worlds."
     },
     {
      "t": "A road",
      "msg": "Shelter."
     }
    ],
    "clue": "Kṛṣṇa is everyone’s shelter.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Prasīda",
  "intro": "Ask for kindness. Choose one mission.",
  "options": [
   "Prasīda prayer: say “Prasīda, Kṛṣṇa, please be kind to me” before sleep.",
   "Lost plan: with a grown-up, make a plan for what to do if you get lost.",
   "Kind to others: be extra kind to someone who seems lost or new."
  ]
 },
 "puppy": {
  "focus": "prasīda",
  "focusMeans": "please be kind",
  "link": "Chant: please be kind, Kṛṣṇa."
 },
 "blueprint": {
  "intro": "Map BG 11.25.",
  "done": "🧩 Blueprint complete! You mapped “please be kind”.",
  "slots": [
   {
    "q": "Arjuna calls Kṛṣṇa",
    "a": "Lord of lords",
    "src": "Verse"
   },
   {
    "q": "And",
    "a": "Refuge of the worlds",
    "src": "Verse"
   },
   {
    "q": "Arjuna asks",
    "a": "Please be gracious",
    "src": "Verse"
   },
   {
    "q": "He cannot",
    "a": "Keep his balance",
    "src": "Verse"
   },
   {
    "q": "He feels",
    "a": "Lost in all directions",
    "src": "Verse"
   }
  ],
  "extra": [
   "Run off alone",
   "Never ask for help"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 11.25.",
 "anchors": {
  "c": "diśo na jāne na labhe ca śarma, “I do not know the directions and find no peace”.",
  "a": "Asking a safe helper: the detective cases.",
  "r": "prasīda deveśa jagan-nivāsa, “please be gracious, Lord of lords, refuge of the worlds”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 11.25, Arjuna says: O Lord of lords, O refuge of the worlds, please be gracious to me. I cannot keep my balance seeing thus Your blazing deathlike faces and awful teeth. In all directions I am bewildered.",
   "This verse has no purport. Our lesson draws only on the translation.",
   "Approach for ages 8–11 (C-A-R): the fearsome faces and teeth stay in this note only. Learners focus on Arjuna asking Kṛṣṇa for kindness, and a practical safety step: if lost, ask a safe helper such as a shop worker.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
