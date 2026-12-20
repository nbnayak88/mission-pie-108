/* Curious Learners (NEP-B, ages 8–11) · BG 08.26 · Two Roads
   Source: https://vedabase.io/en/library/bg/8/26/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/8/26",{
 "title": "Two Roads",
 "source": "https://vedabase.io/en/library/bg/8/26/",
 "hook": "At a fork, two roads: one leads home, one loops back. Kṛṣṇa says the Vedas describe two such paths, one of light and one of darkness.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Clear",
  "scene": "Kṛṣṇa says according to the Vedas there are two ways of passing from this world, one in light and one in darkness; by light one does not come back, by darkness one returns."
 },
 "facts": [
  {
   "q": "What does gati mean?",
   "opts": [
    "Path, way",
    "Food",
    "Song"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of two gatī, paths.",
   "src": "Verse"
  },
  {
   "q": "What does anāvṛtti mean?",
   "opts": [
    "Not coming back",
    "Coming back",
    "Staying"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says the path of light leads to anāvṛtti.",
   "src": "Verse"
  },
  {
   "q": "Which Upaniṣad is this quoted from, according to the purport?",
   "opts": [
    "Chāndogya Upaniṣad",
    "Īśopaniṣad",
    "Kaṭha Upaniṣad"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda notes Baladeva Vidyābhūṣaṇa quotes the Chāndogya Upaniṣad (5.10.3–5).",
   "src": "Purport"
  },
  {
   "q": "Why do fruitive workers and speculators keep coming and going, according to the purport?",
   "opts": [
    "They do not surrender to Kṛṣṇa",
    "They are too fast",
    "They are too slow"
   ],
   "a": 0,
   "fact": "The purport says they keep coming and going because they do not surrender to Kṛṣṇa.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Path, way",
   "tiles": [
    "ga",
    "ti"
   ],
   "extra": [
    "a",
    "nā"
   ],
   "word": "gati",
   "means": "path, way"
  },
  {
   "clue": "Not coming back",
   "tiles": [
    "a",
    "nā",
    "vṛt",
    "ti"
   ],
   "extra": [
    "ga",
    "ka"
   ],
   "word": "anāvṛtti",
   "means": "not coming back"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Baladeva Vidyābhūṣaṇa quotes this from the Chāndogya Upaniṣad (5.10.3–5).",
   "There are two ways: light and darkness.",
   "By light one does not return; by darkness one returns.",
   "Fruitive workers and philosophical speculators keep coming and going because they do not surrender to Kṛṣṇa."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Which Road?",
  "intro": "Choose the road home.",
  "done": "🕵️ Cases solved! You chose the road home.",
  "cases": [
   {
    "lvl": 1,
    "case": "Two roads: light and dark.",
    "ask": "Which leads home without coming back?",
    "opts": [
     {
      "t": "The road of light",
      "ok": true
     },
     {
      "t": "The road of darkness",
      "msg": "Light leads home."
     },
     {
      "t": "Neither",
      "msg": "Light leads home."
     }
    ],
    "clue": "The road of light leads home.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "What does surrender to Kṛṣṇa mean for a child?",
    "ask": "Choose the best meaning.",
    "opts": [
     {
      "t": "Giving Kṛṣṇa your heart",
      "ok": true
     },
     {
      "t": "Giving up",
      "msg": "Giving Him your heart."
     },
     {
      "t": "Being scared",
      "msg": "Giving Him your heart."
     }
    ],
    "clue": "Surrender means giving Kṛṣṇa our heart.",
    "src": "Lesson"
   },
   {
    "lvl": 2,
    "case": "Why do some keep coming and going?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "They do not surrender to Kṛṣṇa",
      "ok": true
     },
     {
      "t": "They’re unlucky",
      "msg": "They don’t surrender."
     },
     {
      "t": "They’re too clever",
      "msg": "They don’t surrender."
     }
    ],
    "clue": "Surrender is the road home.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Two roads",
  "intro": "Choose the road of light. Choose one mission.",
  "options": [
   "Road map: draw two roads, one leading to Goloka and one looping back.",
   "Heart gift: draw your heart as a gift to Kṛṣṇa.",
   "Light choices: make one “light road” choice each day."
  ]
 },
 "puppy": {
  "focus": "gati",
  "focusMeans": "path",
  "link": "The name is the road of light."
 },
 "blueprint": {
  "intro": "Map BG 8.26.",
  "done": "🧩 Blueprint complete! You mapped two roads.",
  "slots": [
   {
    "q": "Two ways of passing",
    "a": "Light and darkness",
    "src": "Verse"
   },
   {
    "q": "By light one",
    "a": "Does not come back",
    "src": "Verse"
   },
   {
    "q": "By darkness one",
    "a": "Returns",
    "src": "Verse"
   },
   {
    "q": "Quoted from",
    "a": "Chāndogya Upaniṣad",
    "src": "Purport"
   },
   {
    "q": "They keep returning because",
    "a": "They don’t surrender",
    "src": "Purport"
   }
  ],
  "extra": [
   "Both roads lead home",
   "Surrender means giving up"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 8.26.",
 "anchors": {
  "c": "śukla-kṛṣṇe gatī hy ete jagataḥ śāśvate mate, “these two paths, light and dark, are known as eternal”.",
  "a": "The Chāndogya Upaniṣad in the purport: the detective cases.",
  "r": "ekayā yāty anāvṛttim anyayāvartate punaḥ, “by one there is no return; by the other one returns”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 8.26, Kṛṣṇa says: According to Vedic opinion, there are two ways of passing from this world, one in light and one in darkness. When one passes in light, he does not come back; but when one passes in darkness, he returns.",
   "In the purport, Śrīla Prabhupāda notes that Baladeva Vidyābhūṣaṇa quotes this from the Chāndogya Upaniṣad (5.10.3–5), and that fruitive workers and philosophical speculators keep coming and going because they do not surrender to Kṛṣṇa.",
   "Approach for ages 8–11 (C-A-R): learners picture the two paths as roads, and surrender to Kṛṣṇa as giving Him our heart. Leaving the body is not described in the children’s parts.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
