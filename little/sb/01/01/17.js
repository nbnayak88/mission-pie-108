/* Little Explorers · SB 01.01.17 · Nārada Sings, We Listen
   Source: https://vedabase.io/en/library/sb/1/1/17/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("sb/1/1/17",{
  title:"Nārada Sings, We Listen",
  source:"https://vedabase.io/en/library/sb/1/1/17/",
  who:"The wise sages in the forest of Naimiṣāraṇya are asking their teacher Sūta Gosvāmī, “Please tell us about Krishna’s wonderful adventures!”",
  teaches:"Krishna is always doing wonderful, kind things. Great devotees like Nārada sing about them. Krishna comes in many different forms, and the sages are so eager to hear about every one.",
  eee:["🤩 Emotion · Eagerness: “Tell me more, tell me more!”","✨ Exaggeration · So many forms of Krishna that you couldn’t count them on all your fingers and toes, and all your friends’ fingers and toes too","🪕 Embodiment · Strum a pretend vīṇā like Nārada, then sit leaning forward, eyes wide, ready to listen"],
  prabhupada:"Śrīla Prabhupāda explains that Krishna is never lazy or doing nothing. His works are wonderful and full of surprises. Great teachers like Nārada and Vyāsa have described them. Krishna comes into this world in many forms, like Lord Rāma, Lord Varāha and Lord Vāmana, to show everyone the happiness of His own spiritual home. And Krishna Himself is where all these forms come from.",
  core:{
    title:"🪕 Tell Us More!",
    line:"Krishna does wonderful things, and I love to hear about them.",
    story:[
      "Nārada Muni travels everywhere with his vīṇā, strumming and singing about Krishna: twang, twang, twang! The sages in the forest knew Nārada’s songs, and now they asked Sūta, “Please tell us about Krishna’s adventures. We are so ready to listen!”",
      "Krishna comes in so many forms! As Lord Rāma with His bow. As Lord Varāha, who gently lifted the whole earth up out of the water. As little Lord Vāmana, who took giant steps. There are more forms than you could ever count, and every single one began with Krishna."
    ],
    tryIt:"Strum a pretend vīṇā and sing “Krishna, Krishna!” like Nārada. Then switch: sit down, lean forward, open your eyes wide and say, “Tell us more!”",
    eee:"Emotion: eager excitement to hear more. Exaggeration: forms of Krishna too many to count on everyone’s fingers and toes. Embodiment: strumming like Nārada, then leaning in like an eager listener.",
    anchor:"Verse connection: parigītāni sūribhiḥ — sung by great souls like Nārada; brūhi naḥ śraddadhānānām — please tell us, who are eager to hear; līlayā dadhataḥ kalāḥ — His adventures in many forms. The counting game is our pretend picture."
  },
  fix:{
    title:"📱 “The story stopped!”",
    talk:[
      ["Child","I was listening to a Krishna story, and it stopped in the middle! The internet isn’t working."],
      ["Grown-up","Oh no. Things like that do stop working sometimes."],
      ["Child","But I want to know what happens next!"],
      ["Grown-up","You’re eager to hear, just like the sages in the forest! They didn’t have a tablet. They asked their teacher Sūta to tell them."],
      ["Child","Can you tell me the story instead?"],
      ["Grown-up","Yes! Come and sit close. Great devotees like Nārada have been singing Krishna’s stories for a very long time, and now I’ll tell you one."]
    ],
    tryIt:"Ask a grown-up to tell you a Krishna story from memory, without a screen. Sit close and ask, “Tell me more!” at the end.",
    anchor:"Verse connection: brūhi naḥ — please speak to us; parigītāni sūribhiḥ — Krishna’s deeds are sung by great souls. The tablet is our everyday example."
  },
  game:{
    type:"spot",
    title:"🪕 Nārada’s Story Sky",
    walk:"Go outside or to a window with a grown-up. Look up at the sky. Find one cloud shape and make up a happy story about Krishna that goes with it.",
    seated:"Strum a pretend vīṇā on your lap and hum a Krishna tune.",
    play:"First ask Nārada to sing. Then clear the clouds in the story sky to find four special things about Krishna, and tell the sages what you saw by choosing the true sentence.",
    board:"My Story-Sky Report",
    fieldLabel:"Nārada’s story sky",
    unlock:{btn:"🪕 Ask Nārada to sing",hint:"The sages heard about Krishna from great singers like Nārada. Tap the button to ask Nārada to sing first.",msg:"Nārada is singing! Twang, twang! Now tap the cloudy spots to find what his song is about."},
    memOnMsg:"Memory mode on: after telling the sages, find each thing again from memory.",tellHint:"Tell the sages: which sentence is true?",allDone:"All told!",countWord:"told",
    tellAsk:"The sages say: “Please tell us, what do you see?”",
    toldMsg:"True words! The sages are listening happily. Keep looking.",
    winMsg:"You heard Nārada’s song and told the sages about Krishna’s wonderful forms!",
    memStart:"You told the sages everything! Memory mode: the clouds are back. Can you find each thing again?",
    memAsk:"The sages ask: “Where was {x}?” Tap the spot.",
    badge:"🏅 Eager Listener Badge! You heard Nārada’s song and told the sages about Krishna’s many forms.",
    tiles:[
      {emoji:"⭐",name:"A twinkly star",msg:"A twinkly star. Keep looking!"},
      {emoji:"🏹",name:"A bow and arrows",target:true,found:"You found Lord Rāma’s bow! Now tell the sages.",tell:{right:"I see Lord Rāma’s bow. Lord Rāma is Krishna in a different form.",silly:"I see Lord Rāma’s bow playing the drums.",sillyMsg:"Hee hee! Bows don’t play drums. Choose what you really saw."}},
      {emoji:"🌙",name:"The moon",msg:"The bright moon. Keep looking!"},
      {emoji:"🐗",name:"A boar lifting the earth",target:true,found:"You found Lord Varāha! Now tell the sages.",tell:{right:"I see Lord Varāha gently lifting the earth up out of the water.",silly:"I see Lord Varāha eating the earth like a cookie.",sillyMsg:"No cookie! Lord Varāha lifted the earth to keep it safe. Try again."}},
      {emoji:"🌈",name:"A rainbow",msg:"A pretty rainbow. The special things are somewhere else."},
      {emoji:"☁️",name:"A fluffy cloud",msg:"Just a fluffy cloud. Keep looking!"},
      {emoji:"☂️",name:"A little boy with an umbrella",target:true,found:"You found little Lord Vāmana with His umbrella! Now tell the sages.",tell:{right:"I see Lord Vāmana, a small boy who took giant steps.",silly:"I see Lord Vāmana flying to the moon on His umbrella.",sillyMsg:"Not flying! Lord Vāmana took giant steps. Choose what you really saw."}},
      {emoji:"🐦",name:"A little bird",msg:"A little bird flying by. Keep looking!"},
      {emoji:"🪈",name:"A golden flute",target:true,found:"You found Krishna’s flute! Now tell the sages.",tell:{right:"I see Krishna’s flute. All of Krishna’s forms come from Krishna Himself.",silly:"I see Krishna’s flute turning into a banana.",sillyMsg:"Silly! The flute is Krishna’s own. Choose what’s true."}},
      {emoji:"☀️",name:"The sun",msg:"The warm sun. Keep looking!"},
      {emoji:"🪷",name:"A lotus flower",msg:"A lovely lotus. Keep looking!"},
      {emoji:"💨",name:"A puff of wind",msg:"Whoosh, just the wind. Look somewhere else!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two sentences and the child chooses.",
    ages68:"Turn on Memory mode. After you tell the sages, the clouds come back and you find each thing again from memory.",
    anchor:"Verse connection: parigītāni sūribhiḥ — sung by great souls like Nārada; līlayā dadhataḥ kalāḥ — adventures in His many forms. The purport names Rāma, Varāha and Vāmana among His forms and Krishna as their source. The sky, clouds and sentences are pretend play."
  },
  sound:{
    title:"🎵 When it’s hard to sit still and listen",
    intro:"Sometimes our bodies feel wiggly when it’s time to listen to a story or a class. That’s normal! Sit with a trusted grown-up and try this together.",
    steps:[["🐛","Wiggle","Wiggle everything."],["🌬️","Breathe","Two slow breaths."],["🧘","Still","Hands on knees."],["👀","Ready","Eyes on the storyteller."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rāma!"],["Together","Still body, open ears!"]],
    prompts:[
      "Round 1 of 3 · Big wiggle, then stop. Whisper Hare Krishna softly.",
      "Round 2 of 3 · Two slow breaths, hands on knees. Say it in your normal voice.",
      "Round 3 of 3 · Eyes on the storyteller. Say it together: Still body, open ears!",
      "Three calls! If you still feel wiggly, that’s okay. You can hold something soft while you listen."
    ],
    anchor:"Verse connection: śraddadhānānām — ready to receive with respect. A calm body helps us listen eagerly, like the sages."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"brūhi",claps:"brū · hi",means:"please tell us"},
      {sa:"udārāṇi",claps:"u · dā · rā · ṇi",means:"wonderful and generous"}
    ],
    tryIt:"Clap each word, one clap for each part. Say brūhi while leaning forward like an eager listener. Say udārāṇi with your arms spread wide."
  },
  home:{
    remember:"Krishna does wonderful things, and I love to hear about them.",
    week:"Hear a story about one of Krishna’s forms each day, and say “Tell me more!” at the end.",
    ask:"Which of Krishna’s forms did you hear about this week, and what did He do?"
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.17 (paraphrased from Śrīla Prabhupāda’s translation): the sages say that the Lord’s transcendental acts are magnificent and gracious, and great learned sages like Nārada sing of them; therefore they ask Sūta to speak to them, who are eager to hear, about the adventures the Lord performs in His various incarnations. Please read the exact translation on Vedabase.",
      "In the purport, Śrīla Prabhupāda explains that the Lord is never inactive; His material and spiritual creations are wonderful; great authorities such as Nārada, Vyāsa, Vālmīki, Madhva, Śrī Caitanya and Bhaktivinoda have described His works; the spiritual realm surpasses the material, which is temporary, like a cinema image or distorted reflection; the Lord descends to show conditioned souls the bliss of His kingdom; fruitive workers and speculators miss what the devotee (sātvata) gains through positive service; and among His unlimited incarnations, Brahmā, Rudra, Manu, Pṛthu and Vyāsa are qualitative incarnations, while Rāma, Narasiṁha, Varāha and Vāmana are transcendental incarnations, with Kṛṣṇa as the origin of all.",
      "For this age group we focus on three ideas: Kṛṣṇa is always doing wonderful things, great devotees like Nārada sing about them, and He comes in many forms that all come from Him. We picked Rāma, Varāha and Vāmana for the game and left out Lord Narasiṁha’s fierce form, the comparison of this world to a cinema, and the discussion of different kinds of people. Lord Varāha’s story is told here only as lifting the earth to safety.",
      "The story sky, clouds, counting game and tablet are teaching pictures, not statements of the verse. Choose gentle versions of the incarnation stories for little ones. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: parigītāni sūribhiḥ, brūhi naḥ śraddadhānānām and līlayā dadhataḥ kalāḥ — eager hearing of Kṛṣṇa’s deeds in His many forms.",
      "Fix-It Conversation: brūhi naḥ — asking a teacher to tell the story, as the sages asked Sūta.",
      "Nārada’s Story Sky: the purport’s list of transcendental incarnations (Rāma, Varāha, Vāmana) and Kṛṣṇa as their source.",
      "Fearless Sound Drill: śraddadhānānām — a calm, ready body for respectful listening."
    ]
  }
});
