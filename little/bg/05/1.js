/* Little Explorers · BG 05.01 · Stop, or Do It for Krishna?
   Source: https://vedabase.io/en/library/bg/5/1/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/5/1",{
  title:"Stop, or Do It for Krishna?",
  source:"https://vedabase.io/en/library/bg/5/1/",
  who:"Arjuna says to Krishna: “First You told me to give up work, and then You praised working with devotion. Please tell me clearly, which of the two is better?”",
  teaches:"Śrīla Prabhupāda explains that in this chapter Krishna will show that working in devotional service is better than just thinking and speculating. Arjuna was puzzled, because giving up work and doing work seemed like opposites. What he hadn’t understood yet is that work done with full knowledge, for Krishna, doesn’t tie us up, so it’s as good as not working at all.",
  eee:["🤔 Emotion · Puzzled but brave enough to ask, like a good student","🔀 Exaggeration · A child at a signpost with two arrows, spinning round and round: “This way? That way? THIS way? THAT way?” until she’s dizzy!","🙋 Embodiment · Point one way, point the other way, then raise your hand to ask Krishna"],
  prabhupada:"Śrīla Prabhupāda explains that in this Fifth Chapter of the Bhagavad-gītā, the Lord says that work in devotional service is better than dry mental speculation. Devotional service is easier than the latter because, being transcendental in nature, it frees one from reaction. In the Second Chapter, preliminary knowledge of the soul and its entanglement in the material body were explained. How to get out of this material encagement by buddhi-yoga, or devotional service, was also explained therein. In the Third Chapter, it was explained that a person who is situated on the platform of knowledge no longer has any duties to perform. And in the Fourth Chapter the Lord told Arjuna that all kinds of sacrificial work culminate in knowledge. However, at the end of the Fourth Chapter, the Lord advised Arjuna to wake up and act, being situated in perfect knowledge. Therefore, by simultaneously stressing the importance of both work in devotion and inaction in knowledge, Kṛṣṇa has perplexed Arjuna and confused his determination. Arjuna understands that renunciation in knowledge involves cessation of all kinds of work performed as sense activities. But if one performs work in devotional service, then how is work stopped? In other words, he thinks that work and renunciation are altogether incompatible. He appears not to have understood that work in full knowledge is nonreactive and is therefore the same as inaction. He inquires, therefore, whether he should cease work altogether or work with full knowledge.",
  core:{
    title:"🔀 The spinning signpost",
    line:"When I’m puzzled, I ask Krishna, and He shows me the best way!",
    story:[
      "Here’s a girl at a signpost with two arrows. One says “Stop everything!” The other says “Do it for Krishna!” She spins: “This way? That way? THIS way? THAT way?” Round and round until she’s dizzy! Then she has a smart idea: “I’ll ask someone who knows!”",
      "That’s just what Arjuna did. He asked Krishna, “Which is better: giving up work, or working with devotion?” Śrīla Prabhupāda says Krishna will explain that working for Him is the best and easiest way, because work done for Krishna doesn’t tie us up. Asking Krishna is always a good idea!"
    ],
    tryIt:"Point left: “Stop everything?” Point right: “Do it for Krishna?” Spin once, then stop, raise your hand and say, “Krishna, please tell me!”",
    eee:"Emotion: puzzled but brave enough to ask. Exaggeration: spinning at the signpost. Embodiment: pointing both ways, then raising a hand to ask.",
    anchor:"Verse connection: yac chreya etayor ekaṁ tan me brūhi su-niścitam — which of these two is better, please tell me definitely."
  },
  fix:{
    title:"🧸 “Should I stop playing to be a good devotee?”",
    talk:[
      ["Child","Should I stop playing with my toys to be a good devotee?"],
      ["Grown-up","That’s a great question, just like Arjuna’s! What did Arjuna do when he was puzzled?"],
      ["Child","He asked Krishna."],
      ["Grown-up","Yes! And Krishna teaches that doing things for Him is even better than stopping everything."],
      ["Child","So I could build a temple for Krishna with my blocks?"],
      ["Grown-up","Exactly! Play for Krishna, and your play becomes devotion."],
      ["Child","I’m building Krishna the biggest blocks temple ever!"]
    ],
    tryIt:"Turn one game today into a game for Krishna: build Him a temple, draw Him, or sing Him a song.",
    anchor:"Verse connection: sannyāsaṁ karmaṇāṁ … punar yogaṁ — renouncing work, or work in devotion. The toy talk is our everyday example."
  },
  game:{
    type:"match",
    title:"🔀 Do It for Krishna",
    walk:"Walk with a grown-up and look for signposts or paths that split. At each one, talk about how Krishna helps us choose the best way.",
    seated:"Point left and right like a signpost. Then act out each everyday job and say, “For Krishna!”",
    play:"Krishna shows that doing things for Him is the best way! Match each everyday thing to how to do it for Krishna. Then answer a question.",
    board:"Do It for Krishna",
    leftTitle:"Everyday thing",
    rightTitle:"Doing it for Krishna",
    pairs:[
      {a:{emoji:"🧱",label:"Playing with blocks"},b:{emoji:"🛕",label:"Build Krishna a temple"},msg:"Yes! Play becomes devotion."},
      {a:{emoji:"🎨",label:"Drawing"},b:{emoji:"🖍️",label:"Draw Krishna with His cows"},msg:"Yes! A gift for His altar."},
      {a:{emoji:"🎶",label:"Singing"},b:{emoji:"📿",label:"Sing Hare Krishna"},msg:"Yes! The sweetest song."},
      {a:{emoji:"🍽️",label:"Eating lunch"},b:{emoji:"🙏",label:"Offer it to Krishna first"},msg:"Yes! Lunch becomes prasādam."},
      {a:{emoji:"🧹",label:"Tidying up"},b:{emoji:"✨",label:"Make Krishna’s room shine"},msg:"Yes! Cleaning for Krishna."},
      {a:{emoji:"🤔",label:"Feeling puzzled"},b:{emoji:"🙋",label:"Ask Krishna and good teachers"},msg:"Yes! Just like Arjuna."}
    ],
    easy:[0,2,5],
    startMsg:"Tap an everyday thing first.",
    pickMsg:"Now tap how to do {x} for Krishna.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What does Krishna say is the best way?",
      options:[
        {t:"Do things for Krishna with love",ok:1,msg:"Yes! Work for Krishna sets us free."},
        {t:"Stop doing everything and just sit",ok:0,msg:"Krishna shows an easier, better way. Try again."},
        {t:"Do everything only for myself",ok:0,msg:"That ties us up. Try again."}
      ]
    },
    winMsg:"You matched them all! Doing everyday things for Krishna is the best way, and it’s easy too.",
    badge:"🏅 Brave Question Badge! You learned that when we’re puzzled we ask Krishna, and that doing things for Him is the best way.",
    ages35:"Turn on Easy mode for three pairs. Act out each one as you match it.",
    ages68:"Play all six. Then choose one everyday job to do ‘for Krishna’ every day this week.",
    anchor:"Verse connection: śreyaḥ — which is more beneficial — and the purport’s point that work in devotional service is better than dry speculation. The cards are pretend play."
  },
  sound:{
    title:"🔔 Ask-Krishna Sound Drill",
    intro:"Feeling puzzled is normal. Lots of children feel that. Sit with a trusted grown-up and ask Krishna with His names.",
    steps:[["🔀","Point","Point left, then right."],["🌬️","Breathe","One slow breath."],["🙋","Ask","Raise your hand."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna, please show me the way!"]],
    prompts:[
      "Round 1 of 3 · Point left and right. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then raise your hand. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna, please show me the way!",
      "Three calls! Krishna always hears our questions. Ask a trusted grown-up whenever you’re puzzled."
    ],
    anchor:"Verse connection: tan me brūhi su-niścitam, please tell me clearly."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sannyāsam",claps:"san · nyā · sam",means:"renunciation, giving up"},
      {sa:"śreyaḥ",claps:"śre · yaḥ",means:"more beneficial, better"}
    ],
    tryIt:"Clap each word, one clap for each part. For sannyāsam, open your hands and let go. For śreyaḥ, give a big thumbs-up."
  },
  home:{
    remember:"When I’m puzzled, I ask Krishna, and He shows me the best way!",
    week:"Start a family ‘Arjuna’s question’ time this week: each evening, someone asks one question about Krishna, and you find the answer together.",
    ask:"What did you do for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 5.1, Arjuna says: O Kṛṣṇa, first of all You ask me to renounce work, and then again You recommend work with devotion. Now will You kindly tell me definitely which of the two is more beneficial?",
      "In the purport, Śrīla Prabhupāda explains that this chapter shows work in devotional service to be better than dry mental speculation, and easier, because it is transcendental and frees one from reaction. He reviews Chapters 2 to 4 and explains Arjuna’s confusion: he thought work and renunciation were incompatible, not yet understanding that work in full knowledge is nonreactive and the same as inaction.",
      "For children we celebrate Arjuna’s honest question and introduce the chapter’s main idea: doing things for Krishna is the best way. The battlefield setting is for grown-ups.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yac chreya etayor ekaṁ tan me brūhi su-niścitam.",
      "Fix-It Conversation: sannyāsaṁ karmaṇāṁ … punar yogaṁ.",
      "Do It for Krishna: work in devotional service is better.",
      "Fearless Sound Drill: asking Krishna clearly."
    ]
  }
});
