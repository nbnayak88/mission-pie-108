/* Little Explorers · BG 03.15 · Krishna’s Own Instructions
   Source: https://vedabase.io/en/library/bg/3/15/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/3/15",{
  title:"Krishna’s Own Instructions",
  source:"https://vedabase.io/en/library/bg/3/15/",
  who:"Krishna tells Arjuna that our duties are explained in the Vedas, and the Vedas come straight from the Supreme Lord. So the all-pervading Lord is always present in yajña.",
  teaches:"Śrīla Prabhupāda explains that the Vedas are like a book of directions for how to work for Krishna. They came from the Lord’s own breathing. Work done by those directions keeps us safe from bad reactions, and Krishna consciousness takes the place of all the Vedic sacrifices.",
  eee:["🧭 Emotion · Safe and sure, like holding a good map","🌬️ Exaggeration · Krishna breathes out, and whole books of wisdom float out like clouds","📖 Embodiment · Open a pretend book, read with your finger, then follow the directions with your feet"],
  prabhupada:"Śrīla Prabhupāda explains that yajñārtha-karma, work for the satisfaction of Kṛṣṇa, is clearly expressed in this verse. If we have to work for the yajña-puruṣa, Viṣṇu, we must find the direction of work in Brahman, the transcendental Vedas, which are codes of working directions. Anything performed without the direction of the Vedas is called vikarma, unauthorized or sinful work. One should always take direction from the Vedas to be saved from the reactions of work. Just as one has to work in ordinary life by the direction of the state, one should work under the direction of the supreme state of the Lord. Such directions are directly manifested from His breathing; the Bṛhad-āraṇyaka Upaniṣad (4.5.11) says that the four Vedas are all emanations from the breathing of the great Personality of Godhead. As the Brahma-saṁhitā confirms, the Lord is omnipotent and can speak through His breathing, for each of His senses can perform the actions of all the others. He glanced over material nature and fathered the living entities, and then gave them directions in the Vedic wisdom so that they could satisfy their desires in a regulated way and return home, back to Godhead. Therefore conditioned souls should follow yajña by becoming Kṛṣṇa conscious. Even those who have not followed the Vedic injunctions may adopt Kṛṣṇa consciousness, which takes the place of the performance of Vedic yajñas or karmas.",
  core:{
    title:"🌬️ Directions from Krishna’s breath",
    line:"Krishna gives me directions, and Krishna is in every offering!",
    story:[
      "When you bake a cake, you follow a recipe. When you go somewhere new, you follow a map. Krishna told Arjuna that our duties have directions too, in the Vedas. And the Vedas came straight from Krishna!",
      "Śrīla Prabhupāda says the Vedas came from the Lord’s own breathing. Imagine Krishna breathing out, and whole books of wisdom floating out like clouds! When we follow His directions and do things for Him, Krishna is right there in our offering. And Śrīla Prabhupāda says Krishna consciousness gives us all those directions in the easiest way."
    ],
    tryIt:"Open a pretend book. Read a direction with your finger: “Walk three steps and bow to Krishna.” Then follow it with your feet!",
    eee:"Emotion: safe and sure, like holding a map. Exaggeration: books of wisdom floating out from Krishna’s breath. Embodiment: reading and following directions with your feet.",
    anchor:"Verse connection: karma brahmodbhavaṁ viddhi, brahmākṣara-samudbhavam — duties come from the Vedas, and the Vedas from the Supreme Lord; sarva-gataṁ brahma nityaṁ yajñe pratiṣṭhitam — He is always present in yajña. The floating books are our own picture."
  },
  fix:{
    title:"🎲 “I’ll make up my own rules!”",
    talk:[
      ["Child","I don’t need directions. I’ll make up my own rules for everything!"],
      ["Grown-up","What happens if we play a board game and everyone makes up their own rules?"],
      ["Child","Everyone argues and nobody has fun."],
      ["Grown-up","Śrīla Prabhupāda says life is a bit like that. Krishna gave us directions in the Vedas, from His own breath, so we know how to live and work for Him."],
      ["Child","Who helps us understand the directions?"],
      ["Grown-up","Our teachers and the devotees, like Śrīla Prabhupāda, who explain Krishna’s words so we can follow them."],
      ["Child","Then I’ll follow Krishna’s directions, and the game is fun for everyone!"]
    ],
    tryIt:"Think of one direction Krishna gives us that you can follow today, like being kind or singing His names.",
    anchor:"Verse connection: karma brahmodbhavam — work arising from the Vedas. The purport calls work without the Vedic direction vikarma. The board-game talk is our everyday example."
  },
  game:{
    type:"match",
    title:"🧭 Follow the Directions",
    walk:"Walk with a grown-up and look for directions all around: road signs, arrows, labels, maps. Talk about how directions keep everyone safe.",
    seated:"Act out following directions: read a recipe, look at a map, stop at a sign, open Krishna’s book.",
    play:"Match each job to the directions that help with it. Then answer a question.",
    board:"Follow the Directions",
    leftTitle:"The job",
    rightTitle:"The directions",
    pairs:[
      {a:{emoji:"🧁",label:"Baking a cake"},b:{emoji:"📝",label:"A recipe"},msg:"Yes! A recipe tells us how to bake."},
      {a:{emoji:"🗺️",label:"Going somewhere new"},b:{emoji:"🧭",label:"A map"},msg:"Yes! A map shows the way."},
      {a:{emoji:"🚗",label:"Driving safely"},b:{emoji:"🚦",label:"Road signs and lights"},msg:"Yes! Signs keep everyone safe."},
      {a:{emoji:"🧩",label:"Building a puzzle toy"},b:{emoji:"📄",label:"The instruction sheet"},msg:"Yes! Instructions show each step."},
      {a:{emoji:"🙏",label:"Living and working for Krishna"},b:{emoji:"📖",label:"The Vedas, Krishna’s own directions"},msg:"Yes! The Vedas came from Krishna Himself."},
      {a:{emoji:"🧒",label:"Understanding Krishna’s directions"},b:{emoji:"🧑‍🏫",label:"Our teachers and the devotees"},msg:"Yes! Devotees help us understand Krishna’s words."}
    ],
    easy:[0,1,4],
    startMsg:"Tap a job first.",
    pickMsg:"Now tap the directions for {x}.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Where did the Vedas come from?",
      options:[
        {t:"From Krishna, like His own breath",ok:1,msg:"Yes! Śrīla Prabhupāda says the Vedas came from the Lord’s breathing."},
        {t:"Someone made them up",ok:0,msg:"Not quite. They came from Krishna Himself. Try again."},
        {t:"From a shop",ok:0,msg:"Not from a shop! Try again."}
      ]
    },
    winMsg:"You matched all the directions! Krishna gave us the best directions of all, and He is always present in our offerings.",
    badge:"🏅 Krishna’s Directions Badge! You learned that our duties are explained in the Vedas, which come from Krishna, and Krishna is always present in yajña.",
    ages35:"Turn on Easy mode for three pairs. Act out each job when you match it.",
    ages68:"Play all six. Then ask a grown-up to read you one short instruction from the Bhagavad-gītā, and talk about how to follow it.",
    anchor:"Verse connection: karma brahmodbhavaṁ viddhi, brahmākṣara-samudbhavam — work from the Vedas, the Vedas from the Lord. The cards are pretend play."
  },
  sound:{
    title:"🔔 Breath of Krishna Sound Drill",
    intro:"Sometimes we want to do things our own way. Lots of children feel that. Sit with a trusted grown-up and practise listening and following together.",
    steps:[["🌬️","Breathe","One slow breath in and out."],["📖","Open","Open a pretend book."],["👂","Listen","Listen to your grown-up."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I’ll follow Krishna’s way!"]],
    prompts:[
      "Round 1 of 3 · Take one slow breath. Say Hare Krishna softly.",
      "Round 2 of 3 · Open a pretend book and listen. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: I’ll follow Krishna’s way!",
      "Three calls! Singing Krishna’s names is part of His directions for us. Ask a trusted grown-up to read you more of Krishna’s words."
    ],
    anchor:"Verse connection: the Lord present in yajña, sarva-gataṁ brahma nityaṁ yajñe pratiṣṭhitam."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"akṣara",claps:"ak · ṣa · ra",means:"the Supreme Brahman, Personality of Godhead"},
      {sa:"pratiṣṭhitam",claps:"pra · tiṣ · ṭhi · tam",means:"situated"}
    ],
    tryIt:"Clap each word, one clap for each part. For akṣara, breathe out gently like Krishna giving the Vedas. For pratiṣṭhitam, stand very steady in one place."
  },
  home:{
    remember:"Krishna gives me directions, and Krishna is in every offering!",
    week:"Read one short verse from the Bhagavad-gītā together each day, and choose one way to follow it.",
    ask:"Which of Krishna’s directions did you follow today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 3.15, Kṛṣṇa explains that regulated activities are prescribed in the Vedas, and the Vedas are directly manifested from the Supreme Personality of Godhead. Consequently the all-pervading Transcendence is eternally situated in acts of sacrifice.",
      "In the purport, Śrīla Prabhupāda explains that the Vedas are codes of working directions for satisfying the yajña-puruṣa, Viṣṇu; work without them is vikarma. As citizens follow the state’s directions, we follow the Lord’s. Quoting the Bṛhad-āraṇyaka Upaniṣad (4.5.11), he says the Vedas emanate from the Lord’s breathing, and the Brahma-saṁhitā confirms that each of His senses can act for all the others. The Vedic process lets conditioned souls fulfil desires in a regulated way and return home, and Kṛṣṇa consciousness takes the place of all Vedic yajñas and karmas.",
      "For this age group we focus on Krishna as the giver of directions and the devotees as our helpers in understanding them. The purport’s account of the Lord fathering the living entities by His glance is kept for grown-ups.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: karma brahmodbhavaṁ viddhi, brahmākṣara-samudbhavam, and the Vedas from the Lord’s breath.",
      "Fix-It Conversation: karma brahmodbhavam, and vikarma explained for grown-ups.",
      "Follow the Directions: the Vedas as the Lord’s own directions.",
      "Fearless Sound Drill: nityaṁ yajñe pratiṣṭhitam, the Lord present in yajña."
    ]
  }
});
