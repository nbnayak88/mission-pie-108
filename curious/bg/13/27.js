/* Curious Learners (NEP-B, ages 8–11) · BG 13.27 · Suit Plus Astronaut
   Source: https://vedabase.io/en/library/bg/13/27/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/13/27",{
 "title": "Suit Plus Astronaut",
 "source": "https://vedabase.io/en/library/bg/13/27/",
 "hook": "Look around: a tree, a bird, a cow, a child. Each is a suit plus an astronaut, the field plus the knower!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: whatever you see in existence, both moving and non-moving, is only a combination of the field and the knower of the field."
 },
 "facts": [
  {
   "q": "What does sthāvara mean?",
   "opts": [
    "Not moving, like a tree",
    "Running",
    "Flying"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of sthāvara beings.",
   "src": "Verse"
  },
  {
   "q": "What does jaṅgama mean?",
   "opts": [
    "Moving, like a bird",
    "Not moving",
    "A rock"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of jaṅgama beings.",
   "src": "Verse"
  },
  {
   "q": "Can anything grow without the superior nature, according to the purport?",
   "opts": [
    "No",
    "Yes",
    "Sometimes"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says nothing can grow without the touch of the superior nature.",
   "src": "Purport"
  },
  {
   "q": "Who arranges this relationship, according to the purport?",
   "opts": [
    "The Supreme Lord",
    "Nobody",
    "The trees"
   ],
   "a": 0,
   "fact": "The purport says the Lord arranges and controls it.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Not moving, like a tree",
   "tiles": [
    "sthā",
    "va",
    "ra"
   ],
   "extra": [
    "jaṅ",
    "ga"
   ],
   "word": "sthāvara",
   "means": "not moving, like a tree"
  },
  {
   "clue": "Moving, like a bird",
   "tiles": [
    "jaṅ",
    "ga",
    "ma"
   ],
   "extra": [
    "sthā",
    "va"
   ],
   "word": "jaṅgama",
   "means": "moving, like a bird"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Material nature and the living being existed before creation.",
   "Everything living, moving or non-moving, is a combination of the two.",
   "Without the touch of the superior nature, nothing can grow.",
   "The Supreme Lord arranges and controls this relationship."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Suit Plus Astronaut?",
  "intro": "Spot living beings: field plus knower.",
  "done": "🕵️ Cases solved! You spot the knower in living beings.",
  "cases": [
   {
    "lvl": 1,
    "case": "A tree grows taller each year.",
    "ask": "Field plus knower?",
    "opts": [
     {
      "t": "Yes, a soul is inside the tree",
      "ok": true
     },
     {
      "t": "No soul in trees",
      "msg": "Yes, a soul."
     },
     {
      "t": "Only bark",
      "msg": "A soul too."
     }
    ],
    "clue": "Trees are living.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "A chair stays the same forever.",
    "ask": "Field plus knower?",
    "opts": [
     {
      "t": "No, a chair has no soul",
      "ok": true
     },
     {
      "t": "Yes",
      "msg": "No soul."
     },
     {
      "t": "Maybe",
      "msg": "No soul."
     }
    ],
    "clue": "Objects don’t grow by themselves.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Why does the tree grow but the chair doesn’t?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "The superior nature, the soul, is present in the tree",
      "ok": true
     },
     {
      "t": "Luck",
      "msg": "The soul."
     },
     {
      "t": "Paint",
      "msg": "The soul."
     }
    ],
    "clue": "Growth shows the soul.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Spot the knowers",
  "intro": "Find living beings. Choose one mission.",
  "options": [
   "Living list: list five moving and five non-moving living beings you see.",
   "Gentle care: water a plant and greet a bird kindly.",
   "Sort art: draw living beings with a little spark inside, and objects without."
  ]
 },
 "puppy": {
  "focus": "jaṅgama",
  "focusMeans": "moving",
  "link": "All beings can hear the name."
 },
 "blueprint": {
  "intro": "Map BG 13.27.",
  "done": "🧩 Blueprint complete! You mapped suit plus astronaut.",
  "slots": [
   {
    "q": "Whatever exists",
    "a": "Moving or non-moving",
    "src": "Verse"
   },
   {
    "q": "Is a combination of",
    "a": "The field and the knower",
    "src": "Verse"
   },
   {
    "q": "Nothing grows without",
    "a": "The superior nature",
    "src": "Purport"
   },
   {
    "q": "Non-moving examples",
    "a": "Trees, plants",
    "src": "Purport"
   },
   {
    "q": "The relationship is arranged by",
    "a": "The Lord",
    "src": "Purport"
   }
  ],
  "extra": [
   "Trees have no soul",
   "Chairs grow"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 13.27.",
 "anchors": {
  "c": "yāvat sañjāyate kiñcit sattvaṁ sthāvara-jaṅgamam, “whatever comes into being, non-moving or moving”.",
  "a": "The purport on growth: the detective cases.",
  "r": "kṣetra-kṣetrajña-saṁyogāt tad viddhi bharatarṣabha, “know it is from the union of the field and the knower”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 13.27, Kṛṣṇa says: O chief of the Bhāratas, know that whatever you see in existence, both the moving and the nonmoving, is only a combination of the field of activities and the knower of the field.",
   "In the purport, Śrīla Prabhupāda explains that material nature and the living entity existed before creation; that everything manifested, the nonmoving (such as trees, mountains and hills) and the moving, is a combination of the two; that without the touch of the superior nature nothing can grow; and that the Supreme Lord arranges this eternal relationship and controls both natures.",
   "Approach for ages 8–11 (C-A-R): learners use clearly living examples (tree, bird, cow, child) and ordinary objects, supporting gentleness towards all living beings.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
