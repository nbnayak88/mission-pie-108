/* Little Explorers · BG 11.15 · Brahmā on His Lotus
   Source: https://vedabase.io/en/library/bg/11/15/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/11/15",{
  title:"Brahmā on His Lotus",
  source:"https://vedabase.io/en/library/bg/11/15/",
  who:"Arjuna says: “My dear Lord Krishna, I see in Your body all the demigods and many kinds of living beings. I see Brahmā sitting on a lotus flower, Lord Śiva, all the great sages and the heavenly serpents.”",
  teaches:"Śrīla Prabhupāda explains that Arjuna could see everything in the universe, from the top to the bottom. He saw Brahmā, the first created being, on his lotus at the very top, and the great serpent on which Lord Viṣṇu rests in the lower part of the universe. Sitting in one place on his chariot, Arjuna saw it all, by Krishna’s grace.",
  eee:["🤩 Emotion · Thrilled, like spotting all your favourite characters in one giant picture book","🪷 Exaggeration · Arjuna could see from the very top of the universe to the very bottom, as if he had a telescope as tall as a million mountains stacked on top of each other!","🔭 Embodiment · Make a telescope with your hands, look up high and say, “Brahmā!”, then look down low and say, “The great serpent!”"],
  prabhupada:"Śrīla Prabhupāda explains that Arjuna sees everything in the universe; therefore he sees Brahmā, who is the first creature in the universe, and the celestial serpent upon which Garbhodakaśāyī Viṣṇu lies in the lower regions of the universe. This serpent bed is called Vāsuki; there are also other serpents known as Vāsuki. Arjuna can see from Garbhodakaśāyī Viṣṇu up to the topmost part of the universe, on the lotus-flower planet where Brahmā lives. That means that from the beginning to the end, everything could be seen by Arjuna, who was sitting in one place on his chariot. This was possible by the grace of the Supreme Lord, Kṛṣṇa.",
  core:{
    title:"🔭 Top to Bottom",
    line:"From the top to the bottom, everything is in Krishna!",
    story:[
      "Arjuna could see from the very top of the universe to the very bottom, as if he had a telescope as tall as a million mountains stacked on top of each other!",
      "Arjuna said, “I see Brahmā on his lotus, Lord Śiva, the great sages and the heavenly serpents, all in Your body.” Śrīla Prabhupāda says Arjuna saw everything from beginning to end, sitting in one place, by Krishna’s grace."
    ],
    tryIt:"Make a telescope with your hands, look up high and say, “Brahmā!”, then look down low and say, “The great serpent!”",
    eee:"Emotion: thrilled. Exaggeration: a telescope as tall as a million mountains. Embodiment: looking up high and down low.",
    anchor:"Verse connection: brahmāṇam īśaṁ kamalāsana-stham — Brahmā seated on the lotus."
  },
  fix:{
    title:"🤔 “Brahmā and Śiva are bigger than Krishna.”",
    talk:[
      ["Child","Brahmā and Lord Śiva are so great. Are they bigger than Krishna?"],
      ["Grown-up","Where did Arjuna see Brahmā and Lord Śiva?"],
      ["Child","Um, inside Krishna’s body!"],
      ["Grown-up","Right! All the great demigods, sages and heavenly beings were inside Krishna’s universal form."],
      ["Child","So Krishna is even bigger than all of them!"],
      ["Grown-up","Yes. They are great, and Krishna holds them all."],
      ["Child","Brahmā is great, Śiva is great, and Krishna is the greatest!"]
    ],
    tryIt:"Draw a big circle for Krishna. Inside it, draw a little lotus for Brahmā. Say, “All inside Krishna!”",
    anchor:"Verse connection: paśyāmi devāṁs tava deva dehe — I see the demigods in Your body, O Lord. Wondering who is greatest is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔭 Find Who Arjuna Saw",
    walk:"Lie on the grass or a rug with a grown-up and look up at the sky. Then look down at the ground. Say, “Krishna holds the top and the bottom!”",
    seated:"Each time you find someone special, make a telescope with your hands.",
    play:"Put on your special eyes first. Then tap the universe to find the four special ones Arjuna named.",
    board:"Find Who Arjuna Saw",
    fieldLabel:"Inside Krishna’s universal form",
    unlock:{btn:"👓 Put on my special eyes",hint:"Everyone is hiding! Tap the button to put on your special eyes first.",msg:"Special eyes on! Now tap to find the four special ones Arjuna saw."},
    tellAsk:"What do you know about this one?",
    toldMsg:"Yes! Arjuna saw them in Krishna. Keep looking.",
    winMsg:"You found all four! Brahmā, Lord Śiva, the great sages and the heavenly serpents were all inside Krishna.",
    memStart:"You found them all! Memory mode: they are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"☁️",name:"A cloud",msg:"A cloud inside Krishna too! Keep looking for the four special ones."},
      {emoji:"🪷",name:"Brahmā on his lotus",target:true,found:"Brahmā on his lotus! What do you know about him?",tell:{right:"He is the first being created in the universe.",silly:"He is a frog sitting on a lily pad.",sillyMsg:"He’s Lord Brahmā! Try again."}},
      {emoji:"🌳",name:"A tree",msg:"A tree inside Krishna too! Keep looking."},
      {emoji:"🔱",name:"Lord Śiva",target:true,found:"Lord Śiva! What do you know about him?",tell:{right:"He is a great demigod and devotee of Krishna.",silly:"He is a fisherman with a fork.",sillyMsg:"He’s Lord Śiva! Try again."}},
      {emoji:"🐦",name:"A bird",msg:"A bird inside Krishna too! Keep looking."},
      {emoji:"🧘",name:"The great sages",target:true,found:"The great sages! What do you know about them?",tell:{right:"They are wise people who think of the Lord.",silly:"They are people who never think at all.",sillyMsg:"They’re very wise! Try again."}},
      {emoji:"⛰️",name:"A mountain",msg:"A mountain inside Krishna too! Keep looking."},
      {emoji:"🐍",name:"The heavenly serpents",target:true,found:"The heavenly serpents! What do you know about them?",tell:{right:"Lord Viṣṇu rests on a great serpent bed.",silly:"They are garden worms.",sillyMsg:"They’re heavenly serpents! Try again."}},
      {emoji:"⭐",name:"A star",msg:"A star inside Krishna too! Keep looking."},
      {emoji:"🌊",name:"An ocean",msg:"An ocean inside Krishna too! Keep looking."}
    ],
    badge:"🏅 Top-to-Bottom Badge! You learned that Arjuna saw Brahmā, Lord Śiva, the sages and the serpents, all inside Krishna.",
    ages35:"A grown-up helps tap the tiles and names each one. For the four special ones, the child repeats the name and makes a telescope.",
    ages68:"Find all four, then play memory mode. Draw a tall picture: Brahmā’s lotus at the top, the great serpent at the bottom, and Krishna’s smile around it all.",
    anchor:"Verse connection: ṛṣīṁś ca sarvān uragāṁś ca divyān — all the sages and the heavenly serpents."
  },
  sound:{
    title:"🔔 Telescope Sound Drill",
    intro:"Arjuna saw everything from top to bottom in Krishna. We can chant Krishna’s names from the top of our voice. Sit with a trusted grown-up and chant three times.",
    steps:[["🔭","Look","Make a telescope with your hands."],["🌬️","Breathe","One slow, ordinary breath."],["🪷","Lotus","Open your hands like a lotus."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","All in Krishna!"]],
    prompts:[
      "Round 1 of 3 · Look up high. Say Hare Krishna softly.",
      "Round 2 of 3 · Look down low. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: All in Krishna!",
      "Three telescope calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: paśyāmi — I see."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"kamala",claps:"ka · ma · la",means:"lotus flower"},
      {sa:"ṛṣi",claps:"ṛ · ṣi",means:"a great sage, a wise one"}
    ],
    tryIt:"Clap each word. For kamala, open your hands like a lotus. For ṛṣi, stroke a pretend long beard."
  },
  home:{
    remember:"From the top to the bottom, everything is in Krishna!",
    week:"This week, look up high and down low on a walk, and say, “All in Krishna!”",
    ask:"Who did Arjuna see sitting on a lotus?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 11.15, Arjuna says: My dear Lord Kṛṣṇa, I see assembled in Your body all the demigods and various other living entities. I see Brahmā sitting on the lotus flower, as well as Lord Śiva and all the sages and divine serpents.",
      "In the purport, Śrīla Prabhupāda explains that Arjuna saw the whole universe, from Garbhodakaśāyī Viṣṇu on the serpent bed Vāsuki in the lower regions up to Brahmā on his lotus-flower planet at the top, while sitting in one place, by Kṛṣṇa’s grace.",
      "In the spot game, the ‘keep looking’ tiles are also described as inside Krishna, so that children don’t think anything is outside Him.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: brahmāṇam īśaṁ kamalāsana-stham.",
      "Fix-It Conversation: paśyāmi devāṁs tava deva dehe.",
      "Find Who Arjuna Saw: ṛṣīṁś ca sarvān uragāṁś ca divyān.",
      "Fearless Sound Drill: paśyāmi."
    ]
  }
});
