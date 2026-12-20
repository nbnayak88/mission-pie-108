/* Little Explorers · BG 13.27 · Garden Plus Gardener
   Source: https://vedabase.io/en/library/bg/13/27/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/13/27",{
  title:"Garden Plus Gardener",
  source:"https://vedabase.io/en/library/bg/13/27/",
  who:"Krishna says: “O best of the Bhāratas, whatever you see in existence, moving or not moving, is a combination of the field of activities and the knower of the field.”",
  teaches:"Śrīla Prabhupāda explains that every living being we see, a tree, a bird, a cow, a person, is the field (a body made of nature) joined with the knower (the soul). Nothing can grow without the soul’s touch. Krishna arranges this, and He is the controller of both matter and the soul.",
  eee:["🌟 Emotion · Wonder-struck, like noticing for the first time that every living thing has someone inside","🌳 Exaggeration · Every tree in every forest, every fish in every sea and every bird in every sky is a garden with its own little gardener, billions and billions of them!","🌱 Embodiment · Crouch down small like a seed, then grow up tall like a tree, and say, “Garden plus gardener!”"],
  prabhupada:"Śrīla Prabhupāda explains that both material nature and the living entity existed before the creation. Whatever is manifested is a combination of the living entity and material nature. There are many manifestations, like trees, mountains and hills, which are not moving, and many which are moving, and all of them are combinations of material nature and the superior nature, the living entity. Without the touch of the superior nature, nothing can grow. This relationship is going on eternally, and it is arranged by the Supreme Lord, who is the controller of both. The full purport is summarised in the parent note.",
  core:{
    title:"🌳 Every Living Thing Has a Gardener",
    line:"Every living being is a body plus a soul, garden plus gardener!",
    story:[
      "Every tree in every forest, every fish in every sea and every bird in every sky is a garden with its own little gardener, billions and billions of them!",
      "Krishna said everything we see, moving or still, is the field and the knower joined together. Śrīla Prabhupāda explains that nothing grows without the soul, and Krishna arranges it all."
    ],
    tryIt:"Crouch down small like a seed, then grow up tall like a tree, and say, “Garden plus gardener!”",
    eee:"Emotion: wonder-struck. Exaggeration: billions of gardens, each with a gardener. Embodiment: growing from a seed to a tree.",
    anchor:"Verse connection: kṣetra-kṣetrajña-saṁyogāt — from the union of the field and its knower."
  },
  fix:{
    title:"🤔 “A plant is just a thing.”",
    talk:[
      ["Child","This plant is just a thing. It doesn’t matter if I pull its leaves."],
      ["Grown-up","Does the plant grow?"],
      ["Child","Yes, it grows bigger every week."],
      ["Grown-up","Śrīla Prabhupāda says nothing grows without a soul inside. The plant is a garden with a little gardener too!"],
      ["Child","So there’s a soul in the plant?"],
      ["Grown-up","Yes, and Krishna is taking care of it."],
      ["Child","Then I’ll be gentle and give it some water instead!"]
    ],
    tryIt:"Water a plant gently with a grown-up and say, “Hello, little gardener inside!”",
    anchor:"Verse connection: sthāvara-jaṅgamam — the nonmoving and the moving. Treating living things as just objects is our everyday example."
  },
  game:{
    type:"spot",
    title:"🌱 Find the Gardens with Gardeners",
    walk:"Walk in a garden or park with a grown-up. Find living beings (a tree, a bird, an ant, a person) and for each one whisper, “Garden plus gardener!”",
    seated:"Each time you find a living being, grow from small to tall in your seat.",
    play:"Water the garden first. Then tap the garden to find the four living beings, each a body plus a soul!",
    board:"Find the Gardens with Gardeners",
    fieldLabel:"The garden",
    unlock:{btn:"🚿 Water the garden",hint:"The garden is sleepy! Tap the button to water it first.",msg:"The garden is awake! Now tap it to find the four living beings."},
    tellAsk:"What is this living being made of?",
    toldMsg:"Yes! A body from nature plus a soul inside. Keep looking.",
    winMsg:"You found all four! Every living being is a garden plus a gardener, and Krishna arranges it all.",
    memStart:"You found them all! Memory mode: the living beings are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🪣",name:"A bucket",msg:"Just a bucket. Keep looking!"},
      {emoji:"🌳",name:"The tree",target:true,found:"The tree! What is it made of?",tell:{right:"A body plus a soul inside.",silly:"Only wood and nothing else.",sillyMsg:"It grows, so there’s a soul inside! Try again."}},
      {emoji:"🧤",name:"A garden glove",msg:"Just a glove. Keep looking!"},
      {emoji:"🐦",name:"The bird",target:true,found:"The bird! What is it made of?",tell:{right:"A body plus a soul inside.",silly:"Just feathers.",sillyMsg:"There’s a soul inside too! Try again."}},
      {emoji:"⚽",name:"A ball",msg:"Just a ball. Keep looking!"},
      {emoji:"🐄",name:"The cow",target:true,found:"The cow! What is it made of?",tell:{right:"A body plus a soul inside.",silly:"Only milk.",sillyMsg:"The cow has a soul too! Try again."}},
      {emoji:"🪑",name:"A bench",msg:"Just a bench. Keep looking!"},
      {emoji:"🧒",name:"The child",target:true,found:"The child! What is the child made of?",tell:{right:"A body plus a soul inside.",silly:"Just clothes and shoes.",sillyMsg:"You’re the soul inside! Try again."}},
      {emoji:"🧺",name:"A basket",msg:"Just a basket. Keep looking!"},
      {emoji:"🚿",name:"A watering can",msg:"Just a watering can. Keep looking!"}
    ],
    badge:"🏅 Garden Plus Gardener Badge! You learned that every living being is a body plus a soul.",
    ages35:"A grown-up helps tap the tiles and names each one. The child grows from small to tall for each living being found.",
    ages68:"Find all four, then play memory mode. Then draw four living beings and put a little golden spark inside each one.",
    anchor:"Verse connection: yāvat sañjāyate kiñcit — whatever comes into being."
  },
  sound:{
    title:"🔔 Gardener Song Sound Drill",
    intro:"Every gardener inside can sing to Krishna. Sit with a trusted grown-up and chant three times.",
    steps:[["🌱","Seed","Crouch small."],["🌬️","Breathe","One slow, ordinary breath."],["🌳","Tree","Grow up tall."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Garden plus gardener!"]],
    prompts:[
      "Round 1 of 3 · Small like a seed. Say Hare Krishna softly.",
      "Round 2 of 3 · Tall like a tree. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Garden plus gardener!",
      "Three growing calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: kṣetrajña — the knower."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sthāvara",claps:"sthā · va · ra",means:"not moving, like a tree"},
      {sa:"jaṅgama",claps:"jaṅ · ga · ma",means:"moving, like a bird"}
    ],
    tryIt:"Clap each word. For sthāvara, stand still like a tree. For jaṅgama, flap like a bird."
  },
  home:{
    remember:"Every living being is a body plus a soul, garden plus gardener!",
    week:"This week, be gentle with plants and animals. Each one has a soul inside.",
    ask:"Which living being did you meet today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 13.27, Kṛṣṇa says: O chief of the Bhāratas, know that whatever you see in existence, both the moving and the nonmoving, is only a combination of the field of activities and the knower of the field.",
      "In the purport, Śrīla Prabhupāda explains that material nature and the living entity existed before creation; that everything manifested, the nonmoving (such as trees, mountains and hills) and the moving, is a combination of the two; that without the touch of the superior nature nothing can grow; and that the Supreme Lord arranges this eternal relationship and controls both natures.",
      "The game uses clearly living examples (tree, bird, cow, child) and ordinary objects, to support gentleness towards all living beings.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: kṣetra-kṣetrajña-saṁyogāt.",
      "Fix-It Conversation: sthāvara-jaṅgamam.",
      "Find the Gardens with Gardeners: yāvat sañjāyate kiñcit.",
      "Fearless Sound Drill: kṣetrajña."
    ]
  }
});
