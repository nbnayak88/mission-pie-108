/* Little Explorers · BG 04.23 · Sugar Melting into Milk
   Source: https://vedabase.io/en/library/bg/4/23/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/4/23",{
  title:"Sugar Melting into Milk",
  source:"https://vedabase.io/en/library/bg/4/23/",
  who:"Krishna tells Arjuna that when a person is free from attachment, knows who they really are, and does all their work as a sacrifice for Krishna, that work melts completely into the spiritual world and leaves no tangle behind.",
  teaches:"Śrīla Prabhupāda explains that a person in full Kṛṣṇa consciousness knows his real relationship with Krishna, so his mind doesn’t wander away. Whatever he does, he does for Krishna, the original Lord Viṣṇu. That makes all his work a sacrifice, and its results merge into the spiritual world instead of tying him up.",
  eee:["🥛 Emotion · Sweet and peaceful, like warm milk with sugar for Krishna","🧱 Exaggeration · A sugar lump that refuses to melt: “I’m staying a lump FOREVER!” Clunk, clunk in the cup!","🥄 Embodiment · Stir a pretend cup slowly and watch the sugar disappear into sweetness"],
  prabhupada:"Śrīla Prabhupāda explains that by becoming fully Kṛṣṇa conscious, one is freed from all dualities and thus is free from the contaminations of the material modes. He can become liberated because he knows his constitutional position in relationship with Kṛṣṇa, and thus his mind cannot be drawn from Kṛṣṇa consciousness. Consequently, whatever he does, he does for Kṛṣṇa, who is the primeval Viṣṇu. Therefore, all his works are technically sacrifices, because sacrifice aims at satisfying the Supreme Person, Viṣṇu, Kṛṣṇa. The resultant reactions to all such work certainly merge into transcendence, and one does not suffer material effects.",
  core:{
    title:"🥄 The stubborn sugar lump",
    line:"When I do it for Krishna, my work melts into Him like sugar in milk!",
    story:[
      "Here’s a stubborn sugar lump in a cup of milk. “I won’t melt! I’ll stay a lump forever!” Clunk, clunk. Nobody wants clunky milk! But when the sugar melts, it disappears, and the whole cup becomes sweet.",
      "Krishna told Arjuna that when we do our work for Him, it melts into Him like that sugar. Śrīla Prabhupāda says such work becomes a sacrifice, a gift for Krishna, and it doesn’t leave any tangles behind. Even tidying toys or helping cook can melt sweetly into Krishna!"
    ],
    tryIt:"Stir a pretend cup of milk slowly. Drop in a pretend sugar lump and say, “For Krishna!” Watch it melt. Mmm, sweet!",
    eee:"Emotion: sweet and peaceful. Exaggeration: the stubborn sugar lump. Embodiment: stirring until the sugar melts away.",
    anchor:"Verse connection: yajñāyācarataḥ karma samagraṁ pravilīyate — work done for Yajña, Krishna, merges entirely. The sugar picture is our everyday example."
  },
  fix:{
    title:"🧺 “Folding laundry is boring. It’s just a chore.”",
    talk:[
      ["Child","Folding laundry is soooo boring. It’s just a chore."],
      ["Grown-up","What if we fold it for Krishna?"],
      ["Child","How is laundry for Krishna?"],
      ["Grown-up","Clean clothes help the family serve Krishna. Krishna told Arjuna that work done for Him melts into Him, like sugar in milk."],
      ["Child","So my folding can melt into Krishna too?"],
      ["Grown-up","Yes! Let’s sing His names while we fold."],
      ["Child","Hare Krishna, fold, fold! This sock is for Krishna!"]
    ],
    tryIt:"Pick one job today and say “For Krishna!” before you start. Notice if it feels sweeter.",
    anchor:"Verse connection: yajñāya ācarataḥ — acting for the sake of Krishna. The laundry talk is our everyday example."
  },
  game:{
    type:"spot",
    title:"🥛 Find the Sweet Krishna-Gifts",
    walk:"Walk with a grown-up and spot people doing everyday work: sweeping, carrying, cooking, planting. Say, “That could be a gift for Krishna!”",
    seated:"Take turns acting out a small job, and say together, “For Krishna!”",
    play:"Stir your milk cup first. Then tap the hiding spots to find four jobs done for Krishna, and choose what they really become.",
    board:"Find the Sweet Krishna-Gifts",
    fieldLabel:"A busy home",
    unlock:{btn:"🥄 Stir my milk cup",hint:"The gifts are hiding! Tap the button to stir your milk cup first.",msg:"Milk cup ready! Now tap the hiding spots to find the Krishna-gifts."},
    tellAsk:"What does this job become?",
    toldMsg:"Sweet! It melts into Krishna like sugar. Keep looking.",
    winMsg:"You found all the Krishna-gifts! Work done for Krishna melts into Him and leaves no tangles.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each gift again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Sweet Sugar Badge! You learned that work done for Krishna melts into Him, like sugar in milk.",
    tiles:[
      {emoji:"🪟",name:"A window",msg:"Just a window. Keep looking!"},
      {emoji:"🧹",name:"Sweeping the floor before the altar",target:true,found:"Sweeping the floor before the altar. What does this job become?",tell:{right:"A sweet gift that melts into Krishna.",silly:"Just a boring chore, nothing more.",sillyMsg:"Do it for Krishna and it’s sweet! Try again."}},
      {emoji:"🪴",name:"A plant pot",msg:"Just a plant pot. Keep looking!"},
      {emoji:"🍲",name:"Helping stir the soup for Krishna’s plate",target:true,found:"Helping stir the soup for Krishna’s plate. What does this job become?",tell:{right:"A sacrifice for Krishna, sweet and free.",silly:"Just a way to get my own dinner faster.",sillyMsg:"It’s for Krishna first! Try again."}},
      {emoji:"🧦",name:"A sock",msg:"Just a sock. Keep looking!"},
      {emoji:"🧸",name:"Tidying toys while singing Hare Krishna",target:true,found:"Tidying toys while singing Hare Krishna. What does this job become?",tell:{right:"A happy gift that melts into Krishna.",silly:"A job to grumble about.",sillyMsg:"Sing and give it to Krishna! Try again."}},
      {emoji:"🛋️",name:"A cushion",msg:"Just a cushion. Keep looking!"},
      {emoji:"🌸",name:"Picking flowers for Krishna’s altar",target:true,found:"Picking flowers for Krishna’s altar. What does this job become?",tell:{right:"A loving offering that melts into Krishna.",silly:"Something to show off to friends.",sillyMsg:"It’s for Krishna! Try again."}},
      {emoji:"🕰️",name:"A clock",msg:"Just a clock. Keep looking!"},
      {emoji:"📚",name:"Some books",msg:"Just some books. Keep looking!"},
      {emoji:"🧃",name:"A juice box",msg:"Just a juice box. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then stirs a pretend cup.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each gift again from memory.",
    anchor:"Verse connection: karma samagraṁ pravilīyate — the work merges entirely into transcendence. The game is pretend play."
  },
  sound:{
    title:"🔔 Sweet-Milk Sound Drill",
    intro:"Some jobs feel boring or hard. Lots of children feel that. Sit with a trusted grown-up and make it sweet with Krishna’s names.",
    steps:[["🥄","Stir","Stir a pretend cup."],["🌬️","Breathe","One slow breath."],["🍬","Melt","Wiggle your fingers like melting sugar."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Sweet work for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Stir your pretend cup. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then melting fingers. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Sweet work for Krishna!",
      "Three calls! Singing makes any job sweeter. Ask a trusted grown-up to sing with you while you work."
    ],
    anchor:"Verse connection: yajñāya, for the sake of Krishna."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"yajñāya",claps:"yaj · ñā · ya",means:"for the sake of Yajña, Krishna"},
      {sa:"pravilīyate",claps:"pra · vi · lī · ya · te",means:"merges entirely"}
    ],
    tryIt:"Clap each word, one clap for each part. For yajñāya, hold out your hands like giving a gift. For pravilīyate, wiggle your fingers down like melting sugar."
  },
  home:{
    remember:"When I do it for Krishna, my work melts into Him like sugar in milk!",
    week:"Before each family job this week, everyone says “For Krishna!” together.",
    ask:"Which job did you give to Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 4.23, Kṛṣṇa says that the work of a man who is unattached to the modes of material nature and who is fully situated in transcendental knowledge merges entirely into transcendence.",
      "In the purport, Śrīla Prabhupāda explains that full Kṛṣṇa consciousness frees one from dualities and the contamination of the modes. Knowing his constitutional position in relation to Kṛṣṇa, the devotee’s mind is not drawn away, and whatever he does is for Kṛṣṇa, the primeval Viṣṇu. Such works are technically sacrifices, and their reactions merge into transcendence.",
      "The sugar-in-milk picture is our own illustration for children, not from the purport. It helps them feel that ordinary jobs become offerings when done for Krishna.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yajñāyācarataḥ karma samagraṁ pravilīyate.",
      "Fix-It Conversation: acting for the sake of Krishna.",
      "Find the Sweet Krishna-Gifts: work merging into transcendence.",
      "Fearless Sound Drill: yajñāya, for Krishna."
    ]
  }
});
