/* Curious Learners (NEP-B, ages 8–11) · BG 10.26 · Shade, Song and Wisdom
   Source: https://vedabase.io/en/library/bg/10/26/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/10/26",{
 "title": "Shade, Song and Wisdom",
 "source": "https://vedabase.io/en/library/bg/10/26/",
 "hook": "A giant tree that shades a whole village, a singer of heaven, a sage with a vīṇā and a great teacher: four more treasures!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Wondrous",
  "scene": "Kṛṣṇa says of trees He is the banyan (aśvattha), of sages among demigods Nārada, of the Gandharvas Citraratha, and of perfected beings the sage Kapila."
 },
 "facts": [
  {
   "q": "What is the aśvattha?",
   "opts": [
    "The great banyan tree",
    "A bird",
    "A river"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says of trees He is the aśvattha.",
   "src": "Verse"
  },
  {
   "q": "Who is Nārada, according to the purport?",
   "opts": [
    "The greatest devotee in the universe",
    "A king",
    "A soldier"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda calls Nārada the greatest devotee in the universe.",
   "src": "Purport"
  },
  {
   "q": "Who is Citraratha?",
   "opts": [
    "The best Gandharva singer",
    "A tree",
    "A horse"
   ],
   "a": 0,
   "fact": "The purport says Citraratha is the best singer among the Gandharvas.",
   "src": "Purport"
  },
  {
   "q": "Which Kapila is Kṛṣṇa’s incarnation, according to the purport?",
   "opts": [
    "The son of Devahūti",
    "A later, atheistic Kapila",
    "Neither"
   ],
   "a": 0,
   "fact": "The purport says Kapila, son of Devahūti, is an incarnation of Kṛṣṇa.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "The great banyan tree",
   "tiles": [
    "aś",
    "vat",
    "tha"
   ],
   "extra": [
    "Nā",
    "ra"
   ],
   "word": "aśvattha",
   "means": "the great banyan tree"
  },
  {
   "clue": "The greatest devotee, with his vīṇā",
   "tiles": [
    "Nā",
    "ra",
    "da"
   ],
   "extra": [
    "aś",
    "vat"
   ],
   "word": "Nārada",
   "means": "the greatest devotee, with his vīṇā"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The aśvattha is among the highest and most beautiful trees.",
   "Nārada is the greatest devotee in the universe.",
   "Citraratha is the best singer among the Gandharvas.",
   "Kapila, son of Devahūti, is Kṛṣṇa’s incarnation, distinct from a later atheistic Kapila."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Which Kapila?",
  "intro": "Investigate each treasure.",
  "done": "🕵️ Cases solved! Four treasures logged.",
  "cases": [
   {
    "lvl": 1,
    "case": "Among trees, which is Kṛṣṇa?",
    "ask": "According to the verse?",
    "opts": [
     {
      "t": "The banyan tree",
      "ok": true
     },
     {
      "t": "A small bush",
      "msg": "The banyan."
     },
     {
      "t": "Grass",
      "msg": "The banyan."
     }
    ],
    "clue": "The banyan is Kṛṣṇa’s opulence.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Who carries a vīṇā and sings about Kṛṣṇa everywhere?",
    "ask": "Name him.",
    "opts": [
     {
      "t": "Nārada",
      "ok": true
     },
     {
      "t": "Kapila",
      "msg": "Nārada."
     },
     {
      "t": "Citraratha",
      "msg": "Nārada."
     }
    ],
    "clue": "Nārada is the greatest devotee.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "There were two Kapilas.",
    "ask": "Which one represents Kṛṣṇa?",
    "opts": [
     {
      "t": "The son of Devahūti",
      "ok": true
     },
     {
      "t": "The later, atheistic Kapila",
      "msg": "Devahūti’s son."
     },
     {
      "t": "Both",
      "msg": "Only Devahūti’s son."
     }
    ],
    "clue": "Check carefully: same name, different person.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Shade and song",
  "intro": "Celebrate trees and music. Choose one mission.",
  "options": [
   "Tree hug: find a big tree and thank Kṛṣṇa for its shade.",
   "Nārada song: sing a kīrtana like Nārada with a simple instrument.",
   "Same name check: find two people or things with the same name and notice how they differ."
  ]
 },
 "puppy": {
  "focus": "Nārada",
  "focusMeans": "greatest devotee",
  "link": "Chant like Nārada, everywhere."
 },
 "blueprint": {
  "intro": "Map BG 10.26.",
  "done": "🧩 Blueprint complete! You logged shade, song and wisdom.",
  "slots": [
   {
    "q": "Of trees",
    "a": "The banyan",
    "src": "Verse"
   },
   {
    "q": "Of sages among demigods",
    "a": "Nārada",
    "src": "Verse"
   },
   {
    "q": "Of the Gandharvas",
    "a": "Citraratha",
    "src": "Verse"
   },
   {
    "q": "Of perfected beings",
    "a": "Kapila",
    "src": "Verse"
   },
   {
    "q": "The true Kapila is son of",
    "a": "Devahūti",
    "src": "Purport"
   }
  ],
  "extra": [
   "Nārada is a tree",
   "Both Kapilas are the same"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 10.26.",
 "anchors": {
  "c": "aśvatthaḥ sarva-vṛkṣāṇāṁ devarṣīṇāṁ ca nāradaḥ, “of trees the banyan, of sages among demigods Nārada”.",
  "a": "The purport on the two Kapilas: the detective cases.",
  "r": "gandharvāṇāṁ citrarathaḥ siddhānāṁ kapilo muniḥ, “of Gandharvas Citraratha, of perfected beings Kapila”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 10.26, Kṛṣṇa says: Of all trees I am the banyan tree, and of the sages among the demigods I am Nārada. Of the Gandharvas I am Citraratha, and among perfected beings I am the sage Kapila.",
   "In the purport, Śrīla Prabhupāda explains that the aśvattha is among the highest and most beautiful trees and is worshipped in India; Nārada is the greatest devotee in the universe; Citraratha is the best Gandharva singer; and Kapila, son of Devahūti, is an incarnation of Kṛṣṇa, distinct from a later, atheistic Kapila.",
   "Approach for ages 8–11 (C-A-R): learners celebrate trees, music and Nārada’s devotion, and practise checking carefully when two things share a name.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
