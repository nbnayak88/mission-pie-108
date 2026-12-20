/* Little Explorers · BG 10.17 · How Can I Always Remember You?
   Source: https://vedabase.io/en/library/bg/10/17/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/10/17",{
  title:"How Can I Always Remember You?",
  source:"https://vedabase.io/en/library/bg/10/17/",
  who:"Arjuna says to Krishna: “O greatest mystic, how can I always think of You and know You? In which things should I remember You, O Supreme Lord?”",
  teaches:"Śrīla Prabhupāda explains that Arjuna asks this kindly for everyone. Many people find it hard to think of Krishna all the time, because they mostly think of the things around them. So Arjuna asks Krishna to show how He can be remembered in the things we see, so even those things can remind us of Him.",
  eee:["🥰 Emotion · Eager and loving, like wanting to think about your best friend all day","🔦 Exaggeration · Arjuna wants a Krishna-detector! He points it at the sun, beep! At the ocean, beep beep! At a mountain, BEEP! Everywhere he points, it beeps: “Krishna is here!”","🔦 Embodiment · Hold a pretend detector and point it around the room: “Beep! Krishna reminder!”"],
  prabhupada:"Śrīla Prabhupāda explains that, as stated in the previous chapter, the Supreme Personality of Godhead is covered by His yoga-māyā. Only surrendered souls and devotees can see Him; others cannot. Now Arjuna is convinced that his friend Kṛṣṇa is the Supreme Godhead, but he wants to know the general process by which the all-pervading Lord can be understood by the common man. Arjuna is inquiring not for himself but for the whole of humanity, because as a Vaiṣṇava, a devotee, he is merciful. He addresses Kṛṣṇa as yogin because Śrī Kṛṣṇa is the master of the yoga-māyā energy by which He is covered and uncovered to the common man. The common man who has no love for Kṛṣṇa cannot always think of Kṛṣṇa; therefore he has to think materially. Arjuna is considering the mode of thinking of the materialistic persons of this world. The words keṣu keṣu ca bhāveṣu refer to material nature, for the word bhāva means physical things. Because materialists cannot understand Kṛṣṇa spiritually, they are advised to concentrate the mind on physical things and try to see how Kṛṣṇa is manifested by physical representations.",
  core:{
    title:"🔦 The Krishna-Detector",
    line:"Everything I see can remind me of Krishna!",
    story:[
      "Arjuna wants a Krishna-detector! He points it at the sun, beep! At the ocean, beep beep! At a mountain, BEEP! Everywhere he points, it beeps: “Krishna is here!”",
      "Arjuna asked Krishna, “How can I always think of You? In which things should I remember You?” Śrīla Prabhupāda says Arjuna asked kindly for everyone, so that even the things we see every day can remind us of Krishna."
    ],
    tryIt:"Hold a pretend detector and point it around the room: “Beep! Krishna reminder!”",
    eee:"Emotion: eager and loving. Exaggeration: a detector that beeps at everything. Embodiment: pointing a pretend detector around the room.",
    anchor:"Verse connection: kathaṁ vidyām ahaṁ yogiṁs tvāṁ sadā paricintayan — how shall I know You, always thinking of You?"
  },
  fix:{
    title:"🙈 “I forget about Krishna when I’m playing.”",
    talk:[
      ["Child","When I’m playing, I forget all about Krishna."],
      ["Grown-up","That’s honest. Playing is fun, and it’s easy to forget."],
      ["Child","How can I remember Him more?"],
      ["Grown-up","Arjuna asked Krishna the same question! Krishna showed him that things all around us can remind us of Him."],
      ["Child","Like what?"],
      ["Grown-up","Like the sunshine on your playground, or the water you drink after running."],
      ["Child","So when I see the sun, I can think, “Hi, Krishna!”"]
    ],
    tryIt:"Pick one thing you see every day, like the sun or your water cup, and make it your Krishna reminder.",
    anchor:"Verse connection: sadā paricintayan — always thinking of You. Forgetting Krishna while playing is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔍 Krishna Reminders Everywhere",
    walk:"Walk outside with a grown-up and use your pretend Krishna-detector. Beep at the sun, water, a flower and a cow (or any animal): “Krishna reminder!”",
    seated:"Each time you find a reminder, point your detector and say, “Beep!”",
    play:"Switch on your Krishna-detector first. Then tap the countryside to find four things that remind you of Krishna.",
    board:"Krishna Reminders Everywhere",
    fieldLabel:"The countryside",
    unlock:{btn:"🔦 Switch on my Krishna-detector",hint:"The reminders are hiding! Tap the button to switch on your Krishna-detector first.",msg:"Detector on! Now tap the countryside to find the Krishna reminders."},
    tellAsk:"How does this remind you of Krishna?",
    toldMsg:"Beep! A Krishna reminder. Keep looking.",
    winMsg:"You found all four reminders! Just like Arjuna asked, the things we see every day can help us think of Krishna.",
    memStart:"You found them all! Memory mode: the reminders are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🪨",name:"A rock",msg:"Just a rock. Keep looking!"},
      {emoji:"☀️",name:"The bright sun",target:true,found:"The bright sun! How does it remind you of Krishna?",tell:{right:"Krishna gives the sun its shine.",silly:"The sun is just a big lamp nobody made.",sillyMsg:"Krishna made it shine! Try again."}},
      {emoji:"🚜",name:"A tractor",msg:"Just a tractor. Keep looking!"},
      {emoji:"💧",name:"Cool water",target:true,found:"Cool water! How does it remind you of Krishna?",tell:{right:"Krishna is the sweet taste of water.",silly:"Water comes from the tap and that’s all.",sillyMsg:"Krishna gives water its taste! Try again."}},
      {emoji:"🧱",name:"A brick wall",msg:"Just a wall. Keep looking!"},
      {emoji:"🐄",name:"A gentle cow",target:true,found:"A gentle cow! How does she remind you of Krishna?",tell:{right:"Krishna loves cows and plays with them.",silly:"Cows only care about grass.",sillyMsg:"Krishna is the cowherd boy! Try again."}},
      {emoji:"🪣",name:"A bucket",msg:"Just a bucket. Keep looking!"},
      {emoji:"🪷",name:"A lotus flower",target:true,found:"A lotus flower! How does it remind you of Krishna?",tell:{right:"Krishna’s eyes and feet are like lotuses.",silly:"It’s just a pink plant.",sillyMsg:"It’s a Krishna reminder! Try again."}},
      {emoji:"🚧",name:"A road sign",msg:"Just a sign. Keep looking!"},
      {emoji:"📦",name:"A box",msg:"Just a box. Keep looking!"}
    ],
    badge:"🏅 Krishna-Detector Badge! You learned that, as Arjuna asked, the things we see every day can remind us of Krishna.",
    ages35:"A grown-up reads each find. The child points the pretend detector and says “Beep!” for each reminder.",
    ages68:"After playing, choose three things in your home to be your daily Krishna reminders, and tell your family.",
    anchor:"Verse connection: keṣu keṣu ca bhāveṣu cintyo ’si — in which things are You to be remembered?"
  },
  sound:{
    title:"🔔 Beep! Krishna Sound Drill",
    intro:"Chanting is the best Krishna reminder of all. Sit with a trusted grown-up and chant three times.",
    steps:[["🔦","Detect","Hold your pretend detector."],["🌬️","Breathe","One slow, ordinary breath."],["💖","Heart","Point it at your heart: beep!"],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is everywhere!"]],
    prompts:[
      "Round 1 of 3 · Hold your detector. Say Hare Krishna softly.",
      "Round 2 of 3 · Point it at your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is everywhere!",
      "Three beeping calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: sadā paricintayan — always thinking of You."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sadā",claps:"sa · dā",means:"always"},
      {sa:"yogin",claps:"yo · gin",means:"the greatest mystic"}
    ],
    tryIt:"Clap each word. For sadā, trace a circle that never stops. For yogin, sit very still and straight."
  },
  home:{
    remember:"Everything I see can remind me of Krishna!",
    week:"This week, choose one Krishna reminder for each day (the sun, water, a flower) and say “Beep!” when you see it.",
    ask:"What reminded you of Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 10.17, Arjuna says: O Kṛṣṇa, O supreme mystic, how shall I constantly think of You, and how shall I know You? In what various forms are You to be remembered, O Supreme Personality of Godhead?",
      "In the purport, Śrīla Prabhupāda explains that the Lord is covered by yoga-māyā from those without devotion, that Arjuna asks compassionately for humanity, that materialists cannot think of Kṛṣṇa spiritually, and so they are advised to see Kṛṣṇa’s manifestations in physical things.",
      "For children we turn this into a joyful habit: everyday things as Krishna reminders. The coming verses list many of them.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: kathaṁ vidyām ahaṁ yogiṁs tvāṁ sadā paricintayan.",
      "Fix-It Conversation: sadā paricintayan.",
      "Krishna Reminders Everywhere: keṣu keṣu ca bhāveṣu cintyo ’si.",
      "Fearless Sound Drill: sadā paricintayan."
    ]
  }
});
