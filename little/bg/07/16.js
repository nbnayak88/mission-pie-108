/* Little Explorers · BG 07.16 · Four Knocks on Krishna’s Door
   Source: https://vedabase.io/en/library/bg/7/16/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/7/16",{
  title:"Four Knocks on Krishna’s Door",
  source:"https://vedabase.io/en/library/bg/7/16/",
  who:"Krishna tells Arjuna that four kinds of good people start coming to Him: someone in trouble, someone who wants something, someone curious, and someone searching for the truth.",
  teaches:"Śrīla Prabhupāda explains that these four follow good rules and turn to Krishna, but they still want something back, so their devotion isn’t pure yet. By spending time with pure devotees, and by seeing that things don’t really satisfy the soul, they can become pure devotees who love Krishna just because He is Krishna.",
  eee:["🚪 Emotion · Welcoming and happy, like hearing a knock and finding friends at the door","🎁 Exaggeration · Four kids knocking at once: KNOCK! “Help, I lost my shoe!” KNOCK! “Can I have a bike?” KNOCK! “Why is the sky blue?” KNOCK! “Who are You really?” And Krishna smiles and opens the door to all four!","✊ Embodiment · Knock on a pretend door four times, saying “Help!”, “Please give!”, “Why?” and “Who are You?” Then hug yourself: “And now I just love You, Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that unlike the miscreants, these are adherents of the regulative principles of the scriptures, and they are called sukṛtinaḥ, those who obey the rules and regulations of scriptures, the moral and social laws, and are more or less devoted to the Supreme Lord. Out of these there are four classes of men: those who are sometimes distressed, those who are in need of money, those who are sometimes inquisitive, and those who are sometimes searching after knowledge of the Absolute Truth. They are not pure devotees, because they have some aspiration to fulfil in exchange for devotional service. Pure devotional service is without aspiration and without desire for material profit. When such persons come in association with a pure devotee, they also become pure devotees. Sometimes when a materialist is in distress, he comes in contact with a pure devotee and becomes a pure devotee; when one is frustrated, he becomes inquisitive; and dry philosophers, frustrated in speculation, sometimes come to understand the personal Lord. As long as they are not freed from all fruitive activities and mental speculation, their devotion is mixed. One has to transcend all this before reaching the stage of pure devotional service.",
  core:{
    title:"🚪 KNOCK! KNOCK! KNOCK! KNOCK!",
    line:"Whatever brings me to Krishna, He welcomes me, and little by little I learn to just love Him!",
    story:[
      "Four kids knock on Krishna’s door at once: KNOCK! “Help, I lost my shoe!” KNOCK! “Can I please have a new bike?” KNOCK! “Why is the sky blue?” KNOCK! “Who are You, really?” Krishna smiles and opens the door to all four!",
      "Krishna told Arjuna that four kinds of good people come to Him: in trouble, wanting something, curious, or searching for truth. Śrīla Prabhupāda says by spending time with pure devotees, they slowly learn to love Krishna just for Himself."
    ],
    tryIt:"Knock on a pretend door four times: “Help!”, “Please give!”, “Why?”, “Who are You?” Then hug yourself: “And now I just love You, Krishna!”",
    eee:"Emotion: welcoming and happy. Exaggeration: four knocks at once. Embodiment: knocking, then hugging.",
    anchor:"Verse connection: catur-vidhā bhajante māṁ… ārto jijñāsur arthārthī jñānī ca — four kinds come to Me: the distressed, the curious, the one wanting something, and the seeker of knowledge."
  },
  fix:{
    title:"🙏 “I only pray when I want something.”",
    talk:[
      ["Child","I only talk to Krishna when I want something, like a new toy. Is that bad?"],
      ["Grown-up","Not bad at all! Krishna says people who come to Him wanting something are good people."],
      ["Child","Really?"],
      ["Grown-up","Yes. And Śrīla Prabhupāda says that little by little, with devotees, we learn to love Krishna just because He’s Krishna."],
      ["Child","So I can also talk to Him when I don’t want anything?"],
      ["Grown-up","He’d love that! Just to say hello, or thank You."],
      ["Child","Hello, Krishna! I don’t need anything. I just love You!"]
    ],
    tryIt:"Today, talk to Krishna once without asking for anything: just say hello, thank You, or I love You.",
    anchor:"Verse connection: arthārthī — one who wants something — on the way to pure love. The toy prayer is our everyday example."
  },
  game:{
    type:"match",
    title:"🚪 Who’s Knocking?",
    walk:"Walk with a grown-up to the temple or your altar. Knock gently on a door on the way and say, “Hello, Krishna, I’m here because I love You!”",
    seated:"For each match, knock on a pretend door and say the person’s reason out loud.",
    play:"Match each knocker to why they came to Krishna. Then answer a question.",
    board:"Who’s Knocking?",
    leftTitle:"Who knocks",
    rightTitle:"Why they came",
    pairs:[
      {a:{emoji:"🤕",label:"Someone in trouble (ārta)"},b:{emoji:"🆘",label:"“Please help me!”"},msg:"Krishna welcomes them!"},
      {a:{emoji:"🎁",label:"Someone who wants something (arthārthī)"},b:{emoji:"🚲",label:"“Please give me…”"},msg:"Krishna welcomes them!"},
      {a:{emoji:"🤔",label:"Someone curious (jijñāsu)"},b:{emoji:"❓",label:"“Why? How? What?”"},msg:"Krishna welcomes them!"},
      {a:{emoji:"🔍",label:"Someone seeking the truth (jñānī)"},b:{emoji:"🪔",label:"“Who are You, really?”"},msg:"Krishna welcomes them!"},
      {a:{emoji:"👨‍👩‍👧",label:"Friends who are pure devotees"},b:{emoji:"🤝",label:"Help others learn to love Krishna"},msg:"Being with devotees makes love pure!"},
      {a:{emoji:"💛",label:"A pure devotee"},b:{emoji:"🌸",label:"“I just love You, Krishna!”"},msg:"The sweetest knock of all!"}
    ],
    easy:[0,2,5],
    startMsg:"Tap a knocker on the left first.",
    pickMsg:"Now tap why {x} came to Krishna.",
    wrongMsg:"Hmm, that isn’t why {x} came. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"How does someone’s love for Krishna become pure?",
      options:[
        {t:"By spending time with pure devotees",ok:1,msg:"Yes! Devotees help us love Krishna just for Himself."},
        {t:"By asking for more and more things",ok:0,msg:"Asking is okay, but love grows with devotees. Try again."},
        {t:"By never coming to Krishna",ok:0,msg:"Krishna welcomes everyone! Try again."}
      ]
    },
    winMsg:"You matched them all! Krishna opens the door to everyone who knocks, and with His devotees, our love becomes pure.",
    badge:"🏅 Open Door Badge! You learned that four kinds of good people come to Krishna, and with pure devotees, their love becomes pure.",
    ages35:"Play the easy pairs first. A grown-up reads each card and knocks on the table for each match.",
    ages68:"Play all six pairs. Then think about why you come to Krishna, and try one visit just to say “I love You.”",
    anchor:"Verse connection: su-kṛtinaḥ — the pious who begin devotional service."
  },
  sound:{
    title:"🔔 Open Door Sound Drill",
    intro:"Krishna’s door is always open. Sit with a trusted grown-up and call Him, just because you love Him.",
    steps:[["🚪","Knock","Knock on a pretend door."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Love","Hug yourself."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I just love You, Krishna!"]],
    prompts:[
      "Round 1 of 3 · Knock softly. Say Hare Krishna.",
      "Round 2 of 3 · Hug yourself. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: I just love You, Krishna!",
      "Three loving calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: bhajante, they come to serve."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"ārtaḥ",claps:"ār · taḥ",means:"someone in trouble"},
      {sa:"jijñāsuḥ",claps:"jij · ñā · suḥ",means:"someone curious"}
    ],
    tryIt:"Clap each word. For ārtaḥ, make a worried face, then a relieved one. For jijñāsuḥ, scratch your head: hmm?"
  },
  home:{
    remember:"Whatever brings me to Krishna, He welcomes me, and little by little I learn to just love Him!",
    week:"Once each day this week, visit Krishna’s altar just to say, “I love You,” without asking for anything.",
    ask:"Why did you knock on Krishna’s door today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 7.16, Kṛṣṇa says: O best among the Bhāratas, four kinds of pious men begin to render devotional service unto Me: the distressed, the desirer of wealth, the inquisitive, and he who is searching for knowledge of the Absolute.",
      "In the purport, Śrīla Prabhupāda explains that these sukṛtinaḥ follow scriptural rules but are not yet pure devotees, since they want something in return. In association with pure devotees, and when frustrated with material aims or speculation, they can become pure devotees, transcending fruitive and speculative motives.",
      "For children we teach that every reason for coming to Krishna is welcome, and we gently invite them to love Him just for Himself.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: catur-vidhā bhajante māṁ… ārto jijñāsur arthārthī jñānī ca.",
      "Fix-It Conversation: arthārthī.",
      "Who’s Knocking?: su-kṛtinaḥ and pure devotion.",
      "Fearless Sound Drill: bhajante."
    ]
  }
});
