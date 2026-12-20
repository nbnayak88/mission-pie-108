/* Little Explorers · BG 07.03 · The Rarest Treasure: Really Knowing Krishna
   Source: https://vedabase.io/en/library/bg/7/3/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/7/3",{
  title:"The Rarest Treasure: Really Knowing Krishna",
  source:"https://vedabase.io/en/library/bg/7/3/",
  who:"Krishna tells Arjuna that out of many thousands of people, only a few try for spiritual perfection, and of those, hardly one really knows Him as He is.",
  teaches:"Śrīla Prabhupāda explains that most people are busy with the body’s needs and don’t look for spiritual knowledge. Even many wise people and yogīs get confused about who Krishna is. Krishna can truly be known only through loving devotion, bhakti, done properly as the scriptures teach. Krishna reveals Himself to devotees who serve Him with love.",
  eee:["💎 Emotion · Amazed and lucky, like finding one sparkling diamond on a beach of a million pebbles","🔍 Exaggeration · A grand professor with five magnifying glasses, ten books and a telescope, still searching: “Where IS Krishna?!” while a little child singing Hare Krishna smiles: “He’s right here!”","🙏 Embodiment · Fold your hands, close your eyes softly and say, “Krishna, please show Yourself to me. I want to serve You.”"],
  prabhupada:"Śrīla Prabhupāda explains that there are various grades of men, and out of many thousands, one may be sufficiently interested in transcendental realization to try to know what is the self, what is the body, and what is the Absolute Truth. Generally mankind is simply engaged in eating, sleeping, defending and the like. Kṛṣṇa can be known only by persons who are in Kṛṣṇa consciousness. Even to realize impersonal Brahman is easier than to know Kṛṣṇa, who is beyond Brahman and Paramātmā. Even Śaṅkarācārya admitted Kṛṣṇa to be the Supreme Personality of Godhead, but his followers do not. Devotional service may seem easy, but practised properly, under the rules of the scriptures, it is difficult, and speculators fall away. Rūpa Gosvāmī says that devotional service that ignores the authorized Vedic literatures is simply a disturbance. The Supreme Lord cannot be understood by material senses; He reveals Himself to devotees who engage in His transcendental loving service.",
  core:{
    title:"🔍 Five magnifying glasses, and still searching!",
    line:"Krishna shows Himself to those who serve Him with love: the rarest treasure!",
    story:[
      "A grand professor with five magnifying glasses, ten heavy books and a giant telescope searches and searches: “Where IS Krishna?!” Nearby, a little child is singing Hare Krishna and offering a flower. She smiles: “He’s right here, in my heart!”",
      "Krishna told Arjuna that hardly anyone knows Him truly. Śrīla Prabhupāda says cleverness alone can’t find Him. Krishna shows Himself to those who serve Him with love, and that makes knowing Krishna the rarest treasure."
    ],
    tryIt:"Fold your hands, close your eyes softly and say, “Krishna, please show Yourself to me. I want to serve You.”",
    eee:"Emotion: amazed and lucky. Exaggeration: the professor with five magnifying glasses. Embodiment: asking Krishna to show Himself.",
    anchor:"Verse connection: yatatām api siddhānāṁ kaścin māṁ vetti tattvataḥ — of those who reach perfection, hardly one knows Me in truth — and the purport’s point that Krishna reveals Himself to loving devotees."
  },
  fix:{
    title:"🤓 “I’ll know Krishna by being the cleverest!”",
    talk:[
      ["Child","I’m going to know Krishna by being the cleverest kid in the world!"],
      ["Grown-up","Being clever is good! But does Krishna show Himself to clever people or to loving people?"],
      ["Child","Um… loving people?"],
      ["Grown-up","Śrīla Prabhupāda says Krishna reveals Himself to devotees who serve Him with love."],
      ["Child","So I can learn AND love?"],
      ["Grown-up","Exactly. Use your clever brain to serve Krishna with love."],
      ["Child","Then I’ll learn a verse and offer it to Krishna!"]
    ],
    tryIt:"Use something you’re good at, drawing, singing or reading, to serve Krishna with love today.",
    anchor:"Verse connection: kaścin māṁ vetti tattvataḥ — hardly one knows Me in truth. The clever kid is our everyday example."
  },
  game:{
    type:"spot",
    title:"💎 Find the Rare Treasures",
    walk:"Walk with a grown-up on a beach, a path or a garden full of pebbles. Find one special stone and say, “Knowing Krishna is rarer than this!”",
    seated:"Each time you find a treasure, fold your hands and whisper, “Krishna, show Yourself to me.”",
    play:"Open your heart with love first. Then tap the hiding spots to find four rare treasures that help us really know Krishna, and choose why each one helps.",
    board:"Find the Rare Treasures",
    fieldLabel:"A beach of pebbles",
    unlock:{btn:"💛 Open my heart with love",hint:"The treasures are hiding! Tap the button to open your heart with love first.",msg:"Heart open! Now tap the hiding spots to find the rare treasures."},
    tellAsk:"Why does this help us know Krishna?",
    toldMsg:"A rare treasure! Keep looking.",
    winMsg:"You found the rarest treasures! Krishna shows Himself to those who serve Him with love.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each treasure again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🪨",name:"A pebble",msg:"Just a pebble. Keep looking!"},
      {emoji:"🎶",name:"Chanting with love",target:true,found:"Chanting with love. Why does it help?",tell:{right:"Krishna comes close when we call His names lovingly.",silly:"It makes me the loudest kid.",sillyMsg:"It’s about love, not loudness! Try again."}},
      {emoji:"🐚",name:"A shell",msg:"Just a shell. Keep looking!"},
      {emoji:"🙏",name:"Serving Krishna",target:true,found:"Serving Krishna. Why does it help?",tell:{right:"Krishna reveals Himself to those who serve Him.",silly:"So people say I’m holy.",sillyMsg:"Serve for Krishna, not for praise! Try again."}},
      {emoji:"🪨",name:"Another pebble",msg:"Just a pebble. Keep looking!"},
      {emoji:"📖",name:"Hearing from a devotee",target:true,found:"Hearing from a devotee. Why does it help?",tell:{right:"Devotees who know Krishna share Him with us.",silly:"To collect facts for a quiz.",sillyMsg:"Hear with your heart! Try again."}},
      {emoji:"🦀",name:"A little crab",msg:"Just a little crab. Keep looking!"},
      {emoji:"💛",name:"Loving Krishna",target:true,found:"Loving Krishna. Why does it help?",tell:{right:"Love is how Krishna lets us really know Him.",silly:"It doesn’t help at all.",sillyMsg:"Love is the key! Try again."}},
      {emoji:"🪨",name:"One more pebble",msg:"Just a pebble. Keep looking!"},
      {emoji:"⭐",name:"A starfish",msg:"Just a starfish. Keep looking!"}
    ],
    badge:"🏅 Rare Treasure Badge! You learned that really knowing Krishna is very rare, and He shows Himself to those who serve Him with love.",
    ages35:"A grown-up reads each treasure. The child holds up a pretend diamond and says, “Rare!” before choosing.",
    ages68:"After playing, choose one of the four treasures and do it with extra love this week.",
    anchor:"Verse connection: manuṣyāṇāṁ sahasreṣu kaścid yatati siddhaye — out of many thousands, one tries for perfection."
  },
  sound:{
    title:"🔔 Rare Treasure Sound Drill",
    intro:"Sit with a trusted grown-up and chant with love: the rarest treasure is right here in Krishna’s names.",
    steps:[["💎","Treasure","Cup your hands like holding a jewel."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Love","Hand on heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna, my rare treasure!"]],
    prompts:[
      "Round 1 of 3 · Cup your jewel. Say Hare Krishna softly.",
      "Round 2 of 3 · Hand on heart. Say it again, with love.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna, my rare treasure!",
      "Three loving calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: tattvataḥ, in truth."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sahasreṣu",claps:"sa · has · re · ṣu",means:"among thousands"},
      {sa:"tattvataḥ",claps:"tat · tva · taḥ",means:"truly, as He really is"}
    ],
    tryIt:"Clap each word. For sahasreṣu, wiggle all your fingers: so many! For tattvataḥ, point to your heart: really, truly."
  },
  home:{
    remember:"Krishna shows Himself to those who serve Him with love: the rarest treasure!",
    week:"Each day this week, do one thing for Krishna with extra love, and ask Him to show Himself to you.",
    ask:"What did you do for Krishna with love today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 7.3, Kṛṣṇa says: Out of many thousands among men, one may endeavour for perfection, and of those who have achieved perfection, hardly one knows Me in truth.",
      "In the purport, Śrīla Prabhupāda explains that few seek transcendental knowledge, most being absorbed in bodily needs. Kṛṣṇa is known only in Kṛṣṇa consciousness; even Brahman realization is easier. He notes that Śaṅkarācārya accepted Kṛṣṇa as the Supreme Lord though many followers do not, that devotion must follow scripture (Rūpa Gosvāmī), and that Kṛṣṇa reveals Himself to loving devotees (Bhakti-rasāmṛta-sindhu).",
      "For children we focus on love and service as the way to know Krishna, never on comparing people or traditions.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yatatām api siddhānāṁ kaścin māṁ vetti tattvataḥ.",
      "Fix-It Conversation: kaścin māṁ vetti tattvataḥ.",
      "Find the Rare Treasures: manuṣyāṇāṁ sahasreṣu.",
      "Fearless Sound Drill: tattvataḥ."
    ]
  }
});
