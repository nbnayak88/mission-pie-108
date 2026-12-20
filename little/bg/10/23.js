/* Little Explorers · BG 10.23 · Śiva, Kuvera, Fire and Mount Meru
   Source: https://vedabase.io/en/library/bg/10/23/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/10/23",{
  title:"Śiva, Kuvera, Fire and Mount Meru",
  source:"https://vedabase.io/en/library/bg/10/23/",
  who:"Krishna says to Arjuna: “Of the Rudras I am Lord Śiva, of the Yakṣas and Rākṣasas I am Kuvera, the lord of wealth, of the Vasus I am fire, and of mountains I am Meru.”",
  teaches:"Śrīla Prabhupāda explains that of the eleven Rudras, Lord Śiva is the greatest; he is an incarnation of the Lord in charge of the mode of ignorance. Kuvera is the treasurer of the demigods. Mount Meru is famous for being full of rich natural treasures. Each shows a little of Krishna’s greatness.",
  eee:["😮 Emotion · Wide-eyed and amazed, like visiting a treasure museum","🏔️ Exaggeration · Mount Meru is so full of treasures that its rocks sparkle like jewels, its rivers taste like honey, and Kuvera needs a thousand treasure chests just to count them all! But all that greatness is only a tiny bit of Krishna’s","⛰️ Embodiment · Put your hands together over your head like a tall mountain peak: “Meru! Krishna’s greatness!”"],
  prabhupada:"Śrīla Prabhupāda explains that there are eleven Rudras, of whom Śaṅkara, Lord Śiva, is predominant. He is the incarnation of the Supreme Lord in charge of the mode of ignorance in the universe. The leader of the Yakṣas and Rākṣasas is Kuvera, the master treasurer of the demigods, and he is a representative of the Supreme Lord. Meru is a mountain famed for its rich natural resources.",
  core:{
    title:"🏔️ The Treasure Mountain",
    line:"Lord Śiva, Kuvera’s treasures, fire and Mount Meru all show a little of Krishna’s greatness!",
    story:[
      "Mount Meru is so full of treasures that its rocks sparkle like jewels, its rivers taste like honey, and Kuvera needs a thousand treasure chests just to count them all! But all that greatness is only a tiny bit of Krishna’s.",
      "Krishna told Arjuna, “Of the Rudras I am Lord Śiva, of wealth-keepers Kuvera, of the Vasus fire, and of mountains Meru.” Śrīla Prabhupāda says Lord Śiva is a great incarnation of the Lord, and Meru is famous for its riches."
    ],
    tryIt:"Put your hands together over your head like a tall mountain peak: “Meru! Krishna’s greatness!”",
    eee:"Emotion: wide-eyed and amazed. Exaggeration: a mountain so rich it needs a thousand chests. Embodiment: the mountain-peak hands.",
    anchor:"Verse connection: rudrāṇāṁ śaṅkaraś cāsmi … meruḥ śikhariṇām aham — of the Rudras I am Śiva … of mountains I am Meru."
  },
  fix:{
    title:"💰 “I wish I had a treasure chest!”",
    talk:[
      ["Child","I wish I had a giant treasure chest full of gold!"],
      ["Grown-up","That sounds exciting! Do you know who keeps the treasure of the demigods?"],
      ["Child","Who?"],
      ["Grown-up","Kuvera! Krishna says Kuvera’s wealth shows a little of His own greatness."],
      ["Child","So Krishna has even more treasure than Kuvera?"],
      ["Grown-up","All treasure is Krishna’s. And the best treasure is loving Him."],
      ["Child","Then my love for Krishna is my treasure chest!"]
    ],
    tryIt:"Make a pretend treasure chest with your hands. Open it and say, “My treasure is my love for Krishna!”",
    anchor:"Verse connection: vitteśo yakṣa-rakṣasām — the lord of wealth, Kuvera. Wishing for a treasure chest is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔍 Find the Four Greatnesses",
    walk:"Walk outside with a grown-up and find something like each one: a tall hill (Meru), something shiny (Kuvera’s treasure), a candle that grown-ups light (fire) and a quiet, peaceful spot (Lord Śiva in meditation).",
    seated:"Each time you find a greatness, put your hands up like a mountain peak.",
    play:"Put on your greatness-goggles first. Then tap the mountain land to find the four things Krishna named.",
    board:"Find the Four Greatnesses",
    fieldLabel:"The mountain land",
    unlock:{btn:"🥽 Put on my greatness-goggles",hint:"The greatnesses are hiding! Tap the button to put on your greatness-goggles first.",msg:"Goggles on! Now tap the mountain land to find the four greatnesses."},
    tellAsk:"Whose greatness does this show?",
    toldMsg:"Yes! A little of Krishna’s greatness. Keep looking.",
    winMsg:"You found all four! Lord Śiva, Kuvera, fire and Mount Meru each show a little of Krishna’s endless greatness.",
    memStart:"You found them all! Memory mode: the greatnesses are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🐐",name:"A mountain goat",msg:"Just a goat. Keep looking!"},
      {emoji:"🔱",name:"Lord Śiva, greatest of the Rudras",target:true,found:"Lord Śiva! Whose greatness does he show?",tell:{right:"Krishna’s. Śiva is a great incarnation of the Lord.",silly:"Nobody’s. He just appeared.",sillyMsg:"He shows Krishna’s greatness! Try again."}},
      {emoji:"🌲",name:"A pine tree",msg:"Just a tree. Keep looking!"},
      {emoji:"💰",name:"Kuvera’s treasure",target:true,found:"Kuvera’s treasure! Whose greatness does it show?",tell:{right:"Krishna’s. All treasure is His.",silly:"Kuvera made all the gold himself.",sillyMsg:"It all comes from Krishna! Try again."}},
      {emoji:"🪵",name:"A pile of logs",msg:"Just logs. Keep looking!"},
      {emoji:"🔥",name:"Fire, chief of the Vasus",target:true,found:"Fire! Whose greatness does it show? (Grown-ups light it.)",tell:{right:"Krishna’s. Fire’s warmth and light come from Him.",silly:"It shows that I should play with matches.",sillyMsg:"No, only grown-ups light fire! Try again."}},
      {emoji:"🌸",name:"A wildflower",msg:"Just a flower. Keep looking!"},
      {emoji:"🏔️",name:"Mount Meru, chief of mountains",target:true,found:"Mount Meru! Whose greatness does it show?",tell:{right:"Krishna’s. Its riches come from Him.",silly:"It shows that rocks are the boss.",sillyMsg:"Krishna is the source! Try again."}},
      {emoji:"🦅",name:"An eagle",msg:"Just an eagle flying. Keep looking!"},
      {emoji:"⛺",name:"A tent",msg:"Just a tent. Keep looking!"}
    ],
    badge:"🏅 Four Greatnesses Badge! You learned that Lord Śiva, Kuvera, fire and Mount Meru each show a little of Krishna’s greatness.",
    ages35:"A grown-up reads each find and reminds the child that only grown-ups light fire. The child makes a mountain peak for each one.",
    ages68:"After playing, draw Mount Meru full of treasures, and write “All from Krishna” at the top.",
    anchor:"Verse connection: vitteśo yakṣa-rakṣasāṁ vasūnāṁ pāvakaś cāsmi — the lord of wealth … of the Vasus I am fire."
  },
  sound:{
    title:"🔔 Mountain Peak Sound Drill",
    intro:"Chanting lifts our hearts up high, like a mountain peak. Sit with a trusted grown-up and chant three times.",
    steps:[["⛰️","Peak","Hands together over your head."],["🌬️","Breathe","One slow, ordinary breath."],["🙏","Bow","Bring your hands down to your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","All greatness is Krishna’s!"]],
    prompts:[
      "Round 1 of 3 · Make your mountain peak. Say Hare Krishna softly.",
      "Round 2 of 3 · Hands to your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: All greatness is Krishna’s!",
      "Three mountain calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: śaṅkaraḥ — Lord Śiva, a great devotee who loves chanting Krishna’s names."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"Meru",claps:"Me · ru",means:"the great treasure mountain"},
      {sa:"pāvakaḥ",claps:"pā · va · kaḥ",means:"fire"}
    ],
    tryIt:"Clap each word. For Meru, make a mountain peak. For pāvakaḥ, flicker your fingers like flames (only grown-ups light real fire)."
  },
  home:{
    remember:"Lord Śiva, Kuvera’s treasures, fire and Mount Meru all show a little of Krishna’s greatness!",
    week:"This week, when a grown-up lights a lamp or candle, say, “Krishna is the fire’s light and warmth!”",
    ask:"Which of the four greatnesses did you like best?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 10.23, Kṛṣṇa says: Of all the Rudras I am Lord Śiva, of the Yakṣas and Rākṣasas I am the Lord of wealth [Kuvera], of the Vasus I am fire [Agni], and of mountains I am Meru.",
      "In the purport, Śrīla Prabhupāda explains that Śaṅkara is the chief of the eleven Rudras and the Lord’s incarnation in charge of the mode of ignorance; Kuvera, leader of the Yakṣas and Rākṣasas, is the demigods’ treasurer and represents the Lord; and Meru is famed for its natural resources.",
      "For children we present these as wonders that show Krishna’s greatness, keep Rākṣasas out of the child’s activities, and remind them that only grown-ups light fire.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: rudrāṇāṁ śaṅkaraś cāsmi … meruḥ śikhariṇām aham.",
      "Fix-It Conversation: vitteśo yakṣa-rakṣasām.",
      "Find the Four Greatnesses: vitteśo yakṣa-rakṣasāṁ vasūnāṁ pāvakaś cāsmi.",
      "Fearless Sound Drill: śaṅkaraḥ."
    ]
  }
});
