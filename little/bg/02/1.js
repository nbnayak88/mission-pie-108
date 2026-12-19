/* Little Explorers · BG 02.01 · Krishna Cares About the Real Me
   Source: https://vedabase.io/en/library/bg/2/1/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/1",{
  title:"Krishna Cares About the Real Me",
  source:"https://vedabase.io/en/library/bg/2/1/",
  who:"Chapter 2 begins. Sañjaya tells the king that Krishna, Madhusūdana, spoke to Arjuna, who was full of pity, with eyes full of tears, and very sad.",
  teaches:"Śrīla Prabhupāda says real kindness cares for the soul, the real person inside, not only the outside body. He compares it to someone in deep water: saving only their coat wouldn’t help! Krishna, who once defeated the demon Madhu, now came to chase away Arjuna’s confusion. Krishna cares about the real me inside.",
  eee:["💧 Emotion · Tears, and a friend who comes close","🧥 Exaggeration · Rescuing a muddy boot while your friend is still stuck!","🫴 Embodiment · Reach out a helping hand to the whole person"],
  prabhupada:"Śrīla Prabhupāda explains that material compassion, lamentation and tears are signs of not knowing the real self; compassion for the eternal soul is real self-realisation. Arjuna called Kṛṣṇa Madhusūdana, the killer of the demon Madhu, because he wanted Kṛṣṇa to kill the demon of misunderstanding that had overtaken him. One who is drowning cannot be saved by rescuing only his garment; in the same way, a person cannot be saved by caring only for the outer body. Kṛṣṇa spoke the Bhagavad-gītā to remove this kind of lamentation, and this chapter teaches about the body and the soul.",
  core:{
    title:"💧 A friend who comes close",
    line:"Krishna cares about the real me inside.",
    story:[
      "Arjuna sat in the chariot, his eyes full of tears. Then Krishna, Madhusūdana, turned to His friend and began to speak. That’s how Chapter 2 begins!",
      "Śrīla Prabhupāda tells a funny picture. Imagine your friend is stuck in a big muddy puddle, and you shout, “Quick, save the boot!” and pull out only the boot, while your friend is still stuck! Silly, right? Krishna doesn’t just care about our outside. He cares about the real me inside, the soul."
    ],
    tryIt:"Pretend to pull a boot out of the mud: “Got it!” Then look surprised: “Oops, my friend is still stuck!” Now reach out both hands and help the whole friend out with a big “Heave-ho!”",
    eee:"Emotion: tears, and a friend who comes close. Exaggeration: rescuing a muddy boot while your friend is still stuck. Embodiment: reaching out a helping hand to the whole person.",
    anchor:"Verse connection: taṁ tathā kṛpayāviṣṭam aśru-pūrṇākulekṣaṇam … uvāca madhusūdanaḥ — to Arjuna, overwhelmed with compassion and eyes full of tears, Madhusūdana spoke. The purport says saving only the garment cannot save a drowning person. Our muddy-puddle picture is a gentle version of that."
  },
  fix:{
    title:"👕 “My new shirt got dirty!”",
    talk:[
      ["Child","I fell over in the playground, and my new shirt got all dirty!"],
      ["Grown-up","Oh! Are you hurt? Let me look at your knees first."],
      ["Child","My knee is a bit sore. But my shirt!"],
      ["Grown-up","Shirts can be washed. You are much more important than your shirt. Śrīla Prabhupāda says caring for the real person inside matters most."],
      ["Child","So you care about me more than my shirt?"],
      ["Grown-up","Much more! And Krishna cares about the real you inside even more than I do. Now, a plaster and a hug."]
    ],
    tryIt:"When a friend falls or feels sad, ask about them first: “Are you okay?” before you look at their things.",
    anchor:"Verse connection: the purport’s example that a drowning person is not saved by rescuing only their garment. The dirty shirt is our everyday example."
  },
  game:{
    type:"spot",
    title:"🫴 Help the Real Friend",
    walk:"Walk around the garden or park with a grown-up. Look for anyone who might need a helping hand, even a tiny ant carrying a crumb or a plant that needs water. Help gently, and say, “I care about you.”",
    seated:"Hold out your hands as if helping a friend up, and say, “Are you okay?”",
    play:"The playground has some friends who need help! First reach out Krishna’s helping hand. Then clear the fog to find four friends, and choose the way that cares for the real friend, not just their things.",
    board:"Help the Real Friend",
    fieldLabel:"The playground",
    unlock:{btn:"🫴 Reach out a helping hand",hint:"Krishna came close to help Arjuna. Tap the button to reach out a helping hand first.",msg:"Helping hand ready! Now tap the foggy spots to find friends who need you."},
    tellAsk:"What’s the caring thing to do?",
    toldMsg:"Yes! You cared for the real friend. Keep looking.",
    winMsg:"You helped every friend! Like Krishna, you cared about the real person inside.",
    memStart:"You found every friend! Memory mode: the fog is back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Real Friend Badge! Like Krishna, you cared about the real person inside, not just the outside.",
    tiles:[
      {emoji:"🌳",name:"A shady tree",msg:"A shady tree. Keep looking!"},
      {emoji:"🧒",name:"A friend who fell over",target:true,found:"A friend fell over and is crying! What’s the caring thing to do?",tell:{right:"“Are you hurt? Let me help you up.”",silly:"“Oh no! Your shoe got muddy!”",sillyMsg:"The shoe can wait! Choose the way that cares for your friend."}},
      {emoji:"🪁",name:"A kite",msg:"A kite in the sky. Keep looking!"},
      {emoji:"😢",name:"A sad friend on the bench",target:true,found:"A friend is sitting alone looking sad. What’s the caring thing to do?",tell:{right:"Sit beside them and ask, “Do you want to talk?”",silly:"Say, “Cheer up! Look at my new watch!”",sillyMsg:"That’s about the watch, not your friend. Choose the caring way."}},
      {emoji:"🪣",name:"A bucket",msg:"A sand bucket. Keep looking!"},
      {emoji:"🎒",name:"A friend who dropped their bag",target:true,found:"A friend dropped their bag, and things spilled out. What’s the caring thing to do?",tell:{right:"Help pick things up and ask, “Are you okay?”",silly:"Grab the shiny pencil for yourself.",sillyMsg:"That doesn’t help your friend! Choose the caring way."}},
      {emoji:"🐦",name:"A sparrow",msg:"A little sparrow. Keep looking!"},
      {emoji:"🤧",name:"A friend with a cold",target:true,found:"A friend has a sniffly cold. What’s the caring thing to do?",tell:{right:"Pass them a tissue and say, “I hope you feel better soon.”",silly:"Say, “Ew! Your nose is red!”",sillyMsg:"Ouch, that might hurt their feelings. Choose the caring way."}},
      {emoji:"🌼",name:"Some flowers",msg:"Pretty flowers. Keep looking!"},
      {emoji:"🛝",name:"A slide",msg:"A twisty slide. Keep looking!"},
      {emoji:"⚽",name:"A ball",msg:"A football. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then reaches out a helping hand.",
    ages68:"Turn on Memory mode. After you find them all, the fog comes back and you find each friend again from memory.",
    anchor:"Verse connection: the purport on real compassion for the soul, not just the outer covering, like a drowning person’s garment. The playground and friends are pretend play."
  },
  sound:{
    title:"🎵 When tears come",
    intro:"Sometimes our eyes fill up with tears, like Arjuna’s did. Lots of children feel that. Sit close to a trusted grown-up and try this together.",
    steps:[["💧","Tears","It’s okay to cry."],["🌬️","Breathe","One slow breath."],["🫴","Hand","Hold your grown-up’s hand."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is close to me."]],
    prompts:[
      "Round 1 of 3 · It’s okay to cry. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath and hold hands. Say it in your normal voice.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is close to me.",
      "Three calls! When you feel very sad, tell a trusted grown-up. Krishna came close to Arjuna, and grown-ups can come close to you."
    ],
    anchor:"Verse connection: aśru-pūrṇākulekṣaṇam — eyes full of tears — and Madhusūdana coming to speak. Krishna’s names remind us He is close."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"madhu-sūdanaḥ",claps:"ma · dhu · sū · da · naḥ",means:"the killer of Madhu"},
      {sa:"īkṣaṇam",claps:"īk · ṣa · ṇam",means:"eyes"}
    ],
    tryIt:"Clap each word, one clap for each part. When you say īkṣaṇam, point gently to your eyes. Madhusūdana is Krishna, who chases away demons, even the demon of confusion!"
  },
  home:{
    remember:"Krishna cares about the real me inside.",
    week:"When someone falls or feels sad, ask “Are you okay?” first.",
    ask:"When did you care about a person more than their things this week?"
  },
  note:{
    paras:[
      "Chapter 2 of the Bhagavad-gītā As It Is is titled “Contents of the Gītā Summarized.” In 2.1, Sañjaya says that, seeing Arjuna full of compassion, his mind depressed and his eyes full of tears, Madhusūdana, Kṛṣṇa, spoke the following words.",
      "In the purport, Śrīla Prabhupāda explains that material compassion, lamentation and tears are all signs of ignorance of the real self, while compassion for the eternal soul is self-realisation. The word Madhusūdana is significant: Kṛṣṇa killed the demon Madhu, and now Arjuna wanted Him to kill the demon of misunderstanding that had overtaken him. Prabhupāda gives the example that a man drowning in the ocean cannot be saved by rescuing only his garment; one who does not know this and laments for the outward dress is called a śūdra, one who laments unnecessarily. Arjuna was a kṣatriya, and such conduct was not expected of him. Kṛṣṇa spoke the Gītā to dissipate this lamentation, and this chapter teaches self-realisation by an analytical study of the material body and the spirit soul, achieved by working without attachment to fruitive results while situated in fixed understanding of the real self.",
      "For this age group we soften the drowning example into a friend stuck in a muddy puddle, to keep the image of rescuing only the garment without fear of water. We focus on Kṛṣṇa caring for the real self and on children caring for people before things. We do not use the word śūdra with children.",
      "Tears are always welcome; we never tell children that crying is wrong. The idea that compassion should reach the soul is introduced gently and will grow through Chapter 2. The playground game is pretend play. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: taṁ tathā kṛpayāviṣṭam … uvāca madhusūdanaḥ, with the purport’s garment example.",
      "Fix-It Conversation: the purport’s point that caring only for the outer covering does not help the person.",
      "Help the Real Friend: compassion for the real self, as the purport describes.",
      "Fearless Sound Drill: aśru-pūrṇākulekṣaṇam — eyes full of tears, and Kṛṣṇa coming close."
    ]
  }
});
