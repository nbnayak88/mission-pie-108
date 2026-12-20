/* Curious Learners (NEP-B, ages 8–11) · BG 08.21 · Tour of Goloka Vṛndāvana
   Source: https://vedabase.io/en/library/bg/8/21/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/8/21",{
 "title": "Tour of Goloka Vṛndāvana",
 "source": "https://vedabase.io/en/library/bg/8/21/",
 "hook": "Imagine a place with wish-fulfilling trees, touchstone palaces and countless cows, where Kṛṣṇa plays His flute. That is His supreme abode!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Delighted",
  "scene": "Kṛṣṇa says that which the Vedāntists call unmanifest and infallible, the supreme destination from which one never returns, is His supreme abode."
 },
 "facts": [
  {
   "q": "What does dhāma mean?",
   "opts": [
    "Home",
    "School",
    "Market"
   ],
   "a": 0,
   "fact": "Kṛṣṇa speaks of His paramaṁ dhāma, supreme home.",
   "src": "Verse"
  },
  {
   "q": "What does paramam mean?",
   "opts": [
    "The very best, highest",
    "Ordinary",
    "Lowest"
   ],
   "a": 0,
   "fact": "Kṛṣṇa calls it paramam, supreme.",
   "src": "Verse"
  },
  {
   "q": "What are the palaces made of, according to the Brahma-saṁhitā quoted in the purport?",
   "opts": [
    "Touchstone (cintāmaṇi)",
    "Mud",
    "Glass"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda quotes the Brahma-saṁhitā on cintāmaṇi-dhāma.",
   "src": "Purport"
  },
  {
   "q": "What kind of cows live there?",
   "opts": [
    "Surabhi cows",
    "No cows",
    "Ordinary cows only"
   ],
   "a": 0,
   "fact": "The purport describes surabhi cows.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Home",
   "tiles": [
    "dhā",
    "ma"
   ],
   "extra": [
    "pa",
    "ra"
   ],
   "word": "dhāma",
   "means": "home"
  },
  {
   "clue": "The very best, highest",
   "tiles": [
    "pa",
    "ra",
    "mam"
   ],
   "extra": [
    "dhā",
    "ma"
   ],
   "word": "paramam",
   "means": "the very best, highest"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "The Brahma-saṁhitā describes Goloka Vṛndāvana as cintāmaṇi-dhāma: touchstone palaces, desire trees and surabhi cows.",
   "Govinda is served there by goddesses of fortune, with His flute, lotus eyes, cloud-blue complexion and peacock feather.",
   "Kṛṣṇa and His abode are nondifferent (Kaṭha Upaniṣad is cited).",
   "Vṛndāvana in India is a replica of that abode."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Tour Guide",
  "intro": "Be the tour guide of Goloka.",
  "done": "🕵️ Cases solved! Tour of Goloka complete.",
  "cases": [
   {
    "lvl": 1,
    "case": "A visitor asks, “What are the palaces made of?”",
    "ask": "What do you answer?",
    "opts": [
     {
      "t": "Cintāmaṇi, touchstone",
      "ok": true
     },
     {
      "t": "Bricks",
      "msg": "Touchstone."
     },
     {
      "t": "Ice",
      "msg": "Touchstone."
     }
    ],
    "clue": "Goloka has touchstone palaces.",
    "src": "Purport"
   },
   {
    "lvl": 1,
    "case": "A visitor asks, “What is Kṛṣṇa holding?”",
    "ask": "What do you answer?",
    "opts": [
     {
      "t": "His flute",
      "ok": true
     },
     {
      "t": "A sword",
      "msg": "His flute."
     },
     {
      "t": "A phone",
      "msg": "His flute."
     }
    ],
    "clue": "Kṛṣṇa plays His flute in Goloka.",
    "src": "Purport"
   },
   {
    "lvl": 2,
    "case": "Is there a replica of Goloka on earth?",
    "ask": "According to the purport?",
    "opts": [
     {
      "t": "Yes, Vṛndāvana in India",
      "ok": true
     },
     {
      "t": "No",
      "msg": "Vṛndāvana in India."
     },
     {
      "t": "On the moon",
      "msg": "Vṛndāvana in India."
     }
    ],
    "clue": "Vṛndāvana in India reflects Goloka.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Goloka tour",
  "intro": "Picture Kṛṣṇa’s home. Choose one mission.",
  "options": [
   "Goloka map: draw palaces, desire trees, surabhi cows and Kṛṣṇa with His flute.",
   "Brochure: make a travel brochure for Goloka Vṛndāvana.",
   "Vṛndāvana find: find Vṛndāvana on a map of India."
  ]
 },
 "puppy": {
  "focus": "dhāma",
  "focusMeans": "home",
  "link": "The name brings Goloka near."
 },
 "blueprint": {
  "intro": "Map BG 8.21.",
  "done": "🧩 Blueprint complete! You toured Goloka Vṛndāvana.",
  "slots": [
   {
    "q": "Kṛṣṇa’s supreme abode is",
    "a": "The supreme destination",
    "src": "Verse"
   },
   {
    "q": "From there one",
    "a": "Never returns",
    "src": "Verse"
   },
   {
    "q": "Palaces of",
    "a": "Touchstone",
    "src": "Purport"
   },
   {
    "q": "Cows in Goloka",
    "a": "Surabhi cows",
    "src": "Purport"
   },
   {
    "q": "Replica on earth",
    "a": "Vṛndāvana in India",
    "src": "Purport"
   }
  ],
  "extra": [
   "Goloka is made of mud",
   "Kṛṣṇa holds a sword there"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 8.21.",
 "anchors": {
  "c": "avyakto ’kṣara ity uktas tam āhuḥ paramāṁ gatim, “called unmanifest and infallible, the supreme destination”.",
  "a": "The Brahma-saṁhitā in the purport: the detective cases.",
  "r": "yaṁ prāpya na nivartante tad dhāma paramaṁ mama, “reaching it, one never returns: that is My supreme abode”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 8.21, Kṛṣṇa says: That which the Vedāntists describe as unmanifest and infallible, that which is known as the supreme destination, that place from which, having attained it, one never returns, that is My supreme abode.",
   "In the purport, Śrīla Prabhupāda quotes the Brahma-saṁhitā on cintāmaṇi-dhāma, Goloka Vṛndāvana: touchstone palaces, desire trees, surabhi cows, Govinda served by goddesses of fortune, with flute, lotus eyes, cloud complexion and peacock feather. He cites the Kaṭha Upaniṣad, says Kṛṣṇa and His abode are nondifferent, and notes that Vṛndāvana in India is a replica.",
   "Approach for ages 8–11 (C-A-R): learners focus on the joyful picture of Goloka. The purport’s comparison of Kṛṣṇa’s beauty to Cupids is left for older learners.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
