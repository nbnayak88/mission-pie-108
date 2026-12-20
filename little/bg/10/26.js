/* Little Explorers · BG 10.26 · The Banyan Tree and Nārada’s Vīṇā
   Source: https://vedabase.io/en/library/bg/10/26/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/10/26",{
  title:"The Banyan Tree and Nārada’s Vīṇā",
  source:"https://vedabase.io/en/library/bg/10/26/",
  who:"Krishna says to Arjuna: “Of all trees I am the banyan tree, of the sages among the demigods I am Nārada, of the heavenly singers I am Citraratha, and of the perfect beings I am the sage Kapila.”",
  teaches:"Śrīla Prabhupāda explains that the banyan is one of the tallest, most beautiful trees, and many people in India honour it each morning. Nārada is the greatest devotee in the universe. Citraratha is the best singer of the Gandharva planet. Kapila, Devahūti’s son, is an incarnation of Krishna who taught about devotion.",
  eee:["😊 Emotion · Cheerful and musical, like singing under a big shady tree","🌳 Exaggeration · A banyan tree so huge that its branches drop new roots, which grow into new trunks, until one tree becomes a whole forest! And Nārada sits under it playing his vīṇā so sweetly that every leaf dances","🎶 Embodiment · Strum a pretend vīṇā like Nārada and sing, “Nārāyaṇa, Nārāyaṇa!”"],
  prabhupada:"Śrīla Prabhupāda explains that the fig tree, aśvattha, is one of the highest and most beautiful trees, and people in India often worship it as one of their daily morning rituals. Amongst the demigods they also worship Nārada, who is considered the greatest devotee in the universe. Thus he is the representation of Kṛṣṇa as a devotee. The Gandharva planet is filled with entities who sing beautifully, and among them the best singer is Citraratha. Among the perfect living entities, Kapila, the son of Devahūti, is a representative of Kṛṣṇa. He is considered an incarnation of Kṛṣṇa, and His philosophy is mentioned in the Śrīmad-Bhāgavatam. Later on another Kapila became famous, but his philosophy was atheistic. Thus there is a gulf of difference between them.",
  core:{
    title:"🌳 The Tree That Becomes a Forest",
    line:"The banyan tree, Nārada’s music, the best singer and wise Kapila all show Krishna’s greatness!",
    story:[
      "A banyan tree so huge that its branches drop new roots, which grow into new trunks, until one tree becomes a whole forest! And Nārada sits under it playing his vīṇā so sweetly that every leaf dances.",
      "Krishna told Arjuna, “Of trees I am the banyan, of sages Nārada, of singers Citraratha, and of perfect beings Kapila.” Śrīla Prabhupāda says Nārada is the greatest devotee in the universe, and Kapila is an incarnation of Krishna."
    ],
    tryIt:"Strum a pretend vīṇā like Nārada and sing, “Nārāyaṇa, Nārāyaṇa!”",
    eee:"Emotion: cheerful and musical. Exaggeration: one tree growing into a whole forest. Embodiment: strumming Nārada’s vīṇā.",
    anchor:"Verse connection: aśvatthaḥ sarva-vṛkṣāṇāṁ devarṣīṇāṁ ca nāradaḥ — of trees I am the banyan, of the sage-demigods Nārada."
  },
  fix:{
    title:"🎤 “I can’t sing well.”",
    talk:[
      ["Child","Other kids sing better than me. I don’t want to sing in kīrtana."],
      ["Grown-up","It can feel shy-making to sing. Did you know Krishna talks about singing in the Gītā?"],
      ["Child","He does?"],
      ["Grown-up","He says the best singer of the heavenly singers is a sign of Him, and Nārada sings Krishna’s names all the time."],
      ["Child","But they’re really good."],
      ["Grown-up","Nārada sings with love. Krishna loves to hear any voice singing His names with love."],
      ["Child","Then I’ll sing with love, even if it’s wobbly!"]
    ],
    tryIt:"Sing one Hare Krishna with your whole heart, loud or soft, wobbly or smooth.",
    anchor:"Verse connection: gandharvāṇāṁ citrarathaḥ — of the heavenly singers I am Citraratha. Feeling shy to sing is our everyday example."
  },
  game:{
    type:"match",
    title:"🎶 Who’s the Best?",
    walk:"Walk with a grown-up and find the biggest tree you can. Stand under it, strum a pretend vīṇā and sing, “Nārāyaṇa!”",
    seated:"For each match, strum your pretend vīṇā.",
    play:"Match each group to the one Krishna named as the best. Then answer a question.",
    board:"Who’s the Best?",
    leftTitle:"Among…",
    rightTitle:"Krishna is…",
    pairs:[
      {a:{emoji:"🌲",label:"All the trees"},b:{emoji:"🌳",label:"The banyan tree"},msg:"Aśvatthaḥ sarva-vṛkṣāṇām!"},
      {a:{emoji:"🧘",label:"The sages of the demigods"},b:{emoji:"🪕",label:"Nārada with his vīṇā"},msg:"The greatest devotee!"},
      {a:{emoji:"🎤",label:"The heavenly singers"},b:{emoji:"🎶",label:"Citraratha"},msg:"The best singer!"},
      {a:{emoji:"🌟",label:"The perfect beings"},b:{emoji:"📖",label:"The sage Kapila"},msg:"An incarnation of Krishna!"},
      {a:{emoji:"🪕",label:"Nārada always sings…"},b:{emoji:"🪷",label:"Nārāyaṇa’s names"},msg:"Nārāyaṇa, Nārāyaṇa!"},
      {a:{emoji:"👩",label:"Kapila’s mother"},b:{emoji:"💐",label:"Devahūti"},msg:"He taught her about devotion!"}
    ],
    easy:[0,1,2],
    startMsg:"Tap a card on the left first.",
    pickMsg:"Now tap the match for {x}.",
    wrongMsg:"Hmm, that’s not the match for {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Who is the greatest devotee in the universe?",
      options:[
        {t:"Nārada Muni",ok:1,msg:"Yes! He sings Krishna’s names everywhere he goes."},
        {t:"A banyan leaf",ok:0,msg:"Leaves are lovely, but try again!"},
        {t:"Nobody at all",ok:0,msg:"Nārada is! Try again."}
      ]
    },
    winMsg:"You matched them all! The banyan, Nārada, Citraratha and Kapila each show Krishna’s greatness.",
    badge:"🏅 Nārada’s Vīṇā Badge! You learned that Krishna is the banyan among trees, Nārada among sages, and Kapila among the perfect.",
    ages35:"Play the easy pairs first. A grown-up reads each card and strums along with the child.",
    ages68:"Play all six pairs. Then draw Nārada playing his vīṇā under a giant banyan tree.",
    anchor:"Verse connection: gandharvāṇāṁ citrarathaḥ siddhānāṁ kapilo muniḥ — of singers Citraratha, of the perfect Kapila."
  },
  sound:{
    title:"🔔 Nārada’s Vīṇā Sound Drill",
    intro:"Nārada sings Krishna’s names wherever he goes. Sit with a trusted grown-up and chant three times, strumming like Nārada.",
    steps:[["🪕","Strum","Strum a pretend vīṇā."],["🌬️","Breathe","One slow, ordinary breath."],["🌳","Shade","Sit tall like a banyan tree."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Sing like Nārada!"]],
    prompts:[
      "Round 1 of 3 · Strum your vīṇā. Say Hare Krishna softly.",
      "Round 2 of 3 · Sit tall like a banyan. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Sing like Nārada!",
      "Three musical calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: devarṣīṇāṁ ca nāradaḥ — of the sage-demigods I am Nārada."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"aśvattha",claps:"aś · vat · tha",means:"the great banyan tree"},
      {sa:"Nārada",claps:"Nā · ra · da",means:"the greatest devotee, with his vīṇā"}
    ],
    tryIt:"Clap each word. For aśvattha, stretch your arms like big branches. For Nārada, strum a pretend vīṇā."
  },
  home:{
    remember:"The banyan tree, Nārada’s music, the best singer and wise Kapila all show Krishna’s greatness!",
    week:"This week, sing Krishna’s names once a day like Nārada, maybe under a tree!",
    ask:"What song did you sing for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 10.26, Kṛṣṇa says: Of all trees I am the banyan tree, and of the sages among the demigods I am Nārada. Of the Gandharvas I am Citraratha, and among perfected beings I am the sage Kapila.",
      "In the purport, Śrīla Prabhupāda explains that the aśvattha is among the highest and most beautiful trees and is worshipped in India; Nārada is the greatest devotee in the universe; Citraratha is the best Gandharva singer; and Kapila, son of Devahūti, is an incarnation of Kṛṣṇa, distinct from a later, atheistic Kapila.",
      "For children we celebrate trees, music and Nārada’s devotion.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: aśvatthaḥ sarva-vṛkṣāṇāṁ devarṣīṇāṁ ca nāradaḥ.",
      "Fix-It Conversation: gandharvāṇāṁ citrarathaḥ.",
      "Who’s the Best?: gandharvāṇāṁ citrarathaḥ siddhānāṁ kapilo muniḥ.",
      "Fearless Sound Drill: devarṣīṇāṁ ca nāradaḥ."
    ]
  }
});
