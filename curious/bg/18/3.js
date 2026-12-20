/* Curious Learners (NEP-B, ages 8–11) · BG 18.03 · The Debate Club
   Source: https://vedabase.io/en/library/bg/18/3/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/18/3",{
 "title": "The Debate Club",
 "source": "https://vedabase.io/en/library/bg/18/3/",
 "hook": "In a debate, two teams argue different sides. Kṛṣṇa says the sages had a debate: should all work be given up, or should some be kept?",
 "briefing": {
  "speaker": "Kṛṣṇa",
  "listener": "Arjuna",
  "place": "Arjuna’s chariot",
  "mood": "Teaching",
  "scene": "Kṛṣṇa says: some learned men say all fruitive work should be given up as faulty, but other sages say acts of sacrifice, charity and penance should never be abandoned."
 },
 "facts": [
  {
   "q": "What does dāna mean?",
   "opts": [
    "Giving, sharing",
    "Taking",
    "Sleeping"
   ],
   "a": 0,
   "fact": "The sages say dāna should not be given up.",
   "src": "Verse"
  },
  {
   "q": "What does tapaḥ mean?",
   "opts": [
    "Practising self-control",
    "Being lazy",
    "Shouting"
   ],
   "a": 0,
   "fact": "The sages say tapaḥ should not be given up.",
   "src": "Verse"
  },
  {
   "q": "What does the purport say about Vedic literature?",
   "opts": [
    "It has many disputed activities",
    "It has no debates",
    "It is all the same"
   ],
   "a": 0,
   "fact": "Śrīla Prabhupāda notes many disputed activities.",
   "src": "Purport"
  },
  {
   "q": "Who gives the final answer?",
   "opts": [
    "Kṛṣṇa, in the next verse",
    "Nobody",
    "The loudest person"
   ],
   "a": 0,
   "fact": "Kṛṣṇa gives His judgment next.",
   "src": "Purport"
  }
 ],
 "words": [
  {
   "clue": "Giving, sharing",
   "tiles": [
    "dā",
    "na"
   ],
   "extra": [
    "ta",
    "paḥ"
   ],
   "word": "dāna",
   "means": "giving, sharing"
  },
  {
   "clue": "Practising self-control",
   "tiles": [
    "ta",
    "paḥ"
   ],
   "extra": [
    "dā",
    "na"
   ],
   "word": "tapaḥ",
   "means": "practising self-control"
  }
 ],
 "purport": {
  "intro": "Here is what Śrīla Prabhupāda explains about this verse, step by step.",
  "points": [
   "There are many disputed activities in Vedic literature.",
   "Some sages say give up all fruitive work.",
   "Others say keep sacrifice, charity and penance.",
   "Kṛṣṇa will give the final answer."
  ]
 },
 "battle": {
  "type": "duel",
  "title": "Logic Duel: Which Team?",
  "intro": "True or false? At Level 2, use the purport.",
  "done": "🧠 Duel complete! Wait for Kṛṣṇa’s final word.",
  "rounds": [
   {
    "lvl": 1,
    "claim": "All the sages agreed.",
    "verdict": false,
    "why": [
     {
      "t": "They had different opinions.",
      "ok": true
     },
     {
      "t": "Yes, all agreed.",
      "msg": "They differed."
     },
     {
      "t": "There were no sages.",
      "msg": "They differed."
     }
    ],
    "explain": "Even sages debate.",
    "src": "Verse"
   },
   {
    "lvl": 1,
    "claim": "Some sages said sharing and self-control should never be given up.",
    "verdict": true,
    "why": [
     {
      "t": "Kṛṣṇa says so.",
      "ok": true
     },
     {
      "t": "None said that.",
      "msg": "Some did."
     },
     {
      "t": "They said give up sharing.",
      "msg": "Keep sharing."
     }
    ],
    "explain": "Keep the good things.",
    "src": "Verse"
   },
   {
    "lvl": 2,
    "claim": "Kṛṣṇa’s judgment settles the debate.",
    "verdict": true,
    "why": [
     {
      "t": "The purport says His judgment is final.",
      "ok": true
     },
     {
      "t": "The debate never ends.",
      "msg": "Kṛṣṇa settles it."
     },
     {
      "t": "Votes settle it.",
      "msg": "Kṛṣṇa settles it."
     }
    ],
    "explain": "Kṛṣṇa’s word is final.",
    "src": "Purport"
   }
  ]
 },
 "mission": {
  "title": "Field Mission: Debate club",
  "intro": "Debate kindly. Choose one mission.",
  "options": [
   "Kind debate: with a family member, take two sides of a question and listen respectfully.",
   "Keep list: list three good practices you’ll keep (sharing, chanting, helping).",
   "Team art: draw two teams of sages and Kṛṣṇa as the final judge."
  ]
 },
 "puppy": {
  "focus": "tapaḥ",
  "focusMeans": "self-control",
  "link": "Chanting is gentle self-control."
 },
 "blueprint": {
  "intro": "Map BG 18.3.",
  "done": "🧩 Blueprint complete! You mapped the debate club.",
  "slots": [
   {
    "q": "Some say",
    "a": "Give up all fruitive work",
    "src": "Verse"
   },
   {
    "q": "Others say",
    "a": "Never give up sacrifice",
    "src": "Verse"
   },
   {
    "q": "Also keep",
    "a": "Charity and penance",
    "src": "Verse"
   },
   {
    "q": "Vedic literature has",
    "a": "Disputed activities",
    "src": "Purport"
   },
   {
    "q": "The final answer comes from",
    "a": "Kṛṣṇa",
    "src": "Purport"
   }
  ],
  "extra": [
   "All sages agreed",
   "Give up sharing"
  ]
 },
 "badge": "Lesson explored! You collected the facts, built the words, solved the Logic Battle and mapped BG 18.3.",
 "anchors": {
  "c": "tyājyaṁ doṣa-vad ity eke karma prāhur manīṣiṇaḥ, “some wise people say work should be given up as faulty”.",
  "a": "The purport on disputed activities: the duel.",
  "r": "yajña-dāna-tapaḥ-karma na tyājyam iti cāpare, “others say sacrifice, charity and penance should not be given up”: the blueprint."
 },
 "note": {
  "paras": [
   "In Bhagavad-gītā 18.3, Krishna says: Some learned men declare that all kinds of fruitive activities should be given up as faulty, yet other sages maintain that acts of sacrifice, charity and penance should never be abandoned.",
   "In the purport, Śrīla Prabhupāda notes that there are many disputed activities in Vedic literature. He discusses the example of animal sacrifice in certain Vedic rituals, which some consider faulty and others accept within scripture, and explains Kṛṣṇa will clarify these opinions in the following verses. This example is for adults only and is not shared with children.",
   "Approach for ages 8–11 (C-A-R): the purport discusses animal sacrifice in certain Vedic rituals; that discussion is for grown-ups. Learners focus on keeping offering, sharing and gentle practice.",
   "The missions, examples, cases and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
  ]
 }
});
