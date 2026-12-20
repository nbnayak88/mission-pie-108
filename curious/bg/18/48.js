/* Curious Learners (NEP-B, ages 8–11) · BG 18.48 · Roses Have Thorns
   Source: https://vedabase.io/en/library/bg/18/48/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/48",{
 "title": "Roses Have Thorns",
 "source": "https://vedabase.io/en/library/bg/18/48/",
 "hook": "Even the most beautiful rose has thorns. Kṛṣṇa says every kind of work has some fault, like fire has smoke. Should we stop working?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Encouraging",
  "scene": "Kṛṣṇa says: every effort is covered by some fault, as fire is covered by smoke. So one should not give up the work born of one’s nature, O son of Kuntī, even if it has faults."
 },
 "facts": [
  {
   "q": "What does doṣa mean?",
   "opts": [
    "A fault, a thorny bit",
    "Perfection",
    "A flower"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says sa-doṣam, with faults.",
   "src": "Verse"
  },
  {
   "q": "What does agni mean?",
   "opts": [
    "Fire",
    "Water",
    "Wind"
   ],
   "a": 0,
   "fact": "Kṛṣṇa compares it to agni covered by smoke.",
   "src": "Verse"
  },
  {
   "q": "What is all work in conditioned life contaminated by, according to the purport?",
   "opts": [
    "The modes of nature",
    "Nothing",
    "Only rain"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says all work is contaminated by the modes.",
   "src": "Purport"
  },
  {
   "q": "Should one give up natural work because it has faults?",
   "opts": [
    "No",
    "Yes",
    "Always"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says don’t give it up.",
   "src": "Verse"
  }
 ],
 "words": [
  {
   "clue": "A fault, a smoky bit",
   "tiles": [
    "do",
    "ṣa"
   ],
   "extra": [
    "ag",
    "ni"
   ],
   "word": "doṣa",
   "means": "a fault, a smoky bit"
  },
  {
   "clue": "Fire",
   "tiles": [
    "ag",
    "ni"
   ],
   "extra": [
    "do",
    "ṣa"
   ],
   "word": "agni",
   "means": "fire"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "All work in conditioned life is touched by the modes.",
   "Every kind of work has some fault, as fire has smoke.",
   "So one shouldn’t give up one’s natural work because of faults.",
   "Offer it to Kṛṣṇa and keep going."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Thorns and Roses",
  "intro": "Keep the rose despite the thorns.",
  "done": "🕵️ Cases solved! Thorns don’t stop the rose.",
  "cases": [
   {
    "lvl": 1,
    "case": "Your drawing has a smudge.",
    "ask": "What do you do?",
    "opts": [
     {
      "t": "Keep going and offer it to Kṛṣṇa",
      "ok": true
     },
     {
      "t": "Tear it up",
      "msg": "Keep going."
     },
     {
      "t": "Quit drawing",
      "msg": "Keep going."
     }
    ],
    "clue": "Every work has smudges.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Fire is covered by…",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "Smoke",
      "ok": true
     },
     {
      "t": "Ice",
      "msg": "Smoke."
     },
     {
      "t": "Flowers",
      "msg": "Smoke."
     }
    ],
    "clue": "Every effort has some fault.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "All work in conditioned life is touched by…",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "The modes",
      "ok": true
     },
     {
      "t": "Nothing",
      "msg": "The modes."
     },
     {
      "t": "Luck",
      "msg": "The modes."
     }
    ],
    "clue": "So don’t give up for small faults.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Roses and thorns",
  "intro": "Keep going despite faults. Choose one mission.",
  "options": [
   "Smudge offering: offer an imperfect drawing to Kṛṣṇa with love.",
   "Keep-going card: write “Thorns don’t stop roses.”",
   "Rose art: draw a rose with thorns and a happy face."
  ]
 },
 "puppy": {
  "focus": "doṣa",
  "focusMeans": "fault",
  "link": "The name removes faults."
 },
 "blueprint": {
  "intro": "Map BG 18.48.",
  "done": "🧩 Blueprint complete! You mapped roses have thorns.",
  "slots": [
   {
    "q": "Every effort has",
    "a": "Some fault",
    "src": "Verse"
   },
   {
    "q": "Like fire has",
    "a": "Smoke",
    "src": "Verse"
   },
   {
    "q": "Don’t give up",
    "a": "Natural work",
    "src": "Verse"
   },
   {
    "q": "Even if it has",
    "a": "Faults",
    "src": "Verse"
   },
   {
    "q": "All conditioned work is touched by",
    "a": "The modes",
    "src": "Purport"
   }
  ],
  "extra": [
   "Quit at the first smudge",
   "Some work is flawless"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.48.",
 "anchors": {
  "c": "saha-jaṁ karma kaunteya sa-doṣam api na tyajet, “one should not give up natural work, son of Kuntī, even with faults”.",
  "a": "The purport on all work having faults: the detective cases.",
  "r": "sarvārambhā hi doṣeṇa dhūmenāgnir ivāvṛtāḥ, “all efforts are covered by fault, as fire by smoke”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.48, Krishna says: Every endeavor is covered by some fault, just as fire is covered by smoke. Therefore one should not give up the work born of his nature, O son of Kuntī, even if such work is full of fault.",
   "In the purport, Śrīla Prabhupāda explains that all work in conditioned life is contaminated by the modes, giving examples from each order (a brāhmaṇa’s sacrifices, a kṣatriya’s fighting, a merchant’s concealing of profit, a śūdra serving a bad master). Changing occupations does not remove difficulty. As fire is pure though accompanied by smoke, one should not give up one’s natural occupation, but serve the Lord through it in Kṛṣṇa consciousness; work done for the Lord is purified, and one sees the self within.",
   "Approach for ages 8–11 (C-A-R): in activities, grown-ups always handle fire, lamps and heaters. The purport’s examples of fighting and dishonest trade stay with grown-ups.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
