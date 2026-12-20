/* Little Explorers · BG 10.10 · Krishna’s Whisper of Good Ideas
   Source: https://vedabase.io/en/library/bg/10/10/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/10/10",{
  title:"Krishna’s Whisper of Good Ideas",
  source:"https://vedabase.io/en/library/bg/10/10/",
  who:"Krishna tells Arjuna: “To those who are always serving Me with love, I give the wisdom by which they can come to Me.”",
  teaches:"Śrīla Prabhupāda explains that buddhi-yoga means the best intelligence: acting for Krishna. Krishna is the goal of life, and we learn this from devotees and a real teacher. When someone serves Krishna with love, Krishna Himself helps from inside the heart, giving good ideas so they can come to Him, even if they aren’t very clever yet.",
  eee:["🤗 Emotion · Helped and loved, like a friend who whispers the answer when you’re stuck","💡 Exaggeration · You try to find your way through a giant maze, a thousand turns, totally stuck! Then a tiny voice inside your heart whispers, “Left, now right, now straight,” and pop, you’re out, right in Krishna’s arms!","🤫 Embodiment · Put your hand to your heart and lean your ear down to it: “Krishna, what should I do?”"],
  prabhupada:"Śrīla Prabhupāda explains that the word buddhi-yoga is very significant. In the Second Chapter the Lord said He would explain buddhi-yoga, and now He does. Buddhi-yoga is action in Kṛṣṇa consciousness; that is the highest intelligence, and it is the means of getting out of material entanglement. The ultimate goal of life is Kṛṣṇa, and because people do not know this, the association of devotees and a bona fide spiritual master is important. When one knows the goal but is attached to the fruits of action, that is karma-yoga. When one knows the goal but takes pleasure in mental speculation to understand Kṛṣṇa, that is jñāna-yoga. And when one knows the goal and seeks Kṛṣṇa completely in devotional service, that is bhakti-yoga, or buddhi-yoga, the complete yoga and the highest perfectional stage of life. A person may have a spiritual master and be attached to a spiritual organization, but still not be intelligent enough to make progress; then Kṛṣṇa gives him instructions from within, so that he can ultimately come to Him without difficulty. The qualification is that one always engage in Kṛṣṇa consciousness and with love render some service to Kṛṣṇa. If one is sincere, even if he is not very advanced, the Lord gives him a chance to make progress and finally attain Him.",
  core:{
    title:"💡 The Maze and the Inner Whisper",
    line:"When I serve Krishna with love, He whispers good ideas from inside my heart!",
    story:[
      "You try to find your way through a giant maze, a thousand turns, totally stuck! Then a tiny voice inside your heart whispers, “Left, now right, now straight,” and pop, you’re out, right in Krishna’s arms!",
      "Krishna told Arjuna that He gives wisdom to those who serve Him with love. Śrīla Prabhupāda says Krishna helps from inside the heart, giving good ideas, so that even someone who isn’t very clever yet can come to Him."
    ],
    tryIt:"Put your hand to your heart and lean your ear down to it: “Krishna, what should I do?”",
    eee:"Emotion: helped and loved. Exaggeration: a thousand-turn maze. Embodiment: listening to your heart.",
    anchor:"Verse connection: dadāmi buddhi-yogaṁ taṁ yena mām upayānti te — I give the wisdom by which they come to Me."
  },
  fix:{
    title:"😣 “I don’t know what to do!”",
    talk:[
      ["Child","My friend is sad, and I don’t know what to do to help."],
      ["Grown-up","That’s kind of you to want to help. Let’s ask Krishna."],
      ["Child","How do I ask Him?"],
      ["Grown-up","Krishna says He gives wisdom to those who serve Him with love. Put your hand on your heart and say, “Krishna, please help me know what to do.”"],
      ["Child","Krishna, please help me know what to do."],
      ["Grown-up","Now, what idea comes?"],
      ["Child","Maybe I can share my snack and sit with my friend!"]
    ],
    tryIt:"When you’re stuck, put your hand on your heart and ask, “Krishna, what should I do?” Then listen for a kind idea, and check it with a grown-up.",
    anchor:"Verse connection: dadāmi buddhi-yogam — I give the wisdom. Not knowing how to help a friend is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔍 Find Krishna’s Good Ideas",
    walk:"Walk around your home with a grown-up. In each room, put your hand on your heart and ask, “Krishna, what kind thing can I do here?” Then do it!",
    seated:"Each time you find a good idea, put your hand to your heart and lean in to listen.",
    play:"Put on your listening ears first. Then tap the home to find four good ideas Krishna whispers from inside the heart.",
    board:"Find Krishna’s Good Ideas",
    fieldLabel:"Around the home",
    unlock:{btn:"👂 Put on my listening ears",hint:"The good ideas are hiding! Tap the button to put on your listening ears first.",msg:"Listening ears on! Now tap around the home to find Krishna’s good ideas."},
    tellAsk:"Where did this good idea come from?",
    toldMsg:"Yes! Krishna helps from inside the heart. Keep looking.",
    winMsg:"You found all four good ideas! When we serve Krishna with love, He whispers good ideas from inside our hearts.",
    memStart:"You found them all! Memory mode: the good ideas are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🛋️",name:"A sofa",msg:"Just a sofa. Keep looking!"},
      {emoji:"🧸",name:"An idea to share my toy",target:true,found:"An idea to share my toy! Where did it come from?",tell:{right:"Krishna, whispering from my heart.",silly:"From the toy box talking.",sillyMsg:"Toy boxes don’t talk! Try again."}},
      {emoji:"🪟",name:"A window",msg:"Just a window. Keep looking!"},
      {emoji:"🙏",name:"An idea to say sorry",target:true,found:"An idea to say sorry! Where did it come from?",tell:{right:"Krishna, helping me from inside.",silly:"From the television.",sillyMsg:"Krishna is the best helper! Try again."}},
      {emoji:"🧦",name:"A sock",msg:"Just a sock. Keep looking!"},
      {emoji:"📿",name:"An idea to chant when I’m scared",target:true,found:"An idea to chant when scared! Where did it come from?",tell:{right:"Krishna, my friend in my heart.",silly:"From my sock.",sillyMsg:"Socks don’t have ideas! Try again."}},
      {emoji:"🕰️",name:"A clock",msg:"Just a clock. Keep looking!"},
      {emoji:"🧺",name:"An idea to help carry the laundry",target:true,found:"An idea to help carry the laundry! Where did it come from?",tell:{right:"Krishna, guiding me to serve.",silly:"From the washing machine.",sillyMsg:"Krishna gave it! Try again."}},
      {emoji:"🪴",name:"A plant",msg:"Just a plant. Keep looking!"},
      {emoji:"🐈",name:"A cat napping",msg:"Just a sleepy cat. Keep looking!"}
    ],
    badge:"🏅 Inner Whisper Badge! You learned that Krishna gives good ideas from inside the heart to those who serve Him with love.",
    ages35:"A grown-up reads each find and acts out the good idea with the child.",
    ages68:"After playing, do one of the four good ideas for real today, then tell your family about it.",
    anchor:"Verse connection: teṣāṁ satata-yuktānāṁ bhajatāṁ prīti-pūrvakam — to those always serving with love."
  },
  sound:{
    title:"🔔 Listen to My Heart Sound Drill",
    intro:"Chanting helps us hear Krishna’s good ideas. Sit with a trusted grown-up and chant three times.",
    steps:[["💖","Heart","Hand on your heart."],["🌬️","Breathe","One slow, ordinary breath."],["👂","Listen","Lean your ear toward your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna, guide me!"]],
    prompts:[
      "Round 1 of 3 · Hand on your heart. Say Hare Krishna softly.",
      "Round 2 of 3 · Lean in to listen. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna, guide me!",
      "Three listening calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: prīti-pūrvakam — with love."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"buddhi",claps:"bud · dhi",means:"wisdom, good thinking"},
      {sa:"dadāmi",claps:"da · dā · mi",means:"I give"}
    ],
    tryIt:"Clap each word. For buddhi, tap your head. For dadāmi, hold out your hands to give."
  },
  home:{
    remember:"When I serve Krishna with love, He whispers good ideas from inside my heart!",
    week:"This week, when you’re not sure what to do, ask, “Krishna, what should I do?” and talk the idea over with a grown-up.",
    ask:"What good idea did Krishna give you today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 10.10, Kṛṣṇa says: To those who are constantly devoted to serving Me with love, I give the understanding by which they can come to Me.",
      "In the purport, Śrīla Prabhupāda explains buddhi-yoga as action in Kṛṣṇa consciousness, contrasts karma-yoga and jñāna-yoga with bhakti-yoga (the complete yoga), stresses the need for devotees and a bona fide spiritual master, and says Kṛṣṇa guides the sincere devotee from within even if they are not yet intellectually advanced.",
      "This is the third of the four central verses. For children we teach asking Krishna for good ideas, and we always encourage them to check those ideas with a trusted grown-up.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: dadāmi buddhi-yogaṁ taṁ yena mām upayānti te.",
      "Fix-It Conversation: dadāmi buddhi-yogam.",
      "Find Krishna’s Good Ideas: teṣāṁ satata-yuktānāṁ bhajatāṁ prīti-pūrvakam.",
      "Fearless Sound Drill: prīti-pūrvakam."
    ]
  }
});
