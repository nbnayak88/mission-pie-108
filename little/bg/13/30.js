/* Little Explorers · BG 13.30 · The Body Machine and Me
   Source: https://vedabase.io/en/library/bg/13/30/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/13/30",{
  title:"The Body Machine and Me",
  source:"https://vedabase.io/en/library/bg/13/30/",
  who:"Krishna says that one who sees that all the body’s activities are carried out by material nature, and that the self is not the doer of them, really sees.",
  teaches:"Śrīla Prabhupāda explains that the body is like a machine, made by material nature under Krishna’s direction, and given to us to fit our wishes. The body gets hungry, sleepy and busy because of how it is built. The soul is different from all that body-busy-ness. When we see this, we stop clinging to the body’s ups and downs, and that is real seeing.",
  eee:["🤓 Emotion · Clever and calm, like figuring out how a toy works inside","⚙️ Exaggeration · Your body is like a super-machine with a million gears: a tummy gear that rumbles, a sleepy gear that yawns, a wiggly gear that can’t sit still, and you are the soul riding inside, not the gears!","🤖 Embodiment · Move like a little robot, then stop, put your hand on your heart and say, “The machine moves, but I am the soul!”"],
  prabhupada:"Śrīla Prabhupāda explains that this body is made by material nature under the direction of the Supersoul, and whatever activities go on in relation to the body are not done by the soul. Whatever one does, for happiness or distress, one is forced to do because of the bodily constitution. The self, however, is outside of these bodily activities. The body is given according to one’s past desires; it is like a machine designed by the Supreme Lord to fulfil desires. When one understands that he is aloof from the bodily activities, he becomes detached, and he is said to be actually seeing. The full purport is summarised in the parent note.",
  core:{
    title:"⚙️ The Super-Machine",
    line:"My body is a busy machine, but I am the soul inside!",
    story:[
      "Your body is like a super-machine with a million gears: a tummy gear that rumbles, a sleepy gear that yawns, a wiggly gear that can’t sit still, and you are the soul riding inside, not the gears!",
      "Krishna said the body’s activities are done by nature, and the self is not the doer of them. Śrīla Prabhupāda explains that the body is like a machine, and seeing that we are different from it is real seeing."
    ],
    tryIt:"Move like a little robot, then stop, put your hand on your heart and say, “The machine moves, but I am the soul!”",
    eee:"Emotion: clever and calm. Exaggeration: a million-gear super-machine. Embodiment: robot moves, then hand on heart.",
    anchor:"Verse connection: prakṛtyaiva ca karmāṇi kriyamāṇāni — activities are done by nature."
  },
  fix:{
    title:"🤔 “My tummy is the boss of me!”",
    talk:[
      ["Child","My tummy is rumbling, so I’m grumpy. My tummy is the boss of me!"],
      ["Grown-up","Rumbly tummies are real! Is your tummy the real you?"],
      ["Child","No… I’m the soul."],
      ["Grown-up","Krishna says the body machine does its own things, like getting hungry. You are different from it."],
      ["Child","So I can be patient even when my tummy rumbles?"],
      ["Grown-up","Yes! And we’ll get you a snack soon. Śrīla Prabhupāda says seeing this is real seeing."],
      ["Child","My tummy rumbles, but I’m the soul, and I can stay calm!"]
    ],
    tryIt:"Next time you’re hungry or sleepy, say, “My body machine is hungry, but I’m the soul,” and wait calmly for a moment.",
    anchor:"Verse connection: ātmānam akartāram — the self as not the doer. Letting the body’s feelings boss us is our everyday example."
  },
  game:{
    type:"match",
    title:"⚙️ Machine or Me? Matching",
    walk:"Watch a simple machine with a grown-up, like a fan or a washing machine. Talk about how it does its job by itself. Then say, “My body works like that, and I am the soul inside!”",
    seated:"For each match, move one robot arm, then touch your heart.",
    play:"Match each body feeling to what the soul can remember. Then answer a question.",
    board:"Machine or Me? Matching",
    leftTitle:"The body machine…",
    rightTitle:"…and I, the soul, remember",
    pairs:[
      {a:{emoji:"🍽️",label:"Gets hungry"},b:{emoji:"⏳",label:"I can wait calmly"},msg:"Calm soul!"},
      {a:{emoji:"😴",label:"Gets sleepy"},b:{emoji:"🙏",label:"I can say good night to Krishna"},msg:"Sweet dreams!"},
      {a:{emoji:"🤸",label:"Gets wiggly"},b:{emoji:"🎶",label:"I can dance for Krishna"},msg:"Wiggle for Krishna!"},
      {a:{emoji:"🤧",label:"Gets a sniffle"},b:{emoji:"🫶",label:"I am still me inside"},msg:"Still the soul!"},
      {a:{emoji:"📏",label:"Grows taller"},b:{emoji:"✨",label:"I stay the same soul"},msg:"Same soul!"},
      {a:{emoji:"⚙️",label:"Was made by nature"},b:{emoji:"💙",label:"Krishna arranged it for me"},msg:"Krishna’s design!"}
    ],
    easy:[0,1,4],
    startMsg:"Tap a card on the left first.",
    pickMsg:"Now tap the partner for {x}.",
    wrongMsg:"Hmm, that’s not the partner for {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"When your body gets sleepy, who are you really?",
      options:[
        {t:"The soul inside",ok:1,msg:"Yes! The body gets sleepy, but you are the soul."},
        {t:"A yawn",ok:0,msg:"Ha! A yawn is just the machine. Try again."},
        {t:"My pillow",ok:0,msg:"Silly! You’re not your pillow. Try again."}
      ]
    },
    badge:"🏅 Machine and Me Badge! You learned that the body is like a machine, and you are the soul inside.",
    ages35:"Play Easy mode with three pairs. A grown-up reads each card, and the child moves a robot arm, then touches their heart.",
    ages68:"Match all six. Then draw a friendly robot with a little glowing soul inside, and label the gears ‘hungry’, ‘sleepy’ and ‘wiggly’.",
    anchor:"Verse connection: yaḥ paśyati tathātmānam — one who sees the self in this way."
  },
  sound:{
    title:"🔔 Calm Soul Sound Drill",
    intro:"Whatever the body machine is doing, the soul can chant Krishna’s names. Sit with a trusted grown-up and chant three times.",
    steps:[["🤖","Robot","Do one robot move."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Soul","Hand on your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I am the soul inside!"]],
    prompts:[
      "Round 1 of 3 · Robot move. Say Hare Krishna softly.",
      "Round 2 of 3 · Hand on heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: I am the soul inside!",
      "Three calm calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: ātmānam — the self."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"karma",claps:"kar · ma",means:"activity, action"},
      {sa:"akartā",claps:"a · kar · tā",means:"not the doer"}
    ],
    tryIt:"Clap each word. For karma, move your arms busily. For akartā, stop and fold your hands calmly."
  },
  home:{
    remember:"My body is a busy machine, but I am the soul inside!",
    week:"This week, when your body feels hungry, sleepy or wiggly, say, “Busy machine, calm soul!”",
    ask:"What did your body machine do today, and how did you, the soul, stay calm?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 13.30, Kṛṣṇa says: One who can see that all activities are performed by the body, which is created of material nature, and sees that the self does nothing, actually sees.",
      "In the purport, Śrīla Prabhupāda explains that the body is made by material nature under the direction of the Supersoul; that bodily activities are not the soul’s own doing; that one acts according to the bodily constitution; that the body is given according to past desires and is like a machine designed by the Lord; and that understanding one’s aloofness from bodily activities brings detachment and real vision.",
      "With children we use this to help them notice body feelings (hunger, tiredness, restlessness) calmly, while still caring kindly for the body. It is not a lesson about avoiding responsibility for choices.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: prakṛtyaiva ca karmāṇi kriyamāṇāni.",
      "Fix-It Conversation: ātmānam akartāram.",
      "Machine or Me? Matching: yaḥ paśyati tathātmānam.",
      "Fearless Sound Drill: ātmānam."
    ]
  }
});
