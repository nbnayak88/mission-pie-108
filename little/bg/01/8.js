/* Little Explorers · BG 01.08 · One Big Family Tree
   Source: https://vedabase.io/en/library/bg/1/8/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/1/8",{
  title:"One Big Family Tree",
  source:"https://vedabase.io/en/library/bg/1/8/",
  who:"Duryodhana names the great heroes on his own side: his teacher Droṇācārya, Grandfather Bhīṣma, Karṇa, Kṛpa, Aśvatthāmā, Vikarṇa and Bhūriśravā.",
  teaches:"Śrīla Prabhupāda explains how these heroes were related: sons, brothers and in-laws. Even across the two sides, they were one connected family. We can remember how we are connected and treat family kindly.",
  eee:["🥰 Emotion · Belonging","🌳 Exaggeration · One giant tree across the whole field","🙆 Embodiment · Standing like a tree with wide branches"],
  prabhupada:"Śrīla Prabhupāda explains how these heroes were connected. Vikarṇa was Duryodhana’s brother, Aśvatthāmā was Droṇācārya’s son, and Bhūriśravā was the son of the king of the Bāhlīkas. Karṇa was Arjuna’s half-brother, and Kṛpācārya’s twin sister was Droṇācārya’s wife. All of them were very great heroes.",
  core:{
    title:"🌳 One big family tree",
    line:"We’re all connected, like branches on one tree!",
    story:[
      "Duryodhana proudly named the heroes on his own side: Grandfather Bhīṣma, Karṇa, Kṛpa, Aśvatthāmā, Vikarṇa, Bhūriśravā, and his teacher Droṇa too.",
      "Śrīla Prabhupāda tells us how they were related. Aśvatthāmā was teacher Droṇa’s son. Vikarṇa was Duryodhana’s brother. Even Karṇa, on Duryodhana’s side, was Arjuna’s half-brother! It was like one giant tree with branches spreading over both sides of the field."
    ],
    tryIt:"Stand like a tree: your feet are roots and your arms are branches. Spread your branches wide and say, “We’re all connected!”",
    eee:"Emotion: belonging. Exaggeration: one giant tree across the whole field. Embodiment: standing like a tree with wide branches.",
    anchor:"Verse connection: bhavān bhīṣmaś ca karṇaś ca … aśvatthāmā vikarṇaś ca — the heroes named in this verse; the purport explains their family ties. The giant tree is our pretend picture."
  },
  fix:{
    title:"🎈 My cousin was on the other team!",
    talk:[
      ["Child","At the party game, my cousin was on the other team, and they beat us!"],
      ["Grown-up","That’s disappointing. And it feels a bit strange to be on a different team from family."],
      ["Child","I don’t want to play with my cousin anymore."],
      ["Grown-up","In the Gita, people on both sides were family too: brothers, half-brothers and a teacher’s son. Games end, but family stays family."],
      ["Child","So what do I do?"],
      ["Grown-up","Let’s give your cousin a high five and say, “Good game!” Next time you might be on the same team."]
    ],
    tryIt:"After a game, say “Good game!” to everyone, whichever team they were on.",
    anchor:"Verse connection: the heroes of this verse, and the family links in the purport, like Karṇa being Arjuna’s half-brother. The party game is our everyday example."
  },
  game:{
    type:"match",
    title:"🌳 The Family Tree Match",
    walk:"Walk around your home with a grown-up and find something that belongs to each family member: Grandma’s glasses, Dad’s shoes, your sister’s ball. Say who it belongs to and how they are your family.",
    seated:"Name three people in your family and how each one is related to you.",
    play:"Match each person to how they are related. Ages 6–8 also match three heroes from this verse to their family links. Then answer one last question.",
    board:"My Family Tree",
    leftTitle:"Person",
    rightTitle:"How they are related",
    pairs:[
      {a:{emoji:"👵",label:"Grandma"},b:{emoji:"🌳",label:"Your parent’s mother"},msg:"Yes! Grandma is your mum’s or dad’s mother."},
      {a:{emoji:"🧒",label:"Cousin"},b:{emoji:"🤝",label:"Your aunt’s or uncle’s child"},msg:"Yes! A cousin is your aunt’s or uncle’s child."},
      {a:{emoji:"👶",label:"Baby sister"},b:{emoji:"🍼",label:"Your parents’ little daughter"},msg:"Yes! A baby sister is your parents’ little daughter."},
      {a:{emoji:"🧑",label:"Aśvatthāmā"},b:{emoji:"🪔",label:"Teacher Droṇa’s son"},msg:"Yes! Aśvatthāmā was Droṇācārya’s son."},
      {a:{emoji:"🧔",label:"Vikarṇa"},b:{emoji:"👑",label:"Duryodhana’s brother"},msg:"Yes! Vikarṇa was Duryodhana’s brother."},
      {a:{emoji:"☀️",label:"Karṇa"},b:{emoji:"💞",label:"Arjuna’s half-brother"},msg:"Yes! Karṇa was Arjuna’s half-brother, even though he stood on the other side."}
    ],
    easy:[0,1,2],
    keepCase:true,
    startMsg:"Tap a person first.",
    pickMsg:"Now tap how {x} is related.",
    wrongMsg:"Hmm, {x} isn’t “{y}”. Look again!",
    finishStart:"All matched! One last question.",
    finish:{
      ask:"The heroes on Duryodhana’s side and on the Pāṇḍavas’ side were…",
      options:[
        {t:"Total strangers",ok:0,msg:"Not strangers! The purport shows they were related. Try again."},
        {t:"One big connected family",ok:1,msg:"Yes! Brothers, half-brothers and a teacher’s son: one family."},
        {t:"A team of robots",ok:0,msg:"Ha! Not robots. Choose again."}
      ]
    },
    winMsg:"You matched the family tree. Everyone is connected!",
    badge:"🏅 Family Tree Badge! You found how people are connected, even across two sides.",
    ages35:"Turn on Easy mode for the three family pairs. A grown-up reads the cards.",
    ages68:"Play all six, including the three Gita heroes. Then draw your own family tree.",
    anchor:"Verse connection: aśvatthāmā vikarṇaś ca … karṇaḥ — heroes named in the verse; the purport gives their family links. The cards are pretend play."
  },
  sound:{
    title:"🎵 When people I love are upset with each other",
    intro:"Sometimes people in a family get cross with each other, and that can feel worrying. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["🌳","Tree","Stand like a tree."],["🤝","Hold","Hold hands."],["🌬️","Breathe","One slow breath."],["💗","Heart","Hands on your heart."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","One family, one big heart."]],
    prompts:[
      "Round 1 of 3 · Stand like a tree. Say Hare Krishna softly.",
      "Round 2 of 3 · Hold hands with your grown-up. Say it in your normal voice.",
      "Round 3 of 3 · One slow breath, then hands on your heart. Say it together: One family, one big heart.",
      "Three calls! Grown-up problems are for grown-ups to fix. If you feel worried, tell a trusted grown-up how you feel."
    ],
    anchor:"Verse connection: the family ties the purport describes, even across two sides. Krishna’s names help our hearts feel steady."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"bhavān",claps:"bha · vān",means:"your good self"},
      {sa:"bhīṣmaḥ",claps:"bhīṣ · maḥ",means:"Grandfather Bhīṣma"}
    ],
    tryIt:"Clap each word, one clap for each part. Bhavān is a polite way to say “you.” Can you speak to someone politely today?"
  },
  home:{
    remember:"We’re all connected, like branches on one tree.",
    week:"Call, or draw a picture for, a family member you haven’t seen for a while.",
    ask:"Who is in our family tree?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 1.8, Duryodhana names the great warriors on his own side, always victorious in battle: Droṇācārya himself, Bhīṣma, Karṇa, Kṛpa, Aśvatthāmā, Vikarṇa and Bhūriśravā, the son of Somadatta.",
      "In the purport, Śrīla Prabhupāda explains how they were related. Vikarṇa was Duryodhana’s brother, Aśvatthāmā was Droṇācārya’s son, and Saumadatti, or Bhūriśravā, was the son of the king of the Bāhlīkas. Karṇa was Arjuna’s half-brother, born of Kuntī before her marriage to King Pāṇḍu, and Kṛpācārya’s twin sister married Droṇācārya.",
      "For this age group we focus on family connections, even between people on different sides. Karṇa’s birth story and “always victorious in battle” are left for older children, and the fighting is left out.",
      "The giant tree, family cards, party game and photos are pretend play and everyday examples, not statements of the verse. Please be sensitive to children whose families look different; any loving family tree is a real family tree. The Sanskrit word meanings come from Vedabase’s word-for-word list. Sacred sound offers comfort alongside a trusted adult. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: the heroes named in the verse, with the purport’s family links.",
      "Fix-It Conversation: Karṇa as Arjuna’s half-brother — family on both sides.",
      "The Family Tree Match: aśvatthāmā, vikarṇaḥ, karṇaḥ and their family ties in the purport.",
      "Fearless Sound Drill: one family across two sides — steady hearts when family is upset."
    ]
  }
});
