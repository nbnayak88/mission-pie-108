/* Little Explorers · BG 04.09 · Taste the Honey Inside
   Source: https://vedabase.io/en/library/bg/4/9/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/4/9",{
  title:"Taste the Honey Inside",
  source:"https://vedabase.io/en/library/bg/4/9/",
  who:"Krishna tells Arjuna that anyone who truly understands that His appearance and His activities are divine doesn’t take birth in this world again, but comes to Krishna’s own home.",
  teaches:"Śrīla Prabhupāda explains that understanding Krishna’s divine appearance and pastimes is the easiest way home to Him, easier than other difficult paths. We accept this with faith, from the scriptures and from Krishna. Studying Krishna without accepting Him as the Lord is like licking the outside of a honey jar: you never taste the sweetness inside.",
  eee:["🍯 Emotion · Delighted, like tasting something wonderfully sweet","🫙 Exaggeration · Someone licking and licking the outside of a honey jar all day long, and never once opening the lid","👅 Embodiment · Pretend to open a honey jar, dip a spoon, and taste: “Mmm, Krishna’s stories!”"],
  prabhupada:"Śrīla Prabhupāda explains that the Lord’s descent from His transcendental abode was already explained in the sixth verse. One who can understand the truth of the appearance of the Personality of Godhead is already liberated from material bondage, and therefore he returns to the kingdom of God immediately after quitting the present material body. Such liberation is not at all easy for others; the impersonalists and the yogīs attain liberation only after much trouble and many, many births, and even then their liberation, merging into the impersonal brahma-jyotir, is only partial and carries the risk of returning. But the devotee, simply by understanding the transcendental nature of the body and activities of the Lord, attains His abode after ending this body and does not run the risk of returning. In the Brahma-saṁhitā (5.33) it is stated that the Lord has many forms, yet they are one Supreme Personality; and the Puruṣa-bodhinī Upaniṣad says the one Lord is eternally engaged in many transcendental forms in relationships with His devotees. One has to accept this fact with conviction, on the authority of the Vedas and of the Lord, without wasting time in speculation, and then one is liberated; as the Śvetāśvatara Upaniṣad (3.8) says, simply by knowing Him one can be free from birth and death. Those who do not accept Kṛṣṇa as the Supreme Personality of Godhead are in ignorance; it is like licking the outer side of a bottle of honey. One should therefore cultivate Kṛṣṇa consciousness with faith and knowledge to attain perfection.",
  core:{
    title:"🫙 The honey jar",
    line:"Krishna’s stories are divine and sweet, and they take me home to Him!",
    story:[
      "Imagine a big jar of golden honey. Someone licks and licks the outside of the jar all day, but never opens the lid! Do they taste the honey? No! Śrīla Prabhupāda says that’s what it’s like to read about Krishna without believing He is the Lord.",
      "Krishna told Arjuna that His appearing and His pastimes are divine, completely special, not like ordinary stories. Anyone who truly understands this goes home to Krishna! So when we hear about baby Krishna stealing butter or lifting Govardhana Hill, we open the lid and taste the sweet honey inside."
    ],
    tryIt:"Pretend to open a honey jar, dip in a spoon, and taste: “Mmm! Krishna’s stories!” Then tell your favourite Krishna story.",
    eee:"Emotion: delighted by sweetness. Exaggeration: licking the outside of a honey jar all day. Embodiment: opening the jar and tasting.",
    anchor:"Verse connection: janma karma ca me divyam evaṁ yo vetti tattvataḥ … mām eti — one who knows My divine birth and activities in truth comes to Me. The honey jar comes from the purport."
  },
  fix:{
    title:"📚 “Krishna stories are just like fairy tales.”",
    talk:[
      ["Child","My friend says Krishna stories are just fairy tales, like dragons and wizards."],
      ["Grown-up","Hmm. Are fairy tales true?"],
      ["Child","No, they’re made up."],
      ["Grown-up","Krishna told Arjuna that His appearance and pastimes are divine, real and special. Śrīla Prabhupāda says understanding this takes us home to Krishna."],
      ["Child","So they’re true, and even better than fairy tales?"],
      ["Grown-up","Yes! It’s like the difference between licking the outside of a honey jar and tasting the honey inside."],
      ["Child","I want to taste the honey! Tell me a Krishna story tonight?"]
    ],
    tryIt:"Hear or tell one Krishna story today and say at the end, “That was divine!”",
    anchor:"Verse connection: divyam — transcendental — and tattvataḥ, in truth. The purport’s honey-jar comparison warns against studying Kṛṣṇa superficially. The fairy-tale talk is our everyday example."
  },
  game:{
    type:"spot",
    title:"🍯 Find Krishna’s Sweet Pastimes",
    walk:"Walk with a grown-up and look for things that remind you of Krishna’s pastimes: a cow, a hill, a pot, a flute-shaped stick. Tell the story each one reminds you of.",
    seated:"Take turns acting out a Krishna pastime, and others guess which one it is.",
    play:"Open your honey jar first. Then tap the hiding spots to find four of Krishna’s sweet pastimes, and choose what they really are.",
    board:"Find Krishna’s Sweet Pastimes",
    fieldLabel:"Vṛndāvana village",
    unlock:{btn:"🍯 Open my honey jar",hint:"The pastimes are hiding! Tap the button to open your honey jar first.",msg:"Honey jar open! Now tap the hiding spots to find Krishna’s pastimes."},
    tellAsk:"What is this story really?",
    toldMsg:"Sweet! You tasted the honey inside. Keep looking.",
    winMsg:"You found Krishna’s sweet pastimes! They’re divine, real and special, and they take us home to Him.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each pastime again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Honey Taster Badge! You learned that Krishna’s appearance and pastimes are divine, and understanding them takes us home to Him.",
    tiles:[
      {emoji:"🌳",name:"A kadamba tree",msg:"Just a tree. Keep looking!"},
      {emoji:"🧈",name:"Baby Krishna taking butter from the pot",target:true,found:"Baby Krishna taking butter from the pot. What is this story really?",tell:{right:"A divine pastime of the Supreme Lord, full of sweetness.",silly:"Just a naughty boy in a made-up story.",sillyMsg:"Taste the honey inside! Try again."}},
      {emoji:"🪣",name:"A water pot",msg:"Just a water pot. Keep looking!"},
      {emoji:"🏔️",name:"Krishna lifting Govardhana Hill",target:true,found:"Krishna lifting Govardhana Hill to protect everyone. What is this story really?",tell:{right:"A divine pastime that shows Krishna is God.",silly:"A fairy tale like a dragon story.",sillyMsg:"It’s real and divine! Try again."}},
      {emoji:"🐐",name:"A goat",msg:"Just a goat. Keep looking!"},
      {emoji:"🎶",name:"Krishna playing His flute for the cows",target:true,found:"Krishna playing His flute for the cows. What is this story really?",tell:{right:"A divine pastime that fills everyone with love.",silly:"Just a boy playing a pipe.",sillyMsg:"Open the jar! Try again."}},
      {emoji:"🛖",name:"A little hut",msg:"Just a hut. Keep looking!"},
      {emoji:"👶",name:"Krishna appearing as a baby to Devakī and Vasudeva",target:true,found:"Krishna appearing as a baby. What is this story really?",tell:{right:"A divine appearance; Krishna is never born like us.",silly:"An ordinary baby being born.",sillyMsg:"His appearance is divine! Try again."}},
      {emoji:"🦜",name:"A parrot",msg:"Just a parrot. Keep looking!"},
      {emoji:"🌾",name:"Some hay",msg:"Just some hay. Keep looking!"},
      {emoji:"🪨",name:"A rock",msg:"Just a rock. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then pretends to taste honey.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each pastime again from memory.",
    anchor:"Verse connection: janma karma ca me divyam — My birth and activities are divine. The game is pretend play."
  },
  sound:{
    title:"🔔 Sweet-Honey Sound Drill",
    intro:"Some things are hard to understand at first. That’s okay. Sit with a trusted grown-up and taste the sweetness of Krishna’s names together.",
    steps:[["🫙","Open","Open a pretend honey jar."],["🌬️","Breathe","One slow breath."],["🥄","Taste","Taste a spoonful."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Sweet, divine Krishna!"]],
    prompts:[
      "Round 1 of 3 · Open your honey jar. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then taste. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Sweet, divine Krishna!",
      "Three calls! Krishna’s names are as sweet as His pastimes. Ask a trusted grown-up to tell you a Krishna story tonight."
    ],
    anchor:"Verse connection: knowing Krishna’s divine nature, tasting the sweetness inside."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"divyam",claps:"div · yam",means:"transcendental"},
      {sa:"tattvataḥ",claps:"tat · tva · taḥ",means:"in reality"}
    ],
    tryIt:"Clap each word, one clap for each part. For divyam, sprinkle pretend sparkles. For tattvataḥ, nod firmly: it’s really true!"
  },
  home:{
    remember:"Krishna’s stories are divine and sweet, and they take me home to Him!",
    week:"Read one short Krishna pastime together each evening this week, and say, “That was divine!” at the end.",
    ask:"Which Krishna pastime is the sweetest to you?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 4.9, Kṛṣṇa says that one who knows the transcendental nature of His appearance and activities does not, upon leaving the body, take birth again in this material world, but attains His eternal abode.",
      "In the purport, Śrīla Prabhupāda explains that understanding the Lord’s appearance liberates one immediately, while impersonalists and yogīs attain partial liberation only after many births, with a risk of return. The Brahma-saṁhitā (5.33) and Puruṣa-bodhinī Upaniṣad describe the one Lord in many eternal forms; this is accepted with conviction on the authority of the Vedas, and the Śvetāśvatara Upaniṣad (3.8) says knowing Him frees one from birth and death. Studying Kṛṣṇa without accepting Him as the Lord is like licking the outside of a honey bottle.",
      "For this age group we focus on Krishna’s pastimes as divine and sweet, and the honey-jar picture. Talk of leaving the body and future births is kept for grown-ups.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: janma karma ca me divyam … mām eti so ’rjuna, with the honey-jar example.",
      "Fix-It Conversation: divyam and tattvataḥ, divine and real.",
      "Find Krishna’s Sweet Pastimes: His divine appearance and activities.",
      "Fearless Sound Drill: tasting the sweetness of His names."
    ]
  }
});
