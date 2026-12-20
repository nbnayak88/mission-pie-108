/* Curious Learners (NEP-B, ages 8–11) · BG 07.04 · The Eight-Element Lab
   Source: https://vedabase.io/en/library/bg/7/4/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/7/4",{
 "title": "The Eight-Element Lab",
 "source": "https://vedabase.io/en/library/bg/7/4/",
 "hook": "Scientists sort the world into elements. Kṛṣṇa gives His own list of eight, and three of them you can’t see in any lab!",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says earth, water, fire, air, ether, mind, intelligence and false ego together constitute His eight separated material energies."
 },
 "facts": [
  {
   "q": "What does bhūmiḥ mean?",
   "opts": [
    "Earth",
    "Sky",
    "Fire"
   ],
   "a": 0,
   "fact": "Kṛṣṇa begins the list with bhūmiḥ, earth.",
   "src": "Verse"
  },
  {
   "q": "What does aṣṭadhā mean?",
   "opts": [
    "Eightfold, in eight parts",
    "Twofold",
    "Tenfold"
   ],
   "a": 0,
   "fact": "Kṛṣṇa says His energy is aṣṭadhā, eightfold.",
   "src": "Verse"
  },
  {
   "q": "Which three elements does material science neglect, according to the purport?",
   "opts": [
    "Mind, intelligence and false ego",
    "Earth, water and fire",
    "Air, ether and earth"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda says material science neglects mind, intelligence and false ego.",
   "src": "Purport"
  },
  {
   "q": "What is false ego, according to the purport?",
   "opts": [
    "The sense of “I” and “mine” in matter",
    "A kind of water",
    "Humility"
   ],
   "a": 0,
   "fact": "The purport says false ego (“I” and “mine”) is the basis of material existence.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Earth",
   "tiles": [
    "bhū",
    "miḥ"
   ],
   "extra": [
    "aṣ",
    "ṭa"
   ],
   "word": "bhūmiḥ",
   "means": "earth"
  },
  {
   "clue": "Eightfold, in eight parts",
   "tiles": [
    "aṣ",
    "ṭa",
    "dhā"
   ],
   "extra": [
    "bhū",
    "miḥ"
   ],
   "word": "aṣṭadhā",
   "means": "eightfold, in eight parts"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "Material nature is the Lord’s energy, through the three puruṣa expansions (Sātvata-tantra), with Kṛṣṇa as original cause.",
   "The five gross elements relate to sound, touch, form, taste and smell.",
   "Material science neglects mind, intelligence and false ego.",
   "False ego (“I” and “mine”) is the basis of material existence; these eight give rise to the twenty-four elements."
  ]
 },
 "battle": {
  "type": "detective",
  "title": "Detective Case: Sort the Elements",
  "intro": "Sort each item into Kṛṣṇa’s eight.",
  "done": "🕵️ Cases solved! Your element lab is sorted.",
  "cases": [
   {
    "lvl": 1,
    "case": "A child holds a handful of soil.",
    "ask": "Which element?",
    "opts": [
     {
      "t": "Earth",
      "ok": true
     },
     {
      "t": "Water",
      "msg": "It is earth."
     },
     {
      "t": "Mind",
      "msg": "It is earth."
     }
    ],
    "clue": "Soil is earth.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "case": "A child thinks, “I want ice cream.”",
    "ask": "Which element?",
    "opts": [
     {
      "t": "Mind",
      "ok": true
     },
     {
      "t": "Earth",
      "msg": "Thinking and wanting is mind."
     },
     {
      "t": "Air",
      "msg": "It is mind."
     }
    ],
    "clue": "Wanting and thinking belong to the mind.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "case": "Someone says, “This body and this toy are me and mine.”",
    "ask": "Which element is working?",
    "opts": [
     {
      "t": "False ego",
      "ok": true
     },
     {
      "t": "Intelligence",
      "msg": "It is false ego."
     },
     {
      "t": "Water",
      "msg": "It is false ego."
     }
    ],
    "clue": "False ego says “I” and “mine” in matter.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Element lab",
  "intro": "Explore Kṛṣṇa’s eight. Choose one mission.",
  "options": [
   "Element chart: make a chart of the eight with a picture for each (fire as a picture only).",
   "Senses link: match earth with smell, water with taste, fire with form, air with touch, ether with sound.",
   "Invisible three: write how mind, intelligence and false ego show up in your day."
  ]
 },
 "puppy": {
  "focus": "aṣṭadhā",
  "focusMeans": "eightfold",
  "link": "Chanting is beyond all eight elements."
 },
 "blueprint": {
  "intro": "Map BG 7.4.",
  "done": "🧩 Blueprint complete! You mapped the eight-element lab.",
  "slots": [
   {
    "q": "Five gross elements",
    "a": "Earth, water, fire, air, ether",
    "src": "Verse"
   },
   {
    "q": "Three subtle elements",
    "a": "Mind, intelligence, false ego",
    "src": "Verse"
   },
   {
    "q": "They are Kṛṣṇa’s",
    "a": "Separated energies",
    "src": "Verse"
   },
   {
    "q": "Neglected by material science",
    "a": "Mind, intelligence, false ego",
    "src": "Purport"
   },
   {
    "q": "False ego is",
    "a": "“I” and “mine” in matter",
    "src": "Purport"
   }
  ],
  "extra": [
   "Elements have no source",
   "Mind is made of earth"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 7.4.",
 "anchors": {
  "c": "bhūmir āpo ’nalo vāyuḥ khaṁ mano buddhir eva ca, “earth, water, fire, air, ether, mind, intelligence”.",
  "a": "The purport on neglected elements and false ego: the detective cases.",
  "r": "ahaṅkāra itīyaṁ me bhinnā prakṛtir aṣṭadhā, “and false ego: these are My eightfold separated energy”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 7.4, Kṛṣṇa says: Earth, water, fire, air, ether, mind, intelligence and false ego, all together these eight constitute My separated material energies.",
   "In the purport, Śrīla Prabhupāda explains material nature as the Lord’s energy through the three puruṣa expansions (Sātvata-tantra), with Kṛṣṇa as original cause. The five gross elements relate to sound, touch, form, taste and smell. Material science neglects mind, intelligence and false ego; false ego (“I” and “mine”) is the basis of material existence. These eight give rise to the twenty-four elements of Sāṅkhya, all offshoots of Kṛṣṇa’s energy.",
   "Approach for ages 8–11 (C-A-R): learners treat the eight as Kṛṣṇa’s building blocks. Fire is mentioned only as something to look at with grown-ups.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
