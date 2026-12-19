/* Little Explorers · BG 02.56 · Sunny Days, Stormy Days, Steady Heart
   Source: https://vedabase.io/en/library/bg/2/56/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/56",{
  title:"Sunny Days, Stormy Days, Steady Heart",
  source:"https://vedabase.io/en/library/bg/2/56/",
  who:"Krishna tells Arjuna that a sage with a steady mind is not upset in hard times, not carried away in happy times, and is free from grabbing, fear and anger.",
  teaches:"Śrīla Prabhupāda explains that a steady devotee has concluded that Krishna is everything. In hard times, he trusts the Lord’s mercy. In happy times, he thanks the Lord and uses the good things to serve Him better. He is not angry when things don’t work out, and he stays steady in his determination.",
  eee:["☀️ Emotion · Thankful on sunny days, trusting on stormy days","🌦️ Exaggeration · Sun, rain, thunder and rainbow all in one day, and the devotee smiles through them all","🙏 Embodiment · Arms up for sunshine, arms around yourself for the storm, hands together for Krishna"],
  prabhupada:"Śrīla Prabhupāda explains that the word muni means one who can agitate his mind in various ways for mental speculation without coming to a factual conclusion, and every muni has a different angle of vision (Mahābhārata, Vana-parva 313.117). But a sthita-dhīr muni is different. He is always in Kṛṣṇa consciousness, for he has finished all his business of creative speculation. Such a great soul has concluded that Lord Śrī Vāsudeva, Kṛṣṇa, is everything (Stotra-ratna 43). He is not disturbed by the onslaughts of the threefold miseries, for he accepts them as the mercy of the Lord, thinking that by the grace of the Lord his difficulties are far less than they might have been. Similarly, when he is happy he gives credit to the Lord, thinking himself unworthy of the happiness, and realises that it is due only to the Lord’s grace that he is in such a comfortable condition and able to render better service. For the service of the Lord he is always bold and active and not influenced by attachment or detachment, because his life is dedicated to the Lord’s service. He is not angry even if his attempts are unsuccessful. Success or no success, he is always steady in his determination.",
  core:{
    title:"🌦️ A day of every kind of weather",
    line:"On sunny days I thank Krishna, on stormy days I trust Krishna, and my heart stays steady.",
    story:[
      "Krishna told Arjuna that a wise, steady person doesn’t get upset in hard times or carried away in happy times. They are free from grabbing, fear and anger.",
      "Imagine one day with every kind of weather: sunshine, then rain, then thunder, then a rainbow! Śrīla Prabhupāda says that a steady devotee smiles through it all. On sunny days they say, “Thank You, Krishna!” and use the happy time to serve Him. On stormy days they say, “Krishna is still kind, and He is with me.” And if something doesn’t work out, they don’t get angry. They just try again for Krishna."
    ],
    tryIt:"Your grown-up calls out the weather. “Sunshine!”: throw your arms up and say “Thank You, Krishna!” “Storm!”: hug yourself and say “Krishna is with me!” “Rainbow!”: hands together and smile.",
    eee:"Emotion: thankful on sunny days, trusting on stormy days. Exaggeration: every kind of weather in one day. Embodiment: arms up, a self-hug, hands together.",
    anchor:"Verse connection: duḥkheṣv anudvigna-manāḥ sukheṣu vigata-spṛhaḥ vīta-rāga-bhaya-krodhaḥ — not disturbed in misery, not elated in happiness, free from attachment, fear and anger. The purport describes how the steady devotee sees both hard and happy times in relation to the Lord. The weather day is our own picture."
  },
  fix:{
    title:"😡 “The kite won’t fly! I’m so ANGRY!”",
    talk:[
      ["Child","The kite won’t fly! I’ve tried five times! I’m so ANGRY I could stamp on it!"],
      ["Grown-up","That’s really frustrating. Let’s take a breath together first."],
      ["Child","…Okay. Breath."],
      ["Grown-up","Krishna said a steady person isn’t ruled by anger, even when things don’t work. Śrīla Prabhupāda says a devotee stays steady, success or no success."],
      ["Child","But I wanted it to fly so much."],
      ["Grown-up","I know. Maybe the wind isn’t strong enough today. Shall we try once more, calmly? And if it still won’t fly, we can try another day."],
      ["Child","Okay. Calm kite try number six!"]
    ],
    tryIt:"When you feel angry because something isn’t working, take a breath, say Krishna’s name, and try again calmly, or try another day.",
    anchor:"Verse connection: vīta … krodhaḥ — free from anger — and the purport’s point that the devotee is not angry even if his attempts are unsuccessful. The kite is our everyday example."
  },
  game:{
    type:"match",
    title:"🌦️ The Steady Heart Match",
    walk:"Walk with a grown-up and notice the weather: sun, clouds, wind or rain. For each one, say a steady-heart line: “Thank You, Krishna!” or “Krishna is with me!”",
    seated:"Act out the weather with your hands (sun, rain, wind, rainbow) and say a steady-heart line for each.",
    play:"Match each happening to what a steady heart says or does. Then answer a question.",
    board:"The Steady Heart Match",
    leftTitle:"What happens",
    rightTitle:"A steady heart",
    pairs:[
      {a:{emoji:"🏆",label:"I won a prize"},b:{emoji:"🙏",label:"“Thank You, Krishna!”"},msg:"Yes! Happy times come by Krishna’s kindness."},
      {a:{emoji:"🩹",label:"I scraped my knee"},b:{emoji:"🤗",label:"Tell a grown-up, and remember Krishna is with me"},msg:"Yes! Get help, and trust Krishna’s care."},
      {a:{emoji:"🪁",label:"My kite won’t fly"},b:{emoji:"😌",label:"Breathe, stay calm, and try again"},msg:"Yes! No anger, just steady trying."},
      {a:{emoji:"🌑",label:"The room feels dark at night"},b:{emoji:"🎶",label:"Say Krishna’s name softly"},msg:"Yes! Krishna’s name helps when we feel afraid."},
      {a:{emoji:"🎁",label:"My friend got a new bike"},b:{emoji:"😊",label:"Be happy for them"},msg:"Yes! No grabbing, just a happy heart."},
      {a:{emoji:"🌧️",label:"Our outing was cancelled"},b:{emoji:"🌈",label:"“Krishna is still kind. Let’s find something else.”"},msg:"Yes! A steady heart on a stormy day."}
    ],
    easy:[0,1,2],
    startMsg:"Tap what happens first.",
    pickMsg:"Now tap what a steady heart does when {x}.",
    wrongMsg:"Hmm, that doesn’t fit with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What does a steady devotee do when things go well?",
      options:[
        {t:"Thanks Krishna and serves Him",ok:1,msg:"Yes! Śrīla Prabhupāda says happy times help us serve Krishna better."},
        {t:"Boasts to everyone",ok:0,msg:"Hmm, a steady heart doesn’t boast. Try again."},
        {t:"Forgets about Krishna",ok:0,msg:"Oh no! A steady heart remembers Krishna. Try again."}
      ]
    },
    winMsg:"You matched every one! Thankful on sunny days, trusting on stormy days, and steady all the way.",
    badge:"🏅 Steady Heart Badge! You learned to stay steady in happy and hard times, free from grabbing, fear and anger.",
    ages35:"Turn on Easy mode for three pairs. A grown-up reads the cards, and the child acts out each steady-heart answer.",
    ages68:"Play all six. Then think of one happy thing and one hard thing from this week. What would a steady heart say about each?",
    anchor:"Verse connection: duḥkheṣv anudvigna-manāḥ sukheṣu vigata-spṛhaḥ vīta-rāga-bhaya-krodhaḥ — steady in misery and happiness, free from attachment, fear and anger. The cards are pretend play."
  },
  sound:{
    title:"🔔 “Steady Heart” Sound Drill",
    intro:"Sometimes we feel scared, angry or grabby. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["☀️","Sunshine","Arms up high."],["🌬️","Breathe","One slow breath."],["🤗","Storm","Hug yourself."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Steady heart, sun or storm!"]],
    prompts:[
      "Round 1 of 3 · Arms up high like sunshine. Say Hare Krishna happily.",
      "Round 2 of 3 · One slow breath, then hug yourself like on a stormy day. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Steady heart, sun or storm!",
      "Three calls! If you often feel very scared or very angry, please tell a trusted grown-up. Big feelings are easier to carry together."
    ],
    anchor:"Verse connection: vīta-rāga-bhaya-krodhaḥ — free from attachment, fear and anger — with Kṛṣṇa’s names."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"bhaya",claps:"bha · ya",means:"fear"},
      {sa:"krodhaḥ",claps:"kro · dhaḥ",means:"and anger"}
    ],
    tryIt:"Clap each word, one clap for each part. For bhaya, make a little shiver, then stand brave. For krodhaḥ, make a cross face, then breathe out and smile."
  },
  home:{
    remember:"On sunny days I thank Krishna, on stormy days I trust Krishna, and my heart stays steady.",
    week:"Each evening, share one sunny thing (say “Thank You, Krishna!”) and one stormy thing (say “Krishna is with me!”).",
    ask:"What was your sunny moment and your stormy moment today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.56, Kṛṣṇa says that one who is not disturbed in mind even amidst the threefold miseries or elated when there is happiness, and who is free from attachment, fear and anger, is called a sage of steady mind.",
      "In the purport, Śrīla Prabhupāda contrasts ordinary munis, who speculate with differing views (Mahābhārata, Vana-parva 313.117), with the sthita-dhīr muni, who is always in Kṛṣṇa consciousness, having concluded that Vāsudeva is everything (Stotra-ratna 43). He accepts miseries as the Lord’s mercy, thinking that by the Lord’s grace they are far less than his past misdeeds might have brought; he credits happiness to the Lord’s grace, using it to serve better. He is bold and active in the Lord’s service, free from attachment and aversion, and not angry when unsuccessful.",
      "For this age group we focus on thanking Kṛṣṇa in happy times, trusting Him in hard times, and being free from grabbing, fear and anger. We do not tell children that their troubles, accidents or illnesses are a punishment; the purport describes an advanced devotee’s own humble attitude toward himself, not a way of judging anyone else.",
      "When a child is hurt or frightened, comfort and practical help come first. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: duḥkheṣv anudvigna-manāḥ sukheṣu vigata-spṛhaḥ, with the purport on the steady devotee’s view of happiness and distress.",
      "Fix-It Conversation: vīta … krodhaḥ — free from anger when attempts fail.",
      "The Steady Heart Match: steady in happy and hard times, free from attachment, fear and anger.",
      "Fearless Sound Drill: vīta-rāga-bhaya-krodhaḥ, with Kṛṣṇa’s names."
    ]
  }
});
