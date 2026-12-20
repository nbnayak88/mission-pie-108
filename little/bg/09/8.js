/* Little Explorers · BG 09.08 · Mahā-Viṣṇu Breathes Out Universes
   Source: https://vedabase.io/en/library/bg/9/8/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/9/8",{
  title:"Mahā-Viṣṇu Breathes Out Universes",
  source:"https://vedabase.io/en/library/bg/9/8/",
  who:"Krishna tells Arjuna that the whole universe is under Him. By His will it comes out again and again, and by His will it rests at the end.",
  teaches:"Śrīla Prabhupāda explains how it happens. Krishna’s first expansion, Mahā-Viṣṇu, lies in a great ocean and breathes out countless universes, like bubbles! Then He enters each universe, and as a third form He goes into every single atom and every heart. Living beings come out ready to carry on with their wishes, and Krishna arranges everything, yet He stays above it all.",
  eee:["🫧 Emotion · Wonder-filled and giggly, like blowing the biggest bubbles ever","🌊 Exaggeration · Mahā-Viṣṇu breathing out, whoooosh, and a gazillion universe-bubbles float out of His body, each one full of planets, stars and tiny ants!","🫧 Embodiment · Lie down or sit back, breathe out gently and pretend to watch bubble-universes float up: “Ooooh, so many!”"],
  prabhupada:"Śrīla Prabhupāda explains that this material world is the manifestation of the inferior energy of the Supreme Personality of Godhead. At the time of creation, the material energy is let loose as the mahat-tattva, into which the Lord as His first puruṣa incarnation, Mahā-Viṣṇu, enters. He lies within the Causal Ocean and breathes out innumerable universes, and into each universe the Lord again enters as Garbhodakaśāyī Viṣṇu. Each universe is thus created. He further manifests Himself as Kṣīrodakaśāyī Viṣṇu, and that Viṣṇu enters into everything, even into the minute atom. As for the living entities, they are impregnated into this material nature, and as a result of their past deeds they take different positions. Thus the activities of this material world begin. The activities of the different species of living beings begin from the very moment of creation; they appear together with the universe, according to the desires they had at the last annihilation. The word avaśam indicates that the living entities have nothing to do with this process; the states of their past lives are simply recreated, all by the will of the Supreme. The Lord creates according to the different inclinations of the living beings, yet He is unattached.",
  core:{
    title:"🫧 The Biggest Bubbles Ever",
    line:"Mahā-Viṣṇu breathes out universes like bubbles, all by Krishna’s will!",
    story:[
      "In a great, calm ocean lies Lord Mahā-Viṣṇu. He breathes out gently, whoooosh, and a gazillion bubbles float out of Him. Each bubble is a whole universe, full of planets, stars, trees and tiny ants!",
      "Krishna told Arjuna that the whole universe comes out again and again by His will. Śrīla Prabhupāda says Viṣṇu then enters each universe, and even goes into every tiny atom and every heart. Krishna arranges everything, and He always stays above it all."
    ],
    tryIt:"Sit back, breathe out gently and pretend to watch bubble-universes float up: “Ooooh, so many!”",
    eee:"Emotion: wonder-filled and giggly. Exaggeration: a gazillion universe-bubbles. Embodiment: the gentle breath and watching the bubbles float.",
    anchor:"Verse connection: prakṛtiṁ svām avaṣṭabhya visṛjāmi punaḥ punaḥ — entering My own nature, I create again and again — and the purport’s Mahā-Viṣṇu in the Causal Ocean."
  },
  fix:{
    title:"🫧 “My bubble popped!”",
    talk:[
      ["Child","My best bubble popped! It was so big!"],
      ["Grown-up","Bubbles are so pretty, aren’t they? Want to hear about the biggest bubbles ever?"],
      ["Child","Yes!"],
      ["Grown-up","Lord Mahā-Viṣṇu lies in a huge ocean and breathes out universes, like bubbles. Each one has planets and stars inside!"],
      ["Child","Do His bubbles pop too?"],
      ["Grown-up","After a very, very long time they rest back in Him, and then He breathes out new ones. All by Krishna’s will."],
      ["Child","Then I’ll blow more bubbles, like Mahā-Viṣṇu!"]
    ],
    tryIt:"Blow some real bubbles with a grown-up and say, “Universe bubbles from Mahā-Viṣṇu!”",
    anchor:"Verse connection: visṛjāmi punaḥ punaḥ — I create again and again. A popped bubble is our everyday example."
  },
  game:{
    type:"match",
    title:"🌊 The Three Viṣṇus",
    walk:"Blow bubbles outside with a grown-up. Point at one: “A universe!” Point inside it: “Garbhodakaśāyī Viṣṇu is in there!” Then point at your heart: “And Viṣṇu is here too!”",
    seated:"For each match, blow a soft pretend bubble.",
    play:"Match each part of Krishna’s universe story to what happens. Then answer a question.",
    board:"The Three Viṣṇus",
    leftTitle:"Who or what",
    rightTitle:"What happens",
    pairs:[
      {a:{emoji:"🌊",label:"Mahā-Viṣṇu in the great ocean"},b:{emoji:"🫧",label:"Breathes out countless universes"},msg:"Universe bubbles!"},
      {a:{emoji:"🪷",label:"Garbhodakaśāyī Viṣṇu"},b:{emoji:"🌌",label:"Enters each universe"},msg:"Inside every bubble!"},
      {a:{emoji:"💛",label:"Kṣīrodakaśāyī Viṣṇu"},b:{emoji:"⚛️",label:"Goes into every atom and heart"},msg:"Even the tiniest speck!"},
      {a:{emoji:"🐜",label:"Living beings"},b:{emoji:"🎒",label:"Come out with their old wishes"},msg:"Ready to carry on!"},
      {a:{emoji:"☁️",label:"Material energy"},b:{emoji:"🌫️",label:"Spreads out like a big cloud"},msg:"The mahat-tattva!"},
      {a:{emoji:"🪈",label:"Krishna"},b:{emoji:"😌",label:"Arranges everything, and stays above it all"},msg:"Never stuck in it!"}
    ],
    easy:[0,2,5],
    startMsg:"Tap someone on the left first.",
    pickMsg:"Now tap what {x} does.",
    wrongMsg:"Hmm, that doesn’t match {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"How do the universes come out, again and again?",
      options:[
        {t:"By Krishna’s will",ok:1,msg:"Yes! Visṛjāmi punaḥ punaḥ: I create again and again."},
        {t:"All by themselves, by accident",ok:0,msg:"Krishna arranges it all! Try again."},
        {t:"The ants decide",ok:0,msg:"Silly! Try again."}
      ]
    },
    winMsg:"You matched them all! Mahā-Viṣṇu breathes out universes, Viṣṇu enters each one and every atom, and it all happens by Krishna’s will.",
    badge:"🏅 Universe Bubbles Badge! You learned that Mahā-Viṣṇu breathes out countless universes, and Krishna’s will brings everything out again and again.",
    ages35:"Play the easy pairs first. A grown-up reads each card, and the child blows a soft pretend bubble for each match.",
    ages68:"Play all six pairs. Then draw Mahā-Viṣṇu lying in the ocean with bubble-universes floating up.",
    anchor:"Verse connection: bhūta-grāmam imaṁ kṛtsnam avaśaṁ prakṛter vaśāt — this whole collection of beings comes out, under nature’s sway."
  },
  sound:{
    title:"🔔 Bubble Universe Sound Drill",
    intro:"In every bubble-universe, devotees sing Krishna’s names. Sit with a trusted grown-up and chant three times.",
    steps:[["🫧","Bubble","Blow a soft pretend bubble."],["🌬️","Breathe","One slow, ordinary breath."],["🌌","Watch","Watch it float up."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Every universe is Krishna’s!"]],
    prompts:[
      "Round 1 of 3 · Blow a soft bubble. Say Hare Krishna softly.",
      "Round 2 of 3 · Watch it float. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Every universe is Krishna’s!",
      "Three bubbly calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: punaḥ punaḥ — again and again."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"punaḥ punaḥ",claps:"pu · naḥ · pu · naḥ",means:"again and again"},
      {sa:"prakṛti",claps:"pra · kṛ · ti",means:"nature, Krishna’s energy"}
    ],
    tryIt:"Clap each word. For punaḥ punaḥ, blow two pretend bubbles. For prakṛti, wave your hands like leaves and waves."
  },
  home:{
    remember:"Mahā-Viṣṇu breathes out universes like bubbles, all by Krishna’s will!",
    week:"This week, blow bubbles with a grown-up and say, “Universe bubbles from Mahā-Viṣṇu!”",
    ask:"What would you put inside your own bubble-universe for Krishna?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 9.8, Kṛṣṇa says: The whole cosmic order is under Me. Under My will it is automatically manifested again and again, and under My will it is annihilated at the end.",
      "In the purport, Śrīla Prabhupāda describes the mahat-tattva, Mahā-Viṣṇu breathing out universes from the Causal Ocean, Garbhodakaśāyī Viṣṇu entering each, and Kṣīrodakaśāyī Viṣṇu entering every atom. Living beings appear with the universe according to their past desires (avaśam), all by the Lord’s will, while He remains unattached. He states that species appear together at creation rather than by gradual evolution.",
      "For children we keep the wonder of universe-bubbles and the three Viṣṇus. Discussion of evolution is left for older learners.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: prakṛtiṁ svām avaṣṭabhya visṛjāmi punaḥ punaḥ.",
      "Fix-It Conversation: visṛjāmi punaḥ punaḥ.",
      "The Three Viṣṇus: bhūta-grāmam imaṁ kṛtsnam avaśaṁ prakṛter vaśāt.",
      "Fearless Sound Drill: punaḥ punaḥ."
    ]
  }
});
