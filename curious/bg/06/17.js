/* Curious Learners (NEP-B, ages 8–11) · BG 06.17 · My Balanced Day Pie Chart
   Source: https://vedabase.io/en/library/bg/6/17/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/6/17",{
 "title": "My Balanced Day Pie Chart",
 "source": "https://vedabase.io/en/library/bg/6/17/",
 "hook": "If you drew your day as a pie chart, what slices would you see? Kṛṣṇa says a balanced day takes away pain.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Practical",
  "scene": "Kṛṣṇa says one regulated in eating, sleeping, recreation and work can mitigate all material pains by practising yoga."
 },
 "facts": [
  {
   "q": "What does yukta mean?",
   "opts": [
    "Balanced, well arranged",
    "Messy",
    "Missing"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of being yukta, balanced.",
   "src": "Verse"
  },
  {
   "q": "What does vihāra mean?",
   "opts": [
    "Play, recreation",
    "Sleep",
    "Food"
   ],
   "a": 0,
   "fact": "Kṛṣṇa includes vihāra, recreation.",
   "src": "Verse"
  },
  {
   "q": "Which great devotees does the purport give as examples?",
   "opts": [
    "Rūpa Gosvāmī and Haridāsa Ṭhākura",
    "Kaṁsa and Rāvaṇa",
    "Two kings"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda gives Rūpa Gosvāmī and Haridāsa Ṭhākura as examples.",
   "src": "Purport"
  },
  {
   "q": "How do devotees work, according to the purport?",
   "opts": [
    "In connection with Kṛṣṇa",
    "Only for themselves",
    "Never"
   ],
   "a": 0,
   "fact": "The purport says devotees work only in connection with Kṛṣṇa, so they are free from misery.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Balanced, well-arranged",
   "tiles": [
    "yuk",
    "ta"
   ],
   "extra": [
    "vi",
    "hā"
   ],
   "word": "yukta",
   "means": "balanced, well-arranged"
  },
  {
   "clue": "Play, recreation",
   "tiles": [
    "vi",
    "hā",
    "ra"
   ],
   "extra": [
    "yuk",
    "ta"
   ],
   "word": "vihāra",
   "means": "play, recreation"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Excess in the body’s demands blocks progress.",
   "Devotees regulate eating by taking prasādam.",
   "They avoid unnecessary sleep because they are eager to serve; Rūpa Gosvāmī and Haridāsa Ṭhākura are examples of great devotees.",
   "They work only in connection with Kṛṣṇa, so they are free from material misery."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: A Balanced Day",
  "intro": "Build a balanced Kṛṣṇa day.",
  "done": "🔗 Chain complete! Your day is balanced.",
  "chains": [
   {
    "lvl": 1,
    "start": "Morning begins.",
    "links": [
     {
      "opts": [
       {
        "t": "Wake at the time your family sets and greet Kṛṣṇa",
        "ok": true
       },
       {
        "t": "Skip waking",
        "msg": "Follow your routine."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Eat the meals your grown-ups give, offered to Kṛṣṇa",
        "ok": true
       },
       {
        "t": "Skip meals",
        "msg": "Eat your meals."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Learn and play, remembering Kṛṣṇa",
        "ok": true
       },
       {
        "t": "Only play all day",
        "msg": "Learn and play."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Sleep well at bedtime",
        "ok": true
       },
       {
        "t": "Stay up all night",
        "msg": "Sleep well."
       }
      ]
     }
    ],
    "end": "A balanced day reduces pain.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "start": "Why are devotees free from material misery?",
    "links": [
     {
      "opts": [
       {
        "t": "They regulate eating with prasādam",
        "ok": true
       },
       {
        "t": "They eat anything",
        "msg": "They take prasādam."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "They work in connection with Kṛṣṇa",
        "ok": true
       },
       {
        "t": "They work for themselves",
        "msg": "For Kṛṣṇa."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "So they are free from misery",
        "ok": true
       },
       {
        "t": "So they suffer more",
        "msg": "They are freed."
       }
      ]
     }
    ],
    "end": "Kṛṣṇa-centred balance frees from misery.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Day pie chart",
  "intro": "Draw and live a balanced day. Choose one mission.",
  "options": [
   "Pie chart: draw your day as a pie chart with slices for learning, play, meals, sleep and Kṛṣṇa time.",
   "Play for Kṛṣṇa: play a Kṛṣṇa game with your family.",
   "Great devotee story: hear a story of Haridāsa Ṭhākura."
  ]
 },
 "puppy": {
  "focus": "yukta",
  "focusMeans": "balanced",
  "link": "A balanced day has a chanting slice."
 },
 "blueprint": {
  "intro": "Map BG 6.17.",
  "done": "🧩 Blueprint complete! You mapped your balanced day.",
  "slots": [
   {
    "q": "Regulated in",
    "a": "Eating, sleeping, recreation, work",
    "src": "Verse"
   },
   {
    "q": "Yoga then",
    "a": "Mitigates all pains",
    "src": "Verse"
   },
   {
    "q": "Devotees eat",
    "a": "Prasādam",
    "src": "Purport"
   },
   {
    "q": "Examples",
    "a": "Rūpa Gosvāmī, Haridāsa Ṭhākura",
    "src": "Purport"
   },
   {
    "q": "Devotees work",
    "a": "In connection with Kṛṣṇa",
    "src": "Purport"
   }
  ],
  "extra": [
   "Children should skip sleep",
   "Play is forbidden"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 6.17.",
 "anchors": {
  "c": "yuktāhāra-vihārasya yukta-ceṣṭasya karmasu, “balanced in eating, recreation and work”.",
  "a": "The purport on devotees’ regulation: the chain.",
  "r": "yukta-svapnāvabodhasya yogo bhavati duḥkha-hā, “balanced in sleep and waking, yoga removes pain”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 6.17, Kṛṣṇa says that he who is regulated in his habits of eating, sleeping, recreation and work can mitigate all material pains by practising the yoga system.",
   "In the purport, Śrīla Prabhupāda explains that excess in the body’s demands blocks progress. Devotees regulate eating by taking prasādam, avoid unnecessary sleep because they are eager to serve (he gives Rūpa Gosvāmī and Haridāsa Ṭhākura as examples of great devotees), and work only in connection with Kṛṣṇa, so they are free from material misery.",
   "Approach for ages 8–11 (C-A-R): learners plan a balanced, Kṛṣṇa-centred day. The examples of great devotees who slept very little are for inspiration and are not a guide for children, who need full sleep and regular meals set by their grown-ups. We set no food rules for children.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
