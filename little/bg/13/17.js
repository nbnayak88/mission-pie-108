/* Little Explorers · BG 13.17 · One Sun Over Every Town
   Source: https://vedabase.io/en/library/bg/13/17/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/13/17",{
  title:"One Sun Over Every Town",
  source:"https://vedabase.io/en/library/bg/13/17/",
  who:"Krishna says that the Supersoul seems divided among all beings, but He is never divided; He is one. He maintains every living being, and all beings come from Him and rest in Him.",
  teaches:"Śrīla Prabhupāda explains this with the sun. At midday, people in many towns, far apart, each say, “The sun is right above me!” Yet there is only one sun. In the same way, Krishna is in everyone’s heart, but He is still one Krishna. He takes care of everyone, and everything comes from Him.",
  eee:["😮 Emotion · Wonder, like discovering a magic trick that’s actually true","☀️ Exaggeration · Children in a thousand towns all point up and shout, “The sun is right over ME!”, and they are all right, because one sun can shine on everyone at once!","☝️ Embodiment · Point up to the sky and say, “One sun!”, then touch your heart and say, “One Krishna, in every heart!”"],
  prabhupada:"Śrīla Prabhupāda explains that the Lord is situated in everyone’s heart as the Supersoul, yet He is not divided; He is one. He gives the example of the sun: at the meridian, a person thousands of miles away in any direction will say that the sun is on his head. The Vedic literature says that Viṣṇu, though undivided, is present everywhere by His potency, just as the sun appears in many places to many people. The Lord is the maintainer of every living entity, and He is the origin and resting place of all. The full purport is summarised in the parent note.",
  core:{
    title:"☀️ One Sun, Many Towns",
    line:"There is one Krishna, and He is in every heart, like one sun shining on every town!",
    story:[
      "Children in a thousand towns all point up and shout, “The sun is right over ME!”, and they are all right, because one sun can shine on everyone at once!",
      "Krishna said He seems divided among all beings, but He is one. Śrīla Prabhupāda explains that, like the midday sun over every town, one Krishna is present in every heart and takes care of everyone."
    ],
    tryIt:"Point up to the sky and say, “One sun!”, then touch your heart and say, “One Krishna, in every heart!”",
    eee:"Emotion: wonder. Exaggeration: a thousand towns each saying the sun is over them. Embodiment: point up, then touch the heart.",
    anchor:"Verse connection: avibhaktaṁ ca bhūteṣu — undivided among all beings."
  },
  fix:{
    title:"🤔 “Krishna is in my heart, so He’s only mine.”",
    talk:[
      ["Child","Krishna is in my heart, so He’s just mine!"],
      ["Grown-up","He is yours! Is He also in your friend’s heart?"],
      ["Child","Hmm… then He has to split into pieces?"],
      ["Grown-up","Śrīla Prabhupāda says no! It’s like the sun: everyone sees it right above them, but it’s one sun."],
      ["Child","So Krishna is all mine and all my friend’s too?"],
      ["Grown-up","Exactly. One Krishna, fully with everyone."],
      ["Child","Then I can be kind to my friend, because Krishna is in their heart too!"]
    ],
    tryIt:"Say to a friend or family member, “Krishna is in your heart too!”, and do one kind thing for them.",
    anchor:"Verse connection: vibhaktam iva ca sthitam — appearing as if divided. Thinking Krishna belongs only to me is our everyday example."
  },
  game:{
    type:"spot",
    title:"☀️ One Sun Over Every Town",
    walk:"Go outside at midday with a grown-up (with a hat, and without looking straight at the sun). Notice how short your shadow is because the sun is above you. Say, “One sun, and one Krishna in every heart!”",
    seated:"Each time you find a town, point up and say, “One sun!”",
    play:"Raise the sun first. Then tap the map to find the four towns where everyone says, “The sun is above me!”",
    board:"One Sun Over Every Town",
    fieldLabel:"The big map",
    unlock:{btn:"☀️ Raise the midday sun",hint:"It’s still early morning! Tap the button to raise the midday sun first.",msg:"The sun is high! Now tap the map to find the four towns."},
    tellAsk:"How many suns does this town see?",
    toldMsg:"Yes! One sun shines over every town, just like one Krishna is in every heart. Keep looking.",
    winMsg:"You found all four towns! One sun shines on them all, and one Krishna lives in every heart.",
    memStart:"You found them all! Memory mode: the towns are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🌊",name:"The sea",msg:"Just the sea. Keep looking!"},
      {emoji:"🏘️",name:"The village",target:true,found:"The village! How many suns does it see?",tell:{right:"Just one sun, the same sun.",silly:"Its very own sun.",sillyMsg:"There’s only one sun! Try again."}},
      {emoji:"🌲",name:"A forest",msg:"Just a forest. Keep looking!"},
      {emoji:"🏙️",name:"The city",target:true,found:"The city! How many suns does it see?",tell:{right:"Just one sun, the same sun.",silly:"A hundred suns.",sillyMsg:"There’s only one sun! Try again."}},
      {emoji:"⛰️",name:"A mountain",msg:"Just a mountain. Keep looking!"},
      {emoji:"🏝️",name:"The island town",target:true,found:"The island town! How many suns does it see?",tell:{right:"Just one sun, the same sun.",silly:"Half a sun.",sillyMsg:"It sees the whole sun! Try again."}},
      {emoji:"🐪",name:"A desert",msg:"Just a desert. Keep looking!"},
      {emoji:"🏡",name:"The farm town",target:true,found:"The farm town! How many suns does it see?",tell:{right:"Just one sun, the same sun.",silly:"No sun at all.",sillyMsg:"It’s midday, so the sun is shining! Try again."}},
      {emoji:"🌈",name:"A rainbow",msg:"Just a rainbow. Keep looking!"},
      {emoji:"🛤️",name:"A railway",msg:"Just a railway. Keep looking!"}
    ],
    badge:"🏅 One Sun Badge! You learned that one Krishna is in every heart, just like one sun shines on every town.",
    ages35:"A grown-up helps tap the tiles and names each one. The child points up and says “One sun!” for each town found.",
    ages68:"Find all four, then play memory mode. Then draw a map with four towns and one big sun above them all, with a little heart in each town.",
    anchor:"Verse connection: bhūta-bhartṛ ca taj jñeyam — know Him as the maintainer of all beings."
  },
  sound:{
    title:"🔔 One Krishna Sound Drill",
    intro:"One Krishna in every heart hears every chant. Sit with a trusted grown-up and chant three times.",
    steps:[["☝️","One","Point up to the sky."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Heart","Touch your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","One Krishna in every heart!"]],
    prompts:[
      "Round 1 of 3 · Point up. Say Hare Krishna softly.",
      "Round 2 of 3 · Touch your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: One Krishna in every heart!",
      "Three sunny calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: avibhaktam — undivided."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"avibhakta",claps:"a · vi · bhak · ta",means:"undivided, one"},
      {sa:"bhūta-bhartṛ",claps:"bhū · ta · bhar · tṛ",means:"the one who takes care of all beings"}
    ],
    tryIt:"Clap each word. For avibhakta, hold up one finger. For bhūta-bhartṛ, open your arms wide."
  },
  home:{
    remember:"There is one Krishna, and He is in every heart, like one sun shining on every town!",
    week:"This week, when you meet someone, think quietly, “Krishna is in your heart too.”",
    ask:"Whose heart is Krishna in?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 13.17, Kṛṣṇa says: Although the Supersoul appears to be divided among all beings, He is never divided. He is situated as one. Although He is the maintainer of every living entity, it is to be understood that He devours and develops all.",
      "In the purport, Śrīla Prabhupāda explains with the example of the midday sun, which people far apart each see overhead, that the Lord in every heart is not divided; cites Vedic literature that Viṣṇu is present everywhere by His potency; and explains that the Lord maintains all beings, that they come from Him and, at the end of a cosmic cycle, return to rest in Him.",
      "The verse’s word for the Lord’s withdrawing of creation is left to grown-ups; for children we keep to the sun example, Krishna as the one who takes care of everyone, and kindness to others because Krishna is in their hearts.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: avibhaktaṁ ca bhūteṣu.",
      "Fix-It Conversation: vibhaktam iva ca sthitam.",
      "One Sun Over Every Town: bhūta-bhartṛ ca taj jñeyam.",
      "Fearless Sound Drill: avibhaktam."
    ]
  }
});
