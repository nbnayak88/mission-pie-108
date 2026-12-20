/* Curious Learners (NEP-B, ages 8–11) · BG 10.40 · Just a Sample
   Source: https://vedabase.io/en/library/bg/10/40/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/40",{
 "title": "Just a Sample",
 "source": "https://vedabase.io/en/library/bg/10/40/",
 "hook": "A sample tells you what the whole box is like. Kṛṣṇa says: everything I listed is just a sample; My wonders never end.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says there is no end to His divine manifestations; what He has spoken is only an indication of His infinite opulences."
 },
 "facts": [
  {
   "q": "What does divya mean?",
   "opts": [
    "Divine, wonderful",
    "Ordinary",
    "Broken"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of His divya manifestations.",
   "src": "Verse"
  },
  {
   "q": "What does uddeśa mean?",
   "opts": [
    "Just an example",
    "The whole list",
    "A secret"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says it was only an uddeśa.",
   "src": "Verse"
  },
  {
   "q": "Why were only a few examples given, according to the purport?",
   "opts": [
    "To satisfy Arjuna’s curiosity",
    "Because there are only a few",
    "By mistake"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says a few examples satisfy Arjuna’s curiosity.",
   "src": "Purport"
  },
  {
   "q": "Can all of Kṛṣṇa’s opulences be explained?",
   "opts": [
    "No, they are unlimited",
    "Yes, easily",
    "Only some days"
   ],
   "a": 0,
   "fact": "The purport says they cannot all be explained.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Divine, wonderful",
   "tiles": [
    "div",
    "ya"
   ],
   "extra": [
    "ud",
    "de"
   ],
   "word": "divya",
   "means": "divine, wonderful"
  },
  {
   "clue": "Just an example",
   "tiles": [
    "ud",
    "de",
    "śa"
   ],
   "extra": [
    "div",
    "ya"
   ],
   "word": "uddeśa",
   "means": "just an example"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The Lord’s opulences and energies are unlimited.",
   "They cannot all be explained.",
   "Only a few examples were given.",
   "They satisfy Arjuna’s curiosity."
  ]
 },
 "battle": {
  "type": "duel",
  "title": "Logic Duel: Sample or Whole?",
  "intro": "True or false? At Level 2, use the purport.",
  "done": "🧠 Duel complete! It was only a sample.",
  "rounds": [
   {
    "lvl": 1,
    "claim": "Kṛṣṇa listed every single wonder.",
    "verdict": false,
    "why": [
     {
      "t": "He says it was just an indication.",
      "ok": true
     },
     {
      "t": "Yes, all of them.",
      "msg": "Only a sample."
     },
     {
      "t": "Most of them.",
      "msg": "Only a sample."
     }
    ],
    "explain": "His wonders never end.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "claim": "We can keep finding more Kṛṣṇa wonders.",
    "verdict": true,
    "why": [
     {
      "t": "His manifestations have no end.",
      "ok": true
     },
     {
      "t": "No, the list is closed.",
      "msg": "Keep finding."
     },
     {
      "t": "Only grown-ups can.",
      "msg": "Everyone can."
     }
    ],
    "explain": "Keep looking for wonders.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "claim": "Kṛṣṇa’s opulences can all be explained in words.",
    "verdict": false,
    "why": [
     {
      "t": "The purport says they cannot.",
      "ok": true
     },
     {
      "t": "Yes, in a big book.",
      "msg": "They are unlimited."
     },
     {
      "t": "In one sentence.",
      "msg": "Unlimited."
     }
    ],
    "explain": "Words can’t hold all of Kṛṣṇa.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Wonder hunter",
  "intro": "Find more wonders. Choose one mission.",
  "options": [
   "Treasure log: finish your log from 10.20 to 10.39 and count your treasures.",
   "New wonders: add three wonders of your own that remind you of Kṛṣṇa.",
   "Sample box: make a box labelled “Just a sample!” and fill it with drawings."
  ]
 },
 "puppy": {
  "focus": "divya",
  "focusMeans": "divine",
  "link": "The name is the most divine wonder."
 },
 "blueprint": {
  "intro": "Map BG 10.40.",
  "done": "🧩 Blueprint complete! You mapped just a sample.",
  "slots": [
   {
    "q": "Kṛṣṇa’s manifestations have",
    "a": "No end",
    "src": "Verse"
   },
   {
    "q": "What He spoke was",
    "a": "An indication",
    "src": "Verse"
   },
   {
    "q": "His opulences are",
    "a": "Unlimited",
    "src": "Purport"
   },
   {
    "q": "They cannot",
    "a": "All be explained",
    "src": "Purport"
   },
   {
    "q": "Examples were given to",
    "a": "Satisfy Arjuna’s curiosity",
    "src": "Purport"
   }
  ],
  "extra": [
   "The list is complete",
   "Kṛṣṇa’s wonders are few"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.40.",
 "anchors": {
  "c": "nānto ’sti mama divyānāṁ vibhūtīnāṁ parantapa, “there is no end to My divine manifestations”.",
  "a": "The purport on unlimited opulences: the duel.",
  "r": "eṣa tūddeśataḥ prokto vibhūter vistaro mayā, “what I have spoken is just an indication”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.40, Kṛṣṇa says: O mighty conqueror of enemies, there is no end to My divine manifestations. What I have spoken to you is but a mere indication of My infinite opulences.",
   "In the purport, Śrīla Prabhupāda explains that the Lord’s opulences and energies, though understood in various ways, are unlimited and cannot all be explained, so only a few examples were given to satisfy Arjuna’s curiosity.",
   "Approach for ages 8–11 (C-A-R): this wraps up Kṛṣṇa’s list of wonders (10.20–10.39) and invites learners to keep finding more.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
