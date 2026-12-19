/* Little Explorers · BG 04.21 · Like a Hand Helping the Whole Body
   Source: https://vedabase.io/en/library/bg/4/21/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/4/21",{
  title:"Like a Hand Helping the Whole Body",
  source:"https://vedabase.io/en/library/bg/4/21/",
  who:"Krishna tells Arjuna that a person of understanding, who doesn’t crave results, keeps mind and intelligence under control, gives up thinking “this is all mine,” and works only for what is truly needed, is not touched by wrong reactions.",
  teaches:"Śrīla Prabhupāda explains that a devotee knows he is part of Krishna, like a hand is part of the body. A hand doesn’t move just for itself; it moves for the whole body. So the devotee works in tune with Krishna’s wishes, takes only what he needs to keep serving, and never uses unfair ways to get things.",
  eee:["🤲 Emotion · Happy to belong, like being a helpful part of a big family","🖐️ Exaggeration · A hand that tries to keep all the food for itself and won’t pass any to the mouth! Silly hand!","👐 Embodiment · Pick up a pretend cup with your hand and bring it to your mouth: the hand helps the whole body"],
  prabhupada:"Śrīla Prabhupāda explains that a Kṛṣṇa conscious person does not expect good or bad results in his activities. His mind and intelligence are fully controlled. He knows that because he is part and parcel of the Supreme, the part played by him, as a part and parcel of the whole, is not his own activity, but is only being done through him by the Supreme. When the hand moves, it does not move out of its own accord, but by the endeavour of the whole body. A Kṛṣṇa conscious person is always dovetailed with the supreme desire, for he has no desire for personal sense gratification. He moves exactly like a part of a machine; as a machine part requires oiling and cleaning for maintenance, a Kṛṣṇa conscious man maintains himself by his work just to remain fit for action in the transcendental loving service of the Lord. He is therefore immune to all the reactions of his endeavours. Like an animal, he has no proprietorship even over his own body; a cruel proprietor of an animal sometimes kills the animal in his possession, yet the animal does not protest, nor does it have any real independence. A Kṛṣṇa conscious person, fully engaged in self-realization, has very little time to falsely possess any material object. For maintaining body and soul, he does not require unfair means to accumulate money, and he therefore does not become contaminated by such material sins.",
  core:{
    title:"🖐️ The silly selfish hand",
    line:"I’m part of Krishna, like a hand is part of the body, so I help the whole!",
    story:[
      "Imagine a silly hand that picks up an apple and says, “Mine! I won’t give it to the mouth!” The whole body gets hungry, and so does the hand! A hand is happiest when it helps the whole body.",
      "Śrīla Prabhupāda says we are parts of Krishna, like hands of a body. So we work in tune with what Krishna wants, not just for ourselves. Krishna told Arjuna that such a person takes only what they truly need, doesn’t say “mine, mine,” and is always honest. That keeps us free and happy!"
    ],
    tryIt:"Pick up a pretend apple with your hand and bring it to your mouth: “The hand helps the whole body!” Then fold your hands: “I help Krishna’s whole family.”",
    eee:"Emotion: happy to belong. Exaggeration: a silly hand keeping all the food. Embodiment: bringing food to the mouth, helping the whole.",
    anchor:"Verse connection: nirāśīr yata-cittātmā tyakta-sarva-parigrahaḥ, śārīraṁ kevalaṁ karma kurvan nāpnoti kilbiṣam — without desire for results, controlled, without proprietorship, working only for bare needs, one incurs no sin. The hand example comes from the purport."
  },
  fix:{
    title:"💰 “I’ll take extra coins from the jar. Nobody will notice!”",
    talk:[
      ["Child","There are coins in the kitchen jar. If I take some, nobody will notice!"],
      ["Grown-up","Hmm. Would that be fair to the family?"],
      ["Child","Not really… it’s for the shopping."],
      ["Grown-up","Śrīla Prabhupāda says Krishna’s devotees never use unfair ways to get things. We’re like a hand that helps the whole body, not just itself."],
      ["Child","So taking secretly would be like the selfish hand?"],
      ["Grown-up","Exactly. And if you need something, you can always ask."],
      ["Child","I’ll leave the coins. And I’ll ask if I can help with the shopping!"]
    ],
    tryIt:"Be a ‘helping hand’ today: do something that helps your whole family, not just yourself.",
    anchor:"Verse connection: tyakta-sarva-parigrahaḥ — giving up proprietorship — and the purport’s point that a devotee never uses unfair means. The coin talk is our everyday example."
  },
  game:{
    type:"match",
    title:"👐 Every Part Helps the Whole",
    walk:"Walk with a grown-up and notice how all the parts of your body work together: feet walk, eyes look, hands carry. Say, “Every part helps the whole, just as we help Krishna!”",
    seated:"Touch each part of your body and say how it helps the whole.",
    play:"Every part helps the whole body, and we help Krishna! Match each part to how it helps. Then answer a question.",
    board:"Every Part Helps the Whole",
    leftTitle:"The part",
    rightTitle:"How it helps the whole",
    pairs:[
      {a:{emoji:"🖐️",label:"The hand"},b:{emoji:"🍎",label:"Brings food to the mouth"},msg:"Yes! The hand helps the whole body."},
      {a:{emoji:"🦶",label:"The feet"},b:{emoji:"🚶",label:"Carry the whole body where it needs to go"},msg:"Yes! Feet help everyone get there."},
      {a:{emoji:"👀",label:"The eyes"},b:{emoji:"🛣️",label:"Show the whole body the way"},msg:"Yes! Eyes keep the body safe."},
      {a:{emoji:"👂",label:"The ears"},b:{emoji:"🎶",label:"Hear sounds for the whole body"},msg:"Yes! Ears listen for everyone."},
      {a:{emoji:"🧒",label:"Me, part of Krishna"},b:{emoji:"🙏",label:"Work in tune with what Krishna wants"},msg:"Yes! Like a helping hand for Krishna."},
      {a:{emoji:"🙅",label:"A selfish ‘mine, mine’ part"},b:{emoji:"😩",label:"Makes the whole body unhappy"},msg:"Yes! Nobody is happy when a part is selfish."}
    ],
    easy:[0,1,4],
    startMsg:"Tap a part first.",
    pickMsg:"Now tap how {x} helps the whole.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"How does a devotee get the things they need?",
      options:[
        {t:"Honestly, taking only what they need",ok:1,msg:"Yes! Never by unfair ways."},
        {t:"By sneaking extra when nobody looks",ok:0,msg:"That’s the selfish hand. Try again."},
        {t:"By grabbing everything they can",ok:0,msg:"That’s not helping the whole. Try again."}
      ]
    },
    winMsg:"You matched every part! We’re parts of Krishna, so we help the whole, take only what we need, and stay honest.",
    badge:"🏅 Helping Hand Badge! You learned that we’re parts of Krishna, like hands of a body, so we work for the whole and stay honest.",
    ages35:"Turn on Easy mode for three pairs. Move each body part as you match it.",
    ages68:"Play all six. Then think of one way you can be a ‘helping hand’ for Krishna’s family this week.",
    anchor:"Verse connection: śārīraṁ kevalaṁ karma — work only for bare maintenance — and the purport’s example of the hand moving for the whole body. The cards are pretend play."
  },
  sound:{
    title:"🔔 Helping-Hand Sound Drill",
    intro:"Sometimes we want everything for ourselves. Lots of children feel that. Sit with a trusted grown-up and be a helping hand together.",
    steps:[["🖐️","Hand","Hold up your hand."],["🌬️","Breathe","One slow breath."],["🤝","Help","Give your grown-up a helping hand."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","A helping hand for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Hold up your hand. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then hold your grown-up’s hand. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: A helping hand for Krishna!",
      "Three calls! Your voice is a helping hand when it sings for Krishna. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: acting as a part of the Supreme, in tune with His wishes."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"nirāśīḥ",claps:"ni · rā · śīḥ",means:"without desire for the result"},
      {sa:"parigrahaḥ",claps:"pa · ri · gra · haḥ",means:"sense of proprietorship over possessions"}
    ],
    tryIt:"Clap each word, one clap for each part. For nirāśīḥ, open your hands: no grabbing for results. For parigrahaḥ, hug something tight, then let it go with a smile."
  },
  home:{
    remember:"I’m part of Krishna, like a hand is part of the body, so I help the whole!",
    week:"Give each family member a ‘helping hand’ job this week that helps the whole family.",
    ask:"How were you a helping hand today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 4.21, Kṛṣṇa says that such a man of understanding acts with mind and intelligence perfectly controlled, gives up all sense of proprietorship over his possessions and acts only for the bare necessities of life. Thus working, he is not affected by sinful reactions.",
      "In the purport, Śrīla Prabhupāda explains that the Kṛṣṇa conscious person, knowing himself part and parcel of the Supreme, acts in line with the Lord’s desire, as a hand moves by the endeavour of the whole body, or a machine part works within the machine. He maintains himself only to stay fit for service, has little time to falsely possess things, and never uses unfair means to get money, so he is free from sinful reactions. The purport also compares his lack of proprietorship to that of an animal owned by a cruel master.",
      "For this age group we use the hand-and-body picture and the value of honesty. The purport’s animal comparison is kept for grown-ups. Children aren’t asked to give up their belongings; the lesson is about sharing, honesty and helping the whole family.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: nirāśīr yata-cittātmā tyakta-sarva-parigrahaḥ, with the purport’s hand example.",
      "Fix-It Conversation: never using unfair means.",
      "Every Part Helps the Whole: acting as part and parcel of the Supreme.",
      "Fearless Sound Drill: a helping hand for Krishna."
    ]
  }
});
