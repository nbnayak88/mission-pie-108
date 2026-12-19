/* Little Explorers · BG 02.29 · The Amazing Soul
   Source: https://vedabase.io/en/library/bg/2/29/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/29",{
  title:"The Amazing Soul",
  source:"https://vedabase.io/en/library/bg/2/29/",
  who:"Krishna tells Arjuna that some people see the soul as amazing, some speak of it as amazing, and some hear of it as amazing. But even after hearing about it, some still cannot understand it.",
  teaches:"Śrīla Prabhupāda explains that the soul is wonderful: one tiny soul lives in a huge elephant, in a giant banyan tree, and even in tiny germs so small that millions fit in an inch! Many people are too busy to think about it. The easiest way to understand the soul is to hear the Gita from Krishna, with the help of His devotees.",
  eee:["🤩 Emotion · Wow! Pure amazement","🐘 Exaggeration · A soul tinier than a speck, living in a giant elephant","🙌 Embodiment · Hands up, mouth open: “Wow!”"],
  prabhupada:"Śrīla Prabhupāda explains that the Gītā is largely based on the Upaniṣads, and quotes a similar verse from the Kaṭha Upaniṣad (1.2.7). The atomic soul is in the body of a gigantic animal, in a gigantic banyan tree, and also in microbic germs, millions and billions of which occupy only an inch of space. That is certainly very amazing. Men with a poor fund of knowledge cannot understand it, even when it is explained by the greatest authority, who taught even Brahmā. Few understand the soul and the Supersoul in truth, but anyone who does has a successful life. The easiest process is to accept the Gītā spoken by Kṛṣṇa, the greatest authority, and Kṛṣṇa can be known by the causeless mercy of a pure devotee.",
  core:{
    title:"🤩 Wow, the soul!",
    line:"The soul is amazing, and I can learn about it from Krishna.",
    story:[
      "Krishna told Arjuna, “Some people look at the soul and say, wow! Some talk about it and say, wow! Some hear about it and say, wow! But some still don’t understand.”",
      "Śrīla Prabhupāda says one tiny soul lives inside a huge elephant, inside a giant banyan tree, and even inside tiny germs so small that millions fit in a space no bigger than your finger! Isn’t that amazing? The easiest way to understand it is to listen to Krishna’s Gita with His devotees."
    ],
    tryIt:"Throw your hands up, open your mouth wide and say, “Wow!” Now stomp like a huge elephant, then wiggle your littlest finger like a tiny germ: “A soul in both! Wow!”",
    eee:"Emotion: wow, pure amazement. Exaggeration: a soul tinier than a speck living in a giant elephant. Embodiment: hands up, mouth open: “Wow!”",
    anchor:"Verse connection: āścarya-vat paśyati kaścid enam — some see the soul as amazing. The purport describes the atomic soul in an elephant, a banyan tree and tiny germs. The elephant stomp is our pretend picture."
  },
  fix:{
    title:"😴 “Soul stories are boring”",
    talk:[
      ["Child","Do we have to talk about the soul again? It’s boring."],
      ["Grown-up","Boring? Did you know a soul as tiny as a speck lives inside a whole elephant?"],
      ["Child","A whole elephant? Really?"],
      ["Grown-up","Really! And inside a huge banyan tree, and inside tiny germs too small to see. Krishna says people who learn about the soul say, “Wow!”"],
      ["Child","Wow! Is there a soul in our cat too?"],
      ["Grown-up","Yes, there is! Let’s go and say hello to her, and think about her amazing soul."]
    ],
    tryIt:"Look at an animal or a tree and say, “Wow! There’s a soul in there!”",
    anchor:"Verse connection: āścarya-vat — as amazing — and the purport’s soul in the elephant, banyan tree and germs. The family cat is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔭 The Amazing Soul Safari",
    walk:"Go on a safari with a grown-up. Find something huge (a tree, a big dog, a cow) and something tiny (an ant, a seed, a ladybird). Say “Wow! A soul in there!” for each living one.",
    seated:"Name the biggest and the tiniest living thing you can think of. Both have a soul. Wow!",
    play:"Pick up your magic binoculars. Then clear the jungle leaves to find four living beings, and say what’s amazing about each one.",
    board:"The Amazing Soul Safari",
    fieldLabel:"The jungle",
    unlock:{btn:"🔭 Pick up my magic binoculars",hint:"The soul is amazing! Tap the button to pick up your binoculars first.",msg:"Binoculars ready! Now tap the leafy spots to find living beings."},
    tellAsk:"What’s amazing about it?",
    toldMsg:"Wow! Keep exploring.",
    winMsg:"Safari complete! A tiny soul lives in every living being, big or small. Amazing!",
    memStart:"You found them all! Memory mode: the leaves are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Amazing Soul Badge! You discovered that a tiny soul lives in every living being, from elephants to germs.",
    tiles:[
      {emoji:"🌿",name:"Some ferns",msg:"Green ferns. Keep exploring!"},
      {emoji:"🐘",name:"A huge elephant",target:true,found:"A huge elephant! What’s amazing about it?",tell:{right:"A soul tinier than a speck lives in that giant body!",silly:"Elephants are too big to have a soul.",sillyMsg:"Big or small, every living being has a soul! Try again."}},
      {emoji:"🪨",name:"A rock",msg:"A rock. Keep exploring!"},
      {emoji:"🌳",name:"A giant banyan tree",target:true,found:"A giant banyan tree! What’s amazing about it?",tell:{right:"Even this enormous tree has a tiny soul inside!",silly:"Trees are just wood, nothing inside.",sillyMsg:"Śrīla Prabhupāda says the banyan tree has a soul! Try again."}},
      {emoji:"🍄",name:"A mushroom",msg:"A spotty mushroom. Keep exploring!"},
      {emoji:"🦠",name:"Tiny germs",target:true,found:"Tiny germs, millions in an inch! What’s amazing about them?",tell:{right:"Each tiny germ has its own soul too!",silly:"They’re too small to matter.",sillyMsg:"Even the tiniest have a soul! Try again."}},
      {emoji:"💧",name:"A stream",msg:"A trickling stream. Keep exploring!"},
      {emoji:"🧒",name:"Me!",target:true,found:"It’s you! What’s amazing about you?",tell:{right:"I’m a soul too, and Krishna is teaching me about it!",silly:"I’m just my body.",sillyMsg:"You’re more than your body! Try again."}},
      {emoji:"🌺",name:"A flower",msg:"A bright flower. Keep exploring!"},
      {emoji:"🦜",name:"A parrot",msg:"A chattering parrot. Keep exploring!"},
      {emoji:"🍃",name:"Leaves",msg:"Rustling leaves. Keep exploring!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then shouts, “Wow!”",
    ages68:"Turn on Memory mode. After you find them all, the leaves come back and you find each one again from memory.",
    anchor:"Verse connection: āścarya-vat paśyati — sees as amazing; the purport’s soul in an elephant, a banyan tree and microbic germs. The safari is pretend play."
  },
  sound:{
    title:"🎵 When I feel small or unimportant",
    intro:"Sometimes we feel small or unimportant. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["🐜","Tiny","Curl up tiny."],["🌬️","Breathe","One slow breath."],["🤩","Wow","Hands up: “Wow!”"],["🤗","Hug","Hug your grown-up."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I’m an amazing soul!"]],
    prompts:[
      "Round 1 of 3 · Curl up tiny. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath. Say it in your normal voice.",
      "Round 3 of 3 · Hands up! Say it together: I’m an amazing soul!",
      "Three calls! You are precious and amazing. If you often feel unimportant, tell a trusted grown-up."
    ],
    anchor:"Verse connection: āścarya-vat — the soul is amazing, however small."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"āścarya-vat",claps:"āś · car · ya · vat",means:"as amazing"},
      {sa:"śṛṇoti",claps:"śṛ · ṇo · ti",means:"hears of"}
    ],
    tryIt:"Clap each word, one clap for each part. Say āścarya-vat with your biggest “wow” face!"
  },
  home:{
    remember:"The soul is amazing, and I can learn about it from Krishna.",
    week:"Each day, find one living thing and say, “Wow! There’s a soul in there!”",
    ask:"Which living being amazed you most this week?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.29, Kṛṣṇa says that some look on the soul as amazing, some describe him as amazing, and some hear of him as amazing, while others, even after hearing about him, cannot understand him at all.",
      "In the purport, Śrīla Prabhupāda explains that since the Gītopaniṣad is largely based on the principles of the Upaniṣads, a similar passage is found in the Kaṭha Upaniṣad (1.2.7). The fact that the atomic soul is within the body of a gigantic animal, in the body of a gigantic banyan tree, and also in the microbic germs, millions and billions of which occupy only an inch of space, is certainly very amazing. Men with a poor fund of knowledge cannot understand it even when it is explained by the greatest authority of knowledge, who imparted lessons even to Brahmā. Few understand the Supersoul and the individual soul in truth, but anyone who does has a successful life. The easiest process is to accept the Gītā, spoken by Kṛṣṇa, without being deviated by other theories, and Kṛṣṇa can be known by the causeless mercy of a pure devotee.",
      "For this age group we focus on wonder at the soul in every living being, big and small, as the purport describes, and on learning from Kṛṣṇa and His devotees.",
      "Children are natural wonderers; curiosity and questions are welcome. The safari game is pretend play. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: āścarya-vat paśyati kaścid enam, with the purport’s elephant, banyan tree and germs.",
      "Fix-It Conversation: āścarya-vat — finding the soul amazing, not boring.",
      "The Amazing Soul Safari: the purport’s examples of the soul in huge and tiny bodies.",
      "Fearless Sound Drill: the amazing soul, however small."
    ]
  }
});
