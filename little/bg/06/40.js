/* Little Explorers · BG 06.40 · Nothing Good Is Ever Lost
   Source: https://vedabase.io/en/library/bg/6/40/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/6/40",{
  title:"Nothing Good Is Ever Lost",
  source:"https://vedabase.io/en/library/bg/6/40/",
  who:"Krishna answers Arjuna lovingly: “My dear friend, someone who does good on this path is never ruined, not in this world and not in the next. Anyone who does good never comes to a bad end.”",
  teaches:"Śrīla Prabhupāda explains, quoting Nārada Muni, that someone who sets things aside to serve Krishna loses nothing, even if they don’t finish. Their Kṛṣṇa consciousness is never lost; it continues into their next life. Of all good paths, Kṛṣṇa consciousness is the very best. A sincere person who tries their best has nothing to fear.",
  eee:["🥰 Emotion · Relieved and loved, like hearing “Don’t worry, I’ve got you!”","🐷 Exaggeration · A piggy bank that never, ever loses a single coin, even if you turn it upside down, shake it and stand on your head: clink clink, still there!","🪙 Embodiment · Pretend to drop a coin in a piggy bank for every good thing you do for Krishna: clink! “Saved forever!”"],
  prabhupada:"Śrīla Prabhupāda opens with the Śrīmad-Bhāgavatam, where Nārada Muni instructs Vyāsadeva: if someone gives up all material prospects and takes complete shelter of the Supreme Personality of Godhead, there is no loss or degradation in any way, even if he does not complete his work; but a nondevotee, though fully engaged in occupational duties, does not gain anything. The unsuccessful transcendentalist does not lose his Kṛṣṇa consciousness; it continues, even if he is born in a lower family. There are two classes of men: the regulated and the nonregulated. Those who simply follow the body’s demands without knowledge of their next life or spiritual salvation belong to the nonregulated class, and those who follow the principles of prescribed duties in the scriptures belong to the regulated class. Among the regulated, some seek material prosperity, some seek liberation, and some are devotees in Kṛṣṇa consciousness. Only those activities that lead to liberation are truly auspicious, and Kṛṣṇa consciousness is the topmost. Anyone sincerely trying his best on the path need not fear degradation.",
  core:{
    title:"🐷 The piggy bank that never loses a coin",
    line:"Every good thing I do for Krishna is saved forever, never lost!",
    story:[
      "Imagine a magic piggy bank. Turn it upside down: clink clink, still there! Shake it: clink clink, still there! Stand on your head: clink clink, STILL there! It never, ever loses a single coin.",
      "Krishna told Arjuna, “My dear friend, anyone who does good on this path is never lost.” Śrīla Prabhupāda says every bit of love and service for Krishna is saved forever, like coins in that magic piggy bank."
    ],
    tryIt:"Pretend to drop a coin into a piggy bank for each good thing you did for Krishna today: clink! “Saved forever!”",
    eee:"Emotion: relieved and loved. Exaggeration: the piggy bank that survives anything. Embodiment: the clink of each saved coin.",
    anchor:"Verse connection: na hi kalyāṇa-kṛt kaścid durgatiṁ tāta gacchati — one who does good, My friend, never comes to a bad end — and the purport’s point that Kṛṣṇa consciousness is never lost."
  },
  fix:{
    title:"😞 “I stopped chanting, so it doesn’t count.”",
    talk:[
      ["Child","I chanted every day for a week, then I stopped. So all that chanting doesn’t count now."],
      ["Grown-up","Do you remember what Krishna told Arjuna?"],
      ["Child","What?"],
      ["Grown-up","He said, “My dear friend, anyone who does good is never lost.” Śrīla Prabhupāda says every bit of service is saved."],
      ["Child","So my week of chanting is still in my Krishna piggy bank?"],
      ["Grown-up","Every single coin! And you can add more today."],
      ["Child","Clink! Hare Krishna. Adding more now!"]
    ],
    tryIt:"If you stopped something for Krishna, start again today. Every bit you did before is still saved.",
    anchor:"Verse connection: naiveha nāmutra vināśas tasya vidyate — no destruction here or hereafter. The paused chanting is our everyday example."
  },
  game:{
    type:"spot",
    title:"🐷 My Krishna Piggy Bank",
    walk:"Walk with a grown-up and do three little good things: pick up litter, say a kind word, sing Hare Krishna. After each one, say, “Clink! Saved forever!”",
    seated:"Each time you find a treasure, drop a pretend coin into a pretend piggy bank: clink!",
    play:"Open your Krishna piggy bank first. Then tap the hiding spots to find four good things you did for Krishna, and choose what happens to them.",
    board:"My Krishna Piggy Bank",
    fieldLabel:"Treasures for Krishna",
    unlock:{btn:"🐷 Open my Krishna piggy bank",hint:"The treasures are hiding! Tap the button to open your Krishna piggy bank first.",msg:"Piggy bank open! Now tap the hiding spots to find your treasures."},
    tellAsk:"What happens to this treasure?",
    toldMsg:"Clink! Saved forever. Keep looking.",
    winMsg:"Your piggy bank is full! Every good thing you do for Krishna is saved forever. Nothing good is ever lost.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each treasure again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🎈",name:"A balloon",msg:"Just a balloon. Keep looking!"},
      {emoji:"🎶",name:"One round of chanting",target:true,found:"One round of chanting. What happens to it?",tell:{right:"It’s saved forever with Krishna.",silly:"It disappears like a popped bubble.",sillyMsg:"Krishna says nothing good is lost! Try again."}},
      {emoji:"🧩",name:"A puzzle piece",msg:"Just a puzzle piece. Keep looking!"},
      {emoji:"🌸",name:"A flower offered to Krishna",target:true,found:"A flower offered to Krishna. What happens to it?",tell:{right:"It’s saved forever with Krishna.",silly:"It doesn’t count because it wilted.",sillyMsg:"The love is saved forever! Try again."}},
      {emoji:"🪁",name:"A kite",msg:"Just a kite. Keep looking!"},
      {emoji:"🤗",name:"A kind word to my sister",target:true,found:"A kind word to my sister. What happens to it?",tell:{right:"It’s saved, a gift for Krishna in her heart.",silly:"Nobody noticed, so it’s gone.",sillyMsg:"Krishna noticed! Try again."}},
      {emoji:"🧦",name:"A sock",msg:"Just a sock. Keep looking!"},
      {emoji:"📖",name:"Hearing a Krishna story",target:true,found:"Hearing a Krishna story. What happens to it?",tell:{right:"It’s saved forever in my heart.",silly:"I forgot one bit, so it’s all lost.",sillyMsg:"Every bit counts! Try again."}},
      {emoji:"🐞",name:"A ladybird",msg:"Just a ladybird. Keep looking!"},
      {emoji:"🪀",name:"A yo-yo",msg:"Just a yo-yo. Keep looking!"}
    ],
    badge:"🏅 Never-Lost Treasure Badge! You learned that every good thing done for Krishna is saved forever, and anyone who does good is never lost.",
    ages35:"A grown-up reads each treasure. The child says “Clink!” and drops a pretend coin before choosing.",
    ages68:"After playing, make a real ‘Krishna jar’: drop in a paper slip each day this week for something you did for Krishna.",
    anchor:"Verse connection: naiveha nāmutra vināśas tasya vidyate — never destroyed, here or hereafter."
  },
  sound:{
    title:"🔔 Never-Lost Sound Drill",
    intro:"Every Hare Krishna is a coin in your Krishna piggy bank. Sit with a trusted grown-up and add some now.",
    steps:[["🐷","Piggy bank","Hold a pretend piggy bank."],["🌬️","Breathe","One slow, ordinary breath."],["🪙","Clink","Drop in a pretend coin."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Saved forever!"]],
    prompts:[
      "Round 1 of 3 · Clink! Say Hare Krishna softly.",
      "Round 2 of 3 · Clink! Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Saved forever!",
      "Three coins saved! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: kalyāṇa-kṛt, one who does good."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"kalyāṇa",claps:"kal · yā · ṇa",means:"good, auspicious"},
      {sa:"tāta",claps:"tā · ta",means:"my dear friend"}
    ],
    tryIt:"Clap each word. For kalyāṇa, give a thumbs-up. For tāta, put your arm round a friend, as Krishna speaks to Arjuna."
  },
  home:{
    remember:"Every good thing I do for Krishna is saved forever, never lost!",
    week:"Keep a Krishna jar this week: drop in a paper slip for each thing you do for Krishna.",
    ask:"What did you add to your Krishna piggy bank today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 6.40, the Supreme Personality of Godhead said: Son of Pṛthā, a transcendentalist engaged in auspicious activities does not meet with destruction either in this world or in the spiritual world; one who does good, My friend, is never overcome by evil.",
      "In the purport, Śrīla Prabhupāda quotes Nārada Muni (Śrīmad-Bhāgavatam 1.5.17): one who takes shelter of the Lord loses nothing even if he does not finish. Kṛṣṇa consciousness carries into the next life. He distinguishes regulated and nonregulated people, and among the regulated those seeking prosperity, liberation and devotion, concluding that Kṛṣṇa consciousness is the highest auspicious path and a sincere practitioner need not fear.",
      "For children this is a joyful reassurance: every effort for Krishna counts. We keep the focus on encouragement, never fear.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: na hi kalyāṇa-kṛt kaścid durgatiṁ tāta gacchati.",
      "Fix-It Conversation: naiveha nāmutra vināśaḥ.",
      "My Krishna Piggy Bank: never destroyed, here or hereafter.",
      "Fearless Sound Drill: kalyāṇa-kṛt."
    ]
  }
});
