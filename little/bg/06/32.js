/* Little Explorers · BG 06.32 · Feeling with Others, Sharing Krishna
   Source: https://vedabase.io/en/library/bg/6/32/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/6/32",{
  title:"Feeling with Others, Sharing Krishna",
  source:"https://vedabase.io/en/library/bg/6/32/",
  who:"Krishna tells Arjuna that the very best yogī understands how others feel, in their happy times and sad times, by remembering how it feels to themselves.",
  teaches:"Śrīla Prabhupāda explains that a devotee knows happiness and sadness from experience, and so understands others. Sadness comes from forgetting Krishna, and happiness comes from knowing Krishna as everyone’s best friend. Because a devotee is happy with Krishna, they want to share Krishna with everyone. That makes them the best helper in the world, dearer to Krishna than someone who only looks after their own progress.",
  eee:["🤗 Emotion · Caring and warm, like giving your friend the last cookie because you know how much they want it","🙄 Exaggeration · A kid who stubs his own toe, “OUCH! The WORST!”, but when his friend stubs hers he says, “Huh? What toe?”","👐 Embodiment · Put one hand on your heart and one hand out to a friend: “I know how that feels. Krishna is your friend too!”"],
  prabhupada:"Śrīla Prabhupāda explains that one who is Kṛṣṇa conscious is a perfect yogī; he is aware of everyone’s happiness and distress by dint of his own personal experience. The cause of the distress of a living entity is forgetfulness of his relationship with God. And the cause of happiness is knowing Kṛṣṇa to be the supreme enjoyer of all the activities of the human being, the proprietor of all lands and planets, and the sincerest friend of all living entities. The perfect yogī knows that the living being conditioned by the modes of material nature is subjected to the threefold material miseries due to forgetfulness of his relationship with Kṛṣṇa. And because one in Kṛṣṇa consciousness is happy, he tries to distribute the knowledge of Kṛṣṇa everywhere. Since the perfect yogī tries to broadcast the importance of becoming Kṛṣṇa conscious, he is the best philanthropist in the world, and he is the dearest servant of the Lord (Bg. 18.69). A devotee is always looking to the welfare of all living entities, and in this way he is factually the friend of everyone. He is the best yogī because he does not desire perfection in yoga for his personal benefit, but tries for others also. He does not envy his fellow living entities.",
  core:{
    title:"🦶 “OUCH!” and “What toe?”",
    line:"I know how others feel, and I share Krishna, everyone’s best friend!",
    story:[
      "A kid stubs his toe: “OUCH! The WORST thing EVER!” Then his friend stubs hers, and he says, “Huh? What toe?” Oops. He forgot that it hurts her just like it hurt him!",
      "Krishna told Arjuna that the best yogī understands how others feel by remembering how it feels to themselves. Śrīla Prabhupāda says a happy devotee wants to share Krishna, everyone’s best friend, with everyone."
    ],
    tryIt:"Put one hand on your heart and reach the other out to a friend or a toy: “I know how that feels. Krishna is your friend too!”",
    eee:"Emotion: caring and warm. Exaggeration: the big OUCH and the forgetful “what toe?”. Embodiment: one hand on heart, one hand reaching out.",
    anchor:"Verse connection: ātmaupamyena sarvatra samaṁ paśyati… sukhaṁ vā yadi vā duḥkham — seeing others’ happiness and distress as one’s own — and the purport’s devotee who shares Krishna with all."
  },
  fix:{
    title:"🍪 “It’s her problem, not mine.”",
    talk:[
      ["Child","My friend dropped her lunch and she’s crying. It’s her problem, not mine."],
      ["Grown-up","How did you feel when you dropped your ice cream last week?"],
      ["Child","Really sad. I cried too."],
      ["Grown-up","Krishna told Arjuna that the best yogī remembers how it feels to them, and so understands others."],
      ["Child","So she feels like I felt?"],
      ["Grown-up","Just like that. What could help?"],
      ["Child","I could share my prasādam with her, and tell her Krishna is her friend too!"]
    ],
    tryIt:"When someone is sad today, think, “How would I feel?”, and do one kind thing for them.",
    anchor:"Verse connection: ātmaupamyena — by comparison with oneself. The dropped lunch is our everyday example."
  },
  game:{
    type:"match",
    title:"🤗 I Know How That Feels",
    walk:"Walk with a grown-up and notice faces: happy, tired, busy. Whisper, “I know how that feels. Krishna is your friend.”",
    seated:"For each match, put one hand on your heart and reach the other hand out, as if helping a friend.",
    play:"Match each friend’s feeling to a kind thing you could do. Remember how you’d feel! Then answer a question.",
    board:"I Know How That Feels",
    leftTitle:"My friend feels…",
    rightTitle:"I can…",
    pairs:[
      {a:{emoji:"🤕",label:"Hurt from a fall"},b:{emoji:"🤝",label:"Help them up and fetch a grown-up"},msg:"You know how a fall feels. Kind!"},
      {a:{emoji:"😔",label:"Lonely at playtime"},b:{emoji:"⚽",label:"Invite them to play"},msg:"You know how lonely feels. Kind!"},
      {a:{emoji:"😢",label:"Sad about dropped lunch"},b:{emoji:"🍛",label:"Share my prasādam"},msg:"You know how that feels. Kind!"},
      {a:{emoji:"🎉",label:"Happy about a new puppy"},b:{emoji:"😊",label:"Be happy with them"},msg:"Sharing happy feelings too!"},
      {a:{emoji:"😟",label:"Worried about a test"},b:{emoji:"🙏",label:"Remind them Krishna is their friend"},msg:"Sharing Krishna is the best help!"},
      {a:{emoji:"🥶",label:"Cold without a jumper"},b:{emoji:"🧥",label:"Offer my spare jumper"},msg:"You know how cold feels. Kind!"}
    ],
    easy:[0,1,3],
    startMsg:"Tap a feeling on the left first.",
    pickMsg:"Now tap something kind you can do for {x}.",
    wrongMsg:"Hmm, that doesn’t quite help with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What is the best thing we can share with everyone?",
      options:[
        {t:"Krishna, everyone’s best friend",ok:1,msg:"Yes! Sharing Krishna is the greatest help of all."},
        {t:"Nothing, keep it all for me",ok:0,msg:"A devotee loves to share. Try again."},
        {t:"Only my old broken toys",ok:0,msg:"Let’s share the best. Try again."}
      ]
    },
    winMsg:"You matched them all! Remembering how we feel helps us care for others, and sharing Krishna is the best help of all.",
    badge:"🏅 Caring Heart Badge! You learned to understand how others feel and to share Krishna, everyone’s best friend.",
    ages35:"Play the easy pairs first. A grown-up reads each feeling with a matching face, and the child copies the face before choosing.",
    ages68:"Play all six pairs. Then think of one person this week who might need kindness, and plan how to help, with a grown-up.",
    anchor:"Verse connection: sukhaṁ vā yadi vā duḥkham — in happiness or distress."
  },
  sound:{
    title:"🔔 Caring Heart Sound Drill",
    intro:"Sit with a trusted grown-up and chant Krishna’s names for everyone who feels happy or sad today.",
    steps:[["🤗","Care","One hand on heart, one reaching out."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Heart","Think of a friend."],["🎶","Sing","Sing Krishna’s names for them."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is everyone’s friend!"]],
    prompts:[
      "Round 1 of 3 · Think of a happy friend. Say Hare Krishna softly for them.",
      "Round 2 of 3 · Think of someone who feels sad. Say it again for them.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is everyone’s friend!",
      "Three caring calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: ātmaupamyena, feeling as one’s own."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sukham",claps:"su · kham",means:"happiness"},
      {sa:"duḥkham",claps:"duḥ · kham",means:"sadness, distress"}
    ],
    tryIt:"Clap each word. For sukham, make a big smile. For duḥkham, make a sad face, then reach out a kind hand."
  },
  home:{
    remember:"I know how others feel, and I share Krishna, everyone’s best friend!",
    week:"Each day this week, notice how someone feels and do one kind thing. Tell one person about Krishna.",
    ask:"Whose feelings did you notice today, and how did you help?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 6.32, Kṛṣṇa says he is a perfect yogī who, by comparison to his own self, sees the true equality of all beings, in both their happiness and their distress.",
      "In the purport, Śrīla Prabhupāda explains that a Kṛṣṇa conscious person understands others’ joy and distress from his own experience. Distress comes from forgetting God; happiness from knowing Kṛṣṇa as the supreme enjoyer, proprietor and friend of all. A happy devotee distributes Kṛṣṇa consciousness, and is therefore the best philanthropist and the Lord’s dearest servant (Bg. 18.69), better than a yogī who seeks perfection only for himself.",
      "For children this becomes empathy and kindness: remembering how we feel helps us care for others. Sharing Krishna means sharing joy, never pressuring anyone.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: ātmaupamyena sarvatra samaṁ paśyati.",
      "Fix-It Conversation: ātmaupamyena.",
      "I Know How That Feels: sukhaṁ vā yadi vā duḥkham.",
      "Fearless Sound Drill: ātmaupamyena."
    ]
  }
});
