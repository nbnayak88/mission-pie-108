/* Curious Learners (NEP-B, ages 8–11) · BG 10.34 · Seven Character Jewels
   Source: https://vedabase.io/en/library/bg/10/34/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/34",{
 "title": "Seven Character Jewels",
 "source": "https://vedabase.io/en/library/bg/10/34/",
 "hook": "Imagine a treasure box with seven jewels inside, and they are not stones but qualities. Kṛṣṇa says these qualities are His opulence.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Inspiring",
  "scene": "Kṛṣṇa says He is the generating principle of all that is yet to be, and among feminine qualities He is fame, fortune, fine speech, memory, intelligence, steadfastness and patience."
 },
 "facts": [
  {
   "q": "What does smṛti mean?",
   "opts": [
    "Memory, remembering",
    "Forgetting",
    "Running"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names smṛti among His qualities.",
   "src": "Verse"
  },
  {
   "q": "What does kṣamā mean?",
   "opts": [
    "Patience",
    "Anger",
    "Hurry"
   ],
   "a": 0,
   "fact": "Kṛṣṇa names kṣamā.",
   "src": "Verse"
  },
  {
   "q": "How many qualities does Kṛṣṇa name?",
   "opts": [
    "Seven",
    "Two",
    "Twenty"
   ],
   "a": 0,
   "fact": "The verse names seven qualities.",
   "src": "Verse"
  },
  {
   "q": "What kind of fame represents Kṛṣṇa, according to the purport?",
   "opts": [
    "Fame as a righteous person",
    "Fame for showing off",
    "Any fame"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says fame as a righteous person represents Kṛṣṇa.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Memory, remembering",
   "tiles": [
    "smṛ",
    "ti"
   ],
   "extra": [
    "kṣa",
    "mā"
   ],
   "word": "smṛti",
   "means": "memory, remembering"
  },
  {
   "clue": "Patience",
   "tiles": [
    "kṣa",
    "mā"
   ],
   "extra": [
    "smṛ",
    "ti"
   ],
   "word": "kṣamā",
   "means": "patience"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Every body passes through six changes, beginning with birth; Kṛṣṇa is the generating principle.",
   "Seven feminine opulences represent Kṛṣṇa.",
   "Fame means fame as a righteous person.",
   "Fine speech, memory, intelligence, steadfastness and patience complete the seven."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Jewel Spotting",
  "intro": "Spot which jewel is shining.",
  "done": "🕵️ Cases solved! You spotted the jewels.",
  "cases": [
   {
    "lvl": 1,
    "case": "Riya waits calmly for her turn on the swing.",
    "ask": "Which jewel shines?",
    "opts": [
     {
      "t": "Patience (kṣamā)",
      "ok": true
     },
     {
      "t": "Fame",
      "msg": "Patience."
     },
     {
      "t": "Speech",
      "msg": "Patience."
     }
    ],
    "clue": "Patience is a jewel of Kṛṣṇa.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Arun remembers his verse without notes.",
    "ask": "Which jewel shines?",
    "opts": [
     {
      "t": "Memory (smṛti)",
      "ok": true
     },
     {
      "t": "Fortune",
      "msg": "Memory."
     },
     {
      "t": "Patience",
      "msg": "Memory."
     }
    ],
    "clue": "Memory is a jewel of Kṛṣṇa.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Which kind of fame reflects Kṛṣṇa?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Being known as a good, righteous person",
      "ok": true
     },
     {
      "t": "Being known for tricks",
      "msg": "For goodness."
     },
     {
      "t": "Any fame at all",
      "msg": "Righteous fame."
     }
    ],
    "clue": "Good fame reflects Kṛṣṇa.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Seven jewels",
  "intro": "Polish a jewel. Choose one mission.",
  "options": [
   "Jewel box: draw seven jewels and label each quality.",
   "Jewel of the day: pick one quality and practise it all day.",
   "Kind speech: speak only kind words for one hour."
  ]
 },
 "puppy": {
  "focus": "smṛti",
  "focusMeans": "memory",
  "link": "Chanting helps memory of Kṛṣṇa."
 },
 "blueprint": {
  "intro": "Map BG 10.34.",
  "done": "🧩 Blueprint complete! You mapped seven character jewels.",
  "slots": [
   {
    "q": "Kṛṣṇa is the source of",
    "a": "All that is yet to be",
    "src": "Verse"
   },
   {
    "q": "Jewels 1–3",
    "a": "Fame, fortune, fine speech",
    "src": "Verse"
   },
   {
    "q": "Jewels 4–5",
    "a": "Memory, intelligence",
    "src": "Verse"
   },
   {
    "q": "Jewels 6–7",
    "a": "Steadfastness, patience",
    "src": "Verse"
   },
   {
    "q": "Fame means",
    "a": "Fame as a righteous person",
    "src": "Purport"
   }
  ],
  "extra": [
   "Showing off is good fame",
   "Patience is weakness"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.34.",
 "anchors": {
  "c": "udbhavaś ca bhaviṣyatām, “I am the source of all that is yet to be”.",
  "a": "The purport on righteous fame: the detective cases.",
  "r": "kīrtiḥ śrīr vāk ca nārīṇāṁ smṛtir medhā dhṛtiḥ kṣamā, “fame, fortune, speech, memory, intelligence, steadfastness, patience”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.34, Kṛṣṇa says: I am all-devouring death, and I am the generating principle of all that is yet to be. Among women I am fame, fortune, fine speech, memory, intelligence, steadfastness and patience.",
   "In the purport, Śrīla Prabhupāda explains that death is the final stroke of a dying that begins at birth, describes the six changes of every body, beginning with birth, which he identifies with Kṛṣṇa, and defines the seven feminine opulences: fame (as a righteous person), fortune, fine speech (Sanskrit as glorious), memory, intelligence, steadfastness and patience.",
   "Approach for ages 8–11 (C-A-R): learners celebrate the seven qualities as jewels for everyone. “All-devouring death” and the six changes of the body are for grown-ups.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
