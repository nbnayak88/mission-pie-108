/* Curious Learners (NEP-B, ages 8–11) · BG 13.32 · The Soul Never Gets Stuck
   Source: https://vedabase.io/en/library/bg/13/32/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/13/32",{
 "title": "The Soul Never Gets Stuck",
 "source": "https://vedabase.io/en/library/bg/13/32/",
 "hook": "Sunlight shines on a muddy puddle, but the sunlight never gets muddy. Kṛṣṇa says the soul in the body is like that.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Reassuring",
  "scene": "Kṛṣṇa says: those with the vision of eternity see that the imperishable soul is transcendental, eternal and beyond the modes; despite being in the body, the soul neither does anything nor gets entangled."
 },
 "facts": [
  {
   "q": "What does avyaya mean?",
   "opts": [
    "Never used up, never broken",
    "Easily broken",
    "Old"
   ],
   "a": 0,
   "fact": "Kṛṣṇa calls the soul avyaya.",
   "src": "Verse"
  },
  {
   "q": "What does lipyate mean?",
   "opts": [
    "Gets stuck, gets stained",
    "Shines",
    "Grows"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says na lipyate, does not get stuck.",
   "src": "Verse"
  },
  {
   "q": "Is the soul really born with the body, according to the purport?",
   "opts": [
    "No, it is eternal and unborn",
    "Yes",
    "Half"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says the soul is eternal and unborn.",
   "src": "Purport"
  },
  {
   "q": "What is the soul full of by nature, according to the purport?",
   "opts": [
    "Bliss",
    "Worry",
    "Dust"
   ],
   "a": 0,
   "fact": "The purport says the soul is by nature full of bliss.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Never used up, never broken",
   "tiles": [
    "av",
    "yaya"
   ],
   "extra": [
    "lip",
    "ya"
   ],
   "word": "avyaya",
   "means": "never used up, never broken"
  },
  {
   "clue": "Gets stuck, gets stained",
   "tiles": [
    "lip",
    "ya",
    "te"
   ],
   "extra": [
    "av",
    "yaya"
   ],
   "word": "lipyate",
   "means": "gets stuck, gets stained"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The soul appears to be born with the body but is eternal and unborn.",
   "Though in a body, it is transcendental.",
   "It is by nature full of bliss.",
   "Activities due to contact with the body do not entangle it."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Still Shining",
  "intro": "Investigate the shining soul.",
  "done": "🕵️ Cases solved! Your soul keeps shining.",
  "cases": [
   {
    "lvl": 1,
    "case": "You spill juice everywhere by accident.",
    "ask": "Does this change who you really are?",
    "opts": [
     {
      "t": "No; tidy it up, and you’re still a shining soul",
      "ok": true
     },
     {
      "t": "Yes, I’m bad now",
      "msg": "Still shining; tidy up."
     },
     {
      "t": "Hide it",
      "msg": "Tidy up honestly."
     }
    ],
    "clue": "Mistakes don’t define you.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "Sunlight shines on a muddy puddle.",
    "ask": "Does the sunlight get muddy?",
    "opts": [
     {
      "t": "No",
      "ok": true
     },
     {
      "t": "Yes",
      "msg": "The sunlight stays clean."
     },
     {
      "t": "Half",
      "msg": "It stays fully clean."
     }
    ],
    "clue": "Like sunlight, the soul stays pure.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "What is the soul full of by nature?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Bliss",
      "ok": true
     },
     {
      "t": "Worry",
      "msg": "Bliss."
     },
     {
      "t": "Anger",
      "msg": "Bliss."
     }
    ],
    "clue": "The soul is joyful by nature.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Shining soul",
  "intro": "Remember your pure soul. Choose one mission.",
  "options": [
   "Oops plan: after a mistake today, say sorry, tidy up, and say “still shining”.",
   "Puddle look: notice sunlight on water and remember the soul.",
   "Bliss list: list three things that make your soul happy, like chanting."
  ]
 },
 "puppy": {
  "focus": "avyaya",
  "focusMeans": "never broken",
  "link": "The name never runs out."
 },
 "blueprint": {
  "intro": "Map BG 13.32.",
  "done": "🧩 Blueprint complete! You mapped the soul never gets stuck.",
  "slots": [
   {
    "q": "The soul is",
    "a": "Imperishable and eternal",
    "src": "Verse"
   },
   {
    "q": "It is beyond",
    "a": "The modes",
    "src": "Verse"
   },
   {
    "q": "In the body it",
    "a": "Neither acts nor gets stuck",
    "src": "Verse"
   },
   {
    "q": "The soul is",
    "a": "Unborn",
    "src": "Purport"
   },
   {
    "q": "By nature it is",
    "a": "Full of bliss",
    "src": "Purport"
   }
  ],
  "extra": [
   "Mistakes ruin the soul",
   "The soul was born last year"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 13.32.",
 "anchors": {
  "c": "anāditvān nirguṇatvāt paramātmāyam avyayaḥ, “being beginningless and beyond the modes, this soul is imperishable”.",
  "a": "The purport on bliss: the detective cases.",
  "r": "śarīra-stho ’pi kaunteya na karoti na lipyate, “though in the body, it neither acts nor is entangled”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 13.32, Kṛṣṇa says: Those with the vision of eternity can see that the imperishable soul is transcendental, eternal, and beyond the modes of nature. Despite contact with the material body, O Arjuna, the soul neither does anything nor is entangled.",
   "In the purport, Śrīla Prabhupāda explains that the living entity appears to be born with the body but is actually eternal and unborn; that though situated in a body he is transcendental and cannot be annihilated; that he is by nature full of bliss; and that because he does not by nature engage in material activities, the activities due to contact with the body do not entangle him.",
   "Approach for ages 8–11 (C-A-R): learners are reassured that mistakes don’t define them, while still tidying up. The sunlight-on-a-puddle picture is our own teaching image.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
