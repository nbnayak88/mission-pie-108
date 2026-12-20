/* Little Explorers · BG 18.30 · The Wise Owl Knows
   Source: https://vedabase.io/en/library/bg/18/30/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/18/30",{
  title:"The Wise Owl Knows",
  source:"https://vedabase.io/en/library/bg/18/30/",
  who:"Krishna says: “Understanding in goodness knows what to do and what not to do, what to be careful of and what not to fear, and what ties us up and what sets us free.”",
  teaches:"Śrīla Prabhupāda explains that good understanding means doing what Krishna’s teachings say, and not doing what they don’t guide us to do. Without that guidance we get tangled up. With it, we know how to act and become free. Krishna’s teachings are like a wise owl’s eyes that see clearly even in the dark.",
  eee:["🦉 Emotion · Calm and clear, like an owl who sees everything in the night","👀 Exaggeration · Imagine an owl with eyes as big as dinner plates, seeing every path in the forest at night, saying, “That way, yes! That way, no!”","🦉 Embodiment · Make big owl eyes with your fingers, turn your head slowly left and right, then point and say “This way, for Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that performing actions in terms of the directions of the scriptures is called pravṛtti, or executing actions that are deserved to be performed, and actions which are not so directed should not be performed. One who does not know the scriptural directions becomes entangled in the actions and reactions of work. Understanding which discriminates by intelligence is situated in the mode of goodness. The full purport is summarised in the parent note.",
  core:{
    title:"👀 The Dinner-Plate Eyes",
    line:"Krishna’s teachings help me see what to do, and what not to do!",
    story:[
      "Imagine an owl with eyes as big as dinner plates, seeing every path in the forest at night, saying, “That way, yes! That way, no!”",
      "Krishna told Arjuna that understanding in goodness knows what to do and what not to do, what to be careful of and what not to fear. Śrīla Prabhupāda says Krishna’s teachings are the guide that keeps us from getting tangled."
    ],
    tryIt:"Make big owl eyes with your fingers, turn your head slowly left and right, then point and say “This way, for Krishna!”",
    eee:"Emotion: calm and clear. Exaggeration: owl eyes as big as dinner plates. Embodiment: owl eyes, head turns and pointing.",
    anchor:"Verse connection: kāryākārye bhayābhaye — what to do and not do, what to fear and not fear."
  },
  fix:{
    title:"😨 “I’m scared of everything, and nothing at all!”",
    talk:[
      ["Child","I’m scared to ask my teacher a question. But I’m not scared to climb on the high wall."],
      ["Grown-up","Hmm! What did Krishna say good understanding knows?"],
      ["Child","What to be careful of, and what not to fear."],
      ["Grown-up","Yes. Asking a question is safe and good, so no need to fear it. A high wall can hurt you, so we’re careful."],
      ["Child","So I had it the wrong way round?"],
      ["Grown-up","A little! Śrīla Prabhupāda says Krishna’s teachings and our grown-ups help us see clearly, like wise owl eyes."],
      ["Child","Then tomorrow I’ll ask my question. And I’ll stay off the wall."]
    ],
    tryIt:"Talk with a grown-up about one thing to be careful of and one thing you don’t need to fear.",
    anchor:"Verse connection: bandhaṁ mokṣaṁ ca yā vetti — which knows what ties us and what frees us. Mixing up what to fear is our everyday example."
  },
  game:{
    type:"spot",
    title:"🦉 Wise Owl Hunt",
    walk:"On a walk with a grown-up, play ‘wise owl’: point out one thing to be careful of, like a busy road, and one thing you don’t need to fear, like a friendly greeting.",
    seated:"Each time you find a wise choice, make owl eyes and say “Hoo-hoo!”",
    play:"Wake the owl first. Then tap the park to find four wise choices!",
    board:"Wise Owl Hunt",
    fieldLabel:"The park",
    unlock:{btn:"🦉 Wake the wise owl",hint:"The owl is still asleep! Tap the button to wake it first.",msg:"The owl is awake! Now tap the park to find the wise choices."},
    tellAsk:"Is this wise?",
    toldMsg:"Yes! That’s wise understanding. Keep looking.",
    winMsg:"You found all four! Holding hands at the road, asking questions, staying away from the deep pond and saying sorry are all wise choices.",
    memStart:"You found them all! Memory mode: they’re hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🌳",name:"A tree",msg:"Just a tree. Keep looking!"},
      {emoji:"🤝",name:"Holding a grown-up’s hand at the road",target:true,found:"Holding hands at the road! Is that wise?",tell:{right:"Yes, roads need care.",silly:"No, roads are for running.",sillyMsg:"Roads need care! Try again."}},
      {emoji:"🪨",name:"A rock",msg:"Just a rock. Keep looking!"},
      {emoji:"🙋",name:"Asking the teacher a question",target:true,found:"Asking a question! Is that wise?",tell:{right:"Yes, no need to fear it.",silly:"No, questions are scary.",sillyMsg:"Questions are safe and good! Try again."}},
      {emoji:"🌼",name:"A flower",msg:"Just a flower. Keep looking!"},
      {emoji:"🏞️",name:"Staying back from the deep pond",target:true,found:"Staying back from deep water! Is that wise?",tell:{right:"Yes, deep water needs care.",silly:"No, jump right in.",sillyMsg:"Deep water needs care! Try again."}},
      {emoji:"🪑",name:"A bench",msg:"Just a bench. Keep looking!"},
      {emoji:"💛",name:"Saying sorry when I made a mistake",target:true,found:"Saying sorry! Is that wise?",tell:{right:"Yes, it sets my heart free.",silly:"No, never say sorry.",sillyMsg:"Saying sorry is wise and brave! Try again."}},
      {emoji:"🐿️",name:"A squirrel",msg:"Just a squirrel. Keep looking!"},
      {emoji:"⛲",name:"A fountain",msg:"Just a fountain. Keep looking!"}
    ],
    badge:"🏅 Wise Owl Eyes Badge! You learned that Krishna’s teachings help us know what to do and what not to do.",
    ages35:"A grown-up helps tap the tiles and names each wise choice. The child makes owl eyes and says “Hoo-hoo!” for each one found.",
    ages68:"Find all four, then play memory mode. Then make a two-column list with a grown-up: ‘Be careful of’ and ‘No need to fear’.",
    anchor:"Verse connection: buddhiḥ sā pārtha sāttvikī — that understanding, O Pārtha, is in goodness."
  },
  sound:{
    title:"🦉 Wise Owl Sound Drill",
    intro:"Chanting helps our understanding see clearly. Sit with a trusted grown-up and chant three times.",
    steps:[["🦉","Owl eyes","Make big owl eyes."],["🌬️","Breathe","One slow, ordinary breath."],["👉","Point","Point the right way."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","This way, for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Owl eyes. Say Hare Krishna softly.",
      "Round 2 of 3 · Point the right way. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: This way, for Krishna!",
      "Three wise calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: pārtha — Krishna speaks lovingly to Arjuna."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"abhaya",claps:"a · bha · ya",means:"no need to fear"},
      {sa:"mokṣa",claps:"mok · ṣa",means:"being set free"}
    ],
    tryIt:"Clap each word. For abhaya, hold up your palm like a calm ‘all is well’. For mokṣa, spread your arms like wings."
  },
  home:{
    remember:"Krishna’s teachings help me see what to do, and what not to do!",
    week:"This week, read one short teaching from the Gītā together and talk about what it tells us to do, or not do.",
    ask:"What helps us know what to do and what not to do?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 18.30, Krishna says: O son of Pṛthā, that understanding by which one knows what ought to be done and what ought not to be done, what is to be feared and what is not to be feared, what is binding and what is liberating, is in the mode of goodness.",
      "In the purport, Śrīla Prabhupāda explains that performing actions in terms of scriptural directions is pravṛtti, and actions not so directed should not be performed. One who does not know the scriptural directions becomes entangled in action and reaction. Understanding that discriminates by intelligence is in goodness.",
      "With children, ‘what to fear’ means real safety dangers with a grown-up present, like roads and deep water. We never use fear of Krishna or punishment.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: kāryākārye bhayābhaye.",
      "Fix-It Conversation: bandhaṁ mokṣaṁ ca yā vetti.",
      "Wise Owl Hunt: buddhiḥ sā pārtha sāttvikī.",
      "Fearless Sound Drill: pārtha."
    ]
  }
});
