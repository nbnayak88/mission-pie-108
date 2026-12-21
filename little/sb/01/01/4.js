/* Little Explorers · SB 01.01.04 · The Forest of Kind Sages
   Source: https://vedabase.io/en/library/sb/1/1/4/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("sb/1/1/4",{
  title:"The Forest of Kind Sages",
  source:"https://vedabase.io/en/library/sb/1/1/4/",
  who:"Now the story of the Bhāgavatam begins. We meet a group of wise sages, led by Śaunaka Ṛṣi, in a holy forest called Naimiṣāraṇya.",
  teaches:"The sages gathered in a holy forest to do a very, very long sacrifice to please Krishna and His devotees. They did it to help everyone. When we do things for Krishna, it’s like watering the root of a tree: every leaf gets happy.",
  eee:["🥰 Emotion · Kindness: the sages want everyone to be happy","⏳ Exaggeration · A sacrifice that lasts a thousand years: longer than a thousand birthdays!","💧 Embodiment · Kneel down and pour pretend water at the root of a tree"],
  prabhupada:"Śrīla Prabhupāda explains that Naimiṣāraṇya is a very special, holy forest, dear to Lord Viṣṇu. The sages there, led by Śaunaka, began a great sacrifice to please the Lord and His devotees. They cared about everyone, like true friends, and they were happy to work hard so that the whole world would be peaceful. He gives a beautiful picture: the Lord is like the root of a big tree, and all living beings are like its branches and leaves. When you water the root, every leaf is fed. So when we do things for Krishna, everyone is helped. In our time, the easiest way to water the root is to sing Krishna’s names together.",
  core:{
    title:"🌳 Water the Root",
    line:"When I do things for Krishna, everyone gets happy, like watering a tree’s root.",
    story:[
      "Deep in a green, holy forest called Naimiṣāraṇya, many wise sages sat together. Their leader was Śaunaka Ṛṣi. They lit a sacred fire and began a sacrifice to please Krishna. And how long did it last? A thousand years! Longer than a thousand birthdays!",
      "Why did they work so hard? Because they wanted everyone to be happy. Śrīla Prabhupāda says Krishna is like the root of a giant tree, and we are all its leaves. If you water each leaf, the tree stays thirsty. But if you water the root, every single leaf drinks! The sages watered the root by pleasing Krishna."
    ],
    tryIt:"Be a big tree: stand tall with your arms as branches and wiggle your fingers like leaves. Then kneel and pour pretend water at your feet, the roots. Wiggle all your leaves: “Thank you! Everyone is happy!”",
    eee:"Emotion: kindness toward everyone. Exaggeration: a thousand-year sacrifice. Embodiment: being the tree, then watering its root.",
    anchor:"Verse connection: naimiṣe … ṛṣayaḥ śaunakādayaḥ satraṁ … sahasra-samam — the sages led by Śaunaka held a thousand-year sacrifice at Naimiṣāraṇya. The purport gives the root-of-the-tree picture."
  },
  fix:{
    title:"🪴 “My plant is drooping!”",
    talk:[
      ["Child","My plant is all droopy! I sprayed water on every leaf, but it’s still sad."],
      ["Grown-up","Let’s feel the soil. Is it wet or dry?"],
      ["Child","Dry! Like sand."],
      ["Grown-up","The leaves can’t drink by themselves. Let’s pour the water into the soil, right at the root."],
      ["Child","…Look! The next morning it’s standing up straight!"],
      ["Grown-up","The root drank, and the whole plant felt better. Śrīla Prabhupāda says Krishna is like the root of everything. When we do something for Krishna, it reaches everyone."]
    ],
    tryIt:"Next time you water a plant, pour it at the root and say, “For Krishna, and for every leaf!”",
    anchor:"Verse connection: svargāya lokāya — the sacrifice was for the Lord and His devotees; the purport says watering the root of a tree nourishes every branch and leaf. The droopy plant is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔭 Peek Into the Holy Forest",
    walk:"Go to a garden, a park or a window with a grown-up. Find one tree and look at its trunk going down into the ground. Say, “That’s where the root drinks!”",
    seated:"Make telescope hands and look around the room for something green.",
    play:"First water the big tree’s root. Then clear the fog in the forest of Naimiṣāraṇya to find four special things, and choose the true sentence for each one.",
    board:"My Forest Report",
    fieldLabel:"The holy forest of Naimiṣāraṇya",
    unlock:{btn:"💧 Water the big tree’s root",hint:"The sages teach: care for the root first! Tap the button to water the root.",msg:"You watered the root, and the whole forest woke up fresh and green! Now tap the foggy spots."},
    memOnMsg:"Memory mode on: after you tell about each thing, find it again from memory.",tellHint:"Which sentence is true?",allDone:"All told!",countWord:"told",
    tellAsk:"Śaunaka Ṛṣi asks: “What did you see in our forest?”",
    toldMsg:"True words! Keep looking for more.",
    winMsg:"You watered the root, explored the holy forest and told only what was true!",
    memStart:"You told everything! Memory mode: the fog is back. Can you find each thing again?",
    memAsk:"Śaunaka asks: “Where was the {x}?” Tap the spot.",
    badge:"🏅 Holy Forest Badge! You watered the root and found the kind sages of Naimiṣāraṇya.",
    tiles:[
      {emoji:"🦌",name:"A deer",msg:"A gentle deer. Keep looking!"},
      {emoji:"🧘",name:"Sages",target:true,found:"You found the sages! Now tell what you saw.",tell:{right:"I see wise sages sitting together, praying for everyone.",silly:"I see sages playing football in the trees.",sillyMsg:"Hee hee! The sages were sitting together for Krishna. Choose what you really saw."}},
      {emoji:"🌿",name:"Ferns",msg:"Soft green ferns. Look somewhere else!"},
      {emoji:"🔥",name:"Sacred fire",target:true,found:"You found the sacred fire! Now tell what you saw.",tell:{right:"I see a sacred fire for the sacrifice to please Krishna.",silly:"I see a fire cooking popcorn for a party.",sillyMsg:"Ha! It was a sacred fire for Krishna. Choose what you really saw."}},
      {emoji:"🐿️",name:"A squirrel",msg:"A busy squirrel. Keep looking!"},
      {emoji:"🍄",name:"A mushroom",msg:"A little mushroom. The special things are hiding elsewhere."},
      {emoji:"🌳",name:"Big tree",target:true,found:"You found the big tree! Now tell what you saw.",tell:{right:"I see a big tree with every leaf happy because its root has water.",silly:"I see a tree walking to the shops.",sillyMsg:"Trees don’t go shopping! Choose what you really saw."}},
      {emoji:"🐦",name:"A little bird",msg:"A little bird singing. Keep looking!"},
      {emoji:"🌸",name:"Flowers",msg:"Pretty flowers. Look somewhere else!"},
      {emoji:"🪘",name:"Kīrtana drums",target:true,found:"You found drums for kīrtana! Now tell what you saw.",tell:{right:"I see drums for singing Krishna’s names together.",silly:"I see drums that bark like dogs.",sillyMsg:"Drums don’t bark! Choose what you really saw."}},
      {emoji:"🪨",name:"A rock",msg:"Just a rock. Keep looking!"},
      {emoji:"☁️",name:"A cloud",msg:"A fluffy cloud. The special things are in the forest."}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two sentences and the child chooses.",
    ages68:"Turn on Memory mode. After you tell about each thing, the fog comes back and you find it again from memory.",
    anchor:"Verse connection: naimiṣe … ṛṣayaḥ śaunakādayaḥ satram — the sages led by Śaunaka held a sacrifice at Naimiṣāraṇya. Watering the root comes from the purport’s tree picture, and the kīrtana drums from its remedy of chanting the holy names together. The fog, animals and sentences are pretend play."
  },
  sound:{
    title:"🎵 When waiting feels sooo long",
    intro:"Sometimes we have to wait: for a turn, for a trip, for dinner. It can feel like forever! The sages kept going with their sacrifice for a thousand years, because it was for Krishna and for everyone. Sit with a trusted grown-up and try this together.",
    steps:[["🌬️","Breathe","One slow breath."],["🌳","Stand tall","Be a patient tree."],["💧","Water","Pour pretend water at your roots."],["🎶","Sing","Sing Krishna’s name softly."]],
    call:[["Grown-up","Hare Krishna"],["Child","Hare Krishna!"],["Together","I can wait, and Krishna is with me."]],
    prompts:[
      "Round 1 of 3 · One slow breath. Stand tall like a patient tree.",
      "Round 2 of 3 · Pour pretend water at your roots, and sing Hare Krishna softly.",
      "Round 3 of 3 · Say it together: I can wait, and Krishna is with me.",
      "Three calls! If waiting is still hard, ask your grown-up for a small helping job while you wait."
    ],
    anchor:"Verse connection: sahasra-samam — for a thousand years; the purport’s remedy for our age is chanting the holy names together."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"naimiṣa",claps:"nai · mi · ṣa",means:"the holy forest where the sages met"},
      {sa:"ṛṣayaḥ",claps:"ṛ · ṣa · yaḥ",means:"the sages"}
    ],
    tryIt:"Clap each word, one clap for each part. Say naimiṣa and wave your arms like trees; say ṛṣayaḥ and sit cross-legged like a sage."
  },
  home:{
    remember:"When I do things for Krishna, everyone gets happy, like watering a tree’s root.",
    week:"Water a plant at its root this week and say, “For Krishna, and for every leaf!”",
    ask:"What did you do for Krishna this week that made someone else happy too?"
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.4 (paraphrased from Śrīla Prabhupāda’s translation): Once, in a holy place in the forest of Naimiṣāraṇya, great sages headed by Śaunaka assembled to perform a great thousand-year sacrifice for the satisfaction of the Lord and His devotees. Please read the exact translation on Vedabase.",
      "In the purport Śrīla Prabhupāda explains that this verse begins the main subject of the Bhāgavatam, which Śukadeva first spoke and which was later repeated at Naimiṣāraṇya. He cites scripture that Brahmā fixed the hub of a great universal wheel there, and that sacrifices there reduce the strength of demoniac people. Work not done for Viṣṇu binds us; work done for Him brings peace. The sages are sincere friends of all beings. The Lord is like the root of a tree and all beings its branches and leaves: watering the root nourishes all, and society cut off from the Lord withers. For this age, Lord Caitanya taught congregational chanting of the holy names.",
      "For this age group we focus on three ideas: the kind sages met in a holy forest to please Kṛṣṇa; they did it for everyone’s good; and serving Kṛṣṇa is like watering the root, which helps every leaf. We leave for older children and adults the purport’s mention of demoniac people, its critique of godless modern society and leaders, and its point that detached branches wither. The thousand years is presented as wonder, not as a lesson that children must endure long hardships.",
      "The tree, the droopy plant and the forest game are our teaching pictures and pretend play, not statements of the verse. Never use the root picture to make a child feel that their own feelings don’t matter; Kṛṣṇa cares for every leaf. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: naimiṣe … ṛṣayaḥ śaunakādayaḥ satraṁ … sahasra-samam, with the purport’s tree-and-root picture.",
      "Fix-It Conversation: svargāya lokāya — the sacrifice for the Lord and His devotees — and watering the root.",
      "Peek Into the Holy Forest: the sages, their sacrificial fire, the root picture and the purport’s remedy of chanting together.",
      "Fearless Sound Drill: sahasra-samam — patience over a long time, with the holy names."
    ]
  }
});
