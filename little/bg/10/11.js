/* Little Explorers · BG 10.11 · Krishna’s Lamp in My Heart
   Source: https://vedabase.io/en/library/bg/10/11/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/10/11",{
  title:"Krishna’s Lamp in My Heart",
  source:"https://vedabase.io/en/library/bg/10/11/",
  who:"Krishna tells Arjuna: “Out of special kindness, I live in their hearts, and with the shining lamp of knowledge I chase away the darkness of not knowing.”",
  teaches:"Śrīla Prabhupāda explains that some people thought devotees were just emotional, but Krishna Himself teaches a sincere devotee from inside the heart, even one who never went to school. Krishna in the heart is like the sun rising: the darkness is gone at once. Chanting cleans the dust from our hearts, and Krishna looks after His devotees.",
  eee:["😌 Emotion · Safe and cosy, like when someone switches on the night-light","🪔 Exaggeration · A room so dark you can’t see your own nose, bumping into a hundred toys, ouch, ouch! Then Krishna lights one tiny lamp in your heart and whoosh, the whole room glows like a sunny morning!","🪔 Embodiment · Cup your hands like a little lamp at your heart, then open them slowly like light spreading: “Krishna’s light!”"],
  prabhupada:"Śrīla Prabhupāda explains that when Lord Caitanya was in Benares promulgating the chanting of Hare Kṛṣṇa, thousands of people were following Him. Prakāśānanda Sarasvatī, a very influential and learned scholar of Benares at that time, called Lord Caitanya a sentimentalist. Sometimes philosophers criticize devotees because they think that most devotees are in the darkness of ignorance and are philosophically naive. But there have been many very learned scholars who have put forward the philosophy of devotion. And even if a devotee does not take advantage of their literature or of his spiritual master, if he is sincere in his devotional service he is helped by Kṛṣṇa Himself within his heart. So the sincere devotee engaged in Kṛṣṇa consciousness cannot be without knowledge. The Absolute Truth cannot be understood by mental speculation, even after millions of years. He is pleased only by devotional service, and He reveals Himself to the pure devotee. When Kṛṣṇa is in the heart, it is like the sun rising: the darkness of ignorance is at once dispelled. Through many births the heart gathers the dust of materialism, but by chanting Hare Kṛṣṇa and engaging in devotional service, that dust is cleared and one is raised to pure knowledge. A pure devotee need not worry about material necessities, because the Lord provides for His devotee. The whole Bhagavad-gītā teaches us to surrender to the Supreme Lord.",
  core:{
    title:"🪔 One Tiny Lamp",
    line:"Krishna lights a lamp in my heart, and the darkness goes away!",
    story:[
      "A room so dark you can’t see your own nose, bumping into a hundred toys, ouch, ouch! Then Krishna lights one tiny lamp in your heart and whoosh, the whole room glows like a sunny morning!",
      "Krishna told Arjuna that He lives in the hearts of His devotees and chases away the darkness of not knowing with the lamp of knowledge. Śrīla Prabhupāda says it’s like the sun rising, and chanting cleans the dust from our hearts so the light can shine."
    ],
    tryIt:"Cup your hands like a little lamp at your heart, then open them slowly like light spreading: “Krishna’s light!”",
    eee:"Emotion: safe and cosy. Exaggeration: a pitch-dark room full of toys to bump into. Embodiment: the heart-lamp opening.",
    anchor:"Verse connection: nāśayāmy ātma-bhāva-stho jñāna-dīpena bhāsvatā — from within the heart I destroy the darkness with the shining lamp of knowledge."
  },
  fix:{
    title:"🌑 “I’m scared of the dark.”",
    talk:[
      ["Child","I don’t like the dark at bedtime. It feels scary."],
      ["Grown-up","Lots of people feel that way. I’ll stay close."],
      ["Child","Is Krishna in the dark too?"],
      ["Grown-up","Krishna says He lives in your heart and lights a shining lamp there. Your heart-lamp never goes out."],
      ["Child","Even when the light switch is off?"],
      ["Grown-up","Even then. And we can leave the night-light on and chant together."],
      ["Child","Hare Krishna. My heart-lamp is shining!"]
    ],
    tryIt:"At bedtime, with a grown-up nearby, cup your hands at your heart and say, “Krishna’s light is here.”",
    anchor:"Verse connection: jñāna-dīpena bhāsvatā — with the shining lamp of knowledge. Feeling scared of the dark is our everyday example."
  },
  game:{
    type:"match",
    title:"🪔 Darkness Meets Light",
    walk:"With a grown-up, sit in a dim room, then switch on a lamp. Watch the dark disappear at once: “Like Krishna’s light in my heart!”",
    seated:"For each match, open your cupped hands like light spreading.",
    play:"Match each dark thing to the light that chases it away. Then answer a question.",
    board:"Darkness Meets Light",
    leftTitle:"A dark thing",
    rightTitle:"The light that helps",
    pairs:[
      {a:{emoji:"🌑",label:"A dark room"},b:{emoji:"🪔",label:"A shining lamp"},msg:"Light, and the dark is gone!"},
      {a:{emoji:"🌃",label:"The night sky"},b:{emoji:"🌅",label:"The sun rising"},msg:"Krishna in the heart is like the sunrise!"},
      {a:{emoji:"🪞",label:"A dusty mirror"},b:{emoji:"📿",label:"Chanting that cleans it"},msg:"Chanting wipes the dust away!"},
      {a:{emoji:"❓",label:"Not knowing who I am"},b:{emoji:"✨",label:"Learning I am Krishna’s soul"},msg:"The lamp of knowledge!"},
      {a:{emoji:"🧩",label:"A puzzle I can’t solve"},b:{emoji:"💖",label:"Krishna helping from my heart"},msg:"He teaches from inside!"},
      {a:{emoji:"😨",label:"A scary feeling"},b:{emoji:"🤗",label:"Chanting with a grown-up"},msg:"Safe and bright together!"}
    ],
    easy:[0,1,5],
    startMsg:"Tap a dark thing on the left first.",
    pickMsg:"Now tap the light that helps {x}.",
    wrongMsg:"Hmm, that doesn’t help {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Where does Krishna light His lamp of knowledge?",
      options:[
        {t:"Inside the heart",ok:1,msg:"Yes! He lives in the heart and lights it up."},
        {t:"Only in a big school",ok:0,msg:"He teaches from the heart, even without school! Try again."},
        {t:"Nowhere",ok:0,msg:"Krishna’s lamp is always shining! Try again."}
      ]
    },
    winMsg:"You matched them all! Krishna lives in the heart and chases away darkness with His shining lamp of knowledge.",
    badge:"🏅 Heart-Lamp Badge! You learned that Krishna lights a lamp of knowledge in the heart of His devotee.",
    ages35:"Play the easy pairs first. A grown-up reads each card and the child opens a heart-lamp for each match.",
    ages68:"Play all six pairs. Then draw your heart with a little lamp inside, glowing bright.",
    anchor:"Verse connection: ajñāna-jaṁ tamaḥ — the darkness born of not knowing."
  },
  sound:{
    title:"🔔 Heart-Lamp Sound Drill",
    intro:"Chanting cleans the dust so Krishna’s lamp shines bright. Sit with a trusted grown-up and chant three times. Feeling scared of the dark? Chant!",
    steps:[["🪔","Lamp","Cup your hands at your heart."],["🌬️","Breathe","One slow, ordinary breath."],["✨","Shine","Open your hands slowly."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna’s light is here!"]],
    prompts:[
      "Round 1 of 3 · Make your heart-lamp. Say Hare Krishna softly.",
      "Round 2 of 3 · Let it shine. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna’s light is here!",
      "Three shining calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: bhāsvatā — shining."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"dīpa",claps:"dī · pa",means:"a lamp"},
      {sa:"anukampā",claps:"a · nu · kam · pā",means:"special kindness"}
    ],
    tryIt:"Clap each word. For dīpa, cup your hands like a lamp. For anukampā, give yourself a gentle hug."
  },
  home:{
    remember:"Krishna lights a lamp in my heart, and the darkness goes away!",
    week:"This week, when you switch on a light, say, “Krishna’s lamp is in my heart!”",
    ask:"What did Krishna help you understand today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 10.11, Kṛṣṇa says: To show them special mercy, I, dwelling in their hearts, destroy with the shining lamp of knowledge the darkness born of ignorance.",
      "In the purport, Śrīla Prabhupāda recalls Prakāśānanda Sarasvatī calling Lord Caitanya a sentimentalist, and answers that sincere devotees are taught by Kṛṣṇa from within, since speculation cannot reach Him. Kṛṣṇa in the heart is like the sun dispelling darkness; chanting clears the dust of many lives; and the Lord provides for His devotees’ needs.",
      "This is the fourth of the four central verses. For children we use the heart-lamp, which can also comfort a child who is scared of the dark. Keep a real night-light on if it helps.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: nāśayāmy ātma-bhāva-stho jñāna-dīpena bhāsvatā.",
      "Fix-It Conversation: jñāna-dīpena bhāsvatā.",
      "Darkness Meets Light: ajñāna-jaṁ tamaḥ.",
      "Fearless Sound Drill: bhāsvatā."
    ]
  }
});
