/* Curious Learners (NEP-B, ages 8–11) · BG 18.69 · Kṛṣṇa’s Favourite Messenger
   Source: https://vedabase.io/en/library/bg/18/69/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/69",{
 "title": "Kṛṣṇa’s Favourite Messenger",
 "source": "https://vedabase.io/en/library/bg/18/69/",
 "hook": "Imagine being the messenger who carries your best friend’s most loving letter. Kṛṣṇa says the one who shares His Gītā is dearest to Him of all.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Loving",
  "scene": "Kṛṣṇa says: there is no servant in this world more dear to Me than he, nor will there ever be one more dear."
 },
 "facts": [
  {
   "q": "What does priya mean?",
   "opts": [
    "Dear, beloved",
    "Unknown",
    "Angry"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says priya-kṛttamaḥ.",
   "src": "Verse"
  },
  {
   "q": "What does bhuvi mean?",
   "opts": [
    "In this world",
    "In the sky only",
    "Under the sea"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says bhuvi, in this world.",
   "src": "Verse"
  },
  {
   "q": "Who is dearest to Kṛṣṇa, according to the verse?",
   "opts": [
    "One who shares the Gītā with devotees",
    "One who keeps it secret",
    "Nobody"
   ],
   "a": 0,
   "fact": "Kṛṣṇa refers to the one described in 18.68.",
   "src": "Verse"
  },
  {
   "q": "What does the purport to 18.68 say such a person attains?",
   "opts": [
    "Pure devotion and return to Godhead",
    "Fame",
    "Nothing"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says so in the purport to 18.68.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Dear, beloved",
   "tiles": [
    "pri",
    "ya"
   ],
   "extra": [
    "bhu",
    "vi"
   ],
   "word": "priya",
   "means": "dear, beloved"
  },
  {
   "clue": "In this world",
   "tiles": [
    "bhu",
    "vi"
   ],
   "extra": [
    "pri",
    "ya"
   ],
   "word": "bhuvi",
   "means": "in this world"
  }
 ],
 "purport": {
  "intro": "Śrīla Prabhupāda gives no separate purport for this verse. In the purport to 18.68 he explains that one who faithfully presents the Gītā as it is advances to pure devotion and returns to Godhead.",
  "points": [
   "The one who shares the Gītā with devotees is dearest to Kṛṣṇa.",
   "No servant is more dear.",
   "Nor will there ever be one more dear.",
   "Such a person advances to pure devotion."
  ]
 },
 "battle": {
  "type": "duel",
  "title": "Logic Duel: The Messenger",
  "intro": "True or false? At Level 2, use the purport to 18.68.",
  "done": "🧠 Duel complete! Sharing Kṛṣṇa’s words is dear to Him.",
  "rounds": [
   {
    "lvl": 1,
    "claim": "Sharing the Gītā is very dear to Kṛṣṇa.",
    "verdict": true,
    "why": [
     {
      "t": "He says no one is dearer.",
      "ok": true
     },
     {
      "t": "He doesn’t mind.",
      "msg": "Very dear."
     },
     {
      "t": "He prefers secrecy.",
      "msg": "He loves it shared."
     }
    ],
    "explain": "A dear messenger.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "claim": "You should push people to listen even when they don’t want to.",
    "verdict": false,
    "why": [
     {
      "t": "Share joyfully with those interested.",
      "ok": true
     },
     {
      "t": "Yes, push.",
      "msg": "Share kindly."
     },
     {
      "t": "Shout louder.",
      "msg": "Share kindly."
     }
    ],
    "explain": "Joyful, not pushy.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "claim": "One who presents the Gītā faithfully advances to pure devotion.",
    "verdict": true,
    "why": [
     {
      "t": "The purport to 18.68 says so.",
      "ok": true
     },
     {
      "t": "Nothing happens.",
      "msg": "Pure devotion."
     },
     {
      "t": "He gets famous.",
      "msg": "Pure devotion."
     }
    ],
    "explain": "Faithful sharing.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Messenger",
  "intro": "Be Kṛṣṇa’s messenger. Choose one mission.",
  "options": [
   "Postcard: write a Gītā verse on a postcard for someone who’d enjoy it.",
   "Messenger badge: make a badge saying “Kṛṣṇa’s messenger”.",
   "Share a story: share a Kṛṣṇa story at a family meal."
  ]
 },
 "puppy": {
  "focus": "priya",
  "focusMeans": "dear",
  "link": "Sharing the name makes us dear to Kṛṣṇa."
 },
 "blueprint": {
  "intro": "Map BG 18.69.",
  "done": "🧩 Blueprint complete! You mapped Kṛṣṇa’s favourite messenger.",
  "slots": [
   {
    "q": "No servant is",
    "a": "More dear",
    "src": "Verse"
   },
   {
    "q": "In",
    "a": "This world",
    "src": "Verse"
   },
   {
    "q": "Nor will there",
    "a": "Ever be one more dear",
    "src": "Verse"
   },
   {
    "q": "Who is meant",
    "a": "The one who shares the Gītā",
    "src": "Verse"
   },
   {
    "q": "Such a person attains",
    "a": "Pure devotion",
    "src": "Purport"
   }
  ],
  "extra": [
   "Keep the Gītā secret",
   "Push people to listen"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.69.",
 "anchors": {
  "c": "na ca tasmān manuṣyeṣu kaścin me priya-kṛttamaḥ, “among people, none is dearer to Me than he”.",
  "a": "The purport to 18.68 on faithful presentation: the duel.",
  "r": "bhavitā na ca me tasmād anyaḥ priyataro bhuvi, “nor will there ever be one dearer to Me in this world”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.69, Krishna says: There is no servant in this world more dear to Me than he, nor will there ever be one more dear.",
   "Śrīla Prabhupāda gives no separate purport for this verse. In the purport to 18.68 he explains that one who faithfully presents the Gītā as it is advances to pure devotion and returns to Godhead.",
   "Approach for ages 8–11 (C-A-R): ‘sharing Kṛṣṇa’ is joyful and invitational, never pushy; we encourage children to share with people who are interested.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
