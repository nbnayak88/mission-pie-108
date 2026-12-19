/* Little Explorers · BG 02.02 · Krishna, Who Has Everything
   Source: https://vedabase.io/en/library/bg/2/2/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/2",{
  title:"Krishna, Who Has Everything",
  source:"https://vedabase.io/en/library/bg/2/2/",
  who:"For the first time, Krishna, the Supreme Personality of Godhead, speaks. He asks Arjuna, “Where has this sadness come from, at such an important moment? It isn’t right for you.”",
  teaches:"Śrīla Prabhupāda explains that Krishna is Bhagavān, the Supreme Person, who has all six treasures in full: all riches, all strength, all fame, all beauty, all knowledge and all renunciation. Like the sun, we can know Him as His light everywhere, as the Lord in our heart, and as the Person Himself. Here He lovingly wakes Arjuna up to do what is right.",
  eee:["☀️ Emotion · Wonder at someone who has everything","💎 Exaggeration · A treasure chest with ALL the treasures in the universe","🙌 Embodiment · Count six treasures on your fingers"],
  prabhupada:"Śrīla Prabhupāda explains that Kṛṣṇa and the Supreme Personality of Godhead are identical, so He is called Bhagavān. The Absolute Truth is understood in three ways, Brahman, Paramātmā and Bhagavān, like the sun’s sunshine, the sun’s surface, and the sun planet itself (Bhāgavatam 1.2.11). Following Parāśara Muni, Bhagavān is one who is full in all riches, all strength, all fame, all beauty, all knowledge and all renunciation, and Kṛṣṇa alone has them in full. Brahmā says Kṛṣṇa is the supreme controller, Govinda, the cause of all causes (Brahma-saṁhitā 5.1). Kṛṣṇa’s word kutaḥ, “wherefrom,” shows His surprise at Arjuna’s sadness, which did not suit a person who knows spiritual values, and Kṛṣṇa did not approve of his misplaced compassion.",
  core:{
    title:"☀️ The one who has everything",
    line:"Krishna has every treasure, and He is my loving friend.",
    story:[
      "Now Krishna speaks! He asks Arjuna gently, “Where did this sadness come from, right now? This isn’t like you.”",
      "Śrīla Prabhupāda says Krishna is Bhagavān, which means He has all six treasures, completely: all riches, all strength, all fame, all beauty, all knowledge, and He doesn’t need anything at all. Imagine a treasure chest with every treasure in the whole universe inside! And like the sun, we can feel His warm sunshine everywhere, see His bright face, and come close to the sun Himself: Krishna, the Person."
    ],
    tryIt:"Count six treasures on your fingers with your grown-up: riches, strength, fame, beauty, knowledge, and not needing anything. Then hold up one finger and say, “Only Krishna has them all!”",
    eee:"Emotion: wonder at someone who has everything. Exaggeration: a treasure chest with all the treasures in the universe. Embodiment: counting six treasures on your fingers.",
    anchor:"Verse connection: śrī-bhagavān uvāca kutas tvā kaśmalam idam — the Supreme Personality of Godhead said: wherefrom has this dirtiness come upon you? The purport explains Bhagavān’s six opulences and the sun example. The treasure chest is our pretend picture."
  },
  fix:{
    title:"🏃 “I don’t want to race my best friend”",
    talk:[
      ["Child","It’s sports day. My best friend is on the other team. I don’t want to race."],
      ["Grown-up","You love your friend, and you don’t want them to feel bad. That’s kind."],
      ["Child","So can I just sit out?"],
      ["Grown-up","Your team is counting on you. In the Gita, Krishna asked Arjuna, “Where did this sadness come from, right now?” He helped Arjuna remember what he was supposed to do."],
      ["Child","If I race, will we still be friends?"],
      ["Grown-up","Of course! You can both do your best, and then give each other a big high five. Doing your part and loving your friend can go together."]
    ],
    tryIt:"When you don’t feel like doing your part, ask yourself Krishna’s question: “Where did this feeling come from?” Then do your best.",
    anchor:"Verse connection: kutaḥ — wherefrom — Krishna’s surprised question about Arjuna’s sadness at a crucial time. Sports day is our everyday example."
  },
  game:{
    type:"match",
    title:"💎 Krishna’s Six Treasures",
    walk:"Walk outside with a grown-up and find the sunshine. Feel it warm on your hands, look at how bright the sky is (never straight at the sun!), and say, “Krishna’s light is everywhere.”",
    seated:"Hold up six fingers and name a treasure on each one.",
    play:"Krishna has six treasures in full. Match each treasure to a picture from Krishna’s stories. Then answer a question.",
    board:"Krishna’s Six Treasures",
    leftTitle:"Treasure",
    rightTitle:"Krishna’s story",
    pairs:[
      {a:{emoji:"💪",label:"All strength"},b:{emoji:"⛰️",label:"Lifting a whole hill"},msg:"Yes! Krishna lifted Govardhana Hill like an umbrella."},
      {a:{emoji:"🌸",label:"All beauty"},b:{emoji:"🦚",label:"Peacock feather and flute"},msg:"Yes! Everyone loves to look at Krishna."},
      {a:{emoji:"📖",label:"All knowledge"},b:{emoji:"🗣️",label:"Speaking the Gita"},msg:"Yes! Krishna knows everything, and He taught Arjuna."},
      {a:{emoji:"💰",label:"All riches"},b:{emoji:"🌍",label:"Everything is His"},msg:"Yes! Everything belongs to Krishna."},
      {a:{emoji:"📣",label:"All fame"},b:{emoji:"🎶",label:"Everyone sings His names"},msg:"Yes! People everywhere sing Krishna’s names."},
      {a:{emoji:"🍃",label:"Not needing anything"},b:{emoji:"👐",label:"Giving everything away"},msg:"Yes! Krishna needs nothing, yet He gives everything."}
    ],
    easy:[0,1,2],
    keepCase:true,
    startMsg:"Tap a treasure first.",
    pickMsg:"Now tap the story that shows {x}.",
    wrongMsg:"Hmm, {y} doesn’t quite show {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Who has all six treasures, completely?",
      options:[
        {t:"👑 A very rich king",ok:0,msg:"A king may have lots of riches, but not all six treasures in full. Try again!"},
        {t:"🦚 Krishna, Bhagavān",ok:1,msg:"Yes! Only Krishna has all six treasures in full. That’s why He is called Bhagavān."},
        {t:"🦸 A superhero",ok:0,msg:"Superheroes are pretend, and even they don’t have everything! Try again."}
      ]
    },
    winMsg:"You found all six treasures! Krishna has them all, and He is still your loving friend.",
    badge:"🏅 Six Treasures Badge! You learned that Krishna is Bhagavān, who has all six treasures in full.",
    ages35:"Turn on Easy mode for three treasures. A grown-up reads the cards, and the child acts out each one: muscles for strength, a twirl for beauty, a finger to the head for knowledge.",
    ages68:"Play all six. Then ask a grown-up to tell you the story of Krishna lifting Govardhana Hill.",
    anchor:"Verse connection: śrī-bhagavān — the purport’s six opulences of Bhagavān. The story pictures are background from Krishna’s pastimes; the cards are pretend play."
  },
  sound:{
    title:"🎵 When I feel small",
    intro:"Sometimes we feel small, weak or not good enough. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["☀️","Sunshine","Feel the warm sunshine."],["🌬️","Breathe","One slow breath."],["💎","Treasure","Krishna has every treasure."],["🤗","Friend","And He is my friend."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is my friend."]],
    prompts:[
      "Round 1 of 3 · Imagine warm sunshine on your face. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath. Say it in your normal voice.",
      "Round 3 of 3 · Hug your grown-up. Say it together: Krishna is my friend.",
      "Three calls! If you often feel small or not good enough, tell a trusted grown-up. You are precious."
    ],
    anchor:"Verse connection: śrī-bhagavān — Krishna, who has all opulences, speaks to His friend Arjuna."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"kutaḥ",claps:"ku · taḥ",means:"wherefrom"},
      {sa:"kaśmalam",claps:"kaś · ma · lam",means:"dirtiness"}
    ],
    tryIt:"Clap each word, one clap for each part. Say kutaḥ with a surprised face, like Krishna asking, “Where did this come from?”"
  },
  home:{
    remember:"Krishna has every treasure, and He is my loving friend.",
    week:"Each day, find one way Krishna’s treasures show up: a beautiful flower, a strong tree, the warm sun.",
    ask:"Which of Krishna’s six treasures did you notice this week?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.2, the Supreme Personality of Godhead says: “My dear Arjuna, how have these impurities come upon you? They are not at all befitting a man who knows the value of life. They lead not to higher planets but to infamy.”",
      "In the purport, Śrīla Prabhupāda explains that Kṛṣṇa and the Supreme Personality of Godhead are identical, which is why Kṛṣṇa is called Bhagavān throughout the Gītā. He describes the three features of the Absolute Truth, Brahman, Paramātmā and Bhagavān (Śrīmad-Bhāgavatam 1.2.11), with the example of the sunshine, the sun’s surface and the sun planet itself, and explains, following Parāśara Muni, that Bhagavān is full in all riches, all strength, all fame, all beauty, all knowledge and all renunciation. He cites Brahma-saṁhitā 5.1 and Śrīmad-Bhāgavatam 1.3.28 (kṛṣṇas tu bhagavān svayam). He explains that kutaḥ expresses surprise, that an Āryan is one who knows the spiritual values of life, and that Arjuna’s deviation from his duty as a kṣatriya was unbecoming; Kṛṣṇa did not approve of his so-called compassion for his kinsmen.",
      "For this age group we introduce Bhagavān and the six opulences, the sun example, and Kṛṣṇa’s loving question. The match pictures (Govardhana, the peacock feather and so on) are background from Kṛṣṇa’s pastimes, not from this purport. The sports day example is our gentle parallel to doing one’s duty; it involves no fighting. We do not use the words Āryan or non-Āryan with children.",
      "Please remind children never to look straight at the sun. The treasure game is pretend play. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: śrī-bhagavān uvāca kutas tvā kaśmalam idam, with the purport on Bhagavān and the sun example.",
      "Fix-It Conversation: kutaḥ — Kṛṣṇa’s question about sadness at a crucial moment.",
      "Krishna’s Six Treasures: the six opulences of Bhagavān named in the purport.",
      "Fearless Sound Drill: Bhagavān, who has everything, as our friend."
    ]
  }
});
