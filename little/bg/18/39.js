/* Little Explorers · BG 18.39 · The Pyjama Day Puzzle
   Source: https://vedabase.io/en/library/bg/18/39/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/18/39",{
  title:"The Pyjama Day Puzzle",
  source:"https://vedabase.io/en/library/bg/18/39/",
  who:"Krishna says: “Happiness in ignorance is foggy from beginning to end. It comes from too much sleep, laziness and confusion, and it keeps us from knowing who we really are.”",
  teaches:"Śrīla Prabhupāda explains that someone who takes pleasure only in laziness and too much sleep is in ignorance, and such ‘happiness’ isn’t really happy at the start or the end. Rest is good and our bodies need sleep. But lazing about all day doesn’t bring real joy. Waking up bright for Krishna does!",
  eee:["🌞 Emotion · Bright and awake, like a rooster’s cheerful morning song","🛌 Exaggeration · Imagine staying in pyjamas so long that a bird builds a nest in your hair and a snail moves into your slipper, and you’re still yawning “five more minutes…”","🌞 Embodiment · Yawn and flop like a sleepy sloth, then spring up, stretch tall like the morning sun and say “Wake up for Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that one who takes pleasure in laziness and in sleep is certainly in the mode of darkness, ignorance, and one who has no idea how to act and how not to act is also in the mode of ignorance. For the person in ignorance everything is illusion; there is no happiness either in the beginning or at the end. For the person in passion there might be some kind of ephemeral happiness in the beginning and distress at the end, but for the person in ignorance there is only distress both in the beginning and at the end. The full purport is summarised in the parent note.",
  core:{
    title:"🛌 The Bird’s Nest Hair",
    line:"Rest is good, but real joy comes from waking up bright for Krishna!",
    story:[
      "Imagine staying in pyjamas so long that a bird builds a nest in your hair and a snail moves into your slipper, and you’re still yawning “five more minutes…”",
      "Krishna told Arjuna that happiness from too much sleep and laziness is foggy from beginning to end. Śrīla Prabhupāda says it isn’t really happy at the start or the end."
    ],
    tryIt:"Yawn and flop like a sleepy sloth, then spring up, stretch tall like the morning sun and say “Wake up for Krishna!”",
    eee:"Emotion: bright and awake. Exaggeration: a bird’s nest in your hair from staying in pyjamas. Embodiment: sloth flop, then sunrise stretch.",
    anchor:"Verse connection: nidrālasya-pramādottham — arising from too much sleep, laziness and confusion."
  },
  fix:{
    title:"🦥 “I just want to lie here all day.”",
    talk:[
      ["Child","It’s Saturday! I just want to lie on the sofa all day in my pyjamas."],
      ["Grown-up","A cosy rest can be lovely! How did you feel last time you stayed on the sofa all day?"],
      ["Child","Kind of bored… and grumpy by the evening."],
      ["Grown-up","Krishna says too much laziness isn’t really happy at the start or the end. Śrīla Prabhupāda says waking up for Krishna brings real joy."],
      ["Child","So I can rest a bit, and then do something?"],
      ["Grown-up","Exactly! A little rest, then let’s get dressed and make a garland for Krishna together."],
      ["Child","Okay, pyjamas off! Can I pick the flowers?"]
    ],
    tryIt:"On a lazy day, rest a little, then choose one bright activity for Krishna, like singing, helping or making something.",
    anchor:"Verse connection: mohanam ātmanaḥ — clouding who we really are. Wanting to laze all day is our everyday example."
  },
  game:{
    type:"spot",
    title:"🌞 Wake-Up Treasure Hunt",
    walk:"One morning, with a grown-up, open the curtains, stretch, get dressed and go outside for a few minutes of fresh air. Say, “Good morning, Krishna!”",
    seated:"Each time you find a wake-up treasure, stretch your arms up like the sun.",
    play:"Ring the morning bell first. Then tap the bedroom to find four wake-up treasures!",
    board:"Wake-Up Treasure Hunt",
    fieldLabel:"The bedroom",
    unlock:{btn:"🔔 Ring the morning bell",hint:"The bell hasn’t rung yet! Tap the button to ring it first.",msg:"Ding-ding! Good morning! Now tap the bedroom to find the wake-up treasures."},
    tellAsk:"Who do we wake up for?",
    toldMsg:"Yes! We wake up bright for Krishna. Keep looking.",
    winMsg:"You found all four! Opening the curtains, getting dressed, saying good morning to Krishna and going out to play are bright wake-up treasures.",
    memStart:"You found them all! Memory mode: they’re hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🛏️",name:"A messy bed",msg:"Just the bed. Keep looking!"},
      {emoji:"🪟",name:"Opening the curtains",target:true,found:"Opening the curtains to let the sun in! Who do we wake up for?",tell:{right:"For Krishna!",silly:"For the pillow.",sillyMsg:"We wake up for Krishna! Try again."}},
      {emoji:"🧦",name:"A sock on the floor",msg:"Just a sock. Keep looking!"},
      {emoji:"👕",name:"Getting dressed",target:true,found:"Getting dressed for the day! Who do we wake up for?",tell:{right:"For Krishna!",silly:"For the wardrobe.",sillyMsg:"We wake up for Krishna! Try again."}},
      {emoji:"🧸",name:"A teddy bear",msg:"Just a teddy. Keep looking!"},
      {emoji:"🙏",name:"Saying good morning to Krishna",target:true,found:"Saying good morning to Krishna! Who do we wake up for?",tell:{right:"For Krishna!",silly:"For the alarm clock.",sillyMsg:"We wake up for Krishna! Try again."}},
      {emoji:"🕯️",name:"A night-light",msg:"Just a night-light. Keep looking!"},
      {emoji:"⚽",name:"Going out to play",target:true,found:"Going outside to play in Krishna’s world! Who do we wake up for?",tell:{right:"For Krishna!",silly:"For nobody.",sillyMsg:"We wake up for Krishna! Try again."}},
      {emoji:"📚",name:"A bookshelf",msg:"Just books. Keep looking!"},
      {emoji:"🪞",name:"A mirror",msg:"Just a mirror. Keep looking!"}
    ],
    badge:"🏅 Bright Morning Badge! You learned that rest is good, and real joy comes from waking up bright for Krishna.",
    ages35:"A grown-up helps tap the tiles and names each treasure. The child stretches up like the sun for each one found.",
    ages68:"Find all four, then play memory mode. Then make a picture checklist of your own four wake-up steps and use it every morning this week.",
    anchor:"Verse connection: tat tāmasam udāhṛtam — that is called happiness in ignorance."
  },
  sound:{
    title:"🌞 Good Morning Sound Drill",
    intro:"Chanting in the morning wakes up our heart for Krishna. Sit with a trusted grown-up and chant three times.",
    steps:[["🦥","Yawn","A big sleepy yawn."],["🌬️","Breathe","One slow, ordinary breath."],["🌞","Stretch","Stretch up like the sun."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Good morning, Krishna!"]],
    prompts:[
      "Round 1 of 3 · Stretch up. Say Hare Krishna softly.",
      "Round 2 of 3 · Bright eyes. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Good morning, Krishna!",
      "Three bright calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: nidrā — sleep."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"nidrā",claps:"ni · drā",means:"sleep"},
      {sa:"ālasya",claps:"ā · las · ya",means:"laziness"}
    ],
    tryIt:"Clap each word. For nidrā, rest your head on your hands. For ālasya, flop, then sit up bright."
  },
  home:{
    remember:"Rest is good, but real joy comes from waking up bright for Krishna!",
    week:"This week, make a family morning routine: curtains open, ‘Good morning, Krishna!’, a stretch, and a short song together.",
    ask:"Is lazing about all day really happy?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 18.39, Krishna says: And that happiness which is blind to self-realization, which is delusion from beginning to end and which arises from sleep, laziness and illusion is said to be of the nature of ignorance.",
      "In the purport, Śrīla Prabhupāda explains that one who takes pleasure in laziness and sleep is in ignorance, as is one who has no idea how to act and how not to act. For such a person everything is illusion, with no happiness at the beginning or the end; in passion there may be passing happiness at first and distress at the end, but in ignorance there is only distress from beginning to end.",
      "Children need plenty of sleep and rest. We never shame rest or tiredness; we encourage bright, active times alongside it.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: nidrālasya-pramādottham.",
      "Fix-It Conversation: mohanam ātmanaḥ.",
      "Wake-Up Treasure Hunt: tat tāmasam udāhṛtam.",
      "Fearless Sound Drill: nidrā."
    ]
  }
});
