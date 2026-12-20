/* Little Explorers · BG 05.03 · A Drop of Krishna’s Ocean
   Source: https://vedabase.io/en/library/bg/5/3/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/5/3",{
  title:"A Drop of Krishna’s Ocean",
  source:"https://vedabase.io/en/library/bg/5/3/",
  who:"Krishna tells mighty-armed Arjuna that someone who neither hates nor craves the results of their work is always truly renounced. Free from ‘I love it / I hate it’ swings, such a person is easily set free.",
  teaches:"Śrīla Prabhupāda explains that a devotee doing everything for Krishna is always renounced, because he isn’t pushed around by liking or disliking the results. He knows Krishna is the whole and he is a tiny part, the same in quality but much smaller in quantity. Since he does everything for Krishna, he has nothing to grab and nothing to grieve over, so he is free even while living in this world.",
  eee:["🌊 Emotion · Belonging: a little drop that is happy to be part of the big, beautiful ocean","🫧 Exaggeration · A tiny water drop puffing itself up: “I’m the WHOLE OCEAN! Look how big I am!” Plip!","💧 Embodiment · Make yourself small like a drop, then join hands with your grown-up like waves in the ocean"],
  prabhupada:"Śrīla Prabhupāda explains that one who is fully in Kṛṣṇa consciousness is always a renouncer because he feels neither hatred nor desire for the results of his actions. Such a renouncer, dedicated to the transcendental loving service of the Lord, is fully qualified in knowledge because he knows his constitutional position in his relationship with Kṛṣṇa. He knows fully well that Kṛṣṇa is the whole and that he is part and parcel of Kṛṣṇa. Such knowledge is perfect because it is qualitatively and quantitatively correct. The concept of oneness with Kṛṣṇa is incorrect because the part cannot be equal to the whole. Knowledge that one is one in quality yet different in quantity is correct transcendental knowledge leading one to become full in itself, having nothing to aspire to or lament over. There is no duality in his mind because whatever he does, he does for Kṛṣṇa. Being thus freed from the platform of dualities, he is liberated, even in this material world.",
  core:{
    title:"🫧 The puffed-up water drop",
    line:"I’m a tiny drop of Krishna’s ocean: the same kind, but small, and happy to belong!",
    story:[
      "A tiny water drop puffs itself up: “I’m the WHOLE OCEAN! Look how big I am!” Plip! It’s still just a drop. Its friend the wave laughs kindly: “You’re salty just like the ocean, so you’re the same kind. But you’re a drop, and the ocean is HUGE. And that’s wonderful!”",
      "Śrīla Prabhupāda says we are like that drop: the same kind as Krishna, but tiny, while He is the whole. Knowing this, a devotee does everything for Krishna and isn’t pushed around by “I love it!” or “I hate it!” about how things turn out. Krishna told Arjuna that such a person is easily set free!"
    ],
    tryIt:"Make yourself small like a drop: “Plip!” Then hold your grown-up’s hand and sway like the ocean together: “I’m Krishna’s little part!”",
    eee:"Emotion: belonging. Exaggeration: the puffed-up drop that thinks it’s the ocean. Embodiment: a small drop joining the waves.",
    anchor:"Verse connection: jñeyaḥ sa nitya-sannyāsī yo na dveṣṭi na kāṅkṣati — know him as always renounced who neither hates nor desires — and the purport’s ‘one in quality yet different in quantity.’"
  },
  fix:{
    title:"🏁 “I LOVE winning and I HATE losing!”",
    talk:[
      ["Child","I LOVE it when I win, and I HATE it when I lose!"],
      ["Grown-up","That sounds like a big up-and-down swing!"],
      ["Child","It is. It makes me tired."],
      ["Grown-up","Krishna told Arjuna that when we do things for Him, we don’t have to swing so much between loving and hating the results."],
      ["Child","So I play for Krishna and stay steady either way?"],
      ["Grown-up","Yes! Like a happy little drop in His ocean."],
      ["Child","I’ll play my best for Krishna, and if I lose, I’ll say “Good game!”"]
    ],
    tryIt:"Next time you play, say “For Krishna!” at the start, and “Good game!” at the end, win or lose.",
    anchor:"Verse connection: nirdvandvaḥ — free from dualities. The game talk is our everyday example."
  },
  game:{
    type:"spot",
    title:"💧 Little Parts of Something Big",
    walk:"Walk with a grown-up and look for little parts of big things: a leaf from a tree, a drop from a fountain, a ray of sunshine. Say, “Same kind, but small, like me and Krishna!”",
    seated:"Hold up one finger (a little part) and then your whole hand (the whole). Say, “I’m Krishna’s little part!”",
    play:"Put on your ocean goggles first. Then tap the hiding spots to find four little parts of something big, and choose what they really are.",
    board:"Little Parts of Something Big",
    fieldLabel:"By the seaside",
    unlock:{btn:"🤿 Put on my ocean goggles",hint:"The little parts are hiding! Tap the button to put on your ocean goggles first.",msg:"Goggles on! Now tap the hiding spots to find the little parts."},
    tellAsk:"What is this little part really?",
    toldMsg:"Yes! The same kind as the whole, but smaller. Keep looking.",
    winMsg:"You found them all! A drop is the same kind as the ocean but small, just as we are tiny parts of Krishna.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Ocean Drop Badge! You learned that we are tiny parts of Krishna, the same in quality but small, and we’re happiest doing everything for Him.",
    tiles:[
      {emoji:"🐚",name:"A shell",msg:"Just a shell. Keep looking!"},
      {emoji:"💧",name:"A drop of seawater",target:true,found:"A drop of seawater. What is it really?",tell:{right:"Salty like the ocean, but much, much smaller.",silly:"Exactly as big as the whole ocean!",sillyMsg:"Plip! It’s just a drop. Try again."}},
      {emoji:"🏖️",name:"A sandcastle",msg:"Just a sandcastle. Keep looking!"},
      {emoji:"✨",name:"A spark from a campfire",target:true,found:"A spark from a campfire. What is it really?",tell:{right:"Hot and bright like the fire, but tiny.",silly:"A spark is bigger than the fire!",sillyMsg:"The fire is the whole! Try again."}},
      {emoji:"🪣",name:"A bucket",msg:"Just a bucket. Keep looking!"},
      {emoji:"☀️",name:"A sunbeam",target:true,found:"A sunbeam on the sand. What is it really?",tell:{right:"Light like the sun, but a small part of it.",silly:"The sunbeam made the sun!",sillyMsg:"The sun is the source! Try again."}},
      {emoji:"🧒",name:"Me, a soul",target:true,found:"Me, a little soul. What am I really?",tell:{right:"A tiny part of Krishna, the same kind but small.",silly:"I’m exactly as great as Krishna!",sillyMsg:"Krishna is the whole, and I’m His little part. Try again."}},
      {emoji:"🦀",name:"A crab",msg:"Just a crab. Keep looking!"},
      {emoji:"⛱️",name:"An umbrella",msg:"Just an umbrella. Keep looking!"},
      {emoji:"🪨",name:"A rock",msg:"Just a rock. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then makes a ‘plip!’ sound like a drop.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each one again from memory.",
    anchor:"Verse connection: the purport’s ‘Kṛṣṇa is the whole and he is part and parcel of Kṛṣṇa … one in quality yet different in quantity.’ The game is pretend play."
  },
  sound:{
    title:"🔔 Ocean-Drop Sound Drill",
    intro:"Sometimes we feel too big, and sometimes too small. Lots of children feel that. Sit with a trusted grown-up and remember you belong to Krishna.",
    steps:[["💧","Drop","Curl up small like a drop."],["🌬️","Breathe","One slow breath."],["🌊","Wave","Sway like a wave."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","I’m Krishna’s little part!"]],
    prompts:[
      "Round 1 of 3 · Curl up like a drop. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then sway like a wave. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: I’m Krishna’s little part!",
      "Three calls! Every little drop belongs to Krishna’s big ocean. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: nitya-sannyāsī, one who is always renounced, part of Krishna."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"nitya-sannyāsī",claps:"nit · ya · san · nyā · sī",means:"always a renouncer"},
      {sa:"nirdvandvaḥ",claps:"nir · dvan · dvaḥ",means:"free from dualities, not swinging up and down"}
    ],
    tryIt:"Clap each word, one clap for each part. For nitya-sannyāsī, open your hands and offer to Krishna. For nirdvandvaḥ, hold your arms out level and steady."
  },
  home:{
    remember:"I’m a tiny drop of Krishna’s ocean: the same kind, but small, and happy to belong!",
    week:"Put a drop of water on a spoon and look at it with your family. Talk about how it’s the same as the sea, but small, just like us and Krishna.",
    ask:"How did you stay steady for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 5.3, Kṛṣṇa says that one who neither hates nor desires the fruits of his activities is known to be always renounced. Such a person, free from all dualities, easily overcomes material bondage and is completely liberated, O mighty-armed Arjuna.",
      "In the purport, Śrīla Prabhupāda explains that one fully in Kṛṣṇa consciousness is always a renouncer and fully qualified in knowledge, knowing Kṛṣṇa as the whole and himself as part and parcel. The idea of complete oneness is incorrect, since the part cannot equal the whole; the living entity is one in quality but different in quantity. Doing everything for Kṛṣṇa, he has no duality, nothing to aspire to or lament over, and is liberated even in this world.",
      "For children we use the drop-and-ocean picture for ‘one in quality, different in quantity,’ and connect freedom from dualities with steadiness in winning and losing.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: jñeyaḥ sa nitya-sannyāsī yo na dveṣṭi na kāṅkṣati.",
      "Fix-It Conversation: nirdvandvaḥ, free from dualities.",
      "Little Parts of Something Big: one in quality, different in quantity.",
      "Fearless Sound Drill: Krishna’s little part."
    ]
  }
});
