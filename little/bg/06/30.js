/* Little Explorers · BG 06.30 · Krishna Is Never Lost
   Source: https://vedabase.io/en/library/bg/6/30/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/6/30",{
  title:"Krishna Is Never Lost",
  source:"https://vedabase.io/en/library/bg/6/30/",
  who:"Krishna tells Arjuna that for someone who sees Him everywhere and sees everything in Him, Krishna is never lost to them, and they are never lost to Krishna.",
  teaches:"Śrīla Prabhupāda explains that a devotee sees Krishna everywhere, remembering that everything is made from Krishna’s energy. Nothing exists without Him. Kṛṣṇa consciousness means growing love for Krishna, and then Krishna becomes everything to the devotee, and they become very close. The devotee never loses sight of Krishna, and saints see Govinda in their hearts with eyes full of love.",
  eee:["🤗 Emotion · Safe and loved, like a hug that never lets go","🙈 Exaggeration · A hide-and-seek game where Krishna is hiding EVERYWHERE at once, in the sunshine, in the flowers, in Mummy’s cooking, peekaboo, peekaboo, peekaboo!","👀 Embodiment · Look around the room, point at three things and say, “Krishna made this! I see You, Krishna!”"],
  prabhupada:"Śrīla Prabhupāda explains that a person in Kṛṣṇa consciousness certainly sees Lord Kṛṣṇa everywhere, and he sees everything in Kṛṣṇa. Such a person may appear to see all separate manifestations of material nature, but in each and every instance he is conscious of Kṛṣṇa, knowing that everything is the manifestation of Kṛṣṇa’s energy. Nothing can exist without Kṛṣṇa, and Kṛṣṇa is the Lord of everything; this is the basic principle of Kṛṣṇa consciousness. Kṛṣṇa consciousness is the development of love of Kṛṣṇa, a position transcendental even to material liberation. At this stage Kṛṣṇa becomes everything to the devotee, and the devotee becomes full in loving Kṛṣṇa. An intimate relationship between the Lord and the devotee then exists. In that stage the living entity can never be annihilated, nor is the Personality of Godhead ever out of the sight of the devotee. As stated in the Brahma-saṁhitā, premāñjana-cchurita-bhakti-vilocanena: the devotees whose eyes are anointed with the pulp of love see Govinda always within their hearts.",
  core:{
    title:"🙈 Peekaboo everywhere!",
    line:"I see Krishna everywhere, so Krishna is never lost to me, and I’m never lost to Him!",
    story:[
      "Imagine a hide-and-seek game where Krishna is hiding EVERYWHERE at once! In the warm sunshine: peekaboo! In the flowers: peekaboo! In Mummy’s yummy cooking: peekaboo! You can never lose Him!",
      "Krishna told Arjuna that someone who sees Him everywhere never loses Him, and He never loses them. Śrīla Prabhupāda says everything is made from Krishna’s energy, so a loving devotee finds Krishna wherever they look."
    ],
    tryIt:"Look around and point at three things: “Krishna made this! I see You, Krishna!”",
    eee:"Emotion: safe and loved. Exaggeration: peekaboo everywhere. Embodiment: pointing to Krishna’s energy all around.",
    anchor:"Verse connection: yo māṁ paśyati sarvatra… tasyāhaṁ na praṇaśyāmi sa ca me na praṇaśyati — whoever sees Me everywhere, I am never lost to him, nor is he lost to Me."
  },
  fix:{
    title:"😢 “I felt all alone at the playground.”",
    talk:[
      ["Child","Nobody played with me at the playground today. I felt all alone."],
      ["Grown-up","That sounds hard. Thank you for telling me. Come here for a hug."],
      ["Child","Okay."],
      ["Grown-up","Do you know, Krishna told Arjuna that He never loses anyone who remembers Him."],
      ["Child","So Krishna was there with me?"],
      ["Grown-up","He was in the sunshine, in the trees, and right in your heart. And I’m here too. Tomorrow we can find a friend together."],
      ["Child","I wasn’t really alone. Krishna was there."]
    ],
    tryIt:"If you ever feel alone, tell a grown-up, and remember Krishna is with you everywhere.",
    anchor:"Verse connection: sa ca me na praṇaśyati — nor is he ever lost to Me. The playground is our everyday example."
  },
  game:{
    type:"spot",
    title:"👀 Find Krishna Everywhere",
    walk:"Walk with a grown-up and play “I spy Krishna”: the sun, the sky, a tree, water, a smile. Each time, say, “Krishna’s energy! I see You, Krishna!”",
    seated:"Look around the room and point to things Krishna’s energy made. Say “Peekaboo, Krishna!” for each one.",
    play:"Put on your loving eyes first. Then tap the hiding spots to find four places where Krishna’s energy is hiding, and choose what a devotee sees there.",
    board:"Find Krishna Everywhere",
    fieldLabel:"Places all around us",
    unlock:{btn:"💗 Put on my loving eyes",hint:"Krishna’s energy is hiding! Tap the button to put on your loving eyes first.",msg:"Loving eyes on! Now tap the hiding spots."},
    tellAsk:"What does a devotee see here?",
    toldMsg:"Yes! Krishna is never lost. Keep looking.",
    winMsg:"You found Krishna everywhere! When we see everything as His, He’s never lost to us, and we’re never lost to Him.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each place again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🧦",name:"A sock",msg:"Just a sock. Keep looking!"},
      {emoji:"☀️",name:"The warm sunshine",target:true,found:"The warm sunshine. What does a devotee see here?",tell:{right:"Krishna’s light, warming everyone.",silly:"Just a hot yellow ball, nothing special.",sillyMsg:"Look with loving eyes! Try again."}},
      {emoji:"🧩",name:"A puzzle piece",msg:"Just a puzzle piece. Keep looking!"},
      {emoji:"🌸",name:"A pretty flower",target:true,found:"A pretty flower. What does a devotee see here?",tell:{right:"Krishna’s beauty, and a gift to offer Him.",silly:"Something to pick and throw away.",sillyMsg:"Look with loving eyes! Try again."}},
      {emoji:"🎈",name:"A balloon",msg:"Just a balloon. Keep looking!"},
      {emoji:"💧",name:"Cool water",target:true,found:"Cool water. What does a devotee see here?",tell:{right:"Krishna’s kindness, quenching our thirst.",silly:"Nothing to do with Krishna.",sillyMsg:"Look with loving eyes! Try again."}},
      {emoji:"🪁",name:"A kite",msg:"Just a kite. Keep looking!"},
      {emoji:"😊",name:"A friend’s smile",target:true,found:"A friend’s smile. What does a devotee see here?",tell:{right:"Krishna in my friend’s heart.",silly:"Just a face, who cares?",sillyMsg:"Look with loving eyes! Try again."}},
      {emoji:"🐞",name:"A ladybird",msg:"Just a ladybird. Keep looking!"},
      {emoji:"🪀",name:"A yo-yo",msg:"Just a yo-yo. Keep looking!"}
    ],
    badge:"🏅 Never Lost Badge! You learned to see Krishna everywhere, so He is never lost to you, and you are never lost to Him.",
    ages35:"A grown-up reads each place. The child makes heart-shaped hands and says, “Peekaboo, Krishna!” before choosing.",
    ages68:"After playing, go on a real “I spy Krishna” hunt at home and list five places you find His energy.",
    anchor:"Verse connection: yo māṁ paśyati sarvatra sarvaṁ ca mayi paśyati — seeing Me everywhere and everything in Me."
  },
  sound:{
    title:"🔔 Never-Lost Sound Drill",
    intro:"Sit with a trusted grown-up and call Krishna, who is never lost to you.",
    steps:[["💗","Loving eyes","Make heart-shaped hands."],["🌬️","Breathe","One slow, ordinary breath."],["🤗","Hug","Hug yourself."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna is never lost!"]],
    prompts:[
      "Round 1 of 3 · Make heart hands. Say Hare Krishna softly.",
      "Round 2 of 3 · Hug yourself. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Krishna is never lost!",
      "Three loving calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: na praṇaśyāmi, I am never lost."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sarvatra",claps:"sar · vat · ra",means:"everywhere"},
      {sa:"paśyati",claps:"paś · ya · ti",means:"sees"}
    ],
    tryIt:"Clap each word. For sarvatra, spin slowly and point all around. For paśyati, make binoculars with your hands."
  },
  home:{
    remember:"I see Krishna everywhere, so Krishna is never lost to me, and I’m never lost to Him!",
    week:"Play “I spy Krishna” once each day this week: find one thing and say, “Krishna made this!”",
    ask:"Where did you spy Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 6.30, Kṛṣṇa says that for one who sees Him everywhere and sees everything in Him, He is never lost, nor is that person ever lost to Him.",
      "In the purport, Śrīla Prabhupāda explains that a Kṛṣṇa conscious person sees everything as Kṛṣṇa’s energy, since nothing exists without Him. Kṛṣṇa consciousness is the development of love for Kṛṣṇa, beyond even liberation, leading to an intimate relationship in which the devotee never loses sight of the Lord (Brahma-saṁhitā 5.38: premāñjana-cchurita…).",
      "For children we use a joyful “I spy Krishna” idea and the comfort that Krishna is always with them. If a child feels lonely, comfort and practical help come first.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yo māṁ paśyati sarvatra… na praṇaśyāmi.",
      "Fix-It Conversation: sa ca me na praṇaśyati.",
      "Find Krishna Everywhere: sarvaṁ ca mayi paśyati.",
      "Fearless Sound Drill: na praṇaśyāmi."
    ]
  }
});
