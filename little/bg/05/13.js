/* Little Explorers · BG 05.13 · The City With Nine Gates
   Source: https://vedabase.io/en/library/bg/5/13/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/5/13",{
  title:"The City With Nine Gates",
  source:"https://vedabase.io/en/library/bg/5/13/",
  who:"Krishna tells Arjuna that a self-controlled soul lives happily in the ‘city of nine gates,’ the body, having let go of all activities in the mind. Such a soul isn’t really the one doing the work or making others do it.",
  teaches:"Śrīla Prabhupāda explains that the soul lives in the body like someone living in a city with nine gates. The body keeps working by nature’s rules, but the soul can stay apart from it. When we forget who we are, we think we are the body and suffer. Kṛṣṇa consciousness helps us remember, and then we live happily, even in the body. The Supreme Lord also lives in the body with us and is in charge of everything.",
  eee:["🏰 Emotion · Safe and happy, like a king or queen at home in a little castle with Krishna","🚪 Exaggeration · A child who thinks he IS the front door of his house: “I’m a door! Creeeak! Open, shut, open, shut!”","👀 Embodiment · Touch your eyes, ears, nose and mouth: “These are gates of my body-city!” Then hand on heart: “I live inside, with Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that the embodied soul lives in the city of nine gates. The activities of the body, or the figurative city of body, are conducted automatically by its particular modes of nature. The soul, although subjecting himself to the conditions of the body, can be beyond those conditions if he so desires. Owing only to forgetfulness of his superior nature, he identifies with the material body, and therefore suffers. By Kṛṣṇa consciousness, he can revive his real position and thus come out of his embodiment. Therefore, when one takes to Kṛṣṇa consciousness, one at once becomes completely aloof from bodily activities. In such a regulated life, in which his deliberations are changed, he lives happily within the city of nine gates. The Śvetāśvatara Upaniṣad (3.18) explains that the Supreme Personality of Godhead, who lives within the body of all living entities, is the controller of all living entities all over the universe. When the living entity identifies himself with the Lord within himself, he becomes just as free as the Lord, even while in the body. Therefore, a Kṛṣṇa conscious person is free from both the outer and inner activities of the material body.",
  core:{
    title:"🚪 The boy who thought he was a door",
    line:"My body is a city with gates, and I’m the soul living inside, happy with Krishna!",
    story:[
      "Here’s a silly boy who thinks he IS the front door of his house. “I’m a door! Creeeak! Open, shut, open, shut!” His sister giggles. “You’re not the door, silly! You live INSIDE the house!”",
      "Krishna told Arjuna that our body is like a city with nine gates: doorways like the eyes, ears, nose and mouth. We, the soul, live inside, and Krishna lives there with us too! Śrīla Prabhupāda says when we remember this, we live happily, even in the body. We’re not the gates; we’re the soul inside!"
    ],
    tryIt:"Touch your eyes, ears, nose and mouth: “Gates of my body-city!” Then put your hand on your heart: “I live inside, and Krishna is here with me!”",
    eee:"Emotion: safe and happy inside. Exaggeration: the boy who thought he was a door. Embodiment: touching the gates, then the heart.",
    anchor:"Verse connection: nava-dvāre pure dehī — the embodied soul in the city of nine gates — and Śvetāśvatara Upaniṣad 3.18 on the Lord within."
  },
  fix:{
    title:"😢 “I’m so sad, because my body is tired.”",
    talk:[
      ["Child","My legs are so tired after the long walk. I feel sad."],
      ["Grown-up","Your legs are tired. That’s okay, they worked hard! Who lives inside your body?"],
      ["Child","Me! The soul."],
      ["Grown-up","Yes. Krishna says the soul lives in the body like in a city. The city gets tired, but you can still be happy inside with Krishna."],
      ["Child","So my legs can rest, and I can still sing Hare Krishna?"],
      ["Grown-up","Exactly. Rest your city, and stay happy inside."],
      ["Child","Okay, legs, rest! Hare Krishna, Hare Krishna."]
    ],
    tryIt:"When your body feels tired today, rest it, and remember: “I’m the soul inside, happy with Krishna.”",
    anchor:"Verse connection: sukhaṁ vaśī — the self-controlled one lives happily — in the body-city. The talk is our everyday example; tired bodies still need rest and care."
  },
  game:{
    type:"spot",
    title:"🏰 Explore My Body-City",
    walk:"Walk with a grown-up and look at a building with doors and windows. Talk about how people live inside, just as the soul lives inside the body.",
    seated:"Make a pretend castle with your arms. Touch each ‘gate’: eyes, ears, nose, mouth.",
    play:"Light your castle lantern first. Then tap the hiding spots to find four gates of your body-city, and choose what they really are.",
    board:"Explore My Body-City",
    fieldLabel:"My body-city",
    unlock:{btn:"🏮 Light my castle lantern",hint:"The gates are hiding! Tap the button to light your castle lantern first.",msg:"Lantern lit! Now tap the hiding spots to find the gates of your body-city."},
    tellAsk:"What is this really?",
    toldMsg:"Yes! A gate of the body-city, and I’m the soul inside. Keep looking.",
    winMsg:"You explored your body-city! The gates let things in and out, and you, the soul, live inside, happy with Krishna.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each gate again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Body-City Badge! You learned that the body is like a city with gates, and you are the soul living inside, with Krishna.",
    tiles:[
      {emoji:"🧱",name:"A brick",msg:"Just a brick. Keep looking!"},
      {emoji:"👀",name:"Two eye-windows",target:true,found:"Two eye-windows. What are they really?",tell:{right:"Gates of my body-city. I’m the soul looking out.",silly:"They ARE me, the whole of me!",sillyMsg:"You’re the soul inside! Try again."}},
      {emoji:"🌳",name:"A tree",msg:"Just a tree. Keep looking!"},
      {emoji:"👂",name:"Two ear-doors",target:true,found:"Two ear-doors. What are they really?",tell:{right:"Gates where Krishna’s names come in.",silly:"Just for hearing noise, nothing more.",sillyMsg:"Let Krishna’s names in! Try again."}},
      {emoji:"🏳️",name:"A flag",msg:"Just a flag. Keep looking!"},
      {emoji:"👃",name:"Two nose-gates",target:true,found:"Two nose-gates. What are they really?",tell:{right:"Gates for breathing and smelling Krishna’s flowers.",silly:"The king of the whole castle!",sillyMsg:"The soul is the one inside! Try again."}},
      {emoji:"👄",name:"One mouth-gate",target:true,found:"One mouth-gate. What is it really?",tell:{right:"A gate for singing Krishna’s names and tasting prasādam.",silly:"The real me, all of me.",sillyMsg:"You’re the soul inside! Try again."}},
      {emoji:"🐴",name:"A pony",msg:"Just a pony. Keep looking!"},
      {emoji:"🪣",name:"A bucket",msg:"Just a bucket. Keep looking!"},
      {emoji:"🌉",name:"A bridge",msg:"Just a bridge. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then touches that gate on their own face.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each gate again from memory.",
    anchor:"Verse connection: nava-dvāre pure dehī — the soul in the city of nine gates. The game is pretend play."
  },
  sound:{
    title:"🔔 Body-City Sound Drill",
    intro:"Sometimes our body feels tired or uncomfortable. That’s real, and rest helps. Sit with a trusted grown-up and remember you’re the soul inside, with Krishna.",
    steps:[["👀","Gates","Touch your eyes, ears, nose and mouth."],["🌬️","Breathe","One slow breath."],["❤️","Inside","Hand on heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I live inside, with Krishna!"]],
    prompts:[
      "Round 1 of 3 · Touch your gates. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, hand on heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: I live inside, with Krishna!",
      "Three calls! Krishna’s names came in through your ear-gates. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: dehī, the soul who lives in the body."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"nava-dvāre",claps:"na · va · dvā · re",means:"in the nine gates"},
      {sa:"dehī",claps:"de · hī",means:"the soul who lives in the body"}
    ],
    tryIt:"Clap each word, one clap for each part. For nava-dvāre, touch the gates on your face. For dehī, hand on heart: “That’s me!”"
  },
  home:{
    remember:"My body is a city with gates, and I’m the soul living inside, happy with Krishna!",
    week:"Build a cardboard ‘body-city’ castle together this week with windows and doors. Put a little picture of Krishna and a heart inside.",
    ask:"Which gate of your body-city served Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 5.13, Kṛṣṇa says that when the embodied living being controls his nature and mentally renounces all actions, he resides happily in the city of nine gates, the material body, neither working nor causing work to be done.",
      "In the purport, Śrīla Prabhupāda explains that the body’s activities run automatically by the modes of nature, while the soul suffers by forgetting his superior nature and identifying with the body. Kṛṣṇa consciousness revives his real position, and he lives happily in the city of nine gates: two eyes, two nostrils, two ears, one mouth, the anus and the genitals. Citing Śvetāśvatara Upaniṣad 3.18, he explains that the Lord within is the controller, and one who identifies with Him is free even in the body.",
      "For children we name only the gates of the face and present the soul as living happily inside with Krishna. Bodily needs like tiredness and rest are treated as real and cared for.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: nava-dvāre pure dehī.",
      "Fix-It Conversation: sukhaṁ vaśī, living happily.",
      "Explore My Body-City: the city of nine gates.",
      "Fearless Sound Drill: the soul within, with Krishna."
    ]
  }
});
