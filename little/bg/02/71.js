/* Little Explorers · BG 02.71 · Turn My Wants Toward Krishna
   Source: https://vedabase.io/en/library/bg/2/71/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/71",{
  title:"Turn My Wants Toward Krishna",
  source:"https://vedabase.io/en/library/bg/2/71/",
  who:"Krishna tells Arjuna that a person who gives up selfish wants, who lives without grabbing, without thinking “it’s all mine,” and without false pride, finds perfect peace.",
  teaches:"Śrīla Prabhupāda explains that being “desireless” doesn’t mean wanting nothing at all. We can never stop wanting, but we can change what we want! The wish to please Krishna is the best kind of wanting. Everything belongs to Krishna, so we use everything for Him, and that brings real peace.",
  eee:["💙 Emotion · Light and joyful, wanting what Krishna wants","🔄 Exaggeration · A giant arrow sign that turns every “I want for me” into “I want for Krishna”","↪️ Embodiment · Point to yourself, then turn your whole body and point up to Krishna"],
  prabhupada:"Śrīla Prabhupāda explains that to become desireless means not to desire anything for sense gratification. In other words, desire for becoming Kṛṣṇa conscious is actually desirelessness. To understand one’s actual position as the eternal servitor of Kṛṣṇa, without falsely claiming this material body to be oneself and without falsely claiming proprietorship over anything in the world, is the perfect stage of Kṛṣṇa consciousness. One who is situated in this perfect stage knows that because Kṛṣṇa is the proprietor of everything, everything must be used for the satisfaction of Kṛṣṇa. Arjuna did not want to fight for his own sense satisfaction, but when he became fully Kṛṣṇa conscious he fought because Kṛṣṇa wanted him to fight. For himself there was no desire to fight, but for Kṛṣṇa the same Arjuna fought to the best of his ability. Real desirelessness is desire for the satisfaction of Kṛṣṇa, not an artificial attempt to abolish desires. The living entity cannot be desireless or senseless, but he does have to change the quality of the desires. A materially desireless person certainly knows that everything belongs to Kṛṣṇa (īśāvāsyam idaṁ sarvam), and therefore he does not falsely claim proprietorship over anything. This transcendental knowledge is based on self-realisation, namely knowing perfectly well that every living entity is an eternal part and parcel of Kṛṣṇa in spiritual identity, and that the eternal position of the living entity is therefore never on the level of Kṛṣṇa or greater than Him. This understanding of Kṛṣṇa consciousness is the basic principle of real peace.",
  core:{
    title:"🔄 The turning arrow",
    line:"I don’t have to stop wanting. I turn my wants toward Krishna, and that brings me peace.",
    story:[
      "Krishna told Arjuna that peace comes to someone who isn’t grabbing for themselves, who doesn’t think “It’s all mine!”, and who isn’t puffed up with pride. But Śrīla Prabhupāda explains something wonderful: we don’t have to stop wanting things. We can’t! Instead, we change what we want.",
      "Imagine a giant arrow sign. Every time a want comes, “I want this for me!”, the arrow turns round and points to Krishna: “I want this for Krishna!” Śrīla Prabhupāda says everything belongs to Krishna, so we can use everything for Him. When Arjuna did what Krishna wanted, not what he wanted for himself, he found real peace."
    ],
    tryIt:"Point to yourself and say “I want…” Then turn your whole body round and point up high: “…for Krishna!” Try it with three different wants.",
    eee:"Emotion: light and joyful. Exaggeration: a giant arrow turning every want toward Krishna. Embodiment: pointing to yourself, then turning to point up to Krishna.",
    anchor:"Verse connection: vihāya kāmān yaḥ sarvān pumāṁś carati niḥspṛhaḥ nirmamo nirahaṅkāraḥ sa śāntim adhigacchati — one who gives up desires for sense gratification, without proprietorship and false ego, attains peace. The purport explains that real desirelessness is desire for Kṛṣṇa’s satisfaction, since everything belongs to Him. The turning arrow is our own picture."
  },
  fix:{
    title:"🎤 “I want everyone to clap for ME!”",
    talk:[
      ["Child","At the temple festival I want to sing so loudly that everyone claps for ME! Me, me, me!"],
      ["Grown-up","Singing at the festival is lovely! Can we turn the arrow round a little?"],
      ["Child","What arrow?"],
      ["Grown-up","Śrīla Prabhupāda says we don’t have to stop wanting. We just turn our wants toward Krishna. What would it sound like?"],
      ["Child","Hmm… “I want to sing so beautifully that Krishna is happy!”"],
      ["Grown-up","That’s it! And guess what: when you sing for Krishna, everyone else gets happy too."],
      ["Child","My tummy feels less fizzy now. More peaceful!"]
    ],
    tryIt:"When you notice a “me, me, me” want, turn the arrow round: “I want this for Krishna!”",
    anchor:"Verse connection: nirahaṅkāraḥ — without false ego — and the purport’s point that the quality of desire must change. The festival song is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔄 Turn the Want Around",
    walk:"Walk with a grown-up and play “For Krishna”: name something you see that you like (a flower, a shiny stone, a bird), and turn it into a Krishna wish: “I want to offer this flower to Krishna!”",
    seated:"Take turns: one person says a want, the other turns it toward Krishna.",
    play:"Pick up your turning arrow. Then clear the leaves to find four “me, me, me” wants, and turn each one toward Krishna.",
    board:"Turn the Want Around",
    fieldLabel:"The playroom",
    unlock:{btn:"🔄 Pick up my turning arrow",hint:"Wants are hiding! Tap the button to pick up your turning arrow first.",msg:"Arrow ready! Now tap the hiding spots to find the wants."},
    tellAsk:"How can you turn this want toward Krishna?",
    toldMsg:"Turned around! Keep looking.",
    winMsg:"You turned every want toward Krishna! Wanting for Krishna brings real peace.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Turning Arrow Badge! You learned that we don’t stop wanting, we turn our wants toward Krishna.",
    tiles:[
      {emoji:"📚",name:"A pile of books",msg:"Just some books. Keep looking!"},
      {emoji:"🎂",name:"“I want a big party for me!”",target:true,found:"“I want a big party for me!” How can you turn it toward Krishna?",tell:{right:"Let’s have a Krishna festival with kīrtana and everyone invited!",silly:"Only my friends can come, and it’s all about me.",sillyMsg:"Turn the arrow round! Try again."}},
      {emoji:"🪀",name:"A yo-yo",msg:"Just a yo-yo. Keep looking!"},
      {emoji:"🧸",name:"“All the toys are MINE!”",target:true,found:"“All the toys are MINE!” How can you turn it toward Krishna?",tell:{right:"They’re all Krishna’s, so I’ll share them with His other children.",silly:"Nobody else can ever touch them.",sillyMsg:"Everything belongs to Krishna! Try again."}},
      {emoji:"🖍️",name:"Some crayons",msg:"Just some crayons. Keep looking!"},
      {emoji:"🎤",name:"“Everyone must clap for ME!”",target:true,found:"“Everyone must clap for ME!” How can you turn it toward Krishna?",tell:{right:"I’ll sing beautifully to make Krishna happy.",silly:"I’ll sing louder than everyone so they look at me.",sillyMsg:"Turn the arrow round! Try again."}},
      {emoji:"🧩",name:"A jigsaw",msg:"Just a jigsaw. Keep looking!"},
      {emoji:"🏆",name:"“I want to be the best, better than everyone!”",target:true,found:"“I want to be the best, better than everyone!” How can you turn it toward Krishna?",tell:{right:"I want to do my best for Krishna.",silly:"I want everyone else to lose.",sillyMsg:"No false pride! Try again."}},
      {emoji:"🪁",name:"A kite",msg:"Just a kite. Keep looking!"},
      {emoji:"🎲",name:"Some dice",msg:"Just some dice. Keep looking!"},
      {emoji:"🧦",name:"Odd socks",msg:"Just some odd socks. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then turns round and points up to Krishna.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each one again from memory.",
    anchor:"Verse connection: nirmamo nirahaṅkāraḥ — without proprietorship and false ego — and īśāvāsyam idaṁ sarvam, everything belongs to Kṛṣṇa, as the purport says. The game is pretend play."
  },
  sound:{
    title:"🔔 “For Krishna” Sound Drill",
    intro:"Sometimes our wants are all about “me, me, me,” and it makes us feel fizzy and restless. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["👉","Me","Point to yourself."],["🌬️","Breathe","One slow breath."],["☝️","Krishna","Turn and point up to Krishna."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I want it for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Point to yourself. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then turn and point up. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: I want it for Krishna!",
      "Three calls! Wanting things is normal. If “me, me, me” feelings often make you upset, a trusted grown-up can help you turn the arrow."
    ],
    anchor:"Verse connection: desire for Kṛṣṇa’s satisfaction, expressed with His names."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"nirmamaḥ",claps:"nir · ma · maḥ",means:"without a sense of proprietorship"},
      {sa:"nirahaṅkāraḥ",claps:"ni · ra · haṅ · kā · raḥ",means:"without false ego"}
    ],
    tryIt:"Clap each word, one clap for each part. For nirmamaḥ, open your hands: not mine, Krishna’s! For nirahaṅkāraḥ, puff up your chest, then let the air out with a gentle smile."
  },
  home:{
    remember:"I don’t have to stop wanting. I turn my wants toward Krishna, and that brings me peace.",
    week:"Play “Turn the Arrow” at home: whenever someone says “I want…”, others can gently ask, “Can we turn it toward Krishna?”",
    ask:"Which want did you turn toward Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.71, Kṛṣṇa says that a person who has given up all desires for sense gratification, who lives free from desires, who has given up all sense of proprietorship and is devoid of false ego, alone can attain real peace.",
      "In the purport, Śrīla Prabhupāda explains that desire to become Kṛṣṇa conscious is actually desirelessness. The perfect stage is to know oneself as Kṛṣṇa’s eternal servitor, not the body, and to claim no proprietorship, since Kṛṣṇa owns everything and all should be used for His satisfaction. Arjuna did not want to fight for himself, but when fully Kṛṣṇa conscious he fought because Kṛṣṇa wanted it. Real desirelessness is not an artificial attempt to abolish desires, but changing their quality. Citing īśāvāsyam idaṁ sarvam, he explains that the living entity, as Kṛṣṇa’s eternal part and parcel, is never on His level, and that this understanding is the basic principle of real peace.",
      "For this age group we focus on the purport’s freeing message: we don’t have to stop wanting, we turn our wants toward Kṛṣṇa. We mention Arjuna simply as doing what Kṛṣṇa wanted; the battle stays in the background.",
      "Children’s wants are welcomed, not shamed. The turning arrow is our own picture. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: vihāya kāmān yaḥ sarvān … sa śāntim adhigacchati, with the purport on changing the quality of desire.",
      "Fix-It Conversation: nirahaṅkāraḥ — without false ego — singing for Kṛṣṇa, not for applause.",
      "Turn the Want Around: nirmamaḥ and nirahaṅkāraḥ, and everything belonging to Kṛṣṇa.",
      "Fearless Sound Drill: desire for Kṛṣṇa’s satisfaction, with His names."
    ]
  }
});
