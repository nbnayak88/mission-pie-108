/* Little Explorers · BG 09.01 · Krishna’s Most Secret Treasure
   Source: https://vedabase.io/en/library/bg/9/1/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/9/1",{
  title:"Krishna’s Most Secret Treasure",
  source:"https://vedabase.io/en/library/bg/9/1/",
  who:"Krishna tells Arjuna: “Because you are never jealous of Me, I will now tell you My most secret knowledge. Knowing it, you’ll be free from all the troubles of this world.”",
  teaches:"Śrīla Prabhupāda explains that Chapter 9 is the most secret part so far: it’s all about pure, loving devotion. The secret has nine parts: hearing, chanting, remembering, serving, worshipping, praying, obeying, being Krishna’s friend and giving everything to Him. We understand it best by hearing about Krishna together with devotees.",
  eee:["🤫 Emotion · Thrilled and trusted, like a best friend whispering a special secret just to you","🗝️ Exaggeration · A treasure chest locked with a hundred locks, and Krishna hands Arjuna the golden key and whispers, “This is My MOST secret treasure!”","🤲 Embodiment · Cup your hands next to your ear like listening to a secret, then hug the secret to your heart."],
  prabhupada:"Śrīla Prabhupāda explains that the more a devotee hears about the Supreme Lord, the more he becomes enlightened. This hearing process is recommended in Śrīmad-Bhāgavatam: the messages of the Supreme Personality of Godhead are full of potencies, and these potencies can be realised if topics about the Lord are discussed amongst devotees. This cannot be achieved by mental speculation or academic scholarship. The Lord gives the sincere devotee the intelligence to understand the science of Kṛṣṇa in the association of devotees. The first chapters are confidential, more confidential knowledge follows, and the Ninth Chapter deals with unalloyed, pure devotion, which is the most confidential. One who is situated in this knowledge is transcendental and free from material pangs, even while living here; the desire to render loving service is itself liberation. The knowledge mentioned here refers to the nine processes of devotional service: hearing, chanting, remembering, serving, worshipping, praying, obeying, maintaining friendship and surrendering everything. By these, one is purified and understands Kṛṣṇa. Chapter Seven described His energies; Chapter Nine describes His glories. Only commentaries by devotees are genuine.",
  core:{
    title:"🗝️ The Golden Key",
    line:"Krishna’s most secret treasure is loving Him, and He shares it with friends who love Him!",
    story:[
      "Imagine a treasure chest locked with a hundred locks! Krishna leans close to Arjuna, hands him the golden key and whispers, “This is My MOST secret treasure, and I’m sharing it with you, because you’re My friend.”",
      "What’s inside? Śrīla Prabhupāda says it’s pure, loving devotion, with nine sparkling parts: hearing, chanting, remembering, serving, worshipping, praying, obeying, being Krishna’s friend and giving everything to Him. We open the chest by hearing about Krishna with devotees!"
    ],
    tryIt:"Cup your hands next to your ear like listening to a secret, then hug the secret to your heart.",
    eee:"Emotion: thrilled and trusted. Exaggeration: a chest with a hundred locks. Embodiment: listening to the secret, then hugging it.",
    anchor:"Verse connection: idaṁ tu te guhya-tamaṁ pravakṣyāmy anasūyave — I shall tell you this most secret knowledge, since you are not envious — and the purport’s nine processes of devotion."
  },
  fix:{
    title:"😒 “Why does she get the bigger piece?”",
    talk:[
      ["Child","My sister got a bigger piece of cake! It’s not fair!"],
      ["Grown-up","Feeling jealous is hard. Do you know why Krishna told Arjuna His biggest secret?"],
      ["Child","Why?"],
      ["Grown-up","Because Arjuna was never jealous of Him. Krishna shares His secrets with friends who aren’t jealous."],
      ["Child","So if I’m not jealous, Krishna will share secrets with me too?"],
      ["Grown-up","Yes! And happy-for-others hearts are Krishna’s favourite."],
      ["Child","Okay. Enjoy your cake! Hare Krishna!"]
    ],
    tryIt:"When you feel jealous, say, “I’m happy for you!” and remember that Krishna loves a non-jealous heart.",
    anchor:"Verse connection: anasūyave — to one who is not envious. A bigger piece of cake is our everyday example."
  },
  game:{
    type:"spot",
    title:"🗝️ Open the Secret Treasure",
    walk:"Walk with a grown-up and hunt for a “secret treasure” they have hidden (a Krishna picture or flower). When you find it, whisper, “Krishna’s most secret treasure is love!”",
    seated:"Each time you find a treasure, cup your ear, then hug it to your heart.",
    play:"Turn the golden key first. Then tap the treasure chest to find four parts of Krishna’s secret, and choose what each one means.",
    board:"Open the Secret Treasure",
    fieldLabel:"A treasure chest",
    unlock:{btn:"🗝️ Turn the golden key",hint:"The treasures are locked away! Tap the button to turn the golden key first.",msg:"The chest is open! Now tap to find the secret treasures."},
    tellAsk:"What does this part of the secret mean?",
    toldMsg:"Yes! A sparkling part of loving devotion. Keep looking.",
    winMsg:"You found the treasures! Hearing, chanting, remembering and serving are four of the nine parts of Krishna’s most secret treasure: loving Him.",
    memStart:"You found them all! Memory mode: the chest is closed again. Can you find each treasure again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🪙",name:"An old coin",msg:"Just a coin. Keep looking!"},
      {emoji:"👂",name:"Hearing",target:true,found:"Hearing! What does it mean?",tell:{right:"Listening to Krishna stories and kīrtana.",silly:"Listening only to cartoons.",sillyMsg:"That’s not Krishna’s secret! Try again."}},
      {emoji:"💍",name:"A shiny ring",msg:"Just a ring. Keep looking!"},
      {emoji:"🎶",name:"Chanting",target:true,found:"Chanting! What does it mean?",tell:{right:"Singing Krishna’s holy names.",silly:"Shouting random words.",sillyMsg:"Silly! Try again."}},
      {emoji:"🧸",name:"A teddy",msg:"Just a teddy. Keep looking!"},
      {emoji:"💭",name:"Remembering",target:true,found:"Remembering! What does it mean?",tell:{right:"Thinking of Krishna all through the day.",silly:"Remembering only my snacks.",sillyMsg:"Not quite! Try again."}},
      {emoji:"📜",name:"An old map",msg:"Just a map. Keep looking!"},
      {emoji:"🙌",name:"Serving",target:true,found:"Serving! What does it mean?",tell:{right:"Helping Krishna and His devotees with love.",silly:"Making everyone serve me.",sillyMsg:"Other way round! Try again."}},
      {emoji:"🔔",name:"A little bell",msg:"Just a bell. Keep looking!"},
      {emoji:"🎀",name:"A ribbon",msg:"Just a ribbon. Keep looking!"}
    ],
    badge:"🏅 Secret Treasure Badge! You learned that Krishna’s most secret treasure is pure loving devotion, with nine sparkling parts, and He shares it with friends who aren’t jealous.",
    ages35:"A grown-up reads each tile. The child cups an ear and hugs each treasure they find.",
    ages68:"After playing, learn all nine parts with your fingers: hearing, chanting, remembering, serving, worshipping, praying, obeying, friendship and giving everything.",
    anchor:"Verse connection: jñānaṁ vijñāna-sahitam — knowledge with realisation — and the purport’s nine processes."
  },
  sound:{
    title:"🔔 Secret Whisper Sound Drill",
    intro:"Chanting is one of the nine secret treasures. Sit with a trusted grown-up and chant three times.",
    steps:[["🤫","Whisper","Lean close like sharing a secret."],["🌬️","Breathe","One slow, ordinary breath."],["🤲","Hug","Hug the secret to your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Loving Krishna is the secret!"]],
    prompts:[
      "Round 1 of 3 · Whisper Hare Krishna softly.",
      "Round 2 of 3 · Hug it to your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Loving Krishna is the secret!",
      "Three secret calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: guhya-tamam — the most secret."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"guhya-tamam",claps:"guh · ya · ta · mam",means:"the most secret"},
      {sa:"anasūyave",claps:"a · na · sū · ya · ve",means:"to someone who isn’t jealous"}
    ],
    tryIt:"Clap each word. For guhya-tamam, put a finger to your lips: shh! For anasūyave, give a happy thumbs-up to a friend."
  },
  home:{
    remember:"Krishna’s most secret treasure is loving Him, and He shares it with friends who love Him!",
    week:"This week, practise one of the nine treasures each day: hearing, chanting, remembering, serving, worshipping, praying, obeying, being Krishna’s friend, giving everything.",
    ask:"Which of the nine treasures did you practise today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 9.1, Kṛṣṇa says: My dear Arjuna, because you are never envious of Me, I shall impart to you this most confidential knowledge and realisation, knowing which you shall be relieved of the miseries of material existence.",
      "In the purport, Śrīla Prabhupāda explains that hearing about the Lord among devotees brings realisation, that Chapter 9 concerns pure devotion, the most confidential knowledge, and that this knowledge is the nine processes of devotional service. He warns that commentaries by those envious of Kṛṣṇa are not genuine.",
      "For children we present the nine processes as nine treasures and the non-envious heart through an everyday example about sharing.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: idaṁ tu te guhya-tamaṁ pravakṣyāmy anasūyave.",
      "Fix-It Conversation: anasūyave.",
      "Open the Secret Treasure: jñānaṁ vijñāna-sahitam; the nine processes.",
      "Fearless Sound Drill: guhya-tamam."
    ]
  }
});
