/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.07 · The Teacher Who Knew Them All
   Source: https://vedabase.io/en/library/sb/1/1/7/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/7",{
  title:"The Teacher Who Knew Them All",
  source:"https://vedabase.io/en/library/sb/1/1/7/",
  hook:"If you wanted to understand a famous book, whom would you ask: a random reader, or the author himself? The seventh verse of the Bhāgavatam explains why the Bhāgavatam is the author’s own explanation.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī",
    place:"Naimiṣāraṇya, during the great sacrifice",
    mood:"Admiring and trusting",
    scene:"The sages are still describing Sūta’s qualifications before they ask their questions. Now they call him the eldest and wisest Vedāntist, who knows Vyāsadeva’s teachings and also the teachings of the other sages, both about this world and about the spiritual truth."
  },
  facts:[
    {q:"What do the sages call Sūta in this verse?",opts:["The best among those who know the Vedas","A new student","A king"],a:0,
     fact:"“veda-vidāṁ śreṣṭhaḥ”: the seniormost among the Vedic scholars.",src:"Verse"},
    {q:"Whose knowledge does Sūta know?",opts:["Vyāsadeva’s, and the other sages’","Only his own ideas","Nobody’s"],a:0,
     fact:"“bhagavān bādarāyaṇaḥ anye ca munayaḥ”: Vyāsadeva and the other sages.",src:"Verse"},
    {q:"What does parāvara-vidaḥ mean?",opts:["Knowing both higher and lower knowledge","Knowing only cooking","Knowing nothing"],a:0,
     fact:"“parāvara-vidaḥ”: versed in both physical and metaphysical knowledge.",src:"Verse"},
    {q:"Why is the Bhāgavatam called the natural commentary on the Vedānta-sūtra?",opts:["Because the same author, Vyāsadeva, wrote both","Because it is the shortest book","Because a king ordered it"],a:0,
     fact:"Śrīla Prabhupāda says the Bhāgavatam is the natural commentary because Vyāsadeva wrote both works.",src:"Purport"},
    {q:"Why is Vyāsadeva called Bhagavān in this verse?",opts:["He is an empowered incarnation of the Lord","He was a rich man","He was the eldest sage"],a:0,
     fact:"The purport explains that Vyāsadeva is called the Personality of Godhead because he is an authorized, empowered incarnation.",src:"Purport"}
  ],
  words:[
    {clue:"Knowers of the Vedas",tiles:["ve","da","vi","dām"],extra:["ko","ri"],word:"veda-vidām",means:"of those who know the Vedas"},
    {clue:"The best, foremost",tiles:["śre","ṣṭhaḥ"],extra:["ma","lu"],word:"śreṣṭhaḥ",means:"the best, the seniormost"},
    {clue:"Thoughtful sages",tiles:["mu","na","yaḥ"],extra:["te","ka"],word:"munayaḥ",means:"the sages"}
  ],
  purport:{
    intro:"This purport explains why the Bhāgavatam has a special place among all books. Here are the main points for Curious Learners.",
    points:[
      "Vyāsadeva wrote the Vedānta-sūtra, and he also wrote the Bhāgavatam to explain it. That is why the Bhāgavatam is its natural commentary.",
      "The Bhāgavatam is the essence of all the Vedic books.",
      "Other sages wrote their own systems of philosophy. The purport names six of them: Gautama, Kaṇāda, Kapila, Patañjali, Jaimini and Aṣṭāvakra.",
      "The Vedānta-sūtra explains fully about God, while the other systems say very little about the cause of all causes.",
      "A teacher on the vyāsāsana must know all these systems well, so he can explain clearly why the Bhāgavatam’s view is right. Sūta was such a teacher.",
      "Vyāsadeva is called Bhagavān because he is an empowered incarnation of the Lord."
    ]
  },
  duel:{
    title:"Logic Duel: Who Explains It Best?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You know why Sūta was trusted and why the Bhāgavatam is the author’s own explanation.",
    rounds:[
      {lvl:1,claim:"Sūta only knew Vyāsadeva’s teachings and nothing else.",verdict:false,
       why:[{t:"The verse says he also knew the other sages (anye ca munayaḥ), who knew both kinds of knowledge.",ok:true},{t:"He never studied other teachers.",msg:"Find the words anye ca munayaḥ. What do they say?"},{t:"He only knew stories.",msg:"The verse says parāvara-vidaḥ. What does that mean?"}],
       explain:"Sūta knew Vyāsadeva’s teachings and the other philosophical systems too.",src:"Verse"},
      {lvl:1,claim:"The Bhāgavatam and the Vedānta-sūtra were written by the same author.",verdict:true,
       why:[{t:"The purport says Vyāsadeva wrote both, so the Bhāgavatam is the natural commentary.",ok:true},{t:"They were written by enemies.",msg:"The purport names one author. Who?"},{t:"Nobody knows who wrote them.",msg:"The verse names bādarāyaṇaḥ. Who is that?"}],
       explain:"When the author explains his own work, it’s the most reliable explanation.",src:"Purport"},
      {lvl:2,claim:"All philosophies explain the cause of all causes equally well.",verdict:false,
       why:[{t:"The purport says the Vedānta-sūtra explains theism completely, while the other systems say almost nothing about the ultimate cause.",ok:true},{t:"Every book says the same thing.",msg:"The purport compares the systems. What does it say?"},{t:"No philosophy talks about causes.",msg:"The Vedānta-sūtra does! What does it explain?"}],
       explain:"The purport sets the Vedānta and the Bhāgavatam apart because they explain the ultimate cause, Kṛṣṇa.",src:"Purport"},
      {lvl:2,claim:"Anyone can sit on the vyāsāsana without studying other philosophies.",verdict:false,
       why:[{t:"The purport says one must master all systems of philosophy first, to explain the Bhāgavatam’s view against them.",ok:true},{t:"Studying other views is a waste.",msg:"Why does the purport say the teacher must know them?"},{t:"Only the youngest person may sit there.",msg:"The verse calls Sūta the seniormost. What does the purport require?"}],
       explain:"Knowing other views well lets a teacher explain the truth clearly and kindly.",src:"Purport"},
      {lvl:1,claim:"Vyāsadeva is called Bhagavān because he is an empowered incarnation.",verdict:true,
       why:[{t:"The purport says he is called the Personality of Godhead as an authorized, empowered incarnation.",ok:true},{t:"Because he was very old.",msg:"The purport gives a different reason. What is it?"},{t:"It’s a mistake.",msg:"The purport explains the word. Look again."}],
       explain:"Vyāsadeva was specially empowered by the Lord to give the Vedic knowledge.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Ask the Author",
    intro:"The Bhāgavatam is the author’s own explanation of his Vedānta-sūtra. This week, notice how the best explanations come from those who really know.",
    options:[
      "Maker’s guide: find something at home with instructions from its maker, and follow them to use or fix it properly.",
      "Two kinds of knowing: each day, write one thing you learned about the world and one thing you learned about Kṛṣṇa.",
      "Ask an expert: ask a grown-up who is expert at something (cooking, music, maths) to explain it to you, and notice how clear it is."
    ]
  },
  puppy:{
    focus:"viduḥ",focusMeans:"they know",
    link:"The sages say Sūta and the great munis viduḥ, they know. Real knowing starts with a calm, attentive mind that can take in what teachers say."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.7. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped who speaks, what Sūta knows and why the Bhāgavatam is special.",
    slots:[
      {q:"Who is speaking?",a:"The sages of Naimiṣāraṇya",src:"Verse"},
      {q:"Whom do they address?",a:"Sūta Gosvāmī",src:"Verse"},
      {q:"What do they call him?",a:"The best of the Vedic scholars",src:"Verse"},
      {q:"Whose knowledge does he know?",a:"Vyāsadeva’s and the other sages’",src:"Verse"},
      {q:"What two kinds of knowledge?",a:"Higher (spiritual) and lower (material)",src:"Verse"},
      {q:"What is the Bhāgavatam to the Vedānta-sūtra?",a:"Its natural commentary by the same author",src:"Purport"},
      {q:"Why is Vyāsadeva called Bhagavān?",a:"He is an empowered incarnation",src:"Purport"}
    ],
    extra:["A spelling bee trophy","A shop receipt"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.7.",
  anchors:{
    c:"veda-vidāṁ śreṣṭhaḥ: Sūta as the best of the Vedic scholars, with the purport on mastering all systems for the vyāsāsana.",
    a:"bhagavān bādarāyaṇaḥ: the Bhāgavatam as Vyāsadeva’s own natural commentary on his Vedānta-sūtra.",
    r:"parāvara-vidaḥ … viduḥ: the Field Mission practises both kinds of knowing, and the Mind-Puppy routine trains the attentive mind that learning needs."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.7 (paraphrased from Śrīla Prabhupāda’s translation): The sages continue: Being the eldest learned Vedāntist, O Sūta Gosvāmī, you are acquainted with the knowledge of Vyāsadeva, who is the incarnation of Godhead, and you also know the other sages who are fully versed in all kinds of physical and metaphysical knowledge. Please read the exact translation on Vedabase.",
      "We have used the purport’s points on the Bhāgavatam as the natural commentary on the Vedānta-sūtra, the essence of Vedic literature, the six philosophical systems, the Vedānta’s complete theism, the vyāsāsana requiring mastery of all systems, Sūta’s qualification, and Vyāsadeva as an empowered incarnation.",
      "Approach for ages 8–11 (C-A-R): this purport has no difficult content. We name the six philosophers only as a list; their ideas are for older readers. Present ‘defending the Bhāgavatam’ as explaining clearly and kindly, never as winning arguments against people of other faiths.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
