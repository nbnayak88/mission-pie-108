/* Curious Learners (NEP-B, ages 8–11) · BG 02.20 · The Soul Has No Birthday
   Source: https://vedabase.io/en/library/bg/2/20/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/2/20",{
 "title": "The Soul Has No Birthday",
 "source": "https://vedabase.io/en/library/bg/2/20/",
 "hook": "You celebrate your birthday every year. But Kṛṣṇa says the real you, the soul, has no birthday at all. How can that be?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Profound",
  "scene": "Kṛṣṇa says: for the soul there is neither birth nor death at any time. It is unborn, eternal, ever-existing and primeval, and is not slain when the body is slain."
 },
 "facts": [
  {
   "q": "Is the soul ever born?",
   "opts": [
    "No, the soul is unborn (ajaḥ)",
    "Yes, on our birthday",
    "Yes, every year"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says the soul has neither birth nor death; it is unborn.",
   "src": "Verse"
  },
  {
   "q": "How many changes does the body go through, according to the purport?",
   "opts": [
    "Six",
    "Two",
    "Ten"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda lists six: birth, remaining, growing, producing effects, dwindling and vanishing.",
   "src": "Purport"
  },
  {
   "q": "Why does an old person feel the same inside as in childhood?",
   "opts": [
    "The soul does not become old",
    "Their memory is perfect",
    "They never grew up"
   ],
   "a": 0,
   "fact": "The purport says the soul does not become old, so an old man feels the same spirit as in childhood.",
   "src": "Purport"
  },
  {
   "q": "How can we know the soul is present, like the sun behind clouds?",
   "opts": [
    "By its symptom, consciousness",
    "By seeing it directly",
    "By weighing the body"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says we know the soul by consciousness, as we know the sun is there by its sunshine even behind clouds.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Unborn",
   "tiles": [
    "a",
    "jaḥ"
   ],
   "extra": [
    "pu",
    "rā"
   ],
   "word": "ajaḥ",
   "means": "unborn"
  },
  {
   "clue": "The oldest",
   "tiles": [
    "pu",
    "rā",
    "ṇaḥ"
   ],
   "extra": [
    "a",
    "jaḥ"
   ],
   "word": "purāṇaḥ",
   "means": "the oldest"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The minute soul is not subject to bodily changes; it is kūṭa-stha, steady.",
   "The body goes through six changes: birth, remaining, growing, producing effects, dwindling and vanishing. The soul goes through none; birth belongs to the body.",
   "The soul doesn’t grow old, so an old person feels the same spirit as in childhood or youth.",
   "The soul is known by its symptom, consciousness, as the sun is known by sunshine behind clouds. Both the soul and the Supersoul are in the heart (Kaṭha Upaniṣad 1.2.18, 1.2.20)."
  ]
 },
 "battle": {
  "type": "chain",
  "title": "Cause and Effect Chain: Six Changes, No Change",
  "intro": "Build the chain of the body’s six changes, then the soul’s steadiness.",
  "done": "🔗 Chains complete! You can tell the body’s changes from the steady soul.",
  "chains": [
   {
    "lvl": 1,
    "start": "A body takes birth.",
    "links": [
     {
      "opts": [
       {
        "t": "It remains for some time",
        "ok": true
       },
       {
        "t": "It vanishes at once",
        "msg": "It remains for some time first."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "It grows",
        "ok": true
       },
       {
        "t": "It shrinks first",
        "msg": "Growing comes before dwindling."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "It produces some effects",
        "ok": true
       },
       {
        "t": "It stops completely",
        "msg": "It produces effects first."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "It gradually dwindles, then vanishes",
        "ok": true
       },
       {
        "t": "It stays forever",
        "msg": "The body ends."
       }
      ]
     }
    ],
    "end": "The body goes through six changes; the soul goes through none.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "start": "Clouds cover the sun, but there is still daylight.",
    "links": [
     {
      "opts": [
       {
        "t": "We know the sun is there by its sunshine",
        "ok": true
       },
       {
        "t": "We think the sun has vanished",
        "msg": "Daylight shows it is there."
       }
      ]
     },
     {
      "opts": [
       {
        "t": "So we know the soul is in the body by consciousness",
        "ok": true
       },
       {
        "t": "So we think souls can’t be known",
        "msg": "Consciousness is the sign."
       }
      ]
     }
    ],
    "end": "Consciousness is the symptom of the soul.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Soul’s un-birthday",
  "intro": "Celebrate what never changes. Choose one mission.",
  "options": [
   "Un-birthday card: make a card for your soul: “No birthday, no old age, always Kṛṣṇa’s.”",
   "Grandparent chat: ask an elder whether they feel old inside. Listen kindly.",
   "Sun clue: on a cloudy day, notice the daylight and remember the soul known by consciousness."
  ]
 },
 "puppy": {
  "focus": "ajaḥ",
  "focusMeans": "unborn",
  "link": "The soul has no birthday and no age. Today’s routine is a gift from that eternal you."
 },
 "blueprint": {
  "intro": "Map what changes and what doesn’t in BG 2.20.",
  "done": "🧩 Blueprint complete! You mapped the unborn, eternal soul.",
  "slots": [
   {
    "q": "For the soul there is",
    "a": "No birth and no death",
    "src": "Verse"
   },
   {
    "q": "The soul is",
    "a": "Unborn, eternal, primeval",
    "src": "Verse"
   },
   {
    "q": "The body goes through",
    "a": "Six changes",
    "src": "Purport"
   },
   {
    "q": "Why elders feel young inside",
    "a": "The soul does not age",
    "src": "Purport"
   },
   {
    "q": "Known by its symptom",
    "a": "Consciousness, like the sun’s light",
    "src": "Purport"
   }
  ],
  "extra": [
   "The soul has a birthday",
   "The soul grows old"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 2.20.",
 "anchors": {
  "c": "na jāyate mriyate vā kadācin, “the soul is never born and never dies”.",
  "a": "The purport’s six changes and sun behind the clouds: the chain.",
  "r": "ajo nityaḥ śāśvato ’yaṁ purāṇo, “unborn, eternal, ever-existing and primeval”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 2.20, Kṛṣṇa says that for the soul there is neither birth nor death at any time. He has not come into being, does not come into being, and will not come into being. He is unborn, eternal, ever-existing and primeval. He is not slain when the body is slain.",
   "In the purport, Śrīla Prabhupāda explains that the minute spiritual soul is not subject to the changes of the body and is called kūṭa-stha, steady. The body undergoes six kinds of transformation: birth from the mother’s womb, remaining for some time, growing, producing some effects, gradually dwindling, and at last vanishing into oblivion. The soul does not go through such changes; it is not born, and birth belongs to the body. The soul does not become old, so a so-called old man feels himself to be in the same spirit as in his childhood or youth. Quoting the Kaṭha Upaniṣad (1.2.18, 1.2.20), he explains that the soul can be known by its symptom, consciousness, just as we know the sun is in the sky by its sunshine even when clouds cover it, and that both the atomic soul and the Supersoul are situated in the heart.",
   "Approach for ages 8–11 (C-A-R): learners contrast the body’s six changes with the steady soul and use the purport’s sun-behind-clouds picture. The ending of the body is named as a natural change; personal discussions of death should be handled with care for each child.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
