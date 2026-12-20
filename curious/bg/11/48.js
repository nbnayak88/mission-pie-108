/* Curious Learners (NEP-B, ages 8–11) · BG 11.48 · The Missing Ingredient
   Source: https://vedabase.io/en/library/bg/11/48/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/11/48",{
 "title": "The Missing Ingredient",
 "source": "https://vedabase.io/en/library/bg/11/48/",
 "hook": "You can have flour, sugar and butter, but without the right ingredient, the cake won’t rise. What is the missing ingredient for seeing Kṛṣṇa?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: no one before you has seen this form, for neither by studying the Vedas, nor by sacrifices, nor by charity, nor by pious activities, nor by severe austerities can I be seen in this form."
 },
 "facts": [
  {
   "q": "What does dāna mean?",
   "opts": [
    "Giving, charity",
    "Taking",
    "Hiding"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says not by dāna alone.",
   "src": "Verse"
  },
  {
   "q": "What does tapas mean?",
   "opts": [
    "Self-discipline, effort",
    "Laziness",
    "Sleep"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says not by tapas alone.",
   "src": "Verse"
  },
  {
   "q": "Who has the divine vision, according to the purport?",
   "opts": [
    "Devotees of Lord Viṣṇu",
    "Anyone who studies",
    "Nobody"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says only devotees of Viṣṇu have it.",
   "src": "Purport"
  },
  {
   "q": "Are study and charity bad, according to the purport?",
   "opts": [
    "No, but not enough without devotion",
    "Yes, very bad",
    "They are useless"
   ],
   "a": 0,
   "fact": "The purport says they do not by themselves grant the vision without devotion.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Giving, charity",
   "tiles": [
    "dā",
    "na"
   ],
   "extra": [
    "ta",
    "pas"
   ],
   "word": "dāna",
   "means": "giving, charity"
  },
  {
   "clue": "Self-discipline, effort",
   "tiles": [
    "ta",
    "pas"
   ],
   "extra": [
    "dā",
    "na"
   ],
   "word": "tapas",
   "means": "self-discipline, effort"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Only devotees of Lord Viṣṇu have the divine vision.",
   "Vedic study, charity, pious acts and austerity don’t grant it by themselves without devotion.",
   "Pure devotees are not especially attracted to the universal form.",
   "Ordinary people should not be accepted as incarnations."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: The Missing Ingredient",
  "intro": "Find what’s missing.",
  "done": "🕵️ Cases solved! Love for Kṛṣṇa is the key ingredient.",
  "cases": [
   {
    "lvl": 1,
    "case": "Someone studies hard but has no love for Kṛṣṇa.",
    "ask": "What is missing?",
    "opts": [
     {
      "t": "Devotion, love for Kṛṣṇa",
      "ok": true
     },
     {
      "t": "More books",
      "msg": "Devotion."
     },
     {
      "t": "Nothing",
      "msg": "Devotion."
     }
    ],
    "clue": "Study shines with devotion.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "Someone gives charity to look good.",
    "ask": "What would make it better?",
    "opts": [
     {
      "t": "Giving with love for Kṛṣṇa",
      "ok": true
     },
     {
      "t": "Giving less",
      "msg": "Giving with love."
     },
     {
      "t": "Bragging more",
      "msg": "With love."
     }
    ],
    "clue": "Giving shines with love.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Are study and charity bad?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "No, they are good but not enough alone",
      "ok": true
     },
     {
      "t": "Yes, bad",
      "msg": "Good, but need devotion."
     },
     {
      "t": "Totally useless",
      "msg": "Good with devotion."
     }
    ],
    "clue": "Add devotion to good acts.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Add the ingredient",
  "intro": "Add love to good acts. Choose one mission.",
  "options": [
   "Love recipe: write a recipe: study + charity + discipline + LOVE FOR KṚṢṆA.",
   "Study with love: before homework, offer it to Kṛṣṇa.",
   "Give with love: give something and say “for Kṛṣṇa”."
  ]
 },
 "puppy": {
  "focus": "tapas",
  "focusMeans": "effort",
  "link": "Chanting with love is the best effort."
 },
 "blueprint": {
  "intro": "Map BG 11.48.",
  "done": "🧩 Blueprint complete! You mapped the missing ingredient.",
  "slots": [
   {
    "q": "Not by",
    "a": "Studying the Vedas alone",
    "src": "Verse"
   },
   {
    "q": "Not by",
    "a": "Sacrifice or charity alone",
    "src": "Verse"
   },
   {
    "q": "Not by",
    "a": "Severe austerity alone",
    "src": "Verse"
   },
   {
    "q": "Divine vision belongs to",
    "a": "Devotees of Viṣṇu",
    "src": "Purport"
   },
   {
    "q": "The key ingredient",
    "a": "Devotion",
    "src": "Purport"
   }
  ],
  "extra": [
   "Study is bad",
   "Charity alone is enough"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 11.48.",
 "anchors": {
  "c": "na veda-yajñādhyayanair na dānair na ca kriyābhir na tapobhir ugraiḥ, “not by Vedas, sacrifice, study, charity, pious acts or austerity”.",
  "a": "The purport on devotees of Viṣṇu: the detective cases.",
  "r": "na … tvad anyena kuru-pravīra, “no one but you, best of the Kurus”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 11.48, Kṛṣṇa says: O best of the Kuru warriors, no one before you has ever seen this universal form of Mine, for neither by studying the Vedas, nor by performing sacrifices, nor by charity, nor by pious activities, nor by severe penances can I be seen in this form in the material world.",
   "In the purport, Śrīla Prabhupāda explains that only devotees of Lord Viṣṇu have the divine vision; that Vedic study, charity to suitable persons, pious activities and austerities do not by themselves grant it without devotion; that pure devotees are not especially attracted to the universal form; and he warns against impersonalists’ claims and against accepting ordinary people as incarnations.",
   "Approach for ages 8–11 (C-A-R): study, charity and discipline are presented as good but not enough on their own, so learners don’t think these are bad. The key is doing them with love for Kṛṣṇa.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
