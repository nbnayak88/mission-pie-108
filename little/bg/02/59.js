/* Little Explorers · BG 02.59 · Something Even Sweeter
   Source: https://vedabase.io/en/library/bg/2/59/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/2/59",{
  title:"Something Even Sweeter",
  source:"https://vedabase.io/en/library/bg/2/59/",
  who:"Krishna tells Arjuna that a person can be kept away from things they enjoy by rules, but the taste for them stays. Only when they experience a far higher taste do they let go naturally, and become steady.",
  teaches:"Śrīla Prabhupāda explains that rules help beginners, but they are not the whole answer. When someone tastes the beauty of Krishna, they naturally lose interest in “pale things.” The higher taste of Krishna consciousness does what rules alone cannot.",
  eee:["😍 Emotion · Delighted by something so wonderful that other things fade","🌈 Exaggeration · A taste so sweet that a mountain of ordinary treats looks dull and grey beside it","👀 Embodiment · Turn your head from a pale thing to a shining thing with a big “Wow!”"],
  prabhupada:"Śrīla Prabhupāda explains that unless one is transcendentally situated, it is not possible to cease from sense enjoyment. The process of restriction from sense enjoyment by rules and regulations is something like restricting a diseased person from certain types of eatables; the patient neither likes such restrictions nor loses his taste for them. Similarly, sense restriction by some spiritual process like aṣṭāṅga-yoga, in the matter of yama, niyama, āsana, prāṇāyāma, pratyāhāra, dhāraṇā, dhyāna and so on, is recommended for less intelligent persons who have no better knowledge. But one who has tasted the beauty of the Supreme Lord Kṛṣṇa, in the course of his advancement in Kṛṣṇa consciousness, no longer has a taste for dead, material things. Therefore, restrictions are there for the less intelligent neophytes in the spiritual advancement of life, but such restrictions are only good until one actually has a taste for Kṛṣṇa consciousness. When one is actually Kṛṣṇa conscious, he automatically loses his taste for pale things.",
  core:{
    title:"🌈 The sweetest taste of all",
    line:"When I taste how wonderful Krishna is, the other things don’t pull me so much.",
    story:[
      "Krishna told Arjuna, “Rules can keep someone away from things, but the wanting stays. When they taste something far better, they let go naturally.” Śrīla Prabhupāda says that something far better is the beauty of Krishna!",
      "Have you ever been playing with a toy, and then a real puppy came bounding up? Suddenly the toy doesn’t matter at all! You let it drop without anyone telling you to. Imagine a taste so sweet that a mountain of ordinary treats looks dull and grey beside it. That’s what it’s like to taste Krishna’s sweetness: His flute, His smile, His stories, singing His names. The other things just fade."
    ],
    tryIt:"Your grown-up holds up a plain sock and says, “How about this?” You say, “Meh.” Then they show a picture of Krishna and say, “How about Him?” You turn with a big “Wow!”",
    eee:"Emotion: delighted. Exaggeration: a taste so sweet that a mountain of treats looks dull and grey. Embodiment: turning from a pale thing to a shining thing with a big “Wow!”",
    anchor:"Verse connection: rasa-varjaṁ raso ’py asya paraṁ dṛṣṭvā nivartate — the taste remains, but by experiencing a far superior taste he ceases. The purport explains that one who tastes Kṛṣṇa’s beauty loses the taste for ‘pale things’. The puppy and the treats are our own pictures."
  },
  fix:{
    title:"😩 “I have to stop playing because it’s the rule. It’s not fair!”",
    talk:[
      ["Child","It’s time for the evening kīrtana, but I want to keep playing. It’s not fair that I have to stop!"],
      ["Grown-up","Rules can feel hard. Krishna says rules help, but the real secret is finding something even sweeter."],
      ["Child","Sweeter than my game?"],
      ["Grown-up","Remember last week at kīrtana, when you played the kartāls and everyone danced, and you laughed so much?"],
      ["Child","Oh yes! That was the best!"],
      ["Grown-up","That’s the sweeter taste. The more you taste it, the easier it gets to put the game down."],
      ["Child","Can I play the kartāls again tonight?"]
    ],
    tryIt:"When a rule feels hard, remember a time Krishna’s sweetness made you really happy.",
    anchor:"Verse connection: paraṁ dṛṣṭvā nivartate — experiencing the superior taste, he ceases — and the purport’s point that rules help beginners until the taste develops. Kīrtana is our everyday example."
  },
  game:{
    type:"spot",
    title:"🌈 The Sweetest Treasure Hunt",
    walk:"Walk with a grown-up and look for the most beautiful thing you can see: a flower, a sunset, a bird. Say, “Krishna made this! He is even more beautiful!”",
    seated:"Name your three favourite things about Krishna: His flute, His smile, His cows, His stories…",
    play:"Pick up your sweetness detector. Then clear the leaves to find four treasures of Krishna’s sweetness, and say what makes each one special.",
    board:"The Sweetest Treasure Hunt",
    fieldLabel:"The meadow",
    unlock:{btn:"🌈 Pick up my sweetness detector",hint:"Something sweeter is hiding! Tap the button to pick up your sweetness detector first.",msg:"Detector on! Now tap the leafy spots to search."},
    tellAsk:"What makes it so sweet?",
    toldMsg:"So sweet! Keep searching.",
    winMsg:"You found Krishna’s sweetest treasures! Once we taste them, other things don’t pull us so much.",
    memStart:"You found them all! Memory mode: the leaves are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Sweetest Taste Badge! You learned that tasting Krishna’s sweetness helps us let go of pale things.",
    tiles:[
      {emoji:"🧦",name:"An old sock",msg:"Just an old sock. Keep searching!"},
      {emoji:"🪈",name:"Krishna’s flute",target:true,found:"Krishna’s flute! What makes it so sweet?",tell:{right:"Its music calls everyone to come and love Krishna!",silly:"It’s just a stick with holes.",sillyMsg:"Krishna’s flute is the sweetest sound of all! Try again."}},
      {emoji:"🪨",name:"A pebble",msg:"Just a pebble. Keep searching!"},
      {emoji:"📖",name:"A Krishna storybook",target:true,found:"A Krishna storybook! What makes it so sweet?",tell:{right:"Krishna’s adventures make my heart dance!",silly:"Stories are boring.",sillyMsg:"Krishna’s stories are the most exciting of all! Try again."}},
      {emoji:"🍂",name:"A dry leaf",msg:"Just a dry leaf. Keep searching!"},
      {emoji:"🥁",name:"A kīrtana drum",target:true,found:"A kīrtana drum! What makes it so sweet?",tell:{right:"Singing and dancing for Krishna together is the best fun!",silly:"It’s too noisy.",sillyMsg:"Kīrtana is joyful noise for Krishna! Try again."}},
      {emoji:"🧃",name:"An empty juice box",msg:"Just an empty juice box. Keep searching!"},
      {emoji:"🐄",name:"Krishna’s cows",target:true,found:"Krishna’s cows! What makes them so sweet?",tell:{right:"Krishna loves His cows, and they love Him!",silly:"Cows are just cows.",sillyMsg:"Krishna’s cows are very dear to Him! Try again."}},
      {emoji:"🧷",name:"A safety pin",msg:"Just a safety pin. Keep searching!"},
      {emoji:"🪵",name:"A stick",msg:"Just a stick. Keep searching!"},
      {emoji:"🍃",name:"Leaves",msg:"Rustling leaves. Keep searching!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then says, “So sweet!”",
    ages68:"Turn on Memory mode. After you find them all, the leaves come back and you find each one again from memory.",
    anchor:"Verse connection: paraṁ dṛṣṭvā — experiencing far superior things — and the purport’s taste for Kṛṣṇa’s beauty. The treasure hunt is pretend play."
  },
  sound:{
    title:"🔔 “Something Sweeter” Sound Drill",
    intro:"Sometimes it’s hard to stop doing something we like, even when it’s time. Lots of children feel that. Sit with a trusted grown-up and try this together.",
    steps:[["👀","Look","Turn your head to look for something better."],["🌬️","Breathe","One slow breath."],["😍","Wow","Say a big “Wow!”"],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is the sweetest!"]],
    prompts:[
      "Round 1 of 3 · Turn your head as if looking for something better. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then a big “Wow!” Say Hare Krishna again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is the sweetest!",
      "Three calls! If stopping a game or a screen often leads to big upset, a trusted grown-up can help you make a plan together."
    ],
    anchor:"Verse connection: rasaḥ — taste — the higher taste of Kṛṣṇa’s names."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"rasaḥ",claps:"ra · saḥ",means:"sense of enjoyment"},
      {sa:"param",claps:"pa · ram",means:"far superior things"}
    ],
    tryIt:"Clap each word, one clap for each part. For rasaḥ, smack your lips: a taste! For param, reach up high: something far better!"
  },
  home:{
    remember:"When I taste how wonderful Krishna is, the other things don’t pull me so much.",
    week:"Plan one “sweetest taste” Krishna activity each day: a kīrtana, a story, a temple visit or a Krishna drawing.",
    ask:"What was the sweetest Krishna moment you had today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 2.59, Kṛṣṇa says that the embodied soul may be restricted from sense enjoyment, though the taste for sense objects remains; but ceasing such engagements by experiencing a higher taste, he is fixed in consciousness.",
      "In the purport, Śrīla Prabhupāda explains that sense restriction by rules is like restricting a diseased person from certain foods: he neither likes it nor loses the taste. Sense restriction by aṣṭāṅga-yoga is recommended for those without better knowledge. But one who has tasted the beauty of Kṛṣṇa no longer has a taste for dead, material things; restrictions are good for neophytes until they actually develop a taste for Kṛṣṇa consciousness, and then they automatically lose their taste for pale things.",
      "For this age group we focus on the joyful ‘higher taste’ of Kṛṣṇa’s sweetness. The purport’s example of a patient on a restricted diet is kept out of the children’s activities, and this lesson sets no food rules. Family routines and rules remain helpful for children, as the purport says they are for beginners.",
      "The aim is to make Kṛṣṇa’s sweetness so attractive that children choose it gladly. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: rasa-varjaṁ raso ’py asya paraṁ dṛṣṭvā nivartate, with the purport on tasting Kṛṣṇa’s beauty.",
      "Fix-It Conversation: rules help beginners, and the higher taste helps more.",
      "The Sweetest Treasure Hunt: experiencing far superior things.",
      "Fearless Sound Drill: rasaḥ — the higher taste — with Kṛṣṇa’s names."
    ]
  }
});
