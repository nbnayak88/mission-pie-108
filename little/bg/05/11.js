/* Little Explorers · BG 05.11 · All of Me for Krishna
   Source: https://vedabase.io/en/library/bg/5/11/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/5/11",{
  title:"All of Me for Krishna",
  source:"https://vedabase.io/en/library/bg/5/11/",
  who:"Krishna tells Arjuna that yogīs give up clinging and work with their body, mind, intelligence and even their senses, only to make their hearts pure.",
  teaches:"Śrīla Prabhupāda explains that whatever we do with body, mind, intelligence or senses becomes pure when it’s done for Krishna. Rūpa Gosvāmī says that someone who serves Krishna with body, mind, intelligence and words is free even while living in this world. Such a person knows that both he and his body belong to Krishna, and that is the perfect stage.",
  eee:["🎁 Emotion · Joy in giving all of ourselves to Krishna, like a wrapped-up present","✋ Exaggeration · A child who gives Krishna only ONE little finger and keeps the rest of herself in a locked box!","🙆 Embodiment · Touch your head (mind), your forehead (thinking), your mouth (words), your hands and feet (body): “All of me for Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that when one acts in Kṛṣṇa consciousness for the satisfaction of the senses of Kṛṣṇa, any action, whether of the body, mind, intelligence or even the senses, is purified of material contamination. There are no material reactions resulting from the activities of a Kṛṣṇa conscious person. Therefore purified activities, which are generally called sad-ācāra, can be easily performed by acting in Kṛṣṇa consciousness. Śrī Rūpa Gosvāmī in his Bhakti-rasāmṛta-sindhu (1.2.187) describes this: a person acting in Kṛṣṇa consciousness (or, in other words, in the service of Kṛṣṇa) with his body, mind, intelligence and words is a liberated person even within the material world, although he may be engaged in many so-called material activities. He has no false ego, for he does not believe that he is this material body, or that he possesses the body. He knows that he is not this body and that this body does not belong to him. He himself belongs to Kṛṣṇa, and the body too belongs to Kṛṣṇa. When he applies everything produced of the body, mind, intelligence, words, life, wealth, etc., whatever he may have within his possession, to Kṛṣṇa’s service, he is at once dovetailed with Kṛṣṇa. This is the perfect stage of Kṛṣṇa consciousness.",
  core:{
    title:"✋ Just one little finger",
    line:"My body, mind, thinking and words: all of me for Krishna!",
    story:[
      "Here’s a girl who loves Krishna, but only a little bit. She gives Him ONE little finger: “Here, Krishna!” and keeps the rest of herself locked in a box! Her brother laughs. “Krishna wants ALL of you, not just a finger!” She opens the box and gives a big hug.",
      "Krishna told Arjuna that yogīs use their body, mind, intelligence and senses for Him, and that makes their hearts pure. Śrīla Prabhupāda says that someone who gives body, mind, words and everything to Krishna is free, even while living here. All of me for Krishna!"
    ],
    tryIt:"Touch your head: “Mind for Krishna!” Forehead: “Thinking for Krishna!” Mouth: “Words for Krishna!” Hands and feet: “Body for Krishna!” Then a big hug: “All of me!”",
    eee:"Emotion: joyful giving. Exaggeration: giving just one finger. Embodiment: touching each part and giving it to Krishna.",
    anchor:"Verse connection: kāyena manasā buddhyā kevalair indriyair api — with body, mind, intelligence and purified senses — and Rūpa Gosvāmī’s jīvan-muktaḥ sa ucyate."
  },
  fix:{
    title:"🎮 “I’ll give Krishna five minutes, then the rest is MY time!”",
    talk:[
      ["Child","I’ll chant for five minutes, then the rest of the day is MY time!"],
      ["Grown-up","What could you do with the rest of the day for Krishna?"],
      ["Child","Hmm… play nicely with my sister, help set the table, draw Krishna?"],
      ["Grown-up","Yes! Krishna told Arjuna that yogīs use body, mind and words for Him, and that makes the heart pure."],
      ["Child","So even playing and helping can be for Krishna?"],
      ["Grown-up","Exactly. All of you, all day."],
      ["Child","Then I’ll chant AND play kindly AND help, all for Krishna!"]
    ],
    tryIt:"Pick one thing for your body, one for your words and one for your mind to do for Krishna today.",
    anchor:"Verse connection: yoginaḥ karma kurvanti saṅgaṁ tyaktvātma-śuddhaye — yogīs act, giving up attachment, for self-purification. The talk is our everyday example."
  },
  game:{
    type:"match",
    title:"🙆 All of Me for Krishna",
    walk:"Walk with a grown-up and use each part for Krishna: feet walk to a flower, hands pick it, mouth says “For Krishna!”, and mind remembers Him.",
    seated:"Touch each part and say its Krishna job.",
    play:"Every part of us can serve Krishna! Match each part to a way of using it for Him. Then answer a question.",
    board:"All of Me for Krishna",
    leftTitle:"Part of me",
    rightTitle:"Used for Krishna",
    pairs:[
      {a:{emoji:"🦶",label:"My body"},b:{emoji:"🧹",label:"Helping clean Krishna’s altar"},msg:"Yes! Body for Krishna."},
      {a:{emoji:"💭",label:"My mind"},b:{emoji:"🦚",label:"Remembering Krishna’s pastimes"},msg:"Yes! Mind for Krishna."},
      {a:{emoji:"🧠",label:"My thinking"},b:{emoji:"📖",label:"Learning a Gita verse"},msg:"Yes! Intelligence for Krishna."},
      {a:{emoji:"🗣️",label:"My words"},b:{emoji:"🎶",label:"Singing His names and speaking kindly"},msg:"Yes! Words for Krishna."},
      {a:{emoji:"👀",label:"My senses"},b:{emoji:"🛕",label:"Seeing and hearing in the temple"},msg:"Yes! Senses for Krishna."},
      {a:{emoji:"🪙",label:"My pocket money"},b:{emoji:"🌸",label:"Buying flowers for Krishna"},msg:"Yes! Even our things for Krishna."}
    ],
    easy:[0,3,4],
    startMsg:"Tap a part of you first.",
    pickMsg:"Now tap how to use {x} for Krishna.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Why do yogīs do everything for Krishna?",
      options:[
        {t:"To make their hearts pure",ok:1,msg:"Yes! Ātma-śuddhaye: for purification."},
        {t:"To show off how holy they are",ok:0,msg:"That’s not it. Try again."},
        {t:"To get lots of prizes",ok:0,msg:"Not prizes. Try again."}
      ]
    },
    winMsg:"You matched them all! Body, mind, thinking, words and senses: all of us can serve Krishna and make our hearts pure.",
    badge:"🏅 All of Me Badge! You learned that we can use our body, mind, thinking, words and senses for Krishna, and it makes our hearts pure.",
    ages35:"Turn on Easy mode for three pairs. Touch that part of you as you match it.",
    ages68:"Play all six. Then plan one Krishna job for each part of you this week.",
    anchor:"Verse connection: kāyena manasā buddhyā kevalair indriyair api, and the purport’s ‘body, mind, intelligence, words, life, wealth’ dovetailed with Kṛṣṇa. The cards are pretend play."
  },
  sound:{
    title:"🔔 All-of-Me Sound Drill",
    intro:"Sometimes we want to keep parts of ourselves just for us. That’s a normal feeling. Sit with a trusted grown-up and offer your voice to Krishna.",
    steps:[["💭","Mind","Touch your head."],["🗣️","Words","Touch your mouth."],["🌬️","Breathe","One slow breath."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","All of me for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Touch your head. Say Hare Krishna softly.",
      "Round 2 of 3 · Touch your mouth, then breathe. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: All of me for Krishna!",
      "Three calls! Your mind and words just served Krishna. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: ātma-śuddhaye, for purification of the self."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"kāyena",claps:"kā · ye · na",means:"through the body"},
      {sa:"ātma-śuddhaye",claps:"āt · ma · śud · dha · ye",means:"for purifying the self"}
    ],
    tryIt:"Clap each word, one clap for each part. For kāyena, pat your arms and legs. For ātma-śuddhaye, wash your hands in pretend sparkling water."
  },
  home:{
    remember:"My body, mind, thinking and words: all of me for Krishna!",
    week:"Make an ‘All of Me’ chart this week with four rows: body, mind, thinking, words. Add a sticker each time someone uses one for Krishna.",
    ask:"Which part of you served Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 5.11, Kṛṣṇa says that the yogīs, abandoning attachment, act with body, mind, intelligence and even with the senses, only for the purpose of purification.",
      "In the purport, Śrīla Prabhupāda explains that actions done for Kṛṣṇa’s satisfaction, whether of body, mind, intelligence or senses, are purified and produce no material reactions; such conduct is sad-ācāra. Citing Rūpa Gosvāmī’s Bhakti-rasāmṛta-sindhu (1.2.187), he says one who serves Kṛṣṇa with body, mind, intelligence and words is liberated even in this world. Knowing that he and his body belong to Kṛṣṇa, and offering everything to Kṛṣṇa’s service, he is dovetailed with Kṛṣṇa, the perfect stage.",
      "For children we focus on offering each part of ourselves to Krishna in simple, everyday ways.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: kāyena manasā buddhyā kevalair indriyair api.",
      "Fix-It Conversation: saṅgaṁ tyaktvātma-śuddhaye.",
      "All of Me for Krishna: body, mind, intelligence, words and wealth dovetailed.",
      "Fearless Sound Drill: ātma-śuddhaye."
    ]
  }
});
