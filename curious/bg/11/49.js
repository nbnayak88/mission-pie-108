/* Curious Learners (NEP-B, ages 8–11) · BG 11.49 · “Don’t Be Afraid, My Friend”
   Source: https://vedabase.io/en/library/bg/11/49/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/11/49",{
 "title": "“Don’t Be Afraid, My Friend”",
 "source": "https://vedabase.io/en/library/bg/11/49/",
 "hook": "After a thunderstorm, the sky clears and someone you love says, “It’s over now.” That’s what Kṛṣṇa says to Arjuna.",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Comforting",
  "scene": "Kṛṣṇa says: you have been shaken and bewildered by this form of Mine. Now let it be finished. My devotee, be free from all fear. With a peaceful, happy mind, now see the form you wish to see."
 },
 "facts": [
  {
   "q": "What does bhī mean?",
   "opts": [
    "Fear",
    "Joy",
    "Food"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says vyapeta-bhīḥ, free from fear.",
   "src": "Verse"
  },
  {
   "q": "What does prīta mean?",
   "opts": [
    "Happy, pleased",
    "Sad",
    "Lost"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says prīta-manāḥ, with a happy mind.",
   "src": "Verse"
  },
  {
   "q": "What are devotees like by nature, according to the purport?",
   "opts": [
    "Peaceful",
    "Restless",
    "Angry"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says devotees are peaceful by nature.",
   "src": "Purport"
  },
  {
   "q": "Which form do devotees prefer, according to the purport?",
   "opts": [
    "Kṛṣṇa’s two-handed form",
    "The universal form",
    "No form"
   ],
   "a": 0,
   "fact": "The purport says devotees prefer the two-handed form.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Fear",
   "tiles": [
    "bhī"
   ],
   "extra": [
    "prī",
    "ta"
   ],
   "word": "bhī",
   "means": "fear"
  },
  {
   "clue": "Happy, pleased",
   "tiles": [
    "prī",
    "ta"
   ],
   "extra": [
    "bhī",
    "ka"
   ],
   "word": "prīta",
   "means": "happy, pleased"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Kṛṣṇa ends the universal form.",
   "Devotees are peaceful by nature.",
   "They prefer Kṛṣṇa’s two-handed form, with which they can exchange loving service.",
   "Kṛṣṇa tells Arjuna to be free from fear."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: After the Storm",
  "intro": "Follow big feelings passing.",
  "done": "🔗 Chain complete! Big feelings pass.",
  "chains": [
   {
    "lvl": 1,
    "start": "A thunderstorm is loud.",
    "links": [
     {
      "opts": [
       {
        "t": "You stay near a trusted grown-up",
        "ok": true
       },
       {
        "t": "You run outside",
        "msg": "Stay near a grown-up."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "The storm passes",
        "ok": true
       },
       {
        "t": "It lasts forever",
        "msg": "It passes."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "The grown-up says, “It’s over now”",
        "ok": true
       },
       {
        "t": "Nobody says anything",
        "msg": "It’s over."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "You feel calm again",
        "ok": true
       },
       {
        "t": "You stay scared forever",
        "msg": "Calm again."
       }
      ]
     }
    ],
    "end": "Big feelings pass.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "start": "Arjuna feels shaken.",
    "links": [
     {
      "opts": [
       {
        "t": "Kṛṣṇa says, “Let it be finished”",
        "ok": true
       },
       {
        "t": "Kṛṣṇa makes it bigger",
        "msg": "He ends it."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Kṛṣṇa says, “Be free from fear”",
        "ok": true
       },
       {
        "t": "He stays silent",
        "msg": "Be free from fear."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "Arjuna can see the form he loves",
        "ok": true
       },
       {
        "t": "He sees nothing",
        "msg": "The form he loves."
       }
      ]
     }
    ],
    "end": "Kṛṣṇa comforts His friend.",
    "src": "Verse"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: After the storm",
  "intro": "Remember feelings pass. Choose one mission.",
  "options": [
   "Storm drawing: draw a storm, then a clear sky with “It passed!”",
   "Comfort words: write what you’d say to comfort a scared friend.",
   "Calm corner: make a calm corner with a Kṛṣṇa picture."
  ]
 },
 "puppy": {
  "focus": "prīta",
  "focusMeans": "happy",
  "link": "Chant with a happy, peaceful mind."
 },
 "blueprint": {
  "intro": "Map BG 11.49.",
  "done": "🧩 Blueprint complete! You mapped “don’t be afraid”.",
  "slots": [
   {
    "q": "Arjuna was",
    "a": "Shaken and bewildered",
    "src": "Verse"
   },
   {
    "q": "Kṛṣṇa says",
    "a": "Let it be finished",
    "src": "Verse"
   },
   {
    "q": "Be free from",
    "a": "Fear",
    "src": "Verse"
   },
   {
    "q": "Devotees are",
    "a": "Peaceful by nature",
    "src": "Purport"
   },
   {
    "q": "Devotees prefer",
    "a": "The two-handed form",
    "src": "Purport"
   }
  ],
  "extra": [
   "Big feelings never pass",
   "Kṛṣṇa wants Arjuna scared"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 11.49.",
 "anchors": {
  "c": "mā te vyathā mā ca vimūḍha-bhāvaḥ, “do not be shaken, do not be bewildered”.",
  "a": "The purport on peaceful devotees: the chain.",
  "r": "vyapeta-bhīḥ prīta-manāḥ punas tvaṁ tad eva me rūpam idaṁ prapaśya, “free from fear, with a happy mind, see again My form”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 11.49, Kṛṣṇa says: You have been perturbed and bewildered by seeing this horrible feature of Mine. Now let it be finished. My devotee, be free again from all disturbances. With a peaceful mind you can now see the form you desire.",
   "In the purport, Śrīla Prabhupāda explains that Arjuna hesitated to fight his respected elders Bhīṣma and Droṇa, who had failed in their duty in the Kuru assembly and were therefore already condemned; that Kṛṣṇa showed the universal form to show this; that devotees are peaceful by nature; and that devotees prefer worship or Kṛṣṇa’s two-handed form, with which they can exchange loving service, rather than the universal form.",
   "Approach for ages 8–11 (C-A-R): learners focus only on Kṛṣṇa’s comforting words and on big feelings passing, using a thunderstorm and a trusted grown-up being present. The purport’s discussion of Bhīṣma and Droṇa is for grown-ups.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
