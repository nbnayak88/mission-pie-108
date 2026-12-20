/* Little Explorers · BG 05.02 · Use It for Krishna
   Source: https://vedabase.io/en/library/bg/5/2/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/5/2",{
  title:"Use It for Krishna",
  source:"https://vedabase.io/en/library/bg/5/2/",
  who:"Krishna answers Arjuna: both giving up work and working with devotion can lead to freedom, but of the two, working with devotion is better.",
  teaches:"Śrīla Prabhupāda explains that just knowing “I’m a soul” is not enough; we need to act as souls by serving Krishna. Giving things up without devotion doesn’t clean the heart, and people can slip back. Rūpa Gosvāmī teaches that pushing away things that can be used for Krishna is incomplete renunciation. Everything belongs to Krishna, so the best renunciation is to use everything in His service.",
  eee:["🎁 Emotion · Happy usefulness: everything can become a gift for Krishna","🪟 Exaggeration · A child who throws ALL his toys out of the window to be ‘holy,’ then sits in an empty room, sooo bored!","🤲 Embodiment · Pick up an ordinary thing, hold it up gently, and say, “For Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that fruitive activities (seeking sense gratification) are a cause of material bondage. As long as one is engaged in activities aimed at improving the standard of bodily comfort, one is sure to transmigrate to different types of bodies, thereby continuing material bondage perpetually, as described in Śrīmad-Bhāgavatam (5.5.4–6). Mere knowledge that one is not this material body but spirit soul is not sufficient for liberation. One has to act in the status of spirit soul, otherwise there is no escape from material bondage. Activity in Kṛṣṇa consciousness is not, however, activity on the fruitive platform. Activities performed in full knowledge strengthen one’s advancement in real knowledge. Without Kṛṣṇa consciousness, mere renunciation of fruitive activities does not actually purify the heart of a conditioned soul. Activities in Kṛṣṇa consciousness automatically help one escape the result of fruitive action. Therefore devotional service is better than artificial renunciation, which always entails a risk of falling back. Renunciation without Kṛṣṇa consciousness is incomplete, as confirmed by Śrīla Rūpa Gosvāmī in his Bhakti-rasāmṛta-sindhu (1.2.258): renunciation by persons eager to achieve liberation, of things which are related to the Supreme Personality of Godhead, though they are material, is called incomplete renunciation. Renunciation is complete when it is in the knowledge that everything in existence belongs to the Lord and that no one should claim proprietorship over anything. One should understand that, factually, nothing belongs to anyone. Then where is the question of renunciation? One who knows that everything is Kṛṣṇa’s property is always situated in renunciation. Since everything belongs to Kṛṣṇa, everything should be employed in the service of Kṛṣṇa.",
  core:{
    title:"🪟 Toys out of the window",
    line:"Everything is Krishna’s, so I use it for Krishna!",
    story:[
      "A boy decides to be very holy. He throws ALL his toys out of the window! Crash, bump, boing! Then he sits in an empty room… sooo bored. His sister laughs. “Silly! You could have built Krishna a temple with your blocks and made His cows from clay!”",
      "Krishna told Arjuna that working with devotion is better than just giving things up. Śrīla Prabhupāda says everything belongs to Krishna, so instead of throwing things away, we use them for Him. Blocks, crayons, voices, hands, all for Krishna! That’s the best kind of giving up."
    ],
    tryIt:"Look around your room. Pick up three things and say how each could be used for Krishna: “Blocks: a temple! Crayons: a picture! My voice: a song!”",
    eee:"Emotion: happy usefulness. Exaggeration: toys thrown out of the window. Embodiment: holding things up for Krishna.",
    anchor:"Verse connection: tayos tu karma-sannyāsāt karma-yogo viśiṣyate — of the two, work in devotion is better than renunciation of work — and the purport’s ‘everything should be employed in the service of Kṛṣṇa.’"
  },
  fix:{
    title:"📱 “Screens are bad, so I’ll never touch one again!”",
    talk:[
      ["Child","I heard screens can be bad. I’ll never ever touch one again!"],
      ["Grown-up","Hmm. Could a screen ever be used for Krishna?"],
      ["Child","Maybe… to watch a kīrtana, or a Krishna story?"],
      ["Grown-up","Yes! Śrīla Prabhupāda says everything belongs to Krishna, so the best way is to use things for Him, not just throw them away."],
      ["Child","So I can use it for Krishna, with a grown-up deciding how much?"],
      ["Grown-up","Exactly. That’s using it wisely for Krishna."],
      ["Child","Let’s watch Krishna lifting Govardhana Hill together!"]
    ],
    tryIt:"Find one thing at home you thought was ‘just ordinary’ and use it for Krishna today.",
    anchor:"Verse connection: karma-yogo viśiṣyate — devotional work is better — and Rūpa Gosvāmī’s teaching on incomplete renunciation. The screen talk is our everyday example; families set their own screen rules."
  },
  game:{
    type:"sort",
    title:"🤲 Use It for Krishna",
    walk:"Walk with a grown-up and spot ordinary things that could be used for Krishna: a flower, a stick for a pretend flute, a leaf plate, a pretty stone for His garden.",
    seated:"Gather three things nearby. For each one, say how it could serve Krishna.",
    play:"Everything is Krishna’s! Sort each choice into ‘Used for Krishna’ or ‘Not the best way.’",
    board:"Use It for Krishna",
    startMsg:"Read the choice, then tap its basket.",
    wrongMsg:"Hmm, think again. Is that using it for Krishna?",
    winMsg:"All sorted! Everything belongs to Krishna, so the best way is to use it for Him.",
    easy:4,
    baskets:[{id:"use",emoji:"🙏",label:"Used for Krishna"},{id:"not",emoji:"🪟",label:"Not the best way"}],
    cards:[
      {t:"🧱 Building a blocks temple for Krishna",to:"use",msg:"Used for Krishna! Wonderful."},
      {t:"🗑️ Throwing all my toys away to look holy",to:"not",msg:"Krishna would rather we use them for Him."},
      {t:"🌸 Picking garden flowers for His altar",to:"use",msg:"Used for Krishna! Beautiful."},
      {t:"😤 “It’s MINE, nobody else can use it!”",to:"not",msg:"Everything is Krishna’s. Let’s share it with Him."},
      {t:"🎶 Using my voice to sing His names",to:"use",msg:"Used for Krishna! Sweet."},
      {t:"🙈 Refusing to help, so I don’t get busy",to:"not",msg:"Busy for Krishna is the best way!"},
      {t:"🖍️ Drawing Krishna with my crayons",to:"use",msg:"Used for Krishna! A lovely gift."},
      {t:"🏃 Running away from every job",to:"not",msg:"Jobs can be gifts for Krishna. Try again!"}
    ],
    badge:"🏅 Krishna’s Helper Badge! You learned that everything belongs to Krishna, and the best way is to use it for Him.",
    ages35:"Turn on Easy mode for four choices. Hold up your hands for ‘used for Krishna’ and shake your head for ‘not the best way.’",
    ages68:"Sort all eight. Then make a list of five things in your room and how each could be used for Krishna.",
    anchor:"Verse connection: sannyāsaḥ karma-yogaś ca niḥśreyasa-karāv ubhau — both lead to liberation — but karma-yoga is better. The cards are pretend play."
  },
  sound:{
    title:"🔔 Use-It-for-Krishna Sound Drill",
    intro:"Sometimes we think we have to give everything up to be good. Lots of children wonder that. Sit with a trusted grown-up and give Krishna your voice.",
    steps:[["🤲","Hold","Hold up your hands."],["🌬️","Breathe","One slow breath."],["🎁","Offer","Pretend to offer a gift."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Everything for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Hold up your hands. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then offer your gift. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Everything for Krishna!",
      "Three calls! Your voice was used for Krishna just now. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: karma-yoga, work in devotion."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"karma-yogaḥ",claps:"kar · ma · yo · gaḥ",means:"work in devotion"},
      {sa:"viśiṣyate",claps:"vi · śiṣ · ya · te",means:"is better"}
    ],
    tryIt:"Clap each word, one clap for each part. For karma-yogaḥ, pretend to work with your hands, then fold them for Krishna. For viśiṣyate, give a big thumbs-up."
  },
  home:{
    remember:"Everything is Krishna’s, so I use it for Krishna!",
    week:"Choose one family thing each day this week, like a pot, a cloth or a song book, and use it for Krishna together.",
    ask:"What did you use for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 5.2, the Personality of Godhead replies that the renunciation of work and work in devotion are both good for liberation, but of the two, work in devotional service is better than renunciation of work.",
      "In the purport, Śrīla Prabhupāda explains that fruitive work keeps one in material bondage (citing Śrīmad-Bhāgavatam 5.5.4–6), and that knowing oneself as spirit is not enough without acting as spirit. Renunciation without Kṛṣṇa consciousness doesn’t purify the heart and risks falling back. He cites Rūpa Gosvāmī’s Bhakti-rasāmṛta-sindhu (1.2.258) on incomplete renunciation and concludes that, since everything belongs to Kṛṣṇa, everything should be used in His service, in contrast to the artificial renunciation of Māyāvādī sannyāsīs.",
      "For children we focus on using everyday things for Krishna rather than throwing them away. Families decide their own guidelines for screens and belongings; the lesson sets no rules.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: tayos tu karma-sannyāsāt karma-yogo viśiṣyate.",
      "Fix-It Conversation: Rūpa Gosvāmī on incomplete renunciation.",
      "Use It for Krishna: everything employed in Kṛṣṇa’s service.",
      "Fearless Sound Drill: karma-yoga."
    ]
  }
});
