/* Little Explorers · BG 03.38 · Polish the Heart-Mirror
   Source: https://vedabase.io/en/library/bg/3/38/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/3/38",{
  title:"Polish the Heart-Mirror",
  source:"https://vedabase.io/en/library/bg/3/38/",
  who:"Krishna tells Arjuna that, just as fire is covered by smoke, a mirror by dust, and a baby by the womb, the living being is covered by different amounts of selfish wanting.",
  teaches:"Śrīla Prabhupāda explains that our pure Krishna consciousness gets covered, a little or a lot. A human being is like fire covered by smoke: the fire is still there and can blaze up! And the dust on the heart-mirror can be cleaned, and the best cleaner is chanting the holy names of the Lord, with good guidance.",
  eee:["✨ Emotion · Bright and hopeful, like seeing your face appear in a shiny mirror","🪞 Exaggeration · A mirror so dusty you can’t see anything, until a few wipes of Krishna’s names make it sparkle like the sun","🧽 Embodiment · Polish a pretend mirror in big circles while chanting, then smile into it"],
  prabhupada:"Śrīla Prabhupāda explains that there are three degrees of covering of the living entity by which his pure consciousness is obscured. This covering is but lust under different manifestations, like smoke in the fire, dust on the mirror, and the womb about the embryo. When lust is compared to smoke, it is understood that the fire of the living spark can be a little perceived; in other words, when the living entity exhibits his Kṛṣṇa consciousness slightly, he may be likened to the fire covered by smoke. Fire is necessary where there is smoke, but there is no overt manifestation of fire in the early stage; this is like the beginning of Kṛṣṇa consciousness. The dust on the mirror refers to a cleansing process of the mirror of the mind by so many spiritual methods, the best of which is to chant the holy names of the Lord. The embryo covered by the womb is an analogy illustrating a helpless position, for the child in the womb is so helpless that he cannot even move; this stage may be compared to that of the trees. The dusty mirror is compared to the birds and beasts, and the fire covered by smoke is compared to the human being. In the form of a human being, one may revive a little Kṛṣṇa consciousness, and if he makes further development, the fire of spiritual life can be kindled in the human form of life. By careful handling of the smoke in the fire, fire can be made to blaze. Therefore the human form of life is a chance for the living entity to escape the entanglement of material existence. In the human form of life, one can conquer the enemy, lust, by cultivation of Kṛṣṇa consciousness under able guidance.",
  core:{
    title:"🪞 The dusty mirror",
    line:"Chanting Krishna’s names makes my heart-mirror shine!",
    story:[
      "Krishna told Arjuna that selfish wanting covers us up, like smoke covering a fire, or dust covering a mirror. Inside, our love for Krishna is still there, bright and warm, but it’s hidden!",
      "Śrīla Prabhupāda gives us good news. We human beings are like a fire covered by smoke: blow the smoke away carefully, and the fire blazes up! And the dust on our heart-mirror can be cleaned. The best cleaner of all is chanting Krishna’s holy names. Imagine a mirror so dusty you can’t see anything, until a few wipes of Hare Krishna make it sparkle like the sun!"
    ],
    tryIt:"Hold a pretend mirror. Polish it in big circles while you chant, “Hare Krishna, Hare Krishna.” Then look in and smile: “Sparkly!”",
    eee:"Emotion: bright and hopeful. Exaggeration: a dusty mirror that sparkles like the sun. Embodiment: polishing a mirror while chanting.",
    anchor:"Verse connection: dhūmenāvriyate vahnir yathādarśo malena ca … tathā tenedam āvṛtam — as fire by smoke and a mirror by dust, so the living being is covered by lust. The purport names chanting the holy names as the best cleaner."
  },
  fix:{
    title:"😔 “I don’t feel very Krishna-ish today.”",
    talk:[
      ["Child","I don’t feel very Krishna-ish today. I just feel grumpy."],
      ["Grown-up","That happens to everyone sometimes. Do you think your love for Krishna has gone away?"],
      ["Child","Maybe… it feels hidden."],
      ["Grown-up","Śrīla Prabhupāda says it’s like dust on a mirror. The mirror is still there underneath."],
      ["Child","How do I clean it?"],
      ["Grown-up","The best cleaner is chanting Krishna’s names. Shall we chant together for a little while?"],
      ["Child","Hare Krishna… I think it’s getting shinier!"]
    ],
    tryIt:"When you feel grumpy or far from Krishna, chant His names for a minute. Notice your heart-mirror getting shinier.",
    anchor:"Verse connection: yathādarśo malena ca — as a mirror is covered by dust. The purport says chanting the holy names is the best way to cleanse the mind’s mirror. The grumpy-day talk is our everyday example."
  },
  game:{
    type:"spot",
    title:"🪞 Find the Dusty Mirrors",
    walk:"Walk with a grown-up and look for shiny things that reflect: a puddle, a window, a spoon. Breathe on one, watch it go cloudy, then wipe it clean!",
    seated:"Breathe on your hand like fogging a mirror, then wipe it clean while chanting Hare Krishna.",
    play:"Pick up your polishing cloth first. Then tap the hiding spots to find four dusty heart-mirrors, and choose what cleans each one.",
    board:"Find the Dusty Mirrors",
    fieldLabel:"The old attic",
    unlock:{btn:"🧽 Pick up my polishing cloth",hint:"The mirrors are hiding! Tap the button to pick up your polishing cloth first.",msg:"Cloth ready! Now tap the hiding spots to find the dusty mirrors."},
    tellAsk:"What cleans this mirror?",
    toldMsg:"Sparkle! The mirror is shining. Keep looking.",
    winMsg:"Every mirror is sparkling! Chanting Krishna’s names cleans the dust from our hearts.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each mirror again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Shiny Mirror Badge! You learned that selfish wanting covers our hearts like dust, and chanting Krishna’s names makes them shine.",
    tiles:[
      {emoji:"📦",name:"An old box",msg:"Just an old box. Keep looking!"},
      {emoji:"🪞",name:"A mirror dusty with “Me, me, me!”",target:true,found:"A mirror dusty with “Me, me, me!” What cleans it?",tell:{right:"Chanting Hare Krishna and thinking of others.",silly:"Shouting “ME!” even louder.",sillyMsg:"That adds more dust! Try again."}},
      {emoji:"🧸",name:"A dusty teddy",msg:"Just a teddy. Keep looking!"},
      {emoji:"🪞",name:"A mirror cloudy with grumbles",target:true,found:"A mirror cloudy with grumbles. What cleans it?",tell:{right:"Chanting Krishna’s names with a grown-up.",silly:"Grumbling all day long.",sillyMsg:"More clouds! Try again."}},
      {emoji:"🕯️",name:"An old candle",msg:"Just a candle. Keep looking!"},
      {emoji:"🪞",name:"A mirror smudged with “I want it NOW!”",target:true,found:"A mirror smudged with “I want it NOW!” What cleans it?",tell:{right:"Chanting and turning the want toward Krishna.",silly:"Wanting even more things.",sillyMsg:"More smudges! Try again."}},
      {emoji:"🧶",name:"A ball of wool",msg:"Just some wool. Keep looking!"},
      {emoji:"🪞",name:"A mirror foggy with forgetting Krishna",target:true,found:"A mirror foggy with forgetting Krishna. What cleans it?",tell:{right:"Remembering Him and singing His names.",silly:"Never thinking about Him.",sillyMsg:"Still foggy! Try again."}},
      {emoji:"🎩",name:"An old hat",msg:"Just a hat. Keep looking!"},
      {emoji:"🕰️",name:"An old clock",msg:"Just a clock. Keep looking!"},
      {emoji:"🧳",name:"A suitcase",msg:"Just a suitcase. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then polishes a pretend mirror.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each mirror again from memory.",
    anchor:"Verse connection: yathādarśo malena ca — as a mirror is covered by dust — and chanting as the best cleansing method, as the purport says. The game is pretend play."
  },
  sound:{
    title:"🔔 Mirror-Polishing Sound Drill",
    intro:"Sometimes our hearts feel cloudy. That happens to everyone. Sit with a trusted grown-up and polish your heart-mirror together.",
    steps:[["🪞","Mirror","Hold a pretend mirror."],["🌬️","Breathe","One slow breath."],["🧽","Polish","Polish in big circles."],["🎶","Chant","Chant Krishna’s names."]],
    call:[["Grown-up","Hare Krishna Hare Krishna!"],["Child","Krishna Krishna Hare Hare!"],["Together","Hare Rama Hare Rama, Rama Rama Hare Hare!"]],
    prompts:[
      "Round 1 of 3 · Hold your pretend mirror. Chant the first line softly.",
      "Round 2 of 3 · One slow breath, then polish in circles. Chant it again.",
      "Round 3 of 3 · Look at your grown-up. Chant the whole mantra together!",
      "Three rounds! Chanting is the best mirror-cleaner. Ask a trusted grown-up to chant with you every day."
    ],
    anchor:"Verse connection: chanting the holy names, the best way to clean the mirror of the mind."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"ādarśaḥ",claps:"ā · dar · śaḥ",means:"mirror"},
      {sa:"vahniḥ",claps:"vah · niḥ",means:"fire"}
    ],
    tryIt:"Clap each word, one clap for each part. For ādarśaḥ, polish a pretend mirror. For vahniḥ, wave away pretend smoke and make your hands into a blazing fire!"
  },
  home:{
    remember:"Chanting Krishna’s names makes my heart-mirror shine!",
    week:"Chant together for a few minutes each day this week, and say afterwards how your heart-mirror feels.",
    ask:"Did you polish your heart-mirror today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 3.38, Kṛṣṇa says that as fire is covered by smoke, as a mirror is covered by dust, or as the embryo is covered by the womb, the living entity is similarly covered by different degrees of this lust.",
      "In the purport, Śrīla Prabhupāda explains three degrees of covering. The embryo in the womb illustrates helplessness, compared to trees; the dusty mirror to birds and beasts; and fire covered by smoke to human beings, in whom Kṛṣṇa consciousness can be revived and made to blaze. The mirror of the mind is cleansed by spiritual methods, the best being chanting the holy names. In human life one can conquer lust by cultivating Kṛṣṇa consciousness under able guidance.",
      "With children we focus on the fire and the mirror, which carry the hopeful message for human beings; the womb and tree comparisons are kept here. Feeling ‘far from Krishna’ is normal; chanting together is the gentle remedy.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: dhūmenāvriyate vahnir yathādarśo malena ca.",
      "Fix-It Conversation: the dusty mirror cleaned by chanting.",
      "Find the Dusty Mirrors: chanting as the best cleanser.",
      "Fearless Sound Drill: chanting the holy names to polish the heart."
    ]
  }
});
