/* Little Explorers · BG 02.22 · Changing Clothes, Same Me
   Source: https://vedabase.io/en/library/bg/2/22/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/22",{
  title:"Changing Clothes, Same Me",
  source:"https://vedabase.io/en/library/bg/2/22/",
  who:"Krishna tells Arjuna that, just as a person takes off old, worn-out clothes and puts on new ones, the soul leaves an old body and takes a new one.",
  teaches:"Śrīla Prabhupāda explains that bodies keep changing, and leaving a body is like changing clothes. He tells of two friendly birds in one tree: one bird busily eats the fruits, and the other, his friend, just watches. The busy bird is the soul, and the watching bird is Krishna, always with us as our friend. When the soul turns to Krishna, its sadness goes away.",
  eee:["👕 Emotion · The ease of changing clothes, still being me","🐦 Exaggeration · A little bird so busy with fruits it forgets its best friend on the next branch","🧥 Embodiment · Take off a pretend coat and put on a new one"],
  prabhupada:"Śrīla Prabhupāda explains that change of body by the individual soul is an accepted fact: bodies change from childhood to youth to old age, and death is a change to another body. This is possible by the grace of the Supersoul, who fulfils the soul’s desires as a friend. The Vedas, like the Muṇḍaka Upaniṣad (3.1.2) and Śvetāśvatara Upaniṣad (4.7), compare the soul and the Supersoul to two friendly birds in the same tree: one eats the fruits and the other simply watches. Kṛṣṇa is the witnessing bird and Arjuna the eating bird. They are friends, yet one is the master and the other the servant. When the bird that is eating turns to its friend, the Lord, and sees His glories, it becomes free from all anxieties.",
  core:{
    title:"👕 New clothes, same me",
    line:"Bodies are like clothes. The soul changes them, but stays the same.",
    story:[
      "Krishna told Arjuna, “When your clothes get old and worn out, you take them off and put on new ones. The soul does the same with bodies!”",
      "Śrīla Prabhupāda tells a story about two birds in one tree. One little bird is so busy pecking at fruits that it forgets its best friend sitting on the next branch, just watching lovingly. That watching bird is Krishna! When the busy bird finally turns around and sees its friend, all its worries fly away."
    ],
    tryIt:"Take off a pretend old coat: “Bye-bye, old coat!” Put on a pretend new one: “Hello, new coat!” Then hug yourself: “Still me!” Now flap like a little bird and turn to look at your friend: “Krishna, there You are!”",
    eee:"Emotion: the ease of changing clothes, still being me. Exaggeration: a little bird so busy with fruits it forgets its best friend. Embodiment: taking off a pretend coat and putting on a new one.",
    anchor:"Verse connection: vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti — as a person puts on new garments, giving up old ones. The purport’s two birds in one tree are the soul and Kṛṣṇa."
  },
  fix:{
    title:"🧦 “My favourite jumper doesn’t fit!”",
    talk:[
      ["Child","My favourite jumper doesn’t fit anymore! It’s too small!"],
      ["Grown-up","You’ve grown so much! Shall we give it to your little cousin?"],
      ["Child","But I’ll miss it."],
      ["Grown-up","That’s okay. Krishna says the soul changes bodies like we change clothes. Clothes come and go, but you are still you."],
      ["Child","And Krishna is still with me?"],
      ["Grown-up","Always, like the friendly bird watching from the next branch. Now let’s find you a new jumper."]
    ],
    tryIt:"When you change your clothes, say, “New clothes, same me!”",
    anchor:"Verse connection: vāsāṁsi jīrṇāni … navāni — old garments and new ones. The outgrown jumper is our everyday example."
  },
  game:{
    type:"spot",
    title:"🐦 Two Birds in the Tree",
    walk:"Walk with a grown-up and look for birds in a tree. Watch one bird pecking, and look for another one nearby. Remember: Krishna is always close, like the friendly bird.",
    seated:"Flap your hands like two little birds, one pecking, one watching.",
    play:"First look up into the big tree. Then clear the leaves to find four special things from Krishna’s lesson, and choose what each one teaches.",
    board:"Two Birds in the Tree",
    fieldLabel:"The big tree",
    unlock:{btn:"🌳 Look up into the tree",hint:"Krishna’s lesson is up in the tree. Tap the button to look up first.",msg:"Look at all those leaves! Tap the leafy spots to find the special things."},
    tellAsk:"What does this teach us?",
    toldMsg:"Yes! Keep looking.",
    winMsg:"You found them all! The soul changes bodies like clothes, and Krishna is always our friend.",
    memStart:"You found everything! Memory mode: the leaves are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Two Birds Badge! You learned that the soul changes bodies like clothes, and Krishna is always nearby as our friend.",
    tiles:[
      {emoji:"🍃",name:"A green leaf",msg:"A green leaf. Keep looking!"},
      {emoji:"🐦",name:"The busy bird eating fruit",target:true,found:"A busy little bird eating fruit! What does it teach us?",tell:{right:"It’s like the soul, busy in this world.",silly:"It’s a dinosaur.",sillyMsg:"Ha! No, it’s a little bird. Try again."}},
      {emoji:"🍎",name:"A shiny fruit",msg:"A shiny fruit. Keep looking!"},
      {emoji:"🕊️",name:"The friendly watching bird",target:true,found:"The friendly bird watching quietly! What does it teach us?",tell:{right:"It’s like Krishna, our friend, always with us.",silly:"It’s a bird who doesn’t care.",sillyMsg:"Oh no, this bird cares very much! Try again."}},
      {emoji:"🐛",name:"A caterpillar",msg:"A wiggly caterpillar. Keep looking!"},
      {emoji:"🧥",name:"An old coat on a branch",target:true,found:"An old, worn-out coat! What does it teach us?",tell:{right:"It’s like an old body the soul leaves behind.",silly:"The coat is the real person.",sillyMsg:"The coat isn’t the person! Try again."}},
      {emoji:"🪺",name:"A nest",msg:"A cosy nest. Keep looking!"},
      {emoji:"👕",name:"A new shirt",target:true,found:"A fresh new shirt! What does it teach us?",tell:{right:"It’s like a new body the soul puts on.",silly:"Putting it on turns you into someone else.",sillyMsg:"You’d still be you! Try again."}},
      {emoji:"🐿️",name:"A squirrel",msg:"A busy squirrel. Keep looking!"},
      {emoji:"🌸",name:"Some blossoms",msg:"Pink blossoms. Keep looking!"},
      {emoji:"☀️",name:"Sunshine",msg:"Warm sunshine through the leaves. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks.",
    ages68:"Turn on Memory mode. After you find them all, the leaves come back and you find each one again from memory.",
    anchor:"Verse connection: vāsāṁsi jīrṇāni yathā vihāya — like giving up old garments; and the purport’s two birds in one tree. The tree and items are pretend play."
  },
  sound:{
    title:"🎵 When I miss someone",
    intro:"Sometimes we miss someone who has gone away or passed on. Lots of children feel that. Sit close to a trusted grown-up and try this together.",
    steps:[["🐦","Bird","Flap like a little bird."],["🌬️","Breathe","One slow breath."],["🕊️","Friend","Remember Krishna is near."],["🤗","Hug","Hug your grown-up."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is always my friend."]],
    prompts:[
      "Round 1 of 3 · Flap gently like a little bird. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath. Remember Krishna is near, and say it again.",
      "Round 3 of 3 · Hug your grown-up. Say it together: Krishna is always my friend.",
      "Three calls! Missing someone is natural. Talk about them with a trusted grown-up whenever you want to."
    ],
    anchor:"Verse connection: the purport’s two friendly birds — the Lord always beside the soul."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"vāsāṁsi",claps:"vā · sāṁ · si",means:"garments"},
      {sa:"dehī",claps:"de · hī",means:"the embodied"}
    ],
    tryIt:"Clap each word, one clap for each part. Pretend to put on a coat when you say vāsāṁsi. The dehī is the soul who wears the body!"
  },
  home:{
    remember:"Bodies are like clothes. The soul changes them, but stays the same.",
    week:"Each morning when you get dressed, say, “New clothes, same me!”",
    ask:"Did you see any birds this week? Did they remind you of the two birds in the tree?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.22, Kṛṣṇa says that as a person puts on new garments, giving up old ones, the soul similarly accepts new material bodies, giving up the old and useless ones.",
      "In the purport, Śrīla Prabhupāda explains that change of body by the atomic individual soul is an accepted fact; bodies change from childhood to youth to old age, and death is a change to another body (as in 2.13). This is made possible by the grace of the Supersoul, who fulfils the soul’s desire as one friend fulfils the desire of another. The Vedas (Muṇḍaka Upaniṣad 3.1.2; Śvetāśvatara Upaniṣad 4.7) compare the soul and the Supersoul to two friendly birds in the same tree: one eats the fruits and the other simply witnesses. Kṛṣṇa is the witnessing bird and Arjuna the eating bird; they are friends, yet one is the master and the other the servant. When the bird that is absorbed in the fruits turns to the Lord and sees His glories, it becomes free from anxiety. Prabhupāda adds that Arjuna had no cause to lament for his elders, since death in a righteous battle purifies one of bodily reactions.",
      "For this age group we focus on the clothes analogy and the two friendly birds, leaving out death in battle. The coat, shirt and jumper are everyday versions of the verse’s garments.",
      "The clothes picture can comfort grieving children when they are ready, but please let them feel and talk about their loss first. The spot game is pretend play. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti, with the purport’s two birds in one tree.",
      "Fix-It Conversation: vāsāṁsi jīrṇāni — outgrowing old clothes.",
      "Two Birds in the Tree: the purport’s two birds and the verse’s old and new garments.",
      "Fearless Sound Drill: the Lord as the friendly bird, always beside the soul."
    ]
  }
});
