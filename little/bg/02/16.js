/* Little Explorers · BG 02.16 · The Truth Seers
   Source: https://vedabase.io/en/library/bg/2/16/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/16",{
  title:"The Truth Seers",
  source:"https://vedabase.io/en/library/bg/2/16/",
  who:"Krishna tells Arjuna that the seers of the truth have looked carefully at both the body and the soul, and concluded: the body, which keeps changing, does not last, and the eternal soul never changes.",
  teaches:"Śrīla Prabhupāda explains that even science agrees the body changes every moment: it grows and gets older. But the soul stays the same through every change. The soul is a tiny part of Krishna, the Supreme whole, and serves Him like a student serves a teacher. Krishna teaches the Gita so that everyone can see this truth.",
  eee:["🔍 Emotion · The excitement of seeing what’s really true","🫧 Exaggeration · A body changing every single second, like bubbles fizzing","👓 Embodiment · Put on pretend truth-seer glasses"],
  prabhupada:"Śrīla Prabhupāda explains that even modern medical science accepts that the body is changing every moment by the actions and reactions of its cells, so growth and old age take place. But the spirit soul remains permanent, the same in spite of all changes of body and mind. That is the difference between matter and spirit, accepted by all classes of seers of the truth, and confirmed in the Viṣṇu Purāṇa (2.12.38). This is the Lord’s first instruction to bewildered living entities: to re-establish the eternal relationship between the worshiper and the worshipable. The living entities are part and parcel of the Supreme, His superior energy, and are eternally subordinate to Him, as a servant to the master or a student to the teacher.",
  core:{
    title:"🔍 What changes, what stays",
    line:"Everything in my body changes, but the soul, the real me, never changes.",
    story:[
      "Krishna said, “The seers of truth have looked very carefully. Here’s what they found: the body keeps changing and doesn’t last, but the soul is eternal and never changes.”",
      "Śrīla Prabhupāda says even doctors know the body changes every moment. Imagine your body fizzing and changing every second, like bubbles in a glass! But the soul, the real you, stays the same. And the soul is a tiny part of Krishna, like a little sunbeam that belongs to the big sun."
    ],
    tryIt:"Put on pretend truth-seer glasses. Look at your hands: “Changing!” Look at your hair: “Changing!” Now put your hand on your heart: “The real me never changes!”",
    eee:"Emotion: the excitement of seeing what’s really true. Exaggeration: a body changing every second like fizzing bubbles. Embodiment: pretend truth-seer glasses.",
    anchor:"Verse connection: nāsato vidyate bhāvo nābhāvo vidyate sataḥ — of the nonexistent there is no endurance, and of the eternal there is no change. The purport says the body changes every moment while the soul remains. The bubbles and sunbeam are our pretend pictures."
  },
  fix:{
    title:"🍦 “My ice cream melted!”",
    talk:[
      ["Child","My ice cream melted all over my hand! Now it’s gone!"],
      ["Grown-up","Oh no, sticky fingers! Ice cream doesn’t stay the same for long, does it?"],
      ["Child","Nothing stays the same!"],
      ["Grown-up","Krishna says the seers of truth noticed exactly that: things in this world keep changing. But there’s one thing that never changes."],
      ["Child","What?"],
      ["Grown-up","The real you, the soul, and your love for Krishna. Now, let’s wash those sticky fingers!"]
    ],
    tryIt:"When something changes or melts away, be a truth seer and say, “Things change, but the soul stays.”",
    anchor:"Verse connection: nāsato vidyate bhāvaḥ — temporary things have no endurance. The melting ice cream is our everyday example."
  },
  game:{
    type:"spot",
    title:"👓 The Truth-Seer Hunt",
    walk:"Walk around with a grown-up as truth seers. Find things that change: a growing plant, a melting ice cube, a sunset, a puddle drying. Say, “Changing!” for each one.",
    seated:"Look around the room. Name three things that change, like the light, a candle, your fingernails.",
    play:"First put on your truth-seer glasses. Then clear the fog to find four things, and say what the truth seers know about each one.",
    board:"The Truth-Seer Hunt",
    fieldLabel:"The garden",
    unlock:{btn:"👓 Put on my truth-seer glasses",hint:"The seers of truth look very carefully. Tap the button to put on your glasses first.",msg:"Glasses on! Now tap the foggy spots and look carefully."},
    tellAsk:"What do the truth seers say?",
    toldMsg:"That’s the truth! Keep looking.",
    winMsg:"You saw like a true seer! Bodies and things change, but the soul never changes.",
    memStart:"You found everything! Memory mode: the fog is back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Truth Seer Badge! Like the seers of truth, you know the body changes and the soul never changes.",
    tiles:[
      {emoji:"🪨",name:"A grey stone",msg:"A grey stone. Keep looking!"},
      {emoji:"🌻",name:"A sunflower",target:true,found:"A sunflower! What do the truth seers say?",tell:{right:"It grows from a seed, blooms, then fades. It changes.",silly:"It will stay exactly the same for ever.",sillyMsg:"Look carefully! Flowers change. Try again."}},
      {emoji:"🐞",name:"A ladybird",msg:"A little ladybird. Keep looking!"},
      {emoji:"🧊",name:"An ice cube",target:true,found:"An ice cube! What do the truth seers say?",tell:{right:"It melts in the sun. It changes.",silly:"It will never, ever melt.",sillyMsg:"Look carefully! Ice melts. Try again."}},
      {emoji:"🍂",name:"A falling leaf",msg:"A falling leaf. Keep looking!"},
      {emoji:"👶",name:"A baby",target:true,found:"A baby! What do the truth seers say?",tell:{right:"The baby’s body will grow, but the soul inside stays the same.",silly:"The baby will stay tiny for ever.",sillyMsg:"Babies grow! But the soul stays the same. Try again."}},
      {emoji:"🦋",name:"A butterfly",msg:"A butterfly. Keep looking!"},
      {emoji:"💗",name:"The real me inside",target:true,found:"The real you, the soul! What do the truth seers say?",tell:{right:"The soul never changes. It’s eternal.",silly:"The soul melts like ice cream.",sillyMsg:"Ha! The soul never melts. Try again."}},
      {emoji:"🌳",name:"A tree",msg:"A tall tree. Keep looking!"},
      {emoji:"☁️",name:"A cloud",msg:"A fluffy cloud. Keep looking!"},
      {emoji:"🐌",name:"A snail",msg:"A slow snail. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks.",
    ages68:"Turn on Memory mode. After you find them all, the fog comes back and you find each one again from memory.",
    anchor:"Verse connection: ubhayor api dṛṣṭo ’ntas … tattva-darśibhiḥ — the conclusion about both, observed by the seers of truth. The garden and fog are pretend play."
  },
  sound:{
    title:"🎵 When things change and I feel unsure",
    intro:"Sometimes when things change around us, we feel wobbly inside. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["👓","Look","Look around you."],["🌬️","Breathe","One slow breath."],["💗","Heart","Hand on your heart."],["☀️","Krishna","Remember: I’m part of Krishna."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","The real me never changes."]],
    prompts:[
      "Round 1 of 3 · Look around you. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath and hand on your heart. Say it in your normal voice.",
      "Round 3 of 3 · Hug your grown-up. Say it together: The real me never changes.",
      "Three calls! When changes feel hard, tell a trusted grown-up. They can help you feel steady."
    ],
    anchor:"Verse connection: nābhāvo vidyate sataḥ — of the eternal there is no change."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sataḥ",claps:"sa · taḥ",means:"of the eternal"},
      {sa:"tattva-darśibhiḥ",claps:"tat · tva · dar · śi · bhiḥ",means:"by the seers"}
    ],
    tryIt:"Clap each word, one clap for each part. A tattva-darśī is a truth seer! Make pretend glasses with your fingers when you say it."
  },
  home:{
    remember:"Everything in my body changes, but the soul, the real me, never changes.",
    week:"Be a truth seer: each day, spot one thing that changes.",
    ask:"What changing things did you spot this week as a truth seer?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.16, Kṛṣṇa says that those who are seers of the truth have concluded that of the nonexistent (the material body) there is no endurance, and of the eternal (the soul) there is no change. This they have concluded by studying the nature of both.",
      "In the purport, Śrīla Prabhupāda explains that there is no endurance of the changing body; even modern medical science accepts that the body is changing every moment by the actions and reactions of the different cells, and thus growth and old age take place. But the spirit soul exists permanently, remaining the same despite all changes of the body and the mind. That is the difference between matter and spirit, established by all classes of seers of the truth, both impersonalist and personalist, and confirmed in the Viṣṇu Purāṇa (2.12.38). This is the first instruction by the Lord to living entities bewildered by ignorance: to re-establish the eternal relationship between the worshiper and the worshipable. The living entities are part and parcel of the Supreme, His superior energy, and are eternally subordinate to Him, as the servant to the master or the student to the teacher.",
      "For this age group we focus on noticing change and on the unchanging soul as part of Kṛṣṇa. The sunbeam picture is our own aid for the part-and-whole relationship the purport describes; the bubbles and melting ice cream are everyday examples.",
      "The spot game is pretend play. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: nāsato vidyate bhāvo nābhāvo vidyate sataḥ, with the purport on the changing body and permanent soul.",
      "Fix-It Conversation: nāsato vidyate bhāvaḥ — the temporary has no endurance, like melting ice cream.",
      "The Truth-Seer Hunt: tattva-darśibhiḥ — observing what changes and what does not.",
      "Fearless Sound Drill: the unchanging soul, part of Kṛṣṇa."
    ]
  }
});
