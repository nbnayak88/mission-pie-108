/* Little Explorers · BG 02.49 · Don’t Hide My Treasure
   Source: https://vedabase.io/en/library/bg/2/49/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/49",{
  title:"Don’t Hide My Treasure",
  source:"https://vedabase.io/en/library/bg/2/49/",
  who:"Krishna tells Arjuna to keep far away from selfish work by the strength of devotional service, and to take full shelter of Krishna. Those who want to enjoy the fruits of their work for themselves are called misers.",
  teaches:"Śrīla Prabhupāda explains that a miser has wealth but doesn’t know how to use it. In the same way, we all have a special treasure: our human life and energy. When we use it in Krishna’s loving service, our life becomes truly successful.",
  eee:["💝 Emotion · Generous and glad to give my gifts to Krishna","💰 Exaggeration · A miser sitting on a mountain of gold coins, eating dry bread","🙌 Embodiment · Open your treasure chest and lift up your gifts: hands, voice, feet, heart"],
  prabhupada:"Śrīla Prabhupāda explains that one who has actually come to understand his constitutional position as an eternal servitor of the Lord gives up all engagements save working in Kṛṣṇa consciousness. As already explained, buddhi-yoga means transcendental loving service to the Lord, and such devotional service is the right course of action for the living entity. Only misers desire to enjoy the fruit of their own work just to be further entangled in material bondage. Except for work in Kṛṣṇa consciousness, all activities are abominable because they continually bind the worker to the cycle of birth and death. One should therefore never desire to be the cause of work; everything should be done in Kṛṣṇa consciousness, for the satisfaction of Kṛṣṇa. Misers do not know how to utilise the assets of riches which they acquire by good fortune or by hard labour. One should spend all energies working in Kṛṣṇa consciousness, and that will make one’s life successful. Like misers, unfortunate persons do not employ their human energy in the service of the Lord.",
  core:{
    title:"💰 The miser on the mountain of gold",
    line:"My hands, voice, feet and heart are treasures, and I use them for Krishna.",
    story:[
      "Krishna told Arjuna, “Take full shelter in serving Me. People who keep their work only for themselves are like misers.” Śrīla Prabhupāda explains that a miser has lots of money but doesn’t know how to use it.",
      "Imagine a miser sitting on a huge mountain of gold coins, eating only dry bread, because he won’t spend a single coin! Silly, isn’t it? We have treasures too: our hands, our voice, our feet, our eyes, our heart. If we keep them all for ourselves, we’re like that miser. But when we use them for Krishna, singing, helping and loving, our life becomes rich and happy!"
    ],
    tryIt:"Pretend to open a big treasure chest. Take out each treasure and offer it: wiggle your hands (“for helping!”), sing a note (“for singing!”), tap your feet (“for walking to the temple!”), hug your heart (“for loving Krishna!”).",
    eee:"Emotion: generous and glad. Exaggeration: a miser on a mountain of gold eating dry bread. Embodiment: opening a treasure chest and offering each gift.",
    anchor:"Verse connection: buddhau śaraṇam anviccha kṛpaṇāḥ phala-hetavaḥ — try for full surrender in such consciousness; those desiring fruitive results are misers. The purport explains that misers do not know how to use their wealth, and unfortunate persons do not use their human energy for the Lord. The gold mountain and the treasure chest are our own pictures."
  },
  fix:{
    title:"🎤 “I can sing, but I’m only singing for me.”",
    talk:[
      ["Child","My teacher says I have a lovely voice. But I only want to sing my own songs, for me."],
      ["Grown-up","A lovely voice is a real treasure! Who gave it to you?"],
      ["Child","Krishna?"],
      ["Grown-up","Yes! Krishna told Arjuna that people who keep everything just for themselves are like misers with their gold."],
      ["Child","A miser with a voice? That sounds funny!"],
      ["Grown-up","It is a bit! How about singing a song for Krishna at the evening kīrtana? Your treasure will make everyone happy, especially Him."],
      ["Child","Okay! I’ll sing the loudest Hare Krishna ever!"]
    ],
    tryIt:"Think of something you’re good at. How could you use it for Krishna this week?",
    anchor:"Verse connection: kṛpaṇāḥ — misers — and the purport’s point that our energy should be used in the Lord’s service. Singing is our everyday example."
  },
  game:{
    type:"match",
    title:"💝 My Treasure Chest",
    walk:"Walk with a grown-up and use your treasures for Krishna: your feet to walk, your eyes to see His beautiful creation, your voice to sing His name, and your hands to pick up a piece of litter (with a glove or a grown-up’s okay).",
    seated:"Touch each part as you say it: “Hands to help, voice to sing, ears to hear, eyes to see Krishna, feet to walk to Him, heart to love Him!”",
    play:"Match each treasure to a way of using it for Krishna. Then answer a question.",
    board:"My Treasure Chest",
    leftTitle:"My treasure",
    rightTitle:"For Krishna",
    pairs:[
      {a:{emoji:"🤲",label:"My hands"},b:{emoji:"🧹",label:"Cleaning the altar"},msg:"Yes! Hands for helping Krishna."},
      {a:{emoji:"🗣️",label:"My voice"},b:{emoji:"🎶",label:"Singing Hare Krishna"},msg:"Yes! A voice for singing Krishna’s names."},
      {a:{emoji:"👂",label:"My ears"},b:{emoji:"📖",label:"Hearing Krishna’s stories"},msg:"Yes! Ears for hearing about Krishna."},
      {a:{emoji:"👀",label:"My eyes"},b:{emoji:"🖼️",label:"Seeing Krishna’s beautiful form"},msg:"Yes! Eyes for seeing Krishna."},
      {a:{emoji:"🦶",label:"My feet"},b:{emoji:"🛕",label:"Walking to the temple"},msg:"Yes! Feet for going to Krishna."},
      {a:{emoji:"💗",label:"My heart"},b:{emoji:"🙏",label:"Loving Krishna"},msg:"Yes! The best treasure of all, my heart for Krishna."}
    ],
    easy:[0,1,2],
    startMsg:"Tap a treasure first.",
    pickMsg:"Now tap how {x} can be used for Krishna.",
    wrongMsg:"Hmm, {x} doesn’t go with that one. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What does a miser do with his treasure?",
      options:[
        {t:"Hides it and never uses it",ok:1,msg:"Yes! So let’s not be misers. Let’s use our treasures for Krishna!"},
        {t:"Shares it with everyone",ok:0,msg:"That’s what a generous person does! A miser hides it. Try again."},
        {t:"Gives it all to Krishna",ok:0,msg:"That’s what a devotee does! A miser hides it. Try again."}
      ]
    },
    winMsg:"Your treasure chest is open! Every gift you have can be used for Krishna.",
    badge:"🏅 Treasure Giver Badge! You learned to use your hands, voice, ears, eyes, feet and heart for Krishna, not to hide them like a miser.",
    ages35:"Turn on Easy mode for three pairs. Wiggle or point to each body part as you match it.",
    ages68:"Play all six. Then choose one treasure and use it for Krishna every day this week.",
    anchor:"Verse connection: kṛpaṇāḥ phala-hetavaḥ — misers seeking fruits — and the purport’s call to use all our energy in the Lord’s service. Matching body parts to service is our own addition. The cards are pretend play."
  },
  sound:{
    title:"🔔 “My Treasure for Krishna” Sound Drill",
    intro:"Sometimes we want to keep everything just for ourselves: our toys, our time, our talents. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["💰","Chest","Open a pretend treasure chest."],["🌬️","Breathe","One slow breath."],["🙌","Offer","Lift your hands up high."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","My treasure for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Open a pretend treasure chest. Say Hare Krishna with your treasure voice.",
      "Round 2 of 3 · One slow breath, then lift your hands up high. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: My treasure for Krishna!",
      "Three calls! You just used your voice treasure for Krishna. If sharing feels hard, a trusted grown-up can help you, one small step at a time."
    ],
    anchor:"Verse connection: buddhau śaraṇam anviccha — seek full shelter in Kṛṣṇa consciousness — using our voice for His names."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"śaraṇam",claps:"śa · ra · ṇam",means:"full surrender"},
      {sa:"kṛpaṇāḥ",claps:"kṛ · pa · ṇāḥ",means:"misers"}
    ],
    tryIt:"Clap each word, one clap for each part. For śaraṇam, open your arms and bow: all for Krishna! For kṛpaṇāḥ, clutch a pretend bag of gold tightly, then let it go!"
  },
  home:{
    remember:"My hands, voice, feet and heart are treasures, and I use them for Krishna.",
    week:"Each day, choose one treasure (hands, voice, ears, eyes, feet or heart) and use it for Krishna.",
    ask:"Which treasure did you use for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.49, Kṛṣṇa tells Arjuna, Dhanañjaya, to keep all abominable activities far distant by devotional service, and in that consciousness to surrender unto the Lord; those who want to enjoy the fruits of their work are misers.",
      "In the purport, Śrīla Prabhupāda explains that one who understands his constitutional position as an eternal servitor of the Lord gives up all engagements except working in Kṛṣṇa consciousness. Buddhi-yoga is transcendental loving service to the Lord. Only misers want to enjoy the fruits of their own work, which entangles them further; activities not done in Kṛṣṇa consciousness bind one to birth and death. Misers do not know how to use the riches they acquire, and unfortunate persons do not use their human energy in the service of the Lord.",
      "For this age group we focus on the purport’s picture of the miser who doesn’t know how to use his wealth, and on using our own ‘treasures’ for Kṛṣṇa. Matching each body part to a service is our own aid, inspired by the many ways devotees serve the Lord.",
      "Generosity grows gently. Children are never pushed to give away belongings they treasure; the focus is on offering talents and time with joy. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: buddhau śaraṇam anviccha kṛpaṇāḥ phala-hetavaḥ, with the purport’s picture of misers.",
      "Fix-It Conversation: kṛpaṇāḥ — misers — using a talent for Kṛṣṇa.",
      "My Treasure Chest: using all our energy in the Lord’s service.",
      "Fearless Sound Drill: śaraṇam — taking shelter — with Kṛṣṇa’s names."
    ]
  }
});
