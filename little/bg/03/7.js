/* Little Explorers · BG 03.07 · The Sincere Sweeper
   Source: https://vedabase.io/en/library/bg/3/7/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/3/7",{
  title:"The Sincere Sweeper",
  source:"https://vedabase.io/en/library/bg/3/7/",
  who:"Krishna tells Arjuna that a sincere person who guides the senses with the mind, and starts working for Krishna without attachment, is far, far better.",
  teaches:"Śrīla Prabhupāda explains that it is much better to stay in your own work and do it sincerely for the real goal, reaching Lord Viṣṇu, than to pretend to be very spiritual. Even a family person can reach the goal by regulated service in Krishna consciousness. He says a sincere sweeper in the street is far better than a pretend meditator.",
  eee:["🌟 Emotion · Proud of honest work, however simple","🧹 Exaggeration · A sweeper whose street shines so brightly that even the moon wants to visit","💪 Embodiment · Sweep a big pretend broom, sincere and happy"],
  prabhupada:"Śrīla Prabhupāda explains that instead of becoming a pseudo-transcendentalist for the sake of wanton living and sense enjoyment, it is far better to remain in one’s own business and execute the purpose of life, which is to get free from material bondage and enter into the kingdom of God. The prime svārtha-gati, or goal of self-interest, is to reach Viṣṇu. The whole institution of varṇa and āśrama is designed to help us reach this goal of life. A householder can also reach this destination by regulated service in Kṛṣṇa consciousness. For self-realisation, one can live a controlled life, as prescribed in the śāstras, and continue carrying out his business without attachment, and in that way make progress. Such a sincere person who follows this method is far better situated than the false pretender who adopts show-bottle spiritualism to cheat the innocent public. A sincere sweeper in the street is far better than the charlatan meditator who meditates only for the sake of making a living.",
  core:{
    title:"🧹 The shining street",
    line:"Any honest job, done sincerely for Krishna, is wonderful, even sweeping the street!",
    story:[
      "Krishna told Arjuna that someone who sincerely does their work for Krishna, without being greedy for the results, is far, far better than someone who just pretends to be spiritual.",
      "Śrīla Prabhupāda gives a wonderful example: a sincere sweeper in the street is much better than a pretend meditator! Imagine a sweeper who sweeps so carefully, so happily, for Krishna, that the street shines so brightly the moon wants to come down and visit! It doesn’t matter how big or small our job is. What matters is doing it sincerely, for Krishna."
    ],
    tryIt:"Pick up a pretend broom and sweep with big, careful strokes. Sing “Hare Krishna” while you sweep. Then step back and admire your shining street!",
    eee:"Emotion: proud of honest work. Exaggeration: a street so shiny the moon wants to visit. Embodiment: sweeping a big pretend broom, sincere and happy.",
    anchor:"Verse connection: yas tv indriyāṇi manasā niyamyārabhate ’rjuna karmendriyaiḥ karma-yogam asaktaḥ sa viśiṣyate — one who controls the senses by the mind and begins karma-yoga without attachment is far superior. The purport’s example: a sincere street sweeper is better than a charlatan meditator."
  },
  fix:{
    title:"🍽️ “Washing dishes is a boring job. I want a big important job!”",
    talk:[
      ["Child","Washing dishes is boring and small. I want a big, important job, like the temple president!"],
      ["Grown-up","Hmm! Do you know what Śrīla Prabhupāda said about a street sweeper?"],
      ["Child","What?"],
      ["Grown-up","He said a sincere sweeper is far better than someone who only pretends to be spiritual. Krishna cares about how sincerely we do our job, not how big it is."],
      ["Child","So washing dishes sincerely for Krishna is wonderful?"],
      ["Grown-up","Wonderful! These are the plates that held Krishna’s prasādam. Shall we make them shine?"],
      ["Child","Shiny plates for Krishna, coming up!"]
    ],
    tryIt:"Choose a small job and do it sincerely for Krishna, as carefully as if it were the most important job in the world.",
    anchor:"Verse connection: asaktaḥ sa viśiṣyate — without attachment, he is far better — and the purport’s sincere sweeper. Washing dishes is our everyday example."
  },
  game:{
    type:"match",
    title:"🧹 Every Job for Krishna",
    walk:"Walk with a grown-up and notice people doing their jobs: a sweeper, a shopkeeper, a bus driver, a gardener. Talk about how each job can be done sincerely, and say a quiet “thank you” for their work.",
    seated:"Act out different jobs: sweeping, cooking, driving, gardening. For each one, say, “For Krishna!”",
    play:"Match each person to how they can do their job sincerely for Krishna. Then answer a question.",
    board:"Every Job for Krishna",
    leftTitle:"Who",
    rightTitle:"Doing it for Krishna",
    pairs:[
      {a:{emoji:"🧹",label:"A street sweeper"},b:{emoji:"✨",label:"Sweeping the street clean for Krishna’s people"},msg:"Yes! A sincere sweeper, as Śrīla Prabhupāda said."},
      {a:{emoji:"🧑‍🍳",label:"A cook"},b:{emoji:"🍲",label:"Cooking with love to offer to Krishna"},msg:"Yes! Cooking becomes devotion."},
      {a:{emoji:"🧑‍🌾",label:"A farmer"},b:{emoji:"🌾",label:"Growing food and caring for the cows"},msg:"Yes! Krishna loves His cows and fields."},
      {a:{emoji:"🧑‍🏫",label:"A teacher"},b:{emoji:"📖",label:"Teaching children kindly and honestly"},msg:"Yes! Teaching with care for Krishna’s children."},
      {a:{emoji:"🚌",label:"A bus driver"},b:{emoji:"🛣️",label:"Driving safely to keep everyone safe"},msg:"Yes! Keeping Krishna’s people safe."},
      {a:{emoji:"🧒",label:"Me!"},b:{emoji:"🧺",label:"Doing my jobs at home with a happy heart"},msg:"Yes! Your jobs count too."}
    ],
    easy:[0,1,5],
    startMsg:"Tap a person first.",
    pickMsg:"Now tap how {x} can work for Krishna.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Who did Śrīla Prabhupāda say is far better?",
      options:[
        {t:"A sincere street sweeper",ok:1,msg:"Yes! A sincere worker is far better than a pretender."},
        {t:"Someone who only pretends to meditate",ok:0,msg:"Pretending doesn’t help. Try again."},
        {t:"Someone who does no work at all",ok:0,msg:"Doing nothing doesn’t help either. Try again."}
      ]
    },
    winMsg:"You matched every job! Any honest work, done sincerely for Krishna, is wonderful.",
    badge:"🏅 Sincere Worker Badge! You learned that any honest job, done sincerely for Krishna, is far better than pretending.",
    ages35:"Turn on Easy mode for three pairs. Act out each job when you match it.",
    ages68:"Play all six. Then ask a grown-up about their job, and talk about how it can be done for Krishna.",
    anchor:"Verse connection: karma-yogam asaktaḥ sa viśiṣyate — working without attachment is far better — and the purport’s sincere sweeper. The cards are pretend play."
  },
  sound:{
    title:"🔔 “Sincere Worker” Sound Drill",
    intro:"Sometimes we think our jobs are too small or boring to matter. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["🧹","Sweep","Sweep a pretend broom."],["🌬️","Breathe","One slow breath."],["✨","Shine","Sparkle your fingers."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Every job for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Sweep a pretend broom. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then sparkle your fingers. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Every job for Krishna!",
      "Three calls! Every job you do sincerely matters to Krishna. If a job feels too big for you, ask a trusted grown-up to help."
    ],
    anchor:"Verse connection: sincere work for Kṛṣṇa, sung with His names."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"asaktaḥ",claps:"a · sak · taḥ",means:"without attachment"},
      {sa:"viśiṣyate",claps:"vi · śiṣ · ya · te",means:"is by far the better"}
    ],
    tryIt:"Clap each word, one clap for each part. For asaktaḥ, open your hands loosely: not clinging. For viśiṣyate, give two big thumbs up: by far the better!"
  },
  home:{
    remember:"Any honest job, done sincerely for Krishna, is wonderful, even sweeping the street!",
    week:"Thank someone who does a helpful job in your neighbourhood, like a sweeper, a postal worker or a shopkeeper.",
    ask:"Which job did you do sincerely for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 3.7, Kṛṣṇa says that if a sincere man tries to control the active senses by the mind and begins karma-yoga in Kṛṣṇa consciousness without attachment, he is by far superior.",
      "In the purport, Śrīla Prabhupāda explains that rather than becoming a pseudo-transcendentalist, it is better to remain in one’s own business and pursue life’s goal, reaching Viṣṇu (svārtha-gati), which the varṇāśrama system is designed to help. A householder can reach it by regulated service in Kṛṣṇa consciousness, living a controlled life and working without attachment. Such a sincere person is far better than a false pretender; a sincere street sweeper is far better than a charlatan meditator who meditates to make a living.",
      "For this age group we focus on the purport’s memorable example of the sincere sweeper, and on the dignity of every honest job done for Kṛṣṇa.",
      "This is a good moment to teach children to appreciate and thank people who do everyday work in the community. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: karmendriyaiḥ karma-yogam asaktaḥ sa viśiṣyate, with the purport’s sincere street sweeper.",
      "Fix-It Conversation: no job is too small when done sincerely for Kṛṣṇa.",
      "Every Job for Krishna: work done without attachment, in Kṛṣṇa consciousness.",
      "Fearless Sound Drill: sincere work, with Kṛṣṇa’s names."
    ]
  }
});
