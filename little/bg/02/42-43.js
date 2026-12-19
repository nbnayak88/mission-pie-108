/* Little Explorers · BG 02.42–43 · Pretty Isn't Always Good
   Source: https://vedabase.io/en/library/bg/2/42-43/ (verses, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/42-43",{
  title:"Pretty Isn’t Always Good",
  source:"https://vedabase.io/en/library/bg/2/42-43/",
  who:"Krishna tells Arjuna that people with little knowledge are attracted to flowery words that promise heavenly pleasures, good births and riches, and they say there is nothing more than that.",
  teaches:"Śrīla Prabhupāda explains that some people think the Vedas are only about ceremonies for getting pleasures in heaven. He compares them to foolish people attracted by the flowers of a poisonous tree, not knowing where it leads. Such people find it hard to stay fixed in Krishna consciousness.",
  eee:["🧐 Emotion · Wise and careful, not fooled by shiny things","🌺 Exaggeration · The prettiest, sparkliest flower in the world, on a tree you must never taste","🔍 Embodiment · Make glasses with your fingers and look closely before you choose"],
  prabhupada:"Śrīla Prabhupāda explains that people in general are not very intelligent, and because of ignorance they are most attached to the fruitive activities recommended in the karma-kāṇḍa portions of the Vedas. They want nothing more than sense enjoyment in heavenly life. The Vedas recommend sacrifices such as the Jyotiṣṭoma for promotion to the heavenly planets, and people with a poor fund of knowledge think that this is the whole purpose of Vedic wisdom. For such inexperienced persons it is very difficult to be fixed in determined Kṛṣṇa consciousness. As fools are attached to the flowers of poisonous trees without knowing the results of such attractions, unenlightened men are similarly attracted by heavenly opulence and the sense enjoyment there. They have no faith in liberation from material bondage, and they are attached to temporary, material happiness.",
  core:{
    title:"🌺 The prettiest flower on the wrong tree",
    line:"Shiny promises can trick me, so I look carefully and choose what really helps: Krishna.",
    story:[
      "Krishna told Arjuna that some people love flowery, fancy words that promise lots of pleasures and riches. They say, “That’s all there is!” But they don’t know about Krishna’s much bigger gift.",
      "Śrīla Prabhupāda gives a picture: imagine the prettiest, sparkliest flower in the world, growing on a tree that is poisonous. A foolish person grabs it because it looks so nice! A wise explorer looks carefully first. Some things look shiny on the outside but don’t really help us. Real, lasting happiness comes from Krishna."
    ],
    tryIt:"Make glasses with your fingers. Your grown-up holds up two things, like a shiny wrapper and a picture of Krishna. Look closely through your “wise glasses” and say which one really makes your heart happy.",
    eee:"Emotion: wise and careful. Exaggeration: the prettiest flower on a tree you must never taste. Embodiment: finger-glasses, looking closely before choosing.",
    anchor:"Verse connection: yām imāṁ puṣpitāṁ vācaṁ pravadanty avipaścitaḥ — men with a poor fund of knowledge speak these flowery words. The purport compares them to fools attracted to the flowers of poisonous trees."
  },
  fix:{
    title:"📺 “The advert said this toy will make me happy for ever!”",
    talk:[
      ["Child","I need the Super Sparkle Robot! The advert said it’s the best toy ever and I’ll be happy for ever!"],
      ["Grown-up","Hmm, “happy for ever.” Those are very flowery words! Remember your sparkly car from last Diwali?"],
      ["Child","Oh… it’s under the bed. I got bored of it."],
      ["Grown-up","Krishna told Arjuna that some people are fooled by flowery promises. Toys can be fun for a while, but they can’t make us happy for ever."],
      ["Child","So what makes us happy for ever?"],
      ["Grown-up","Our love with Krishna, and with each other. That never gets put under the bed! Shall we sing a song for Him?"]
    ],
    tryIt:"When you hear “best ever!” or “happy for ever!”, put on your wise glasses and ask, “Is that really true?”",
    anchor:"Verse connection: puṣpitāṁ vācam — flowery words — promising enjoyment and opulence. The toy advert is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔍 Wise Explorer’s Garden",
    walk:"Walk with a grown-up through a garden or park and look at flowers and berries, without picking or tasting. Talk about why we never eat berries or plants we don’t know, however pretty they look.",
    seated:"Name something that looks pretty but isn’t good to touch or eat, and something plain-looking that is good for you.",
    play:"Put on your wise glasses. Then clear the leaves to find four shiny, tricky things, and choose what a wise explorer does.",
    board:"Wise Explorer’s Garden",
    fieldLabel:"The garden",
    unlock:{btn:"🔍 Put on my wise glasses",hint:"A wise explorer looks carefully! Tap the button to put on your wise glasses first.",msg:"Wise glasses on! Now tap the leafy spots to explore."},
    tellAsk:"What does a wise explorer do?",
    toldMsg:"Wise choice! Keep exploring.",
    winMsg:"You found every shiny trick! A wise explorer looks carefully and chooses what really helps.",
    memStart:"You found them all! Memory mode: the leaves are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Wise Explorer Badge! You learned that pretty isn’t always good, and real happiness comes from Krishna.",
    tiles:[
      {emoji:"🌿",name:"Some green leaves",msg:"Fresh green leaves. Keep exploring!"},
      {emoji:"🫐",name:"Bright berries on a strange bush",target:true,found:"Bright, shiny berries on a bush you don’t know! What does a wise explorer do?",tell:{right:"Don’t touch or taste. Ask a grown-up.",silly:"They’re pretty, so they must be yummy!",sillyMsg:"Pretty doesn’t mean safe! Try again."}},
      {emoji:"🐞",name:"A ladybird",msg:"A little ladybird. Keep exploring!"},
      {emoji:"📺",name:"A loud advert",target:true,found:"An advert shouts, “This will make you happy for ever!” What does a wise explorer do?",tell:{right:"Toys are fun for a while. Real happiness is with Krishna.",silly:"I must have it, or I’ll never be happy.",sillyMsg:"Those are flowery words! Try again."}},
      {emoji:"🪨",name:"A smooth stone",msg:"A smooth stone. Keep exploring!"},
      {emoji:"🎁",name:"A huge shiny box",target:true,found:"A huge, shiny box… with nothing inside! What does a wise explorer do?",tell:{right:"What’s inside matters more than the wrapping.",silly:"The shinier the box, the better!",sillyMsg:"Look inside! Try again."}},
      {emoji:"🦋",name:"A butterfly",msg:"A fluttering butterfly. Keep exploring!"},
      {emoji:"🍬",name:"Sweets from a stranger",target:true,found:"Someone you don’t know offers you shiny sweets! What does a wise explorer do?",tell:{right:"Say “No, thank you” and tell my grown-up.",silly:"They look nice, so I’ll take them.",sillyMsg:"Never take things from strangers! Try again."}},
      {emoji:"🌻",name:"A sunflower",msg:"A tall sunflower. Keep exploring!"},
      {emoji:"💧",name:"A raindrop",msg:"A sparkling raindrop. Keep exploring!"},
      {emoji:"🍃",name:"Leaves",msg:"Rustling leaves. Keep exploring!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks.",
    ages68:"Turn on Memory mode. After you find them all, the leaves come back and you find each one again from memory.",
    anchor:"Verse connection: puṣpitāṁ vācam — flowery words — and the purport’s flowers of a poisonous tree. Our garden adds real safety rules. The game is pretend play."
  },
  sound:{
    title:"🔔 “Wise Eyes” Sound Drill",
    intro:"Sometimes shiny, exciting things make us want them very much, right now! Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["🔍","Glasses","Make wise glasses."],["🌬️","Breathe","One slow breath."],["💗","Heart","Hand on your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Wise eyes, happy heart!"]],
    prompts:[
      "Round 1 of 3 · Make wise glasses with your fingers. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, hand on your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Wise eyes, happy heart!",
      "Three calls! If you’re ever not sure whether something is safe to touch or eat, always ask a trusted grown-up first."
    ],
    anchor:"Verse connection: not being carried away by puṣpitāṁ vācam, flowery words, but fixed on Kṛṣṇa’s names."
  },
  word:{
    title:"Two words from the verses",
    cards:[
      {sa:"puṣpitām",claps:"puṣ · pi · tām",means:"flowery"},
      {sa:"vācam",claps:"vā · cam",means:"words"}
    ],
    tryIt:"Clap each word, one clap for each part. For puṣpitām, open your hands like a blooming flower. For vācam, open and close your hand like a talking mouth: flowery words!"
  },
  home:{
    remember:"Shiny promises can trick me, so I look carefully and choose what really helps: Krishna.",
    week:"Play “Flowery Words Spotter”: each time you hear an advert or a big promise, say, “Wise eyes!” and talk about whether it’s really true.",
    ask:"Did you see anything shiny this week that wasn’t as good as it looked?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.42–43, Kṛṣṇa says that men of small knowledge are very attached to the flowery words of the Vedas, which recommend fruitive activities for elevation to heavenly planets, good birth, power and so forth. Desiring sense gratification and opulence, they say there is nothing more than this.",
      "In the purport, Śrīla Prabhupāda explains that, due to ignorance, people are attached to the fruitive activities of the karma-kāṇḍa portions of the Vedas, such as the Jyotiṣṭoma sacrifices, and think this is the whole purpose of the Vedas. He compares them to fools attracted to the flowers of poisonous trees. He describes the heavenly enjoyments such people seek, including soma-rasa and the Nandana-kānana gardens, and explains that they have no faith in liberation and are attached to temporary, sensual happiness.",
      "For this age group we focus on the purport’s image of attractive flowers on a poisonous tree, and on being wise rather than carried away by flowery promises. We leave out the descriptions of heavenly sense enjoyment, soma-rasa and Vedic sacrifices, which are for older students.",
      "The garden game includes real safety rules: never eat unknown berries or plants, and never take sweets from strangers. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yām imāṁ puṣpitāṁ vācaṁ pravadanty avipaścitaḥ, with the purport’s flowers of a poisonous tree.",
      "Fix-It Conversation: puṣpitāṁ vācam — flowery promises of enjoyment.",
      "Wise Explorer’s Garden: seeing past shiny, flowery attractions.",
      "Fearless Sound Drill: wise eyes, with Kṛṣṇa’s names."
    ]
  }
});
