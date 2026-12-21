/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.12 · The Protector of Devotees
   Source: https://vedabase.io/en/library/sb/1/1/12/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/12",{
  title:"The Protector of Devotees",
  source:"https://vedabase.io/en/library/sb/1/1/12/",
  hook:"Why would the richest, strongest, most beautiful person in existence choose to be born as a baby? The sages ask Sūta exactly that.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī",
    place:"The forest of Naimiṣāraṇya",
    mood:"Warm, eager and full of blessing",
    scene:"After asking for the essence of all scriptures, the sages turn to the heart of the matter: Kṛṣṇa Himself. They bless Sūta and say he knows why the Lord, protector of the devotees, appeared as the son of Vasudeva and Devakī."
  },
  facts:[
    {q:"What do the sages say to Sūta first in this verse?",opts:["bhadraṁ te, blessings to you","Hurry up!","Be quiet"],a:0,
     fact:"The verse begins sūta jānāsi bhadraṁ te: O Sūta, you know, blessings to you. The purport says this shows their eagerness to hear.",src:"Verse and purport"},
    {q:"What does Bhagavān mean, according to the purport?",opts:["The Lord who is full in wealth, strength, fame, beauty, knowledge and renunciation","A very rich king","Any powerful person"],a:0,
     fact:"Śrīla Prabhupāda explains that Bhagavān is the all-powerful Lord who has all six opulences in full.",src:"Purport"},
    {q:"Whom is the Lord called the protector of?",opts:["The sātvatas, His pure devotees","Only kings","Only warriors"],a:0,
     fact:"sātvatāṁ patiḥ: the protector of the pure devotees, those who serve the Absolute Truth.",src:"Verse and purport"},
    {q:"Who were Kṛṣṇa’s parents when He appeared?",opts:["Devakī and Vasudeva","Kuntī and Pāṇḍu","Yaśodā and Nanda only"],a:0,
     fact:"devakyāṁ vasudevasya jātaḥ: He was born of Devakī as the son of Vasudeva.",src:"Verse"},
    {q:"Is the Lord partial to some people?",opts:["He is impartial to all but especially inclined to His devotees","He ignores everyone","He only cares about the rich"],a:0,
     fact:"The purport says the Lord is impartial to everyone, yet especially inclined toward His devotees.",src:"Purport"}
  ],
  words:[
    {clue:"The Supreme Lord, full in all opulences",tiles:["bha","ga","vān"],extra:["ri","to"],word:"bhagavān",means:"the Supreme Personality of Godhead"},
    {clue:"Of the pure devotees",tiles:["sāt","va","tāṁ"],extra:["mu","ke"],word:"sātvatāṁ",means:"of the pure devotees"},
    {clue:"The protector",tiles:["pa","tiḥ"],extra:["no","ru"],word:"patiḥ",means:"the protector"}
  ],
  purport:{
    intro:"Here are the main points of the purport for Curious Learners.",
    points:[
      "Bhagavān means the all-powerful Lord who has every opulence in full: wealth, strength, fame, beauty, knowledge and renunciation.",
      "He is the protector of His pure devotees.",
      "He is fair to everyone, but He is especially inclined toward those who serve Him.",
      "Sat means the Absolute Truth, and those who serve it are called sātvatas.",
      "The sages’ blessing, bhadraṁ te, shows how eager they are to hear about the Absolute Truth.",
      "The Lord who appeared is Śrī Kṛṣṇa, born of Devakī, wife of Vasudeva; Vasudeva represents the pure, transcendental position where the Lord appears."
    ]
  },
  duel:{
    title:"Logic Duel: Who Appeared, and Why?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You traced who the Lord is, whom He protects and where He appeared.",
    rounds:[
      {lvl:1,claim:"The sages speak rudely to Sūta in this verse.",verdict:false,
       why:[{t:"They bless him, saying bhadraṁ te, blessings to you.",ok:true},{t:"They order him to speak.",msg:"Look at the first line. What do they wish him?"},{t:"They ignore him.",msg:"They address him by name. With what words?"}],
       explain:"The purport says their blessing shows how eager they are to learn the Absolute Truth from him.",src:"Verse and purport"},
      {lvl:1,claim:"Bhagavān means someone who has only a little power.",verdict:false,
       why:[{t:"The purport says Bhagavān has all opulences in full.",ok:true},{t:"It means a kind servant.",msg:"Check the purport’s list of opulences."},{t:"It means a teacher.",msg:"Bhagavān is a name of the Lord. What does He possess?"}],
       explain:"Wealth, strength, fame, beauty, knowledge and renunciation: Bhagavān has all six without limit.",src:"Purport"},
      {lvl:2,claim:"The Lord is impartial, yet He is especially inclined to His devotees.",verdict:true,
       why:[{t:"The purport says He is impartial to all but especially inclined to those who serve Him.",ok:true},{t:"Because He dislikes everyone else.",msg:"The purport says He is impartial. How can both be true?"},{t:"Because devotees pay Him.",msg:"It isn’t a payment. What do devotees do?"}],
       explain:"Like the sun shining on all, He is fair to everyone, while those who turn toward Him in service experience His special care.",src:"Purport"},
      {lvl:2,claim:"The sātvatas are those who serve the Absolute Truth.",verdict:true,
       why:[{t:"The purport says sat means the Absolute Truth and its servants are called sātvatas.",ok:true},{t:"Sātvatas are a family of kings.",msg:"The purport explains the word from sat. What does sat mean?"},{t:"Sātvatas are sages who never serve.",msg:"Check what the purport says they do."}],
       explain:"The Lord is sātvatāṁ patiḥ, the protector of those who serve the Truth.",src:"Purport"},
      {lvl:1,claim:"Kṛṣṇa appeared as the son of Vasudeva, born of Devakī.",verdict:true,
       why:[{t:"The verse says devakyāṁ vasudevasya jātaḥ.",ok:true},{t:"He appeared as the son of Arjuna.",msg:"Look at the parents named in the verse."},{t:"He was never born.",msg:"The verse uses jātaḥ, took birth. In whose family?"}],
       explain:"The purport identifies Him as Śrī Kṛṣṇa, born of Devakī, the wife of Vasudeva.",src:"Verse and purport"}
    ]
  },
  mission:{
    title:"Field Mission: Bless and protect",
    intro:"The sages blessed Sūta, and the verse calls Kṛṣṇa the protector of His devotees. This week, practise giving blessings and looking after others.",
    options:[
      "Blessing words: each morning say “bhadraṁ te, blessings to you” or a kind wish to a different family member.",
      "Look-after list: find one person who needs looking after this week, such as a younger child or a new student, and help them each day.",
      "Six opulences chart: draw six boxes for Kṛṣṇa’s opulences and write or draw one example of each from stories you know."
    ]
  },
  puppy:{
    focus:"bhadraṁ te",focusMeans:"blessings to you",
    link:"The sages begin with bhadraṁ te, blessings to you. A calm mind finds it easy to wish others well instead of rushing ahead."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.12. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped the blessing, the Lord, His devotees and His appearance.",
    slots:[
      {q:"Whom do the sages address?",a:"Sūta Gosvāmī",src:"Verse"},
      {q:"What do they wish him?",a:"Blessings (bhadraṁ te)",src:"Verse"},
      {q:"Who is Bhagavān?",a:"The Lord full in all opulences",src:"Purport"},
      {q:"Whose protector is He?",a:"The pure devotees (sātvatas)",src:"Verse"},
      {q:"What does sat mean?",a:"The Absolute Truth",src:"Purport"},
      {q:"In whose womb did He appear?",a:"Devakī’s",src:"Verse"},
      {q:"As whose son?",a:"Vasudeva’s",src:"Verse"}
    ],
    extra:["A flying chariot race","The sages’ lunch menu"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.12.",
  anchors:{
    c:"bhagavān sātvatāṁ patiḥ: the Lord of all opulences is the protector of His devotees.",
    a:"devakyāṁ vasudevasya jātaḥ and the purport: He is impartial yet especially inclined to those who serve Him, and appeared as Vasudeva’s son.",
    r:"bhadraṁ te, blessings to you: the Field Mission practises blessing and looking after others, and the Mind-Puppy routine trains the calm that kindness needs."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.12 (paraphrased from Śrīla Prabhupāda’s translation): the sages bless Sūta Gosvāmī and say he knows for what purpose the Personality of Godhead, protector of the pure devotees, appeared in the womb of Devakī as the son of Vasudeva. Please read the exact translation on Vedabase.",
      "We have used all the purport’s points: Bhagavān as full in six opulences, the Lord as protector of His devotees, impartial yet especially inclined to them, sat and the sātvatas, the meaning of bhadraṁ te, and the identification of Śrī Kṛṣṇa as Devakī’s son, with Vasudeva representing the transcendental position.",
      "Approach for ages 8–11 (C-A-R): the verse asks about the purpose of Kṛṣṇa’s appearance. The Bhāgavatam’s later account of His birth in Kaṁsa’s prison and His protecting devotees from demons is not in this verse, so we do not discuss it here. When explaining His “special inclination” to devotees, stress that He is fair and loving to everyone.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
