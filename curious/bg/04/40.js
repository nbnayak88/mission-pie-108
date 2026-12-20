/* Curious Learners (NEP-B, ages 8–11) · BG 04.40 · Stuck at the Door of Maybe
   Source: https://vedabase.io/en/library/bg/4/40/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/4/40",{
 "title": "Stuck at the Door of Maybe",
 "source": "https://vedabase.io/en/library/bg/4/40/",
 "hook": "Asking questions is great. But what if someone keeps doubting and never steps through the door? Kṛṣṇa explains.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Serious",
  "scene": "Kṛṣṇa says the ignorant and faithless who doubt scripture do not attain God consciousness; for the doubting soul there is happiness neither here nor hereafter."
 },
 "facts": [
  {
   "q": "What does saṁśaya mean?",
   "opts": [
    "Doubt",
    "Faith",
    "Joy"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of saṁśaya, doubt.",
   "src": "Verse"
  },
  {
   "q": "Is there happiness for the doubting soul, according to the verse?",
   "opts": [
    "Neither in this world nor the next",
    "Yes, lots",
    "Only on holidays"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says there is happiness neither in this world nor the next.",
   "src": "Verse"
  },
  {
   "q": "What is the best of the revealed scriptures, according to the purport?",
   "opts": [
    "The Bhagavad-gītā",
    "A newspaper",
    "A comic"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says the Bhagavad-gītā is the best of the revealed scriptures.",
   "src": "Purport"
  },
  {
   "q": "Whom should one follow, according to the purport?",
   "opts": [
    "The ācāryas in disciplic succession",
    "Anyone popular",
    "No one"
   ],
   "a": 0,
   "fact": "The purport says one should follow the ācāryas in disciplic succession.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Doubt",
   "tiles": [
    "saṁ",
    "śa",
    "ya"
   ],
   "extra": [
    "su",
    "kham"
   ],
   "word": "saṁśaya",
   "means": "doubt"
  },
  {
   "clue": "Happiness",
   "tiles": [
    "su",
    "kham"
   ],
   "extra": [
    "saṁ",
    "śa"
   ],
   "word": "sukham",
   "means": "happiness"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The Bhagavad-gītā is the best of the revealed scriptures.",
   "Some have no knowledge of scripture, some quote it without faith, and some respect the Gītā but don’t accept Kṛṣṇa as the Supreme Lord.",
   "The chronically doubtful make no progress.",
   "One should follow scripture with faith, rising to knowledge, and follow the ācāryas."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Question or Stuck?",
  "intro": "Tell an honest question from being stuck in doubt.",
  "done": "🕵️ Cases solved! You can ask, then trust and try.",
  "cases": [
   {
    "lvl": 1,
    "case": "Riya asks her teacher, “How do we know the soul is eternal?” and listens carefully.",
    "ask": "Is this an honest question or stuck doubt?",
    "opts": [
     {
      "t": "An honest question, which is welcome",
      "ok": true
     },
     {
      "t": "Stuck doubt",
      "msg": "She is listening to learn."
     },
     {
      "t": "Disrespect",
      "msg": "Honest questions are good."
     }
    ],
    "clue": "Honest questions are welcome.",
    "src": "Lesson"
   },
   {
    "lvl": 1,
    "case": "Someone keeps saying “maybe” and never tries anything Kṛṣṇa says.",
    "ask": "What does the verse say?",
    "opts": [
     {
      "t": "The doubting soul finds no happiness",
      "ok": true
     },
     {
      "t": "They will be happiest",
      "msg": "Doubt blocks happiness."
     },
     {
      "t": "Nothing happens",
      "msg": "They make no progress."
     }
    ],
    "clue": "Chronic doubt blocks progress.",
    "src": "Verse and purport"
   },
   {
    "lvl": 2,
    "case": "A student wants to understand the Gītā rightly.",
    "ask": "Whom does the purport say to follow?",
    "opts": [
     {
      "t": "The ācāryas in disciplic succession",
      "ok": true
     },
     {
      "t": "Anyone with an opinion",
      "msg": "Follow the ācāryas."
     },
     {
      "t": "No one",
      "msg": "Follow the succession."
     }
    ],
    "clue": "Follow scripture and the ācāryas with faith.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Step through the door",
  "intro": "Ask, then trust and try. Choose one mission.",
  "options": [
   "Question then try: ask one question, then try what you learned for a week.",
   "Door drawing: draw a door labelled “Maybe” and yourself stepping through to “Kṛṣṇa”.",
   "Gītā reading: read one verse of the Gītā each day with a grown-up."
  ]
 },
 "puppy": {
  "focus": "saṁśaya",
  "focusMeans": "doubt",
  "link": "If doubts pop up while chanting, let them pass and keep chanting."
 },
 "blueprint": {
  "intro": "Map BG 4.40.",
  "done": "🧩 Blueprint complete! You mapped stepping through the door of maybe.",
  "slots": [
   {
    "q": "Those who doubt scripture",
    "a": "Do not attain God consciousness",
    "src": "Verse"
   },
   {
    "q": "For the doubting soul",
    "a": "No happiness here or hereafter",
    "src": "Verse"
   },
   {
    "q": "Best of scriptures",
    "a": "The Bhagavad-gītā",
    "src": "Purport"
   },
   {
    "q": "The chronically doubtful",
    "a": "Make no progress",
    "src": "Purport"
   },
   {
    "q": "Follow",
    "a": "The ācāryas",
    "src": "Purport"
   }
  ],
  "extra": [
   "Questions are forbidden",
   "Doubt brings happiness"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 4.40.",
 "anchors": {
  "c": "ajñaś cāśraddadhānaś ca saṁśayātmā vinaśyati, “the ignorant, faithless and doubting fall down”.",
  "a": "The purport on following the ācāryas: the detective cases.",
  "r": "nāyaṁ loko ’sti na paro na sukhaṁ saṁśayātmanaḥ, “for the doubter there is no happiness here or hereafter”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 4.40, Kṛṣṇa says that ignorant and faithless persons who doubt the revealed scriptures do not attain God consciousness; they fall down. For the doubting soul there is happiness neither in this world nor in the next.",
   "In the purport, Śrīla Prabhupāda explains that the Bhagavad-gītā is the best of the revealed scriptures. He describes those without knowledge of scripture, those who quote it without faith, and those who respect the Gītā but do not accept Kṛṣṇa as the Supreme Personality of Godhead, and he says the chronically doubtful make no progress. One should follow the scriptures with faith, rising to knowledge, and follow the ācāryas in disciplic succession.",
   "Approach for ages 8–11 (C-A-R): learners separate honest questions, which are welcome, from staying stuck in doubt. No child or person is labelled; the lesson encourages asking, then trusting and trying. The purport’s stronger comparisons are left for grown-ups to read in full.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
