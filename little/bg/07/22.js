/* Little Explorers · BG 07.22 · Every Gift Really Comes from Krishna
   Source: https://vedabase.io/en/library/bg/7/22/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/7/22",{
  title:"Every Gift Really Comes from Krishna",
  source:"https://vedabase.io/en/library/bg/7/22/",
  who:"Krishna tells Arjuna that a person with faith in a demigod worships that demigod and gets their wishes, but really those gifts are arranged by Krishna alone.",
  teaches:"Śrīla Prabhupāda explains that the demigods can’t give anything without Krishna’s permission, and they never forget that everything belongs to Him. Whatever anyone receives really comes from Krishna. A pure devotee asks Krishna directly. Sometimes Krishna doesn’t give what isn’t good for us, because He wants to bring us home to Him.",
  eee:["🎁 Emotion · Grateful and surprised, like finding out who secretly sent the best present","📦 Exaggeration · A kid thanking the delivery van, the postman’s hat, and the cardboard box for his birthday present, when it was Grandma who sent it all along!","🙏 Embodiment · Hold up a pretend present, look at the label and gasp: “From Krishna!” Then fold your hands: “Thank You, Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that the demigods cannot award benedictions to their devotees without the permission of the Supreme Lord. The living entity may forget that everything is the property of the Supreme Lord, but the demigods do not forget. So the worship of demigods and the achievement of desired results are not due to the demigods but due to the Supreme Personality of Godhead, by arrangement. The less intelligent living entity does not know this, and therefore he foolishly goes to the demigods for some benefit. But the pure devotee, when in need of something, prays only to the Supreme Lord. Asking for material benefit, however, is not a sign of a pure devotee. A living entity goes to the demigods usually because he is mad to fulfil his lust; this happens when something undue is desired by the living entity and the Lord Himself does not fulfil the desire. In the Caitanya-caritāmṛta it is said that one who worships the Supreme Lord and at the same time desires material enjoyment is contradictory in his desires. Devotional service of the Supreme Lord and the worship of a demigod cannot be on the same platform, because worship of a demigod is material and devotional service is completely spiritual. For one who desires to return to Godhead, material desires are impediments.",
  core:{
    title:"📦 Thanking the cardboard box",
    line:"Every good gift really comes from Krishna, so I thank Him first!",
    story:[
      "A birthday present arrives. The kid thanks the delivery van, the postman’s hat, and even the cardboard box! Then he reads the label: “Love from Grandma.” Oh! She sent it all along!",
      "Krishna told Arjuna that even when people get things through His helpers, the gifts are really arranged by Him. Śrīla Prabhupāda says a devotee goes straight to Krishna and thanks Him first."
    ],
    tryIt:"Hold up a pretend present, read the label and gasp: “From Krishna!” Then fold your hands: “Thank You, Krishna!”",
    eee:"Emotion: grateful and surprised. Exaggeration: thanking the cardboard box. Embodiment: reading the gift label.",
    anchor:"Verse connection: labhate ca tataḥ kāmān mayaiva vihitān hi tān — he gets his wishes, but they are really given by Me alone — and the purport’s point that the demigods need Krishna’s permission."
  },
  fix:{
    title:"😤 “I asked Krishna for ten lollies and He said no!”",
    talk:[
      ["Child","I asked Krishna for ten lollies and I didn’t get them. Why did He say no?"],
      ["Grown-up","What would happen if you ate ten lollies at once?"],
      ["Child","Tummy ache… and maybe sore teeth."],
      ["Grown-up","Śrīla Prabhupāda says Krishna sometimes doesn’t give what isn’t good for us. He loves us too much."],
      ["Child","Like how you say no to ten lollies?"],
      ["Grown-up","Exactly! Krishna gives what helps us grow closer to Him."],
      ["Child","Okay, Krishna. I trust You. One lolly is fine!"]
    ],
    tryIt:"If you don’t get something you wanted, say, “Krishna knows best,” and look for what He did give.",
    anchor:"Verse connection: mayaiva vihitān — arranged by Me alone. The ten lollies are our everyday example."
  },
  game:{
    type:"spot",
    title:"🎁 Who Really Sent It?",
    walk:"Walk with a grown-up and spot Krishna’s gifts: shade from a tree, a friendly dog, fresh air, flowers. At each one say, “Sent by Krishna!”",
    seated:"Each time you find a gift, pretend to read its label and say, “From Krishna!”",
    play:"Open your thankful heart first. Then tap the hiding spots to find four gifts, and choose who really sent them.",
    board:"Who Really Sent It?",
    fieldLabel:"A pile of parcels",
    unlock:{btn:"🙏 Open my thankful heart",hint:"The gifts are hiding! Tap the button to open your thankful heart first.",msg:"Thankful heart open! Now tap the hiding spots to find the gifts."},
    tellAsk:"Who really sent this gift?",
    toldMsg:"Yes! Krishna arranged it. Keep looking.",
    winMsg:"You found every gift! Whoever brings them, every good gift is really arranged by Krishna, so we thank Him first.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each gift again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"📦",name:"An empty box",msg:"Just an empty box. Keep looking!"},
      {emoji:"🎂",name:"A birthday cake from Mummy",target:true,found:"A birthday cake from Mummy. Who really sent it?",tell:{right:"Krishna arranged it, through Mummy’s loving hands.",silly:"The oven made it all by itself.",sillyMsg:"Look at the label! Try again."}},
      {emoji:"🎀",name:"A ribbon",msg:"Just a ribbon. Keep looking!"},
      {emoji:"🌧️",name:"Rain for the garden",target:true,found:"Rain for the garden. Who really sent it?",tell:{right:"Krishna, through His helper who looks after rain.",silly:"Nobody, it just fell.",sillyMsg:"Krishna arranges the rain! Try again."}},
      {emoji:"🧦",name:"A sock",msg:"Just a sock. Keep looking!"},
      {emoji:"⭐",name:"A gold star from my teacher",target:true,found:"A gold star from my teacher. Who really sent it?",tell:{right:"Krishna, who gave me the brain and the kind teacher.",silly:"Only me, I did it all alone.",sillyMsg:"Krishna helped too! Try again."}},
      {emoji:"🪀",name:"A yo-yo",msg:"Just a yo-yo. Keep looking!"},
      {emoji:"🍎",name:"A juicy apple",target:true,found:"A juicy apple. Who really sent it?",tell:{right:"Krishna, through the tree, the sun and the farmer.",silly:"The shop invented it.",sillyMsg:"Who made the tree? Try again."}},
      {emoji:"🎈",name:"A balloon",msg:"Just a balloon. Keep looking!"},
      {emoji:"🧩",name:"A puzzle piece",msg:"Just a puzzle piece. Keep looking!"}
    ],
    badge:"🏅 Thank Krishna First Badge! You learned that every good gift is really arranged by Krishna, so we thank Him first.",
    ages35:"A grown-up reads each gift. The child pretends to read the label and says “From Krishna!” before choosing.",
    ages68:"After playing, make a list of five gifts you got this week and who Krishna sent them through.",
    anchor:"Verse connection: mayaiva vihitān hi tān — those gifts are given by Me alone."
  },
  sound:{
    title:"🔔 Thank Krishna First Sound Drill",
    intro:"Sit with a trusted grown-up and say thank You to Krishna, the One who sends every good gift.",
    steps:[["🎁","Gift","Hold a pretend gift."],["🌬️","Breathe","One slow, ordinary breath."],["🙏","Thanks","Fold your hands."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Thank You, Krishna, for everything!"]],
    prompts:[
      "Round 1 of 3 · Hold your gift. Say Hare Krishna softly.",
      "Round 2 of 3 · Fold your hands. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Thank You, Krishna, for everything!",
      "Three thankful calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: mayaiva vihitān, given by Me alone."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"labhate",claps:"la · bha · te",means:"receives, gets"},
      {sa:"vihitān",claps:"vi · hi · tān",means:"arranged, given"}
    ],
    tryIt:"Clap each word. For labhate, hold out your hands to receive. For vihitān, point up: from Krishna!"
  },
  home:{
    remember:"Every good gift really comes from Krishna, so I thank Him first!",
    week:"Before each meal this week, name one gift from Krishna and say thank You.",
    ask:"What gift from Krishna did you notice today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 7.22, Kṛṣṇa says: Endowed with such a faith, he endeavours to worship a particular demigod and obtains his desires. But in actuality these benefits are bestowed by Me alone.",
      "In the purport, Śrīla Prabhupāda explains that demigods cannot give benedictions without the Lord’s permission and never forget that everything belongs to Him. A pure devotee prays only to the Lord, though asking for material benefit is not pure devotion. People turn to demigods when strongly desiring something the Lord does not grant. Demigod worship is material and devotion is spiritual (Caitanya-caritāmṛta), and material desires obstruct returning to Godhead.",
      "For children we teach gratitude to Krishna for every gift, and trust when Krishna says “not this.”",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: labhate ca tataḥ kāmān mayaiva vihitān hi tān.",
      "Fix-It Conversation: mayaiva vihitān.",
      "Who Really Sent It?: mayaiva vihitān hi tān.",
      "Fearless Sound Drill: mayaiva vihitān."
    ]
  }
});
