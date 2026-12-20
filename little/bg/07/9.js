/* Little Explorers · BG 07.09 · The Lovely Smell of the Earth
   Source: https://vedabase.io/en/library/bg/7/9/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/7/9",{
  title:"The Lovely Smell of the Earth",
  source:"https://vedabase.io/en/library/bg/7/9/",
  who:"Krishna tells Arjuna: “I am the original fragrance of the earth, the heat in fire, the life in all living beings, and the strong effort of those who practise self-discipline.”",
  teaches:"Śrīla Prabhupāda explains that everything has its own fresh, original smell and taste, and that original fragrance is Krishna. Fire’s heat is Krishna too: it cooks our food, and even our tummy uses a kind of fire to digest it. Earth, water, fire, air and every active power come from Krishna. Even how long we live is in Krishna’s hands. Kṛṣṇa consciousness is everywhere in life.",
  eee:["🌧️ Emotion · Happy and fresh, like breathing in the smell of the earth after rain","👃 Exaggeration · A kid sniffing EVERYTHING like a happy puppy: the soil, the roses, the bread, Grandpa’s socks (eww!), “Krishna? Krishna? Ah, Krishna’s in the rain-smell!”","🌍 Embodiment · Kneel down, smell a handful of earth or a flower, and say, “Mmm, that fresh smell is Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that puṇya means that which is not decomposed; puṇya is original. Everything in the material world has a certain flavour or fragrance, as the flavour and fragrance in a flower, or in the earth, in water, in fire, in air, etc. The uncontaminated flavour, the original flavour, which permeates everything, is Kṛṣṇa. Similarly, everything has a particular original taste, and this taste can be changed by the mixture of chemicals. Vibhāvasu means fire. Without fire we cannot run factories, we cannot cook, etc., and that fire is Kṛṣṇa. The heat in the fire is Kṛṣṇa. According to Vedic medicine, indigestion is due to a low temperature in the belly, so even for digestion fire is needed. In Kṛṣṇa consciousness we become aware that earth, water, fire, air and every active principle, all chemicals and all material elements are due to Kṛṣṇa. The duration of man’s life is also due to Kṛṣṇa. Therefore by the grace of Kṛṣṇa, man can prolong his life or diminish it. So Kṛṣṇa consciousness is active in every sphere.",
  core:{
    title:"👃 Sniff, sniff, Krishna!",
    line:"The fresh smell of the earth, the warmth of fire, the life in every creature: that’s Krishna!",
    story:[
      "A kid goes sniffing everything like a happy puppy: the soil, the roses, the fresh bread, Grandpa’s socks (eww, not those!). Then it rains, and the whole garden smells fresh and earthy. “Ahh! What is that lovely smell?”",
      "Krishna told Arjuna, “I am the original fragrance of the earth, the heat in fire, and the life in all living beings.” Śrīla Prabhupāda says Krishna is active in every part of our life, even in the smell of rain on the earth!"
    ],
    tryIt:"Kneel down, smell a handful of earth or a flower, and say, “Mmm, that fresh smell is Krishna!”",
    eee:"Emotion: happy and fresh. Exaggeration: the puppy-sniffer and Grandpa’s socks. Embodiment: smelling the earth.",
    anchor:"Verse connection: puṇyo gandhaḥ pṛthivyāṁ ca tejaś cāsmi vibhāvasau — I am the original fragrance of the earth and the heat in fire — and jīvanaṁ sarva-bhūteṣu, the life in all beings."
  },
  fix:{
    title:"🍲 “Why do we offer food before eating?”",
    talk:[
      ["Child","Why do we offer the food to Krishna before we eat it?"],
      ["Grown-up","Who made the fire that cooked it?"],
      ["Child","Um… Krishna? He’s the heat in fire!"],
      ["Grown-up","Yes! And the rice grew from Krishna’s earth, with Krishna’s water and sunshine."],
      ["Child","So the whole meal is already Krishna’s!"],
      ["Grown-up","Exactly. Offering it is our way of saying thank You."],
      ["Child","Thank You, Krishna, for the fire, the earth and the yummy food!"]
    ],
    tryIt:"Before your next meal, name three of Krishna’s gifts that helped make it: earth, water, fire or sun.",
    anchor:"Verse connection: tejaś cāsmi vibhāvasau — I am the heat in fire. Mealtime is our everyday example."
  },
  game:{
    type:"match",
    title:"🌍 Where Is Krishna?",
    walk:"Walk with a grown-up after rain if you can, and smell the earth. Feel the warm sun. Watch a bird or an ant. At each one say, “Krishna is here!”",
    seated:"For each match, act it out: sniff the earth, warm your hands near a pretend fire, wiggle like a living creature.",
    play:"Match each thing to how Krishna is in it. Then answer a question.",
    board:"Where Is Krishna?",
    leftTitle:"In this…",
    rightTitle:"…Krishna is",
    pairs:[
      {a:{emoji:"🌍",label:"The earth"},b:{emoji:"🌧️",label:"Its fresh, original smell"},msg:"Krishna is the fragrance of the earth!"},
      {a:{emoji:"🔥",label:"A fire (grown-ups light it)"},b:{emoji:"♨️",label:"Its heat"},msg:"Krishna is the heat in fire!"},
      {a:{emoji:"🐦",label:"A singing bird"},b:{emoji:"💓",label:"Its life"},msg:"Krishna is the life of all that lives!"},
      {a:{emoji:"💧",label:"Water"},b:{emoji:"😋",label:"Its taste"},msg:"Krishna is the taste of water!"},
      {a:{emoji:"☀️",label:"The sun"},b:{emoji:"✨",label:"Its light"},msg:"Krishna is the light of the sun!"},
      {a:{emoji:"🧘",label:"Someone trying hard for Krishna"},b:{emoji:"💪",label:"Their steady effort"},msg:"Krishna is the strength in their effort!"}
    ],
    easy:[0,1,2],
    startMsg:"Tap a thing on the left first.",
    pickMsg:"Now tap how Krishna is in {x}.",
    wrongMsg:"Hmm, that doesn’t match {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Where is Krishna active?",
      options:[
        {t:"In every part of life",ok:1,msg:"Yes! Kṛṣṇa consciousness is active everywhere."},
        {t:"Only in the temple",ok:0,msg:"He’s in the temple and everywhere else too! Try again."},
        {t:"Nowhere at all",ok:0,msg:"Sniff the earth: He’s there! Try again."}
      ]
    },
    winMsg:"You matched them all! The smell of the earth, the heat of fire, the life in every creature: Krishna is everywhere.",
    badge:"🏅 Earth Fragrance Badge! You learned that Krishna is the fresh smell of the earth, the heat in fire and the life in all living beings.",
    ages35:"Play the easy pairs first. A grown-up reads each card, and the child sniffs, warms or wiggles for each match.",
    ages68:"Play all six pairs. Then go on a “sniff walk” and find three different fresh smells from Krishna.",
    anchor:"Verse connection: jīvanaṁ sarva-bhūteṣu tapaś cāsmi tapasviṣu — the life in all beings, the effort of the disciplined."
  },
  sound:{
    title:"🔔 Earth Fragrance Sound Drill",
    intro:"Sit on Krishna’s earth with a trusted grown-up. Notice its smell, then sing His names.",
    steps:[["🌍","Earth","Sit on the ground or a cushion."],["🌬️","Breathe","One slow, ordinary breath."],["👃","Smell","Notice a fresh smell around you."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is everywhere!"]],
    prompts:[
      "Round 1 of 3 · Sit on Krishna’s earth. Say Hare Krishna softly.",
      "Round 2 of 3 · Notice a fresh smell. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is everywhere!",
      "Three fresh calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: jīvanam, life."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"gandhaḥ",claps:"gan · dhaḥ",means:"fragrance, smell"},
      {sa:"jīvanam",claps:"jī · va · nam",means:"life"}
    ],
    tryIt:"Clap each word. For gandhaḥ, take a big happy sniff. For jīvanam, wiggle all over: alive!"
  },
  home:{
    remember:"The fresh smell of the earth, the warmth of fire, the life in every creature: that’s Krishna!",
    week:"After it rains this week, go outside with a grown-up, smell the earth, and say, “That’s Krishna!”",
    ask:"What fresh smell did you notice today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 7.9, Kṛṣṇa says: I am the original fragrance of the earth, and I am the heat in fire. I am the life of all that lives, and I am the penances of all ascetics.",
      "In the purport, Śrīla Prabhupāda explains puṇya as original, undecomposed: the original fragrance and taste in everything is Kṛṣṇa. The heat in fire, used for factories, cooking and even digestion, is Kṛṣṇa. All elements and active principles come from Him, and the duration of life is by His grace. Kṛṣṇa consciousness is active in every sphere.",
      "For children we use smelling the earth and gratitude for food. Children never handle real fire; grown-ups do.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: puṇyo gandhaḥ pṛthivyāṁ ca tejaś cāsmi vibhāvasau.",
      "Fix-It Conversation: tejaś cāsmi vibhāvasau.",
      "Where Is Krishna?: jīvanaṁ sarva-bhūteṣu tapaś cāsmi tapasviṣu.",
      "Fearless Sound Drill: jīvanam."
    ]
  }
});
