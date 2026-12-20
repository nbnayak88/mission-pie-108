/* Little Explorers · BG 05.27–28 · Free From Fear, Anger and Grabbing
   Source: https://vedabase.io/en/library/bg/5/27-28/ (verses, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/5/27-28",{
  title:"Free From Fear, Anger and Grabbing",
  source:"https://vedabase.io/en/library/bg/5/27-28/",
  who:"Krishna tells Arjuna about the yogī who shuts out the outside world, steadies the eyes and the breath, and controls the senses, mind and intelligence. Aiming for freedom, such a person lets go of grabby wanting, fear and anger, and is always free.",
  teaches:"Śrīla Prabhupāda explains that here Krishna introduces aṣṭāṅga-yoga, the eight-step yoga of sitting, breathing and concentrating, which He explains more in Chapter 6. Practising it carefully can bring control of the senses and freedom from fear and anger. But Kṛṣṇa consciousness is an easier way: a devotee who stays busy in devotional service keeps the senses happily engaged, and that controls them even better.",
  eee:["🕊️ Emotion · Light and free, like a bird with no heavy bags to carry","🎒 Exaggeration · A child carrying three heavy backpacks labelled FEAR, ANGER and GRAB-GRAB, puffing up a hill!","🙌 Embodiment · Pretend to drop three heavy bags, one by one, then flap your arms like a free bird"],
  prabhupada:"Śrīla Prabhupāda explains that being engaged in Kṛṣṇa consciousness, one can immediately understand one’s spiritual identity, and then one can understand the Supreme Lord by means of devotional service. When one is well situated in devotional service, one comes to the transcendental position, qualified to feel the presence of the Lord in the sphere of one’s activity. This particular position is called liberation in the Supreme. After explaining these principles, the Lord instructs Arjuna how one can come to that position by the practice of mysticism or yoga known as aṣṭāṅga-yoga, which is divisible into an eightfold practice: yama, niyama, āsana, prāṇāyāma, pratyāhāra, dhāraṇā, dhyāna and samādhi. In the Sixth Chapter the subject of yoga is explicitly detailed. By practice of yoga one gradually becomes free from fear and anger and thus feels the presence of the Supersoul in the transcendental situation. In other words, Kṛṣṇa consciousness is the easiest process of executing yoga principles. This will be thoroughly explained in the next chapter. A Kṛṣṇa conscious person, however, being always engaged in devotional service, does not risk losing his senses to some other engagement. This is a better way of controlling the senses than by aṣṭāṅga-yoga.",
  core:{
    title:"🎒 Three heavy backpacks",
    line:"With Krishna, I can put down fear, anger and grabbing, and fly free!",
    story:[
      "Here’s a child puffing up a hill with three heavy backpacks: FEAR, ANGER and GRAB-GRAB. Puff, puff! So tired! A kind devotee says, “Let Krishna help. Sing His names, serve Him, and put those bags down.” Plonk, plonk, plonk! Now she runs up the hill like a bird.",
      "Krishna told Arjuna about yogīs who sit very still and control their breath and senses to become free from wanting, fear and anger. Śrīla Prabhupāda says Kṛṣṇa consciousness is an easier way: when we’re happily busy serving Krishna, those heavy bags fall away by themselves!"
    ],
    tryIt:"Pretend to carry three heavy bags: FEAR, ANGER, GRAB-GRAB. Drop them one by one: plonk, plonk, plonk! Now flap your arms like a free bird: “Free with Krishna!”",
    eee:"Emotion: light and free. Exaggeration: three heavy backpacks up a hill. Embodiment: dropping the bags and flying.",
    anchor:"Verse connection: vigatecchā-bhaya-krodho yaḥ sadā mukta eva saḥ — free from desire, fear and anger, he is always liberated — and the purport’s point that Kṛṣṇa consciousness is the easiest yoga."
  },
  fix:{
    title:"😨 “I’m scared, and I’m cross, and I want everything!”",
    talk:[
      ["Child","I’m scared of the dark, AND I’m cross with my brother, AND I want his toy!"],
      ["Grown-up","Wow, that’s three heavy backpacks at once!"],
      ["Child","They ARE heavy."],
      ["Grown-up","Krishna told Arjuna that people can become free from fear, anger and grabbing. The easiest way is staying close to Him."],
      ["Child","Can we sing Hare Krishna and then play a game together, me and my brother?"],
      ["Grown-up","That sounds perfect. And I’ll leave a little light on tonight."],
      ["Child","Plonk, plonk, plonk! Bags down!"]
    ],
    tryIt:"When fear, anger or grabbing feels heavy today, sing Krishna’s names and ask a grown-up for help.",
    anchor:"Verse connection: bhaya — fear — and krodha — anger — given up. The talk is our everyday example; children’s fears deserve comfort."
  },
  game:{
    type:"match",
    title:"🕊️ Drop the Heavy Bags",
    walk:"Walk with a grown-up carrying a small bag of sticks or leaves. At each stop, drop one and say what you’re letting go of with Krishna’s help.",
    seated:"Act out holding each heavy bag, then dropping it and flapping like a bird.",
    play:"Krishna helps us put down heavy bags! Match each heavy feeling to a Krishna way to put it down. Then answer a question.",
    board:"Drop the Heavy Bags",
    leftTitle:"Heavy bag",
    rightTitle:"A Krishna way to put it down",
    pairs:[
      {a:{emoji:"😨",label:"Fear of the dark"},b:{emoji:"🎶",label:"Sing Krishna’s names, with a grown-up nearby"},msg:"Yes! Krishna is with us."},
      {a:{emoji:"😡",label:"Anger at my brother"},b:{emoji:"🛑",label:"Stop, breathe and say Hare Krishna"},msg:"Yes! The surfer trick."},
      {a:{emoji:"🤲",label:"Grabbing his toy"},b:{emoji:"🤝",label:"Ask kindly or wait my turn"},msg:"Yes! Gentle and fair."},
      {a:{emoji:"😟",label:"Worry about tomorrow"},b:{emoji:"🙏",label:"Tell Krishna and trust Him"},msg:"Yes! Krishna takes care."},
      {a:{emoji:"🌀",label:"Too wiggly to sit still"},b:{emoji:"🌸",label:"Do a happy job for Krishna"},msg:"Yes! Busy for Krishna is the easy way."},
      {a:{emoji:"😤",label:"“I want MORE!”"},b:{emoji:"💛",label:"Say thank You to Krishna for what I have"},msg:"Yes! Thankful hearts feel full."}
    ],
    easy:[0,1,4],
    startMsg:"Tap a heavy bag first.",
    pickMsg:"Now tap a Krishna way to put down {x}.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What does Śrīla Prabhupāda say is the easiest way to be free?",
      options:[
        {t:"Staying happily busy serving Krishna",ok:1,msg:"Yes! Kṛṣṇa consciousness is the easiest yoga."},
        {t:"Carrying all the heavy bags by myself",ok:0,msg:"Too heavy! Try again."},
        {t:"Never feeling anything at all",ok:0,msg:"Feelings are normal. Krishna helps us carry them. Try again."}
      ]
    },
    winMsg:"You matched them all! With Krishna’s help, we can put down fear, anger and grabbing, and feel free.",
    badge:"🏅 Free Bird Badge! You learned that with Krishna’s help we can put down fear, anger and grabbing, and that serving Him is the easiest way to be free.",
    ages35:"Turn on Easy mode for three pairs. Pretend to drop a bag each time you match one.",
    ages68:"Play all six. Then choose one ‘heavy bag’ to put down with Krishna’s help this week.",
    anchor:"Verse connection: vigatecchā-bhaya-krodhaḥ — free of desire, fear and anger. The cards are pretend play."
  },
  sound:{
    title:"🔔 Free-Bird Sound Drill",
    intro:"Fear, anger and wanting can feel heavy. Everyone feels them sometimes. Sit with a trusted grown-up and set them down with Krishna’s names.",
    steps:[["🎒","Bags","Hold three pretend bags."],["🌬️","Breathe","One easy, natural breath."],["🕊️","Fly","Drop the bags and flap your arms."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Free with Krishna!"]],
    prompts:[
      "Round 1 of 3 · Hold the bags. Say Hare Krishna softly.",
      "Round 2 of 3 · Breathe, then drop them and fly. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Free with Krishna!",
      "Three calls! If a fear or angry feeling stays heavy, a trusted grown-up can help you carry it."
    ],
    anchor:"Verse connection: sadā muktaḥ, always free."
  },
  word:{
    title:"Two words from the verses",
    cards:[
      {sa:"bhaya",claps:"bha · ya",means:"fear"},
      {sa:"muktaḥ",claps:"muk · taḥ",means:"free, liberated"}
    ],
    tryIt:"Clap each word. For bhaya, hug yourself and wobble, then stand tall. For muktaḥ, flap your arms like a free bird."
  },
  home:{
    remember:"With Krishna, I can put down fear, anger and grabbing, and fly free!",
    week:"Each evening this week, ask: “Did anyone carry a heavy bag today?” Then sing Hare Krishna together and pretend to drop it.",
    ask:"Which heavy bag did you put down today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 5.27–28, Kṛṣṇa describes shutting out external sense objects, keeping the eyes and vision concentrated between the eyebrows, suspending the inward and outward breaths within the nostrils, and thus controlling the mind, senses and intelligence; the transcendentalist aiming at liberation becomes free from desire, fear and anger, and is always in liberation.",
      "In the purport, Śrīla Prabhupāda introduces aṣṭāṅga-yoga (yama, niyama, āsana, prāṇāyāma, pratyāhāra, dhāraṇā, dhyāna, samādhi), explained in Chapter 6, including withdrawing the senses, half-closed eyes fixed between the eyebrows or on the nose tip, and balancing the breath. He concludes that Kṛṣṇa consciousness is the easiest yoga and a better way of controlling the senses than aṣṭāṅga-yoga.",
      "Important for grown-ups: the gazing and breath techniques here are not for children and are not taught in this lesson; children breathe naturally. We focus on letting go of fear, anger and grabbing with Krishna’s help. Children’s fears deserve comfort and grown-up support.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: vigatecchā-bhaya-krodho yaḥ sadā mukta eva saḥ.",
      "Fix-It Conversation: bhaya and krodha set down.",
      "Drop the Heavy Bags: Kṛṣṇa consciousness as the easiest yoga.",
      "Fearless Sound Drill: sadā muktaḥ."
    ]
  }
});
