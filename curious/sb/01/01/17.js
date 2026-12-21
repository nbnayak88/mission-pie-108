/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.17 · The God Who Is Never Idle
   Source: https://vedabase.io/en/library/sb/1/1/17/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/17",{
  title:"The God Who Is Never Idle",
  source:"https://vedabase.io/en/library/sb/1/1/17/",
  hook:"Some people imagine God just sits far away doing nothing. The sages in this verse say the opposite: His adventures are so magnificent that great sages sing about them, and the sages can’t wait to hear more.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī",
    place:"The holy forest of Naimiṣāraṇya",
    mood:"Excited, curious and respectful",
    scene:"The sages have explained why hearing about Kṛṣṇa is so purifying. Now they make a direct request: Kṛṣṇa’s acts are magnificent and gracious, and great souls like Nārada sing about them, so please, Sūta, tell us about the adventures He performs in His different incarnations."
  },
  facts:[
    {q:"Who sings about the Lord’s acts, according to the verse?",opts:["Great learned souls like Nārada","Only birds","Nobody"],a:0,
     fact:"parigītāni sūribhiḥ: the Lord’s acts are broadcast by great souls. The translation names Nārada.",src:"Verse"},
    {q:"How do the sages describe themselves when they ask Sūta to speak?",opts:["Eager and ready to receive with respect","Bored and tired","Too busy to listen"],a:0,
     fact:"śraddadhānānām means ready to receive with respect. The sages are eager listeners.",src:"Verse"},
    {q:"What does the purport say about the idea that God does nothing?",opts:["It is wrong; the Lord is never inactive","It is true","Nobody knows"],a:0,
     fact:"Śrīla Prabhupāda rejects the view of less intelligent people that God does nothing. His works are wonderful.",src:"Purport"},
    {q:"Why does the Lord appear in this world in different forms?",opts:["To show people the bliss of His spiritual kingdom and attract them back","To go on holiday","Because He gets bored"],a:0,
     fact:"The purport says He descends to reveal the eternal bliss of His realm to those who don’t know about it.",src:"Purport"},
    {q:"Who is the origin of all the incarnations?",opts:["Lord Kṛṣṇa","Lord Brahmā","The sages"],a:0,
     fact:"The purport ends by saying Lord Kṛṣṇa is the origin of all incarnations, the cause of all causes.",src:"Purport"}
  ],
  words:[
    {clue:"Incarnations",tiles:["ka","lāḥ"],extra:["mo","ri"],word:"kalāḥ",means:"incarnations"},
    {clue:"By the great souls",tiles:["sū","ri","bhiḥ"],extra:["ta","ne"],word:"sūribhiḥ",means:"by the great souls"},
    {clue:"Please speak",tiles:["brū","hi"],extra:["gā","so"],word:"brūhi",means:"please speak"}
  ],
  purport:{
    intro:"This purport is packed with ideas. Here are the main points for Curious Learners.",
    points:[
      "The Lord is never inactive. Both His material and spiritual creations are wonderful and full of variety.",
      "Many great teachers have described His works, including Nārada, Vyāsa, Vālmīki, Madhva, Śrī Caitanya and Bhaktivinoda Ṭhākura.",
      "The spiritual world is even greater than this world, because it is full of knowledge, bliss and eternity. This world is temporary, like a picture on a cinema screen.",
      "Kṛṣṇa comes in different forms to show people the happiness of His eternal home and to attract them back.",
      "Some people chase only their own enjoyment, and some reject everything; devotees serve Kṛṣṇa happily and get the highest benefit.",
      "Kṛṣṇa has unlimited incarnations, such as Rāma, Narasiṁha, Varāha and Vāmana, and He Himself is the origin of them all."
    ]
  },
  duel:{
    title:"Logic Duel: What Does the Lord Do?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You showed that the Lord is always active, and why He comes in many forms.",
    rounds:[
      {lvl:1,claim:"God just sits far away and never does anything.",verdict:false,
       why:[{t:"The purport says the Lord is never inactive, and His works are magnificent.",ok:true},{t:"He is too busy to notice anything.",msg:"The purport says something about His activity. What is it?"},{t:"Nobody has ever described His works.",msg:"The verse says great souls sing about them. Who?"}],
       explain:"Śrīla Prabhupāda says the idea of an inactive God comes from a poor understanding. His acts are udārāṇi: magnificent and generous.",src:"Purport"},
      {lvl:1,claim:"Great souls like Nārada sing about the Lord’s acts.",verdict:true,
       why:[{t:"parigītāni sūribhiḥ: His acts are broadcast by great souls, and the translation names Nārada.",ok:true},{t:"Because Nārada likes music in general.",msg:"What exactly does the verse say he sings about?"},{t:"Because there was no other way to send messages.",msg:"That isn’t the reason given. Look at parigītāni sūribhiḥ."}],
       explain:"The verse says the Lord’s acts are sung by great sages. Hearing them is hearing from authorities.",src:"Verse"},
      {lvl:2,claim:"This material world is the best place there is.",verdict:false,
       why:[{t:"The purport says the spiritual world surpasses it, because it is eternal and full of knowledge and bliss.",ok:true},{t:"Because this world is ugly.",msg:"The purport says this world has beauty too. What makes the spiritual world greater?"},{t:"Because there are no rules here.",msg:"That’s not the point. What three qualities does the spiritual world have?"}],
       explain:"This world is like a cinema picture of the real thing: interesting for a while, but temporary.",src:"Purport"},
      {lvl:2,claim:"Kṛṣṇa comes in different forms to attract people back to Him.",verdict:true,
       why:[{t:"The purport says He descends to reveal the bliss of His eternal kingdom to those unaware of it.",ok:true},{t:"Because He wants to win prizes.",msg:"The purport gives a kinder reason. What does He want people to see?"},{t:"Because He cannot stay in one place.",msg:"That’s not it. Why does the purport say He appears?"}],
       explain:"Every incarnation is an invitation: come and see how wonderful My home is.",src:"Purport"},
      {lvl:1,claim:"Kṛṣṇa is the origin of all the incarnations.",verdict:true,
       why:[{t:"The purport says Lord Kṛṣṇa is the origin of all incarnations and the cause of all causes.",ok:true},{t:"Because His name comes first in the alphabet.",msg:"It doesn’t! What does the purport actually say?"},{t:"Because He is the youngest.",msg:"Age isn’t mentioned. Find the purport’s last point."}],
       explain:"Rāma, Varāha, Vāmana and all the others come from Kṛṣṇa.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Avatāra explorer",
    intro:"The sages were eager to hear about the Lord’s adventures in His many forms. This week, be an avatāra explorer and discover some of those forms.",
    options:[
      "Avatāra cards: with a grown-up, read about three of the Lord’s forms (for example Rāma, Varāha and Vāmana) and make a card for each: a drawing, what He did, and one quality you like.",
      "Story swap: tell one avatāra story to a younger child or a friend, just as Nārada sings and Sūta tells.",
      "Eager-ear challenge: during a class or story time, listen so well that you can ask one good question at the end."
    ]
  },
  puppy:{
    focus:"śraddadhānānām",focusMeans:"ready to receive with respect",
    link:"The sages were eager and respectful listeners. Training your mind to be calm and attentive helps you hear Kṛṣṇa’s stories with your whole heart."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.17. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped who sings, who asks, what they ask for, and where all the forms come from.",
    slots:[
      {q:"How are the Lord’s acts described?",a:"Magnificent and gracious",src:"Verse"},
      {q:"Who sings about them?",a:"Great souls like Nārada",src:"Verse"},
      {q:"How are the sages listening?",a:"Eagerly, with respect",src:"Verse"},
      {q:"What do they ask Sūta to describe?",a:"The Lord’s adventures in His incarnations",src:"Verse"},
      {q:"Is the Lord ever inactive?",a:"Never",src:"Purport"},
      {q:"Why does He descend?",a:"To reveal the bliss of His kingdom",src:"Purport"},
      {q:"Who is the origin of all incarnations?",a:"Lord Kṛṣṇa",src:"Purport"}
    ],
    extra:["A list of Nārada’s favourite songs about the weather","The sages’ plan to leave the forest"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.17.",
  anchors:{
    c:"tasya karmāṇy udārāṇi parigītāni sūribhiḥ, “His magnificent acts, sung by great souls”, with the purport: the Lord is never inactive.",
    a:"līlayā dadhataḥ kalāḥ, with the purport: Kṛṣṇa comes in many forms to attract us, and is the origin of them all.",
    r:"śraddadhānānām, eager and respectful: the Field Mission explores the avatāras, and the Mind-Puppy routine trains attentive hearing."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.17 (paraphrased from Śrīla Prabhupāda’s translation): the sages say that the Lord’s transcendental acts are magnificent and gracious, and great learned sages like Nārada sing of them; so they ask Sūta to speak to them, who are eager to hear, about the adventures He performs in His various incarnations. Please read the exact translation on Vedabase.",
      "The purport explains that the Lord is never inactive; His works are wonderful; many authorities have described them; the spiritual realm surpasses the temporary material world, which is like a cinema reflection; He descends to reveal His kingdom’s bliss; devotees, unlike those who chase enjoyment or reject everything, gain the highest benefit; and Kṛṣṇa is the origin of all His unlimited incarnations, both qualitative (such as Brahmā, Rudra, Manu, Pṛthu and Vyāsa) and transcendental (such as Rāma, Narasiṁha, Varāha and Vāmana).",
      "Approach for ages 8–11 (C-A-R): we mention the purport’s groups of people (karmīs and jñānīs) only in simple terms and without labelling anyone. Lord Narasiṁha is named but His story is not told here; choose age-appropriate versions if children ask. Present this world as interesting but temporary, never as worthless.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
