/* Little Explorers · BG 09.33 · A Visit Here, My Home With Krishna
   Source: https://vedabase.io/en/library/bg/9/33/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/9/33",{
  title:"A Visit Here, My Home With Krishna",
  source:"https://vedabase.io/en/library/bg/9/33/",
  who:"Krishna tells Arjuna: “If everyone can come to Me, how much more the good teachers, the devotees and the saintly kings! So, now that you have come to this world, which doesn’t last and isn’t forever happy, love and serve Me.”",
  teaches:"Śrīla Prabhupāda explains that this world is temporary. It is not false, but it doesn’t last, and nobody finds forever-happiness here. Our real home is Krishna’s eternal world, full of joy. Arjuna, from a saintly royal family, is told to love Krishna and go home, and so can everyone.",
  eee:["😊 Emotion · Cosy and hopeful, like knowing you’ll go home after a fun day out","🏖️ Exaggeration · You build the biggest sandcastle on the beach, with towers and flags and a moat, and swoosh, one wave and it’s gone! But in your pocket is a shiny ticket home to Krishna that no wave can ever wash away","🏠 Embodiment · Make a roof over your head with your hands and smile: “Krishna’s home is my forever home!”"],
  prabhupada:"Śrīla Prabhupāda explains that in this material world there are classifications of people, but, after all, this world is not a happy place for anyone. It is clearly stated here, anityam asukhaṁ lokam: this world is temporary and full of troubles, not fit for any sane gentleman. The world is temporary, not false; some philosophers say it is false, but we can understand from Bhagavad-gītā that it is not false but temporary. Beyond it there is the spiritual world, which is eternal and blissful. Arjuna was born in a saintly royal family, and to him also the Lord says, “Take to My devotional service and come quickly back to Godhead, back home.” No one should remain in this temporary world. Everyone should become attached to the Supreme Personality of Godhead so that he can be eternally happy. Devotional service to the Supreme Lord is the only process by which all problems of all classes of men can be solved. Everyone should therefore take to Kṛṣṇa consciousness and make his life perfect.",
  core:{
    title:"🏖️ The Sandcastle and the Ticket Home",
    line:"This world is a visit. My forever home is with Krishna!",
    story:[
      "You build the biggest sandcastle on the beach, with towers and flags and a moat, and swoosh, one wave and it’s gone! But in your pocket is a shiny ticket home to Krishna that no wave can ever wash away.",
      "Krishna told Arjuna that this world doesn’t last forever, so while we’re here, let’s love Him. Śrīla Prabhupāda says the world is real but temporary, and Krishna’s home is forever and full of joy. Loving Krishna is how everyone gets home."
    ],
    tryIt:"Make a roof over your head with your hands and smile: “Krishna’s home is my forever home!”",
    eee:"Emotion: cosy and hopeful. Exaggeration: a giant sandcastle and one swoosh. Embodiment: the hand-roof.",
    anchor:"Verse connection: anityam asukhaṁ lokam imaṁ prāpya bhajasva mām — having come to this temporary world, love and serve Me."
  },
  fix:{
    title:"😭 “My ice cream melted!”",
    talk:[
      ["Child","My ice cream melted before I could finish it!"],
      ["Grown-up","Oh no, that’s so disappointing. Melting happens so fast."],
      ["Child","Why can’t good things stay?"],
      ["Grown-up","Krishna says the things of this world don’t last forever. That’s just how this world is."],
      ["Child","Does anything last forever?"],
      ["Grown-up","Krishna, His home and our love for Him last forever. Those never melt."],
      ["Child","Then I’ll keep loving Krishna. And maybe have another ice cream another day!"]
    ],
    tryIt:"Next time something ends, like a game or a treat, say, “That was a visit. Krishna is forever!”",
    anchor:"Verse connection: anityam — not lasting. A melted ice cream is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔍 Find the Forever Things",
    walk:"Walk with a grown-up and spot things that change: a leaf, a puddle, a cloud. For each, say, “A visit!” Then put your hand on your heart: “Krishna, forever!”",
    seated:"Each time you find a forever thing, make your hand-roof: “My forever home!”",
    play:"Put on your forever-glasses first. Then tap the beach to find the four things that last forever.",
    board:"Find the Forever Things",
    fieldLabel:"The beach",
    unlock:{btn:"✨ Put on my forever-glasses",hint:"The forever things are hiding! Tap the button to put on your forever-glasses first.",msg:"Forever-glasses on! Now tap the beach to find what lasts forever."},
    tellAsk:"Why does this last forever?",
    toldMsg:"Yes! That never washes away. Keep looking.",
    winMsg:"You found all four forever things! This world is a visit, but Krishna, His home, our love for Him and our soul last forever.",
    memStart:"You found them all! Memory mode: the forever things are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🏰",name:"A sandcastle",msg:"Swoosh, a wave takes it. Just a visit! Keep looking."},
      {emoji:"🪈",name:"Krishna",target:true,found:"Krishna! Why does He last forever?",tell:{right:"He is the eternal Lord, always the same.",silly:"Because He hides from the waves.",sillyMsg:"He never needs to hide! Try again."}},
      {emoji:"🍦",name:"An ice cream",msg:"It melts. Just a visit! Keep looking."},
      {emoji:"🏡",name:"Krishna’s home",target:true,found:"Krishna’s home! Why does it last forever?",tell:{right:"It’s the spiritual world, full of joy that never ends.",silly:"Because it’s made of very strong bricks.",sillyMsg:"Much stronger than bricks: it’s spiritual! Try again."}},
      {emoji:"🫧",name:"A bubble",msg:"Pop! Just a visit. Keep looking."},
      {emoji:"💖",name:"My love for Krishna",target:true,found:"My love for Krishna! Why does it last forever?",tell:{right:"Love given to Krishna is never lost.",silly:"Because I keep it in a jar.",sillyMsg:"It’s kept safe in Krishna’s heart! Try again."}},
      {emoji:"🌊",name:"A wave",msg:"It comes and goes. Just a visit! Keep looking."},
      {emoji:"✨",name:"Me, the soul",target:true,found:"Me, the soul! Why do I last forever?",tell:{right:"The soul is eternal, Krishna’s forever part.",silly:"Because I eat lots of vegetables.",sillyMsg:"It’s even more amazing than that! Try again."}},
      {emoji:"☁️",name:"A cloud",msg:"It floats away. Just a visit! Keep looking."},
      {emoji:"🎈",name:"A balloon",msg:"It drifts off. Just a visit! Keep looking."}
    ],
    badge:"🏅 Forever Finder Badge! You learned that this world is a visit, and Krishna, His home, our love for Him and our soul last forever.",
    ages35:"A grown-up reads each find. The child makes a hand-roof for each forever thing and waves goodbye to each visit thing.",
    ages68:"After playing, draw two columns, “A visit” and “Forever”, and fill them with your own ideas.",
    anchor:"Verse connection: imaṁ prāpya bhajasva mām — having come here, love and serve Me."
  },
  sound:{
    title:"🔔 Forever Home Sound Drill",
    intro:"While we visit this world, chanting keeps us close to our forever home. Sit with a trusted grown-up and chant three times.",
    steps:[["🏠","Roof","Make a roof over your head."],["🌬️","Breathe","One slow, ordinary breath."],["💖","Heart","Hands on your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is my forever home!"]],
    prompts:[
      "Round 1 of 3 · Make your roof. Say Hare Krishna softly.",
      "Round 2 of 3 · Hands on your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is my forever home!",
      "Three forever calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: bhajasva mām — love and serve Me."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"anityam",claps:"a · nit · yam",means:"doesn’t last forever"},
      {sa:"bhajasva",claps:"bha · jas · va",means:"love and serve Krishna"}
    ],
    tryIt:"Clap each word. For anityam, pop a pretend bubble. For bhajasva, put your palms together."
  },
  home:{
    remember:"This world is a visit. My forever home is with Krishna!",
    week:"This week, when something ends, like playtime or a treat, say, “That was a visit. Krishna is forever!”",
    ask:"What forever thing did you do for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 9.33, Kṛṣṇa says: How much more this is so of the righteous brāhmaṇas, the devotees and the saintly kings. Therefore, having come to this temporary, miserable world, engage in loving service unto Me.",
      "In the purport, Śrīla Prabhupāda explains that the material world offers no lasting happiness to anyone, that it is temporary rather than false (against the Māyāvāda view), and that the eternal, blissful spiritual world is our real home. Even Arjuna, of a saintly royal family, is called back to Godhead, and devotional service solves the problems of all people.",
      "For children we keep “temporary” gentle and concrete (melting ice cream, a sandcastle) and focus on the forever home. The word “miserable” and the philosophical debate stay here.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: anityam asukhaṁ lokam imaṁ prāpya bhajasva mām.",
      "Fix-It Conversation: anityam.",
      "Find the Forever Things: imaṁ prāpya bhajasva mām.",
      "Fearless Sound Drill: bhajasva mām."
    ]
  }
});
