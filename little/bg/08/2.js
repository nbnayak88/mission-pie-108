/* Little Explorers · BG 08.02 · My Swan-Mind Loves the Lotus
   Source: https://vedabase.io/en/library/bg/8/2/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/8/2",{
  title:"My Swan-Mind Loves the Lotus",
  source:"https://vedabase.io/en/library/bg/8/2/",
  who:"Arjuna keeps asking: Who is the Lord of all offerings? How does He live in the body? And how can devotees remember Him at the very end of their journey here? He calls Krishna “Madhusūdana”, the One who chases away troubles.",
  teaches:"Śrīla Prabhupāda explains that Arjuna asks Krishna to chase away his doubts, just as Krishna once chased away a troublemaker named Madhu. He tells of King Kulaśekhara, who prayed that his mind would be like a swan, happily swimming among the lotus flowers of Krishna’s feet.",
  eee:["🦢 Emotion · Peaceful and graceful, like a swan gliding on a quiet pond","🪷 Exaggeration · A swan so in love with lotus flowers that she swims past a thousand shiny toys without even blinking!","🙌 Embodiment · Make a swan with your arm, glide it slowly, and rest it on a lotus made by your other hand: “My mind rests at Krishna’s feet!”"],
  prabhupada:"Śrīla Prabhupāda explains that “Lord of sacrifice” may refer to Indra or to Viṣṇu, and Arjuna asks who the actual Lord is and how He lives within the body. He addresses the Lord as Madhusūdana because Kṛṣṇa once killed a demon named Madhu; Arjuna’s doubts are like demons, and he asks Kṛṣṇa to kill them. The words prayāṇa-kāle, at the time of death, are significant, because whatever we do in life will be tested at the time of death. Arjuna is anxious to know about those constantly engaged in Kṛṣṇa consciousness. King Kulaśekhara prayed: “My dear Lord, just now I am quite fit, and it is better that I die immediately so that the swan of my mind can seek entrance at the stem of Your lotus feet.” The metaphor is used because the swan, a bird of the water, takes pleasure in digging into the lotus flowers. How can one fix his mind on the lotus feet of Kṛṣṇa?",
  core:{
    title:"🦢 The Swan and the Lotus",
    line:"My mind can be a swan that loves to rest at Krishna’s lotus feet!",
    story:[
      "On a quiet pond, a swan glides past shiny bubbles, floating toys and splashing fish. She doesn’t even blink! She swims straight to the pink lotus flowers, because that’s where she’s happiest.",
      "Arjuna asks Krishna how devotees can remember Him always, even at the very end. Śrīla Prabhupāda tells of King Kulaśekhara, who prayed, “Let my mind be like a swan at Your lotus feet.” Arjuna calls Krishna Madhusūdana, the One who chases away worries and doubts."
    ],
    tryIt:"Make a swan with your arm, glide it slowly, and rest it on a lotus made by your other hand: “My mind rests at Krishna’s feet!”",
    eee:"Emotion: peaceful and graceful. Exaggeration: swimming past a thousand shiny toys. Embodiment: the arm-swan resting on the hand-lotus.",
    anchor:"Verse connection: prayāṇa-kāle ca kathaṁ jñeyo ’si niyatātmabhiḥ — how can the self-controlled know You at the end? — and the purport’s swan of King Kulaśekhara."
  },
  fix:{
    title:"🐝 “My mind keeps buzzing everywhere!”",
    talk:[
      ["Child","I tried to think of Krishna, but my mind buzzed off to my toys and my snack."],
      ["Grown-up","Minds buzz like bees sometimes. Everybody’s does."],
      ["Child","How do I make it stay with Krishna?"],
      ["Grown-up","King Kulaśekhara prayed for his mind to be like a swan that loves the lotus flowers of Krishna’s feet."],
      ["Child","A swan doesn’t buzz. It glides!"],
      ["Grown-up","Yes! And Arjuna called Krishna Madhusūdana, the One who chases away troubles. We can ask Him for help too."],
      ["Child","Krishna, please make my mind a swan!"]
    ],
    tryIt:"When your mind buzzes away, glide your arm-swan back to your hand-lotus and say, “Back to Krishna’s feet.”",
    anchor:"Verse connection: madhusūdana — the One who chases away troubles. A buzzing mind is our everyday example."
  },
  game:{
    type:"spot",
    title:"🪷 The Swan Finds the Lotus",
    walk:"Walk with a grown-up near a pond, a pot of flowers or a picture of a lotus. Glide your arm-swan to each flower and say, “My mind rests at Krishna’s feet!”",
    seated:"Each time you find a lotus, glide your arm-swan over and rest it there.",
    play:"Wake up your swan first. Then tap the pond to find four lotus flowers, and choose how each one helps the mind rest on Krishna.",
    board:"The Swan Finds the Lotus",
    fieldLabel:"A quiet pond",
    unlock:{btn:"🦢 Wake up my swan",hint:"The lotuses are hiding! Tap the button to wake up your swan first.",msg:"Your swan is gliding! Now tap the pond to find the lotus flowers."},
    tellAsk:"How does this lotus help the swan-mind rest on Krishna?",
    toldMsg:"Yes! The swan rests happily. Keep gliding.",
    winMsg:"Your swan found every lotus! Chanting, hearing, offering and remembering help our minds rest at Krishna’s lotus feet.",
    memStart:"You found them all! Memory mode: the ripples are back. Can you find each lotus again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🫧",name:"Bubbles",msg:"Just bubbles. The swan glides past!"},
      {emoji:"🪷",name:"The chanting lotus",target:true,found:"The chanting lotus! How does it help?",tell:{right:"Chanting Hare Krishna brings the mind to Krishna.",silly:"It makes the swan sneeze.",sillyMsg:"Silly swan! Try again."}},
      {emoji:"🦆",name:"A rubber duck",msg:"Just a rubber duck. The swan glides past!"},
      {emoji:"🪷",name:"The hearing lotus",target:true,found:"The hearing lotus! How does it help?",tell:{right:"Hearing Krishna stories fills the mind with Him.",silly:"It turns the pond purple.",sillyMsg:"Not quite! Try again."}},
      {emoji:"🐟",name:"A splashing fish",msg:"Just a splashing fish. The swan glides past!"},
      {emoji:"🪷",name:"The offering lotus",target:true,found:"The offering lotus! How does it help?",tell:{right:"Offering things to Krishna keeps Him in our thoughts.",silly:"It makes the swan float upside down.",sillyMsg:"Oops! Try again."}},
      {emoji:"🍃",name:"A floating leaf",msg:"Just a leaf. The swan glides past!"},
      {emoji:"🪷",name:"The remembering lotus",target:true,found:"The remembering lotus! How does it help?",tell:{right:"Remembering Krishna all day makes it easy to remember Him always.",silly:"It makes the swan forget everything.",sillyMsg:"Just the opposite! Try again."}},
      {emoji:"🪨",name:"A smooth stone",msg:"Just a stone. The swan glides past!"},
      {emoji:"🎈",name:"A floating balloon",msg:"Just a balloon. The swan glides past!"}
    ],
    badge:"🏅 Swan-Mind Badge! You learned that our minds can be like swans that love to rest at Krishna’s lotus feet.",
    ages35:"A grown-up reads each lotus. The child glides an arm-swan to it before choosing.",
    ages68:"After playing, draw a swan and four lotus flowers, and label each lotus with one way to remember Krishna.",
    anchor:"Verse connection: jñeyo ’si niyatātmabhiḥ — You can be known by the self-controlled — and the purport’s swan and lotus."
  },
  sound:{
    title:"🔔 Swan Song Sound Drill",
    intro:"Chanting is the swan’s favourite lotus. Sit with a trusted grown-up and chant three times.",
    steps:[["🦢","Swan","Make your arm-swan."],["🌬️","Breathe","One slow, ordinary breath."],["🪷","Lotus","Rest it on your hand-lotus."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","My mind rests at Krishna’s feet!"]],
    prompts:[
      "Round 1 of 3 · Make your arm-swan. Say Hare Krishna softly.",
      "Round 2 of 3 · Glide it gently. Say it again.",
      "Round 3 of 3 · Rest it on the lotus. Say it together: My mind rests at Krishna’s feet!",
      "Three gliding calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: madhusūdana — Krishna chases worries away when we call Him."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"madhusūdana",claps:"ma · dhu · sū · da · na",means:"Krishna, who chases troubles away"},
      {sa:"dehe",claps:"de · he",means:"in the body"}
    ],
    tryIt:"Clap each word. For madhusūdana, sweep your hands like brushing worries away. For dehe, pat your tummy."
  },
  home:{
    remember:"My mind can be a swan that loves to rest at Krishna’s lotus feet!",
    week:"Each day this week, choose one lotus (chanting, hearing, offering or remembering) and do it with a grown-up.",
    ask:"Which lotus did your swan-mind rest on today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 8.2, Arjuna asks: Who is the Lord of sacrifice, and how does He live in the body, O Madhusūdana? And how can those engaged in devotional service know You at the time of death?",
      "In the purport, Śrīla Prabhupāda explains the question about Indra or Viṣṇu as Lord of sacrifice, and that Arjuna calls Kṛṣṇa Madhusūdana (slayer of the demon Madhu) to ask Him to destroy his doubts. He stresses that devotional practice is tested at the time of death, when bodily disturbance makes remembrance hard, and quotes King Kulaśekhara’s prayer to leave the body while healthy so his swan-like mind can enter the stem of the Lord’s lotus feet.",
      "For children we keep the swan-and-lotus picture and say “the very end of the journey here”. King Kulaśekhara’s wish about dying and the demon story are left for older learners.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: prayāṇa-kāle ca kathaṁ jñeyo ’si niyatātmabhiḥ.",
      "Fix-It Conversation: madhusūdana.",
      "The Swan Finds the Lotus: jñeyo ’si niyatātmabhiḥ.",
      "Fearless Sound Drill: madhusūdana."
    ]
  }
});
