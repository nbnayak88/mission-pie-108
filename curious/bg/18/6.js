/* Curious Learners (NEP-B, ages 8–11) · BG 18.06 · The Lighthouse Keeper
   Source: https://vedabase.io/en/library/bg/18/6/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/6",{
 "title": "The Lighthouse Keeper",
 "source": "https://vedabase.io/en/library/bg/18/6/",
 "hook": "A lighthouse keeper keeps the light shining every night, whether anyone says thanks or not. Kṛṣṇa says do good work because it’s right.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Clear",
  "scene": "Kṛṣṇa says: all these activities should be done without attachment or expectation of reward, as a duty, O son of Pṛthā. That is My final opinion."
 },
 "facts": [
  {
   "q": "What does kartavya mean?",
   "opts": [
    "What we should do, our duty",
    "What we want",
    "What we avoid"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says kartavyāni.",
   "src": "Verse"
  },
  {
   "q": "What does uttama mean?",
   "opts": [
    "The very best",
    "The worst",
    "The middle"
   ],
   "a": 0,
   "fact": "Kṛṣṇa calls His opinion uttamam.",
   "src": "Verse"
  },
  {
   "q": "Should one expect material results from sacrifice, according to the purport?",
   "opts": [
    "No",
    "Yes",
    "Always"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says one should not.",
   "src": "Purport"
  },
  {
   "q": "Which sacrifices should be kept, according to the purport?",
   "opts": [
    "Those that purify and raise one spiritually",
    "Those for material gain",
    "None"
   ],
   "a": 0,
   "fact": "The purport says keep purifying ones.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "What we should do, our duty",
   "tiles": [
    "kar",
    "tav",
    "ya"
   ],
   "extra": [
    "ut",
    "ta"
   ],
   "word": "kartavya",
   "means": "what we should do, our duty"
  },
  {
   "clue": "The very best",
   "tiles": [
    "ut",
    "ta",
    "ma"
   ],
   "extra": [
    "kar",
    "tav"
   ],
   "word": "uttama",
   "means": "the very best"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Sacrifices are purifying, but one should not expect material results.",
   "Sacrifices for material advancement should be given up.",
   "Those that purify and raise one spiritually should be kept.",
   "Do them as a duty, for Kṛṣṇa."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Keep the Light On",
  "intro": "Spot the lighthouse attitude.",
  "done": "🕵️ Cases solved! You keep the light on.",
  "cases": [
   {
    "lvl": 1,
    "case": "Tara feeds her pet every day, even when nobody says thank you.",
    "ask": "Lighthouse attitude?",
    "opts": [
     {
      "t": "Yes: doing it because it’s right",
      "ok": true
     },
     {
      "t": "No",
      "msg": "Yes."
     },
     {
      "t": "Only if praised",
      "msg": "Yes."
     }
    ],
    "clue": "Duty is its own reason.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Kṛṣṇa calls His opinion…",
    "ask": "Which word?",
    "opts": [
     {
      "t": "Uttama: the very best",
      "ok": true
     },
     {
      "t": "A guess",
      "msg": "The very best."
     },
     {
      "t": "Just one idea",
      "msg": "The very best."
     }
    ],
    "clue": "Kṛṣṇa’s best advice.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Which sacrifices should be kept?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Those that purify and raise us spiritually",
      "ok": true
     },
     {
      "t": "Those for gain",
      "msg": "Purifying ones."
     },
     {
      "t": "None",
      "msg": "Purifying ones."
     }
    ],
    "clue": "Keep the purifying ones.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Keep the light on",
  "intro": "Do it because it’s right. Choose one mission.",
  "options": [
   "Daily light: pick one daily job and do it every day this week.",
   "Lighthouse art: draw a lighthouse with “Because it’s right” on the beam.",
   "Quiet duty: do a job before anyone asks."
  ]
 },
 "puppy": {
  "focus": "kartavya",
  "focusMeans": "duty",
  "link": "Chanting is our sweetest duty."
 },
 "blueprint": {
  "intro": "Map BG 18.6.",
  "done": "🧩 Blueprint complete! You mapped the lighthouse keeper.",
  "slots": [
   {
    "q": "Do these activities",
    "a": "Without attachment",
    "src": "Verse"
   },
   {
    "q": "Expecting",
    "a": "No reward",
    "src": "Verse"
   },
   {
    "q": "As",
    "a": "A duty",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa calls this",
    "a": "His best opinion",
    "src": "Verse"
   },
   {
    "q": "Keep sacrifices that",
    "a": "Purify",
    "src": "Purport"
   }
  ],
  "extra": [
   "Only work when praised",
   "Expect rewards"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.6.",
 "anchors": {
  "c": "etāny api tu karmāṇi saṅgaṁ tyaktvā phalāni ca, “these activities, giving up attachment and results”.",
  "a": "The purport on purifying sacrifices: the detective cases.",
  "r": "kartavyānīti me pārtha niścitaṁ matam uttamam, “should be done as duty, Pārtha: that is My best, final opinion”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.6, Krishna says: All these activities should be performed without attachment or any expectation of result. They should be performed as a matter of duty, O son of Pṛthā. That is My final opinion.",
   "In the purport, Śrīla Prabhupāda explains that although sacrifices are purifying, one should not expect material results from them. Sacrifices for material advancement should be given up, while those that purify one’s existence and elevate one to the spiritual plane should continue. Everything that leads to Kṛṣṇa consciousness must be encouraged; the Śrīmad-Bhāgavatam says any activity leading to devotional service should be accepted, which is the highest criterion of religion. A devotee accepts any work, sacrifice or charity that helps in devotional service.",
   "Approach for ages 8–11 (C-A-R): praise and small rewards are fine for children. The aim is to help them sometimes act simply because it’s right and pleases Kṛṣṇa.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
