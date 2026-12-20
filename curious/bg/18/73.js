/* Curious Learners (NEP-B, ages 8–11) · BG 18.73 · Found the Lost Key
   Source: https://vedabase.io/en/library/bg/18/73/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/73",{
 "title": "Found the Lost Key",
 "source": "https://vedabase.io/en/library/bg/18/73/",
 "hook": "Ever searched everywhere for a lost key, then suddenly remembered where it was? Arjuna says: my illusion is gone; I remember who I am!",
 "briefing": {
  "speaker": "Arjuna",
  "listener": "Kṛṣṇa",
  "place": "Arjuna’s chariot",
  "mood": "Joyful",
  "scene": "Arjuna says: my dear Kṛṣṇa, O infallible one, my illusion is gone. I have regained my memory by Your mercy. I am firm and free from doubt, and ready to act on Your instructions."
 },
 "facts": [
  {
   "q": "What does smṛti mean?",
   "opts": [
    "Remembering",
    "Forgetting",
    "Sleeping"
   ],
   "a": 0,
   "fact": "Arjuna says smṛtir labdhā.",
   "src": "Verse"
  },
  {
   "q": "What does acyuta mean?",
   "opts": [
    "The one who never falls, Kṛṣṇa",
    "A falling leaf",
    "A stranger"
   ],
   "a": 0,
   "fact": "Arjuna calls Kṛṣṇa acyuta.",
   "src": "Verse"
  },
  {
   "q": "What is every living being constitutionally, according to the purport?",
   "opts": [
    "The eternal servant of the Lord",
    "The master of all",
    "Nothing"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda cites Lord Caitanya: the eternal servant.",
   "src": "Purport"
  },
  {
   "q": "What is illusion, according to the purport?",
   "opts": [
    "Thinking oneself master",
    "Remembering Kṛṣṇa",
    "Serving"
   ],
   "a": 0,
   "fact": "The purport says illusion is thinking oneself master.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Remembering",
   "tiles": [
    "smṛ",
    "ti"
   ],
   "extra": [
    "a",
    "cyu"
   ],
   "word": "smṛti",
   "means": "remembering"
  },
  {
   "clue": "The one who never falls, Krishna",
   "tiles": [
    "a",
    "cyu",
    "ta"
   ],
   "extra": [
    "smṛ",
    "ti"
   ],
   "word": "acyuta",
   "means": "the one who never falls, Krishna"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Every living being is the eternal servant of the Lord, as Lord Caitanya teaches.",
   "Forgetting this brings conditioning.",
   "Serving the Lord brings freedom.",
   "Illusion is thinking oneself the master."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: Finding the Key",
  "intro": "Follow Arjuna’s journey.",
  "done": "🔗 Chain complete! Arjuna found the key: remembering Kṛṣṇa.",
  "chains": [
   {
    "lvl": 1,
    "start": "Arjuna was confused (Chapter 1).",
    "links": [
     {
      "opts": [
       {
        "t": "He asked Kṛṣṇa for help (Chapter 2)",
        "ok": true
       },
       {
        "t": "He stayed silent",
        "msg": "He asked."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "He listened to the whole Gītā",
        "ok": true
       },
       {
        "t": "He left",
        "msg": "He listened."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "He remembered who he is: Kṛṣṇa’s servant",
        "ok": true
       },
       {
        "t": "He forgot more",
        "msg": "He remembered."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "He said yes to Kṛṣṇa",
        "ok": true
       },
       {
        "t": "He said no",
        "msg": "He said yes."
       }
      ]
     }
    ],
    "end": "Remembering is the key.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Found the key",
  "intro": "Remember who you are. Choose one mission.",
  "options": [
   "Key craft: make a paper key labelled “I am Kṛṣṇa’s servant”.",
   "Yes to Kṛṣṇa: say “Yes, Kṛṣṇa!” and do one thing He would like.",
   "Journey map: draw Arjuna’s journey from confused to joyful."
  ]
 },
 "puppy": {
  "focus": "smṛti",
  "focusMeans": "remembering",
  "link": "The name helps us remember."
 },
 "blueprint": {
  "intro": "Map BG 18.73.",
  "done": "🧩 Blueprint complete! You mapped found the lost key.",
  "slots": [
   {
    "q": "Arjuna’s illusion",
    "a": "Is gone",
    "src": "Verse"
   },
   {
    "q": "He regained",
    "a": "His memory",
    "src": "Verse"
   },
   {
    "q": "He is ready",
    "a": "To act on Kṛṣṇa’s word",
    "src": "Verse"
   },
   {
    "q": "Every being is",
    "a": "The Lord’s eternal servant",
    "src": "Purport"
   },
   {
    "q": "Illusion is",
    "a": "Thinking oneself master",
    "src": "Purport"
   }
  ],
  "extra": [
   "Arjuna stayed confused",
   "We are masters of all"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.73.",
 "anchors": {
  "c": "naṣṭo mohaḥ smṛtir labdhā tvat-prasādān mayācyuta, “my illusion is gone; I have regained memory by Your mercy, Acyuta”.",
  "a": "The purport on being the eternal servant: the chain.",
  "r": "sthito ’smi gata-sandehaḥ kariṣye vacanaṁ tava, “I am firm, free of doubt; I will do as You say”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.73, Arjuna says: My dear Kṛṣṇa, O infallible one, my illusion is now gone. I have regained my memory by Your mercy. I am now firm and free from doubt and am prepared to act according to Your instructions.",
   "In the purport, Śrīla Prabhupāda explains that every living entity is constitutionally the eternal servant of the Lord (as Lord Caitanya teaches); forgetting this brings conditioning, and serving the Lord brings freedom. Illusion is thinking oneself master of the world, and the last snare is thinking oneself God. Moha is removed by the mercy of the Lord or His pure devotee. Kṛṣṇa consciousness is acting according to Kṛṣṇa’s order. Arjuna understood Kṛṣṇa as friend and Supreme Lord, and agreed to fight according to His plan, taking up his weapons under His direction.",
   "Approach for ages 8–11 (C-A-R): we focus on Arjuna’s joyful ‘yes’ and do not mention weapons or fighting.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
