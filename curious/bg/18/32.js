/* Curious Learners (NEP-B, ages 8–11) · BG 18.32 · Mirror Writing
   Source: https://vedabase.io/en/library/bg/18/32/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/32",{
 "title": "Mirror Writing",
 "source": "https://vedabase.io/en/library/bg/18/32/",
 "hook": "Hold a note up to a mirror and the words go backwards! Kṛṣṇa says understanding in darkness reads everything backwards: wrong looks right, and right looks wrong.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: that understanding which thinks wrong is right and right is wrong, under illusion and darkness, and always goes the wrong way, O Pārtha, is in ignorance."
 },
 "facts": [
  {
   "q": "What does viparīta mean?",
   "opts": [
    "Upside down, the opposite way",
    "Straight",
    "Clear"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says viparītān.",
   "src": "Verse"
  },
  {
   "q": "What does tamas mean?",
   "opts": [
    "Darkness",
    "Light",
    "Music"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says tamasāvṛtā, covered by darkness.",
   "src": "Verse"
  },
  {
   "q": "How does intelligence in ignorance work, according to the purport?",
   "opts": [
    "Opposite to how it should",
    "Perfectly",
    "Slowly but correctly"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says it always works opposite.",
   "src": "Purport"
  },
  {
   "q": "How does it see a great soul, according to the purport?",
   "opts": [
    "As a common person",
    "As a great soul",
    "It doesn’t see"
   ],
   "a": 0,
   "fact": "The purport says it takes a great soul to be a common person.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Upside down, the opposite way",
   "tiles": [
    "vi",
    "pa",
    "rī",
    "ta"
   ],
   "extra": [
    "mas",
    "ka"
   ],
   "word": "viparīta",
   "means": "upside down, the opposite way"
  },
  {
   "clue": "Darkness",
   "tiles": [
    "ta",
    "mas"
   ],
   "extra": [
    "vi",
    "pa"
   ],
   "word": "tamas",
   "means": "darkness"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Intelligence in ignorance always works the opposite way.",
   "It accepts what isn’t real religion and rejects what is.",
   "It takes a great soul to be ordinary and an ordinary person to be great.",
   "It always goes in the wrong direction."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Flip It Back",
  "intro": "Flip the backwards idea the right way.",
  "done": "🕵️ Cases solved! Everything reads the right way.",
  "cases": [
   {
    "lvl": 1,
    "case": "Backwards idea: “Fibbing is clever.”",
    "ask": "Flip it!",
    "opts": [
     {
      "t": "Truth is wise",
      "ok": true
     },
     {
      "t": "Fibbing is great",
      "msg": "Truth is wise."
     },
     {
      "t": "Both are same",
      "msg": "Truth is wise."
     }
    ],
    "clue": "Read it the right way.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Backwards idea: “Being kind is weak.”",
    "ask": "Flip it!",
    "opts": [
     {
      "t": "Kindness is strong",
      "ok": true
     },
     {
      "t": "Kindness is weak",
      "msg": "Kindness is strong."
     },
     {
      "t": "Meanness is strong",
      "msg": "Kindness is strong."
     }
    ],
    "clue": "Flip it back.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "How does such intelligence see a great soul?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "As an ordinary person",
      "ok": true
     },
     {
      "t": "As great",
      "msg": "As ordinary."
     },
     {
      "t": "As a king",
      "msg": "As ordinary."
     }
    ],
    "clue": "Darkness reads backwards.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Mirror writing",
  "intro": "Read it the right way. Choose one mission.",
  "options": [
   "Mirror test: write “KIND” and look at it in a mirror; then write three right-way rules.",
   "Flip list: list three backwards ideas and flip each one.",
   "Respect the great: learn about one great devotee’s life."
  ]
 },
 "puppy": {
  "focus": "tamas",
  "focusMeans": "darkness",
  "link": "The name is light in darkness."
 },
 "blueprint": {
  "intro": "Map BG 18.32.",
  "done": "🧩 Blueprint complete! You mapped mirror writing.",
  "slots": [
   {
    "q": "Darkness thinks wrong is",
    "a": "Right",
    "src": "Verse"
   },
   {
    "q": "And right is",
    "a": "Wrong",
    "src": "Verse"
   },
   {
    "q": "It always goes",
    "a": "The wrong way",
    "src": "Verse"
   },
   {
    "q": "Such intelligence works",
    "a": "Opposite",
    "src": "Purport"
   },
   {
    "q": "It takes a great soul as",
    "a": "Ordinary",
    "src": "Purport"
   }
  ],
  "extra": [
   "Fibbing is clever",
   "Kindness is weak"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.32.",
 "anchors": {
  "c": "adharmaṁ dharmam iti yā manyate tamasāvṛtā, “covered by darkness, it thinks not-right is right”.",
  "a": "The purport on working opposite: the detective cases.",
  "r": "sarvārthān viparītāṁś ca buddhiḥ sā pārtha tāmasī, “everything upside down: that understanding is in ignorance, Pārtha”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.32, Krishna says: That understanding which considers irreligion to be religion and religion to be irreligion, under the spell of illusion and darkness, and strives always in the wrong direction, O Pārtha, is in the mode of ignorance.",
   "In the purport, Śrīla Prabhupāda explains that intelligence in ignorance always works opposite to how it should: it accepts religions that are not actual religion and rejects actual religion, takes a great soul to be a common man and a common man to be a great soul, thinks truth untruth and untruth truth, and takes the wrong path in all activities.",
   "Approach for ages 8–11 (C-A-R): we keep this to everyday backwards ideas such as fibbing or unkindness. We avoid comparing faiths or labelling other people’s religion.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
