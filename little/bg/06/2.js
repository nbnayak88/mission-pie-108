/* Little Explorers · BG 06.02 · Two Names, One Treasure
   Source: https://vedabase.io/en/library/bg/6/2/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/6/2",{
  title:"Two Names, One Treasure",
  source:"https://vedabase.io/en/library/bg/6/2/",
  who:"Krishna tells Arjuna, the son of Pāṇḍu, that what people call renunciation is the same as yoga, linking ourselves with the Supreme. No one becomes a yogī while still holding on to ‘just for me’ wishes.",
  teaches:"Śrīla Prabhupāda explains that real renunciation means knowing who we really are, Krishna’s servant, and acting that way. When we forget, we get stuck; when we’re in Kṛṣṇa consciousness, we’re in our natural state. A devotee uses all the senses in Krishna’s service, so he is a renouncer and a yogī at the same time. Since nobody can do nothing, the trick is to switch from ‘for me’ to ‘for Krishna.’",
  eee:["💎 Emotion · Delighted surprise: two names for the same treasure!","🔐 Exaggeration · A child who wants to be a yogī but keeps a secret ‘just for me’ box stuffed with sweets under the bed, and keeps checking it during meditation!","🔄 Embodiment · Hug something to your chest (“for me!”), then turn and hold it out to Krishna (“for You!”)"],
  prabhupada:"Śrīla Prabhupāda explains that real sannyāsa-yoga or bhakti means that one should know his constitutional position as the living entity, and act accordingly. The living entity has no separate independent identity. He is the marginal energy of the Supreme. When he is entrapped by material energy, he is conditioned, and when he is Kṛṣṇa conscious, or aware of the spiritual energy, then he is in his real and natural state of life. Therefore, when one is in complete knowledge, one ceases all material sense gratification, or renounces all kinds of sense gratificatory activities. This is practised by the yogīs, who restrain the senses from material attachment. But a person in Kṛṣṇa consciousness has no opportunity to engage his senses in anything which is not for the purpose of Kṛṣṇa. Therefore, a Kṛṣṇa conscious person is simultaneously a sannyāsī and a yogī. The purpose of knowledge and of restraining the senses, as prescribed in the jñāna and yoga processes, is automatically served in Kṛṣṇa consciousness. If one is unable to give up the activities of his selfish nature, then jñāna and yoga are of no avail. The real aim is for a living entity to give up all selfish satisfaction and to be prepared to satisfy the Supreme. A Kṛṣṇa conscious person has no desire for any kind of selfish enjoyment. He is always engaged for the enjoyment of the Supreme. One who has no information of the Supreme must therefore be engaged in self-satisfaction, because no one can stand on the platform of inactivity. All purposes are perfectly served by the practice of Kṛṣṇa consciousness.",
  core:{
    title:"🔐 The secret ‘just for me’ box",
    line:"Giving up ‘just for me’ and linking with Krishna: two names, one treasure!",
    story:[
      "A girl wants to be a great yogī. She sits very still… but under her bed is a secret ‘just for me’ box stuffed with sweets, and she keeps peeking at it! Her granny smiles. “A yogī’s heart is for Krishna. Shall we share those sweets as prasādam?”",
      "Krishna told Arjuna that giving things up and linking with Him are really the same treasure with two names. Śrīla Prabhupāda says nobody can do nothing, so the secret is to turn ‘for me’ into ‘for Krishna.’ Then we’re a renouncer and a yogī at the same time!"
    ],
    tryIt:"Hug a toy tight: “For me!” Now turn and hold it out to Krishna’s picture: “For You!” Feel how much lighter that is?",
    eee:"Emotion: delighted surprise. Exaggeration: peeking at the secret sweets box during meditation. Embodiment: turning ‘for me’ into ‘for You.’",
    anchor:"Verse connection: yaṁ sannyāsam iti prāhur yogaṁ taṁ viddhi — what is called renunciation, know it to be yoga — na hy asannyasta-saṅkalpo yogī bhavati — no one is a yogī without giving up selfish desire."
  },
  fix:{
    title:"🧘 “I’ll meditate, but my new game is just for me.”",
    talk:[
      ["Child","I’ll sit and meditate like a yogī, but my new game is just for me. Nobody else can play."],
      ["Grown-up","Hmm. What does Krishna say a yogī gives up?"],
      ["Child","The ‘just for me’ feeling?"],
      ["Grown-up","Yes. He told Arjuna that you can’t be a real yogī while holding on to ‘just for me.’"],
      ["Child","So I could share my game, and do it all for Krishna?"],
      ["Grown-up","Exactly! That’s real yoga."],
      ["Child","Okay, my brother can play too. For Krishna!"]
    ],
    tryIt:"Find one ‘just for me’ thing today and turn it into ‘for Krishna’ by sharing or offering it.",
    anchor:"Verse connection: asannyasta-saṅkalpaḥ — not having given up the desire for self-satisfaction. The game talk is our everyday example."
  },
  game:{
    type:"sort",
    title:"🔄 For Me or For Krishna?",
    walk:"Walk with a grown-up and notice your wants as you go. For each one, ask: “For me, or for Krishna?” Turn as many as you can into ‘for Krishna.’",
    seated:"Hug yourself for ‘for me’ and hold your hands out for ‘for Krishna’ as your grown-up reads each card.",
    play:"Sort each thought into ‘Just for me’ or ‘For Krishna.’ Real yogīs choose ‘for Krishna’!",
    board:"For Me or For Krishna?",
    startMsg:"Read the thought, then tap its basket.",
    wrongMsg:"Hmm, think again. Who is that really for?",
    winMsg:"All sorted! Turning ‘for me’ into ‘for Krishna’ is real renunciation and real yoga.",
    easy:4,
    baskets:[{id:"me",emoji:"🔐",label:"Just for me"},{id:"k",emoji:"🙏",label:"For Krishna"}],
    cards:[
      {t:"🎨 Drawing a picture for Krishna’s altar",to:"k",msg:"For Krishna! A yogī’s gift."},
      {t:"🍬 Hiding sweets so nobody else gets any",to:"me",msg:"Just for me. Let’s share as prasādam!"},
      {t:"🎶 Singing so Krishna is happy",to:"k",msg:"For Krishna! Sweet."},
      {t:"📢 Singing only so everyone claps for me",to:"me",msg:"Just for me. Let’s sing for Krishna instead!"},
      {t:"🧸 Sharing my toys with my cousin",to:"k",msg:"For Krishna’s family! Lovely."},
      {t:"🚫 “Nobody can touch my things, EVER!”",to:"me",msg:"Just for me. Everything is Krishna’s."},
      {t:"🌸 Picking flowers to offer",to:"k",msg:"For Krishna! Beautiful."},
      {t:"🧘 Pretending to meditate to skip helping",to:"me",msg:"Just for me. A real yogī helps!"}
    ],
    badge:"🏅 For-Krishna Badge! You learned that real renunciation and real yoga are the same: turning ‘for me’ into ‘for Krishna.’",
    ages35:"Turn on Easy mode for four thoughts. Hug yourself for ‘just for me’ and hold out your hands for ‘for Krishna.’",
    ages68:"Sort all eight. Then think of one ‘just for me’ thing you can turn into ‘for Krishna’ this week.",
    anchor:"Verse connection: yaṁ sannyāsam iti prāhur yogaṁ taṁ viddhi pāṇḍava. The cards are pretend play."
  },
  sound:{
    title:"🔔 For-Krishna Sound Drill",
    intro:"Wanting things just for ourselves is a normal feeling. Sit with a trusted grown-up and turn it into ‘for Krishna’ with His names.",
    steps:[["🤗","Hug","Hug yourself: for me."],["🌬️","Breathe","One slow breath."],["🤲","Offer","Hold out your hands: for Krishna."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","All for You, Krishna!"]],
    prompts:[
      "Round 1 of 3 · Hug yourself. Say Hare Krishna softly.",
      "Round 2 of 3 · Breathe, then hold out your hands. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: All for You, Krishna!",
      "Three calls! Your song was for Krishna. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: yogam, linking with the Supreme."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sannyāsam",claps:"san · nyā · sam",means:"renunciation, giving up"},
      {sa:"saṅkalpaḥ",claps:"saṅ · kal · paḥ",means:"desire for self-satisfaction"}
    ],
    tryIt:"Clap each word. For sannyāsam, open your hands and let go. For saṅkalpaḥ, hug yourself tight, then let go with a smile."
  },
  home:{
    remember:"Giving up ‘just for me’ and linking with Krishna: two names, one treasure!",
    week:"Each day this week, everyone in the family turns one ‘just for me’ thing into ‘for Krishna’ and tells the others at dinner.",
    ask:"What did you turn from ‘for me’ into ‘for Krishna’ today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 6.2, Kṛṣṇa says that what is called renunciation is the same as yoga, or linking oneself with the Supreme, O son of Pāṇḍu, for one can never become a yogī unless he renounces the desire for sense gratification.",
      "In the purport, Śrīla Prabhupāda explains that real sannyāsa-yoga or bhakti is knowing one’s constitutional position as the Lord’s marginal energy and acting accordingly. A Kṛṣṇa conscious person engages all senses in Kṛṣṇa’s service and so is simultaneously sannyāsī and yogī; the aims of jñāna and yoga are automatically served. Since no one can be inactive, one either serves self-satisfaction or the Supreme.",
      "For children we turn the idea into a simple, daily choice: ‘for me’ or ‘for Krishna.’",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yaṁ sannyāsam iti prāhur yogaṁ taṁ viddhi pāṇḍava.",
      "Fix-It Conversation: asannyasta-saṅkalpaḥ.",
      "For Me or For Krishna?: simultaneously sannyāsī and yogī.",
      "Fearless Sound Drill: yogam, linking with Krishna."
    ]
  }
});
