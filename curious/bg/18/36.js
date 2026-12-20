/* Curious Learners (NEP-B, ages 8–11) · BG 18.36 · Flavourless Gum
   Source: https://vedabase.io/en/library/bg/18/36/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/36",{
 "title": "Flavourless Gum",
 "source": "https://vedabase.io/en/library/bg/18/36/",
 "hook": "Chewing gum after the flavour’s gone? Śrīla Prabhupāda calls endless material enjoyment “chewing the chewed”. Kṛṣṇa now explains three kinds of happiness.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: O best of the Bhāratas, now hear from Me about the three kinds of happiness the conditioned soul enjoys, and by which he sometimes comes to the end of all distress."
 },
 "facts": [
  {
   "q": "What does sukha mean?",
   "opts": [
    "Happiness",
    "Sadness",
    "Speed"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of sukha.",
   "src": "Verse"
  },
  {
   "q": "What does duḥkhānta mean?",
   "opts": [
    "The end of sadness",
    "The start of sadness",
    "A toy"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of duḥkhāntam.",
   "src": "Verse"
  },
  {
   "q": "What does the purport call repeated material enjoyment?",
   "opts": [
    "Chewing the chewed",
    "Fresh fun",
    "Real joy"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda calls it chewing the chewed.",
   "src": "Purport"
  },
  {
   "q": "How is one sometimes relieved, according to the purport?",
   "opts": [
    "By association with a great soul",
    "By more toys",
    "By luck"
   ],
   "a": 0,
   "fact": "The purport says by association with a great soul.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Happiness",
   "tiles": [
    "su",
    "kha"
   ],
   "extra": [
    "duḥ",
    "khān"
   ],
   "word": "sukha",
   "means": "happiness"
  },
  {
   "clue": "The end of sadness",
   "tiles": [
    "duḥ",
    "khān",
    "ta"
   ],
   "extra": [
    "su",
    "kha"
   ],
   "word": "duḥkhānta",
   "means": "the end of sadness"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "A conditioned soul tries to enjoy material happiness again and again.",
   "This is ‘chewing the chewed’.",
   "Sometimes, by association with a great soul, he is relieved.",
   "He then finds a deeper happiness."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Fresh Flavour",
  "intro": "Find the happiness that lasts.",
  "done": "🕵️ Cases solved! You found lasting happiness.",
  "cases": [
   {
    "lvl": 1,
    "case": "Playing the same game for the hundredth time, bored but still clicking.",
    "ask": "Fresh or chewed?",
    "opts": [
     {
      "t": "Chewed: the flavour’s gone",
      "ok": true
     },
     {
      "t": "Fresh",
      "msg": "Chewed."
     },
     {
      "t": "Can’t tell",
      "msg": "Chewed."
     }
    ],
    "clue": "Try something deeper.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Singing kīrtana with friends.",
    "ask": "Fresh or chewed?",
    "opts": [
     {
      "t": "Fresh: deeper joy",
      "ok": true
     },
     {
      "t": "Chewed",
      "msg": "Fresh."
     },
     {
      "t": "Boring",
      "msg": "Fresh."
     }
    ],
    "clue": "Lasting joy.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "What relieves the chewing?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Association with a great soul",
      "ok": true
     },
     {
      "t": "More of the same",
      "msg": "A great soul."
     },
     {
      "t": "Sleep",
      "msg": "A great soul."
     }
    ],
    "clue": "Good company.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Fresh flavour",
  "intro": "Find deeper joy. Choose one mission.",
  "options": [
   "Joy swap: swap one repeated pastime for singing, serving or being with devotees.",
   "Gum art: draw a grey chewed gum and a bright heart labelled “Kṛṣṇa’s joy”.",
   "Great soul: spend time with a devotee and ask about their happiest moment."
  ]
 },
 "puppy": {
  "focus": "sukha",
  "focusMeans": "happiness",
  "link": "The name’s sweetness never fades."
 },
 "blueprint": {
  "intro": "Map BG 18.36.",
  "done": "🧩 Blueprint complete! You mapped flavourless gum.",
  "slots": [
   {
    "q": "Kṛṣṇa explains",
    "a": "Three kinds of happiness",
    "src": "Verse"
   },
   {
    "q": "Some happiness leads to",
    "a": "The end of distress",
    "src": "Verse"
   },
   {
    "q": "Repeated material enjoyment is",
    "a": "Chewing the chewed",
    "src": "Purport"
   },
   {
    "q": "Relief comes by",
    "a": "Association with a great soul",
    "src": "Purport"
   },
   {
    "q": "Then one finds",
    "a": "Deeper happiness",
    "src": "Purport"
   }
  ],
  "extra": [
   "Repeating fun satisfies forever",
   "Company doesn’t matter"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.36.",
 "anchors": {
  "c": "sukhaṁ tv idānīṁ tri-vidhaṁ śṛṇu me bharatarṣabha, “now hear from Me of the three kinds of happiness, best of the Bhāratas”.",
  "a": "The purport on chewing the chewed: the detective cases.",
  "r": "abhyāsād ramate yatra duḥkhāntaṁ ca nigacchati, “by practice one enjoys it and reaches the end of distress”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.36, Krishna says: O best of the Bhāratas, now please hear from Me about the three kinds of happiness by which the conditioned soul enjoys, and by which he sometimes comes to the end of all distress.",
   "In the purport, Śrīla Prabhupāda explains that a conditioned soul tries to enjoy material happiness again and again, ‘chewing the chewed’. Sometimes, by association with a great soul, he is relieved of material entanglement: understanding that sense gratification is only repetition, and awakened to Kṛṣṇa consciousness, he is relieved of such repetitive so-called happiness.",
   "Approach for ages 8–11 (C-A-R): we don’t criticise play or toys. We simply introduce the deeper, lasting joy of singing, serving and being with devotees.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
