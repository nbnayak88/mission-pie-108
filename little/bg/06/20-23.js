/* Little Explorers · BG 06.20-23 · The Happiest Treasure, a Shiny Clean Mirror
   Source: https://vedabase.io/en/library/bg/6/20-23/ (verses, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/6/20-23",{
  title:"The Happiest Treasure, a Shiny Clean Mirror",
  source:"https://vedabase.io/en/library/bg/6/20-23/",
  who:"Krishna tells Arjuna about the perfect stage of yoga, called samādhi. The mind is pure and calm, the soul feels a deep, endless happiness, nothing seems a bigger prize, and even big troubles can’t shake that person. That is real yoga: freedom from all misery.",
  teaches:"Śrīla Prabhupāda explains that this deep spiritual joy is real, and it comes when the mind is clean. Quoting Lord Caitanya, he says chanting cleans the mirror of the mind, so we see clearly. Going back to our true self as Krishna’s servant is real life, full of joy. Bhakti-yoga, loving service to Krishna, is the easiest way to get there, much easier than hard yoga tricks.",
  eee:["🪞 Emotion · Bright and delighted, like seeing your face clearly in a freshly polished mirror","🌫️ Exaggeration · A mirror SO dusty you can’t tell if you’re a person, a teddy bear or a potato!","🧽 Embodiment · Pretend to polish a big mirror in circles while chanting “Hare Krishna, Hare Krishna,” then peek in: “There I am, Krishna’s servant!”"],
  prabhupada:"Śrīla Prabhupāda explains that by gradual practice of yoga one becomes detached from material concepts, and then situated in samādhi, realizing the Supersoul by transcendental mind and intelligence. This verse accepts transcendental pleasure realized through transcendental senses. According to Patañjali, liberation is the self returning to its original position by its spiritual potency. Lord Caitanya teaches ceto-darpaṇa-mārjanam: the chanting of the holy name cleanses the dust from the mirror of the mind and extinguishes the blazing fire of material existence. The Bhāgavatam explains that liberation means the living entity is situated in his original constitutional position, and the Vedānta-sūtra describes that life as blissful. Bhakti-yoga is the easiest and most natural process for attaining this perfection. Mystic powers and gymnastic feats are not the perfection of yoga; Kṛṣṇa consciousness is the most practical yoga for this age. A devotee accepts what is needed for the body without attachment, and remains steady in all circumstances, tolerating temporary troubles as Bhagavad-gītā teaches.",
  core:{
    title:"🥔 Am I a person or a potato?",
    line:"Chanting cleans my heart’s mirror, and I find Krishna’s joy, the happiest treasure!",
    story:[
      "Imagine a mirror SO dusty you look in and can’t tell what you are. A person? A teddy bear? A potato?! Lord Caitanya said our mind is like a mirror, and chanting Krishna’s names wipes the dust away.",
      "Krishna told Arjuna that when the mirror is clean, we see who we really are: Krishna’s little servant. Then we feel the happiest joy of all, a treasure bigger than any prize, and even hard days can’t take it away."
    ],
    tryIt:"Polish a pretend mirror in big circles while you chant “Hare Krishna.” Then peek in: “There I am, Krishna’s servant!”",
    eee:"Emotion: bright and delighted. Exaggeration: the potato in the dusty mirror. Embodiment: polishing while chanting.",
    anchor:"Verse connection: sukham ātyantikaṁ… yaṁ labdhvā cāparaṁ lābhaṁ manyate nādhikam — endless happiness, after which no gain seems greater — and the purport’s ceto-darpaṇa-mārjanam, chanting cleans the mirror."
  },
  fix:{
    title:"🏆 “If I win the race, I’ll be happiest forever!”",
    talk:[
      ["Child","If I win the race tomorrow, I’ll be happy forever and ever!"],
      ["Grown-up","How long did you feel happy after your last prize?"],
      ["Child","Um… until lunch?"],
      ["Grown-up","Krishna told Arjuna about a happiness so big that no other prize seems better, and it doesn’t run out."],
      ["Child","What is it?"],
      ["Grown-up","The joy of loving Krishna. It grows when we chant and serve Him."],
      ["Child","So I can run my best, and still keep my Krishna joy, win or lose!"]
    ],
    tryIt:"Before a game or a test, say, “My happiest treasure is Krishna,” then do your best.",
    anchor:"Verse connection: yaṁ labdhvā cāparaṁ lābhaṁ manyate nādhikaṁ tataḥ — gaining this, no other gain seems greater. The race is our everyday example."
  },
  game:{
    type:"spot",
    title:"🪞 Polish the Heart-Mirror",
    walk:"Walk with a grown-up and look for shiny things that reflect: a puddle, a window, a spoon. Say, “Chanting makes my heart shine like that!”",
    seated:"Hold a pretend cloth. Each time you find a dusty spot, polish in a circle while saying “Hare Krishna.”",
    play:"Start chanting first. Then tap the hiding spots to find four kinds of dust on the heart-mirror, and choose how to wipe each one away.",
    board:"Polish the Heart-Mirror",
    fieldLabel:"Spots on the heart-mirror",
    unlock:{btn:"🎶 Start chanting",hint:"The dusty spots are hiding! Tap the button to start chanting first.",msg:"Chanting started! Now tap the hiding spots to find the dust."},
    tellAsk:"How can you wipe this dust away?",
    toldMsg:"Wiped clean! Keep polishing.",
    winMsg:"Your heart-mirror is shining! Now you can see who you really are: Krishna’s happy servant.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each spot again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"✨",name:"A sparkle",msg:"Just a sparkle. Keep looking!"},
      {emoji:"😤",name:"Grumpy dust",target:true,found:"Grumpy dust! How can you wipe it away?",tell:{right:"Chant Hare Krishna and say sorry if I was unkind.",silly:"Stay grumpy and add more dust.",sillyMsg:"Polish, polish! Try again."}},
      {emoji:"🌟",name:"A twinkle",msg:"Just a twinkle. Keep looking!"},
      {emoji:"🙋",name:"Me-me-me dust",target:true,found:"Me-me-me dust! How can you wipe it away?",tell:{right:"Do something kind for someone, for Krishna.",silly:"Say “ME first!” even louder.",sillyMsg:"Polish, polish! Try again."}},
      {emoji:"💫",name:"A shimmer",msg:"Just a shimmer. Keep looking!"},
      {emoji:"😟",name:"Worry dust",target:true,found:"Worry dust! How can you wipe it away?",tell:{right:"Tell a grown-up and remember Krishna is with me.",silly:"Keep the worry a secret and let it grow.",sillyMsg:"Polish, polish! Try again."}},
      {emoji:"🫧",name:"A bubble",msg:"Just a bubble. Keep looking!"},
      {emoji:"💤",name:"Forgetting-Krishna dust",target:true,found:"Forgetting-Krishna dust! How can you wipe it away?",tell:{right:"Sing His names and look at His picture.",silly:"Forget Him all week.",sillyMsg:"Polish, polish! Try again."}},
      {emoji:"🌈",name:"A rainbow",msg:"Just a rainbow. Keep looking!"},
      {emoji:"⭐",name:"A star",msg:"Just a star. Keep looking!"}
    ],
    badge:"🏅 Shiny Mirror Badge! You learned that chanting cleans the heart-mirror, so we find Krishna’s joy, the happiest treasure.",
    ages35:"A grown-up reads each dust card. The child polishes a pretend mirror and says “Hare Krishna” before choosing.",
    ages68:"After playing, name one kind of dust you noticed this week, and plan how chanting and kindness can wipe it away.",
    anchor:"Verse connection: the purport’s ceto-darpaṇa-mārjanam — cleaning the mirror of the mind by chanting."
  },
  sound:{
    title:"🔔 Mirror-Polishing Sound Drill",
    intro:"Sit with a trusted grown-up and polish your heart-mirror with Krishna’s names. Even on hard days, this joy stays with you.",
    steps:[["🧽","Polish","Polish a pretend mirror."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Heart","Hand on heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","My heart-mirror shines!"]],
    prompts:[
      "Round 1 of 3 · Polish your mirror. Say Hare Krishna softly.",
      "Round 2 of 3 · Hand on heart. Say it again, and feel it shine.",
      "Round 3 of 3 · Look at your grown-up. Say it together: My heart-mirror shines!",
      "Three shiny calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: sukham ātyantikam, endless happiness."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sukham",claps:"su · kham",means:"happiness"},
      {sa:"tuṣyati",claps:"tuṣ · ya · ti",means:"is satisfied, feels full"}
    ],
    tryIt:"Clap each word. For sukham, make the biggest smile. For tuṣyati, pat your heart and sigh “ahh.”"
  },
  home:{
    remember:"Chanting cleans my heart’s mirror, and I find Krishna’s joy, the happiest treasure!",
    week:"Each day this week, chant a little and imagine polishing your heart-mirror. Notice your Krishna joy.",
    ask:"What kind of dust did your chanting wipe away today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 6.20–23, Kṛṣṇa describes samādhi: the mind restrained by yoga, seeing the self by the pure mind and rejoicing in it, boundless transcendental happiness realized through transcendental senses, a gain beyond which none is greater, steadiness even amid the greatest difficulty, and freedom from all miseries arising from material contact.",
      "In the purport, Śrīla Prabhupāda explains transcendental pleasure as real, citing Patañjali, Lord Caitanya’s ceto-darpaṇa-mārjanam, the Bhāgavatam and the Vedānta-sūtra. Bhakti-yoga is the easiest path. He contrasts two kinds of samādhi, criticises yoga used for sense enjoyment, mystic powers or feats, and describes how a devotee remains steady even amid illness, scarcity or bereavement, tolerating temporary troubles (Bg. 2.14).",
      "For children we focus on the joyful mirror image and on Krishna as the happiest treasure. Hard times are touched on lightly; if a child is facing a loss or a big worry, comfort and listening come first.",
      "Every movement is optional, and a seated version is fine. Children breathe normally."
    ],
    anchors:[
      "Core Lesson: sukham ātyantikaṁ… ceto-darpaṇa-mārjanam.",
      "Fix-It Conversation: yaṁ labdhvā cāparaṁ lābham.",
      "Polish the Heart-Mirror: ceto-darpaṇa-mārjanam.",
      "Fearless Sound Drill: sukham ātyantikam."
    ]
  }
});
