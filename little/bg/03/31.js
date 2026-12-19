/* Little Explorers · BG 03.31 · Keep Trying With Faith
   Source: https://vedabase.io/en/library/bg/3/31/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/3/31",{
  title:"Keep Trying With Faith",
  source:"https://vedabase.io/en/library/bg/3/31/",
  who:"Krishna tells Arjuna that people who follow His teaching regularly, with faith and without envy, become free from the knots of karma.",
  teaches:"Śrīla Prabhupāda explains that Krishna’s instruction is the essence of all the Vedas and is eternally true. Even an ordinary person with firm faith in it becomes free, even if they can’t follow it perfectly yet. Beginners who keep working sincerely, without giving up when they fall short, will surely reach pure Krishna consciousness.",
  eee:["💪 Emotion · Brave and hopeful, like getting back on a bike after a wobble","🚲 Exaggeration · Falling off a bicycle a hundred times, and getting back on a hundred and one times","🔁 Embodiment · Pretend to fall gently, dust yourself off, and stand up smiling: “Again!”"],
  prabhupada:"Śrīla Prabhupāda explains that the injunction of the Supreme Personality of Godhead, Kṛṣṇa, is the essence of all Vedic wisdom and is therefore eternally true without exception. As the Vedas are eternal, this truth of Kṛṣṇa consciousness is also eternal. One should have firm faith in this injunction, without envying the Lord. There are many philosophers who write comments on the Bhagavad-gītā but have no faith in Kṛṣṇa; they will never be liberated from the bondage of fruitive action. But an ordinary man with firm faith in the eternal injunctions of the Lord, even though unable to execute such orders, becomes liberated from the bondage of the law of karma. In the beginning of Kṛṣṇa consciousness one may not fully discharge the injunctions of the Lord, but because one is not resentful of this principle and works sincerely without consideration of defeat and hopelessness, he will surely be promoted to the stage of pure Kṛṣṇa consciousness.",
  core:{
    title:"🚲 Back on the bike",
    line:"Even when I don’t get it right, I keep trying, with faith in Krishna!",
    story:[
      "When you learn to ride a bike, do you get it right the very first time? No! You wobble and fall, and you get back on. Krishna told Arjuna that people who follow His teaching with faith become free, and Śrīla Prabhupāda adds something wonderful.",
      "He says that even beginners who can’t do everything perfectly yet will surely reach pure Krishna consciousness, if they keep trying sincerely, without giving up and without feeling hopeless. Imagine falling off a bike a hundred times, and getting back on a hundred and one times!"
    ],
    tryIt:"Pretend to wobble and fall gently. Dust yourself off, stand up smiling, and say, “Again, for Krishna!”",
    eee:"Emotion: brave and hopeful. Exaggeration: getting back on the bike a hundred and one times. Embodiment: falling gently and standing up smiling.",
    anchor:"Verse connection: ye me matam idaṁ nityam anutiṣṭhanti … śraddhāvanto ’nasūyantaḥ — those who regularly follow My teaching with faith and without envy become free. The purport encourages beginners who keep trying. The bike is our own picture."
  },
  fix:{
    title:"😞 “I forgot to chant again. I’m no good at this.”",
    talk:[
      ["Child","I forgot to sing to Krishna this morning again. I’m no good at this."],
      ["Grown-up","I forget things sometimes too. Do you still love Krishna?"],
      ["Child","Yes, lots!"],
      ["Grown-up","Śrīla Prabhupāda says beginners don’t have to be perfect. If we keep trying sincerely and don’t give up, Krishna takes us all the way."],
      ["Child","So I can just try again?"],
      ["Grown-up","Every single time. We could sing to Him right now!"],
      ["Child","Hare Krishna! There, I tried again!"]
    ],
    tryIt:"If you forget or make a mistake today, say, “Again, for Krishna!” and have another go.",
    anchor:"Verse connection: śraddhāvantaḥ — with faith. The purport says beginners who work sincerely, without being discouraged by defeat or hopelessness, will surely progress. The morning talk is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔁 Find the Brave Tryers",
    walk:"Walk with a grown-up and look for things that keep trying: an ant carrying a crumb, a bird building a nest, a small plant pushing up through the ground.",
    seated:"Try something tricky, like balancing on one foot. When you wobble, smile and try again!",
    play:"Put on your faith badge first. Then tap the hiding spots to find four brave tryers, and choose what helps them keep going.",
    board:"Find the Brave Tryers",
    fieldLabel:"The playground",
    unlock:{btn:"💪 Put on my faith badge",hint:"The brave tryers are hiding! Tap the button to put on your faith badge first.",msg:"Faith badge on! Now tap the hiding spots to find the brave tryers."},
    tellAsk:"What helps them keep going?",
    toldMsg:"Yes! They kept trying with faith. Keep looking.",
    winMsg:"You found every brave tryer! With faith in Krishna, we keep trying, and He helps us all the way.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each brave tryer again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Brave Tryer Badge! You learned that with faith in Krishna, we keep trying, even when we don’t get it right yet.",
    tiles:[
      {emoji:"🛝",name:"A slide",msg:"Just a slide. Keep looking!"},
      {emoji:"🚲",name:"A girl who fell off her bike",target:true,found:"A girl who fell off her bike. What helps her keep going?",tell:{right:"Getting back on with a smile and trying again.",silly:"Saying, “I’ll never ride again!”",sillyMsg:"Don’t give up! Try again."}},
      {emoji:"🪣",name:"A bucket and spade",msg:"Just a bucket and spade. Keep looking!"},
      {emoji:"📿",name:"A boy who lost count while chanting",target:true,found:"A boy who lost count while chanting. What helps him keep going?",tell:{right:"Starting again happily, with faith in Krishna.",silly:"Throwing his beads away.",sillyMsg:"Krishna loves the trying! Try again."}},
      {emoji:"🌳",name:"A tree",msg:"Just a tree. Keep looking!"},
      {emoji:"🎶",name:"A girl who sang the wrong words",target:true,found:"A girl who sang the wrong words in kīrtana. What helps her keep going?",tell:{right:"Smiling and joining in again.",silly:"Never singing again.",sillyMsg:"Everyone learns! Try again."}},
      {emoji:"⚽",name:"A ball",msg:"Just a ball. Keep looking!"},
      {emoji:"🧱",name:"A boy whose block tower fell",target:true,found:"A boy whose block tower for Krishna’s temple fell down. What helps him keep going?",tell:{right:"Building it again, block by block.",silly:"Kicking all the blocks away.",sillyMsg:"One more try! Try again."}},
      {emoji:"🐦",name:"A bird",msg:"Just a bird. Keep looking!"},
      {emoji:"🪁",name:"A kite",msg:"Just a kite. Keep looking!"},
      {emoji:"🧃",name:"A juice box",msg:"Just a juice box. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then does a little ‘stand up again’ jump.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each brave tryer again from memory.",
    anchor:"Verse connection: śraddhāvanto ’nasūyantaḥ — with faith and without envy — and the purport’s promise to sincere beginners. The game is pretend play."
  },
  sound:{
    title:"🔔 Try-Again Sound Drill",
    intro:"Sometimes we feel like giving up. Lots of children feel that. Sit with a trusted grown-up and practise trying again together.",
    steps:[["🚲","Wobble","Wobble like a new bike rider."],["🌬️","Breathe","One slow breath."],["💪","Up","Stand up tall."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Again, for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Wobble gently. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then stand up tall. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Again, for Krishna!",
      "Three calls! Every try counts for Krishna. If you feel like giving up, ask a trusted grown-up to try with you."
    ],
    anchor:"Verse connection: anutiṣṭhanti nityam — following regularly, with faith."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"śraddhā-vantaḥ",claps:"śrad · dhā · van · taḥ",means:"with faith and devotion"},
      {sa:"anasūyantaḥ",claps:"a · na · sū · yan · taḥ",means:"without envy"}
    ],
    tryIt:"Clap each word, one clap for each part. For śraddhā-vantaḥ, put your hand on your heart. For anasūyantaḥ, give a friendly thumbs-up to someone."
  },
  home:{
    remember:"Even when I don’t get it right, I keep trying, with faith in Krishna!",
    week:"Share one ‘try again’ moment each evening this week, grown-ups too.",
    ask:"When did you try again today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 3.31, Kṛṣṇa says that those persons who execute their duties according to His injunctions and who follow this teaching faithfully, without envy, become free from the bondage of fruitive actions.",
      "In the purport, Śrīla Prabhupāda explains that the Lord’s injunction is the essence of Vedic wisdom and eternally true. Commentators without faith in Kṛṣṇa will not be liberated, but an ordinary person with firm faith becomes free from karma even if unable to carry out the orders fully. Beginners who are not resentful and work sincerely, without being discouraged by defeat or hopelessness, will surely reach pure Kṛṣṇa consciousness.",
      "This is an encouraging verse for families. With children we focus on faith and trying again; mistakes are part of learning, and we never shame a child for forgetting or falling short.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: ye me matam idaṁ nityam anutiṣṭhanti … mucyante te ’pi karmabhiḥ.",
      "Fix-It Conversation: śraddhāvantaḥ, and the purport’s encouragement to beginners.",
      "Find the Brave Tryers: sincere effort without hopelessness.",
      "Fearless Sound Drill: following regularly, trying again with His names."
    ]
  }
});
