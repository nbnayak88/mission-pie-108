/* Little Explorers · BG 12.03-04 · A Soul in Everyone
   Source: https://vedabase.io/en/library/bg/12/3-4/ (verses, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/12/3-4",{
  title:"A Soul in Everyone",
  source:"https://vedabase.io/en/library/bg/12/3-4/",
  who:"Krishna says: “Those who meditate on the unseen, faceless Brahman, who control their senses, treat everyone equally and work for the good of all, also reach Me in the end.”",
  teaches:"Śrīla Prabhupāda explains that people who take this harder, indirect path still come to Krishna in the end, often after many lifetimes. A person who truly sees the Supersoul everywhere is not envious of anyone. They see the soul inside every body, whether a person or an animal. Śrīla Prabhupāda says this path is very difficult for most people.",
  eee:["🥰 Emotion · Gentle and caring, like looking at every creature and seeing a friend","🐜 Exaggeration · If you had special soul-glasses, you’d see a tiny spark of light inside every ant, every cow, every bird and every person, millions and millions of little sparks twinkling everywhere!","👓 Embodiment · Make glasses with your fingers, look around and say, “A soul in you, and you, and you!”"],
  prabhupada:"Śrīla Prabhupāda explains that those who do not directly worship Kṛṣṇa but who attempt to achieve the same goal by an indirect process also ultimately achieve the same goal, Śrī Kṛṣṇa. After many births the man in wisdom seeks refuge in Kṛṣṇa, knowing that Vāsudeva is all. To approach the Supersoul within, one has to control the senses, serve everyone and work for the welfare of all. One who realises this envies no one; he sees no difference between man and animal, because he sees the soul, not the outer covering. But for the common man, this method of impersonal realisation is very difficult.",
  core:{
    title:"👓 Soul-Glasses",
    line:"There is a soul inside every creature, so I am kind to all!",
    story:[
      "If you had special soul-glasses, you’d see a tiny spark of light inside every ant, every cow, every bird and every person, millions and millions of little sparks twinkling everywhere!",
      "Krishna said that those who treat everyone equally and work for the good of all also come to Him. Śrīla Prabhupāda says such a person sees the soul, not just the outside, so they envy no one and are kind to every creature."
    ],
    tryIt:"Make glasses with your fingers, look around and say, “A soul in you, and you, and you!”",
    eee:"Emotion: gentle and caring. Exaggeration: millions of soul-sparks twinkling everywhere. Embodiment: finger soul-glasses.",
    anchor:"Verse connection: sarva-bhūta-hite ratāḥ — delighting in the good of all beings."
  },
  fix:{
    title:"🤔 “Animals don’t matter.”",
    talk:[
      ["Child","It’s just a bug. It doesn’t matter if I squish it."],
      ["Grown-up","What would you see if you had soul-glasses on?"],
      ["Child","A little soul-spark inside the bug?"],
      ["Grown-up","Yes! Śrīla Prabhupāda says a wise person sees the soul inside every body, people and animals."],
      ["Child","So the bug has a soul like me?"],
      ["Grown-up","It does. That’s why we can be gentle with every creature."],
      ["Child","I’ll help the bug outside instead!"]
    ],
    tryIt:"Next time you see a little creature, be gentle. Help it outside or let it go on its way.",
    anchor:"Verse connection: sarvatra sama-buddhayaḥ — seeing everyone equally. Thinking animals don’t matter is our everyday example."
  },
  game:{
    type:"spot",
    title:"👓 Find the Souls",
    walk:"Walk with a grown-up and look for living creatures: birds, ants, a dog, a cat, people. For each one, say softly, “There’s a soul in you!”",
    seated:"Each time you find a soul, make soul-glasses with your fingers.",
    play:"Put on your soul-glasses first. Then tap the village to find the four living creatures with a soul inside.",
    board:"Find the Souls",
    fieldLabel:"The village",
    unlock:{btn:"👓 Put on my soul-glasses",hint:"The souls are hiding! Tap the button to put on your soul-glasses first.",msg:"Soul-glasses on! Now tap the village to find the four living creatures."},
    tellAsk:"Why is there a soul inside?",
    toldMsg:"Yes! A soul, just like you. Keep looking.",
    winMsg:"You found all four! A person, a cow, a dog and a tiny ant: each one has a soul inside.",
    memStart:"You found them all! Memory mode: they are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🪣",name:"A bucket",msg:"Just a bucket. No soul inside. Keep looking!"},
      {emoji:"🧑",name:"A person",target:true,found:"A person! Why is there a soul inside?",tell:{right:"Every living being has a soul.",silly:"Only people with hats have souls.",sillyMsg:"Every living being has one! Try again."}},
      {emoji:"🪑",name:"A chair",msg:"Just a chair. Keep looking!"},
      {emoji:"🐄",name:"A cow",target:true,found:"A cow! Why is there a soul inside?",tell:{right:"Animals have souls too.",silly:"Cows are just milk machines.",sillyMsg:"The cow has a soul! Try again."}},
      {emoji:"⚽",name:"A ball",msg:"Just a ball. Keep looking!"},
      {emoji:"🐕",name:"A dog",target:true,found:"A dog! Why is there a soul inside?",tell:{right:"The soul is the same, only the body is different.",silly:"Dogs don’t feel anything.",sillyMsg:"The dog has a soul and feelings! Try again."}},
      {emoji:"👟",name:"A shoe",msg:"Just a shoe. Keep looking!"},
      {emoji:"🐜",name:"A tiny ant",target:true,found:"A tiny ant! Why is there a soul inside?",tell:{right:"Even the tiniest creature has a soul.",silly:"It’s too small to have a soul.",sillyMsg:"No one is too small! Try again."}},
      {emoji:"🧺",name:"A basket",msg:"Just a basket. Keep looking!"},
      {emoji:"☕",name:"A cup",msg:"Just a cup. Keep looking!"}
    ],
    badge:"🏅 Soul-Glasses Badge! You learned that every creature has a soul, so we are kind to all.",
    ages35:"A grown-up helps tap the tiles and names each one. The child makes soul-glasses for each creature found.",
    ages68:"Find all four, then play memory mode. Then draw a row of creatures, big and small, each with a little glowing spark inside.",
    anchor:"Verse connection: te prāpnuvanti mām eva — they also reach Me."
  },
  sound:{
    title:"🔔 Kind to All Sound Drill",
    intro:"Krishna lives with the soul in every heart. We can chant His names for every creature. Sit with a trusted grown-up and chant three times.",
    steps:[["👓","Look","Make soul-glasses."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Kind","Put your hand on your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Kind to everyone!"]],
    prompts:[
      "Round 1 of 3 · Soul-glasses on. Say Hare Krishna softly.",
      "Round 2 of 3 · Hand on heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Kind to everyone!",
      "Three kind calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: sama-buddhayaḥ — seeing everyone equally."
  },
  word:{
    title:"Two words from the verses",
    cards:[
      {sa:"sama",claps:"sa · ma",means:"equal, the same"},
      {sa:"hita",claps:"hi · ta",means:"the good, what helps"}
    ],
    tryIt:"Clap each word. For sama, hold your hands level like a balance. For hita, give a helping hand."
  },
  home:{
    remember:"There is a soul inside every creature, so I am kind to all!",
    week:"This week, be gentle with every creature you meet, and say, “There’s a soul in you.”",
    ask:"Which creature were you kind to today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 12.3–4, Kṛṣṇa says: But those who fully worship the unmanifested, that which lies beyond the perception of the senses, the all-pervading, inconceivable, unchanging, fixed and immovable, the impersonal conception of the Absolute Truth, by controlling the various senses and being equally disposed to everyone, such persons, engaged in the welfare of all, at last achieve Me.",
      "In the purport, Śrīla Prabhupāda explains that those on the indirect, impersonal path also ultimately reach Kṛṣṇa, often after many births; that they must control the senses and work for the welfare of all; that one who realises the Supersoul envies no one and sees the soul rather than the body, in man or animal; and that this path is very difficult for the common person.",
      "The children’s lesson focuses on the practical fruit of this teaching, seeing the soul in every creature and being gentle with all.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: sarva-bhūta-hite ratāḥ.",
      "Fix-It Conversation: sarvatra sama-buddhayaḥ.",
      "Find the Souls: te prāpnuvanti mām eva.",
      "Fearless Sound Drill: sama-buddhayaḥ."
    ]
  }
});
