/* Little Explorers · BG 04.35 · Everyone Is Krishna’s
   Source: https://vedabase.io/en/library/bg/4/35/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/4/35",{
  title:"Everyone Is Krishna’s",
  source:"https://vedabase.io/en/library/bg/4/35/",
  who:"Krishna tells Arjuna that once he gets real knowledge from a self-realized teacher, he will never be confused again. He will see that all living beings are parts of the Supreme, in other words, that they are all Krishna’s.",
  teaches:"Śrīla Prabhupāda explains that every living being is a tiny part of Krishna. Thinking we are separate from Krishna is called māyā, which means ‘that which is not.’ Krishna is the cause of all causes, as the Brahma-saṁhitā says, and even when He expands into many forms, He stays complete: in the spiritual world, one minus one still equals one! Our different bodies are only outer coverings. Real freedom is remembering that we are Krishna’s loving servants.",
  eee:["🌍 Emotion · Warm wonder: the ant, the bird, the neighbour and me all belong to Krishna","🎭 Exaggeration · A child so fooled by costumes that he thinks his own grandpa in a lion mask is a real lion! “ROAR? Grandpa, is that you?”","🤗 Embodiment · Spread your arms wide to hug the whole world and say, “All Krishna’s!”"],
  prabhupada:"Śrīla Prabhupāda explains that the result of receiving knowledge from a self-realized soul, or one who knows things as they are, is learning that all living beings are parts and parcels of the Supreme Personality of Godhead, Lord Śrī Kṛṣṇa. The sense of an existence separate from Kṛṣṇa is called māyā (mā, not; yā, this). Some think that we have nothing to do with Kṛṣṇa, that Kṛṣṇa is only a great historical personality and that the Absolute is the impersonal Brahman. Factually, as it is stated in the Bhagavad-gītā, this impersonal Brahman is the personal effulgence of Kṛṣṇa. Kṛṣṇa, as the Supreme Personality of Godhead, is the cause of everything. In the Brahma-saṁhitā it is clearly stated that Kṛṣṇa is the Supreme Personality of Godhead, the cause of all causes. Even the millions of incarnations are only His different expansions. Similarly, the living entities are also expansions of Kṛṣṇa. In the material world, when a thing is divided into parts, the original loses its identity; but in the absolute world, one minus one equals one. The living entities, although separated parts of Kṛṣṇa, are not different from Him. The bodily difference of the living entities is māyā, or not actual fact. We are all meant to satisfy Kṛṣṇa. Having forgotten this, the living entities have been placed in different bodies, but by engagement in Kṛṣṇa consciousness one is liberated from this illusion. One can have such pure knowledge only from the bona fide spiritual master. Liberation means being situated in one’s constitutional position as the eternal servitor of Kṛṣṇa (Bhāgavatam 2.10.6).",
  core:{
    title:"🎭 Grandpa in a lion mask",
    line:"Every living being is Krishna’s, and so am I!",
    story:[
      "At a fancy-dress party, Grandpa puts on a lion mask: “ROAR!” A little child gasps, “A real lion!” and hides. Then Grandpa takes off the mask and smiles. “It’s just me!” Ha ha! The costume fooled him.",
      "Krishna told Arjuna that real knowledge helps us see past all the costumes. Śrīla Prabhupāda says every living being, the ant, the cow, the bird, the neighbour and me, is a tiny part of Krishna. Our bodies are just different costumes. Forgetting that we all belong to Krishna is called māyā. Remembering it makes us kind to everyone!"
    ],
    tryIt:"Spread your arms wide and hug the whole world: “The ant is Krishna’s, the bird is Krishna’s, my friend is Krishna’s, and I’m Krishna’s too!”",
    eee:"Emotion: warm wonder. Exaggeration: being fooled by Grandpa’s lion mask. Embodiment: the big world-hug.",
    anchor:"Verse connection: yena bhūtāny aśeṣāṇi drakṣyasy ātmany atho mayi — by which you will see all living beings in the Supreme, that is, in Me."
  },
  fix:{
    title:"🐜 “It’s just an ant. Squish it!”",
    talk:[
      ["Child","Look, an ant! I’ll squish it. It’s just an ant."],
      ["Grown-up","Wait! Who does the ant belong to?"],
      ["Child","Hmm… nobody?"],
      ["Grown-up","Krishna told Arjuna that every living being is His part. The ant is wearing a tiny ant costume, but it’s Krishna’s too."],
      ["Child","So the ant is Krishna’s, like me?"],
      ["Grown-up","Yes! Shall we help it back to its home?"],
      ["Child","Off you go, little Krishna-ant! Have a nice day!"]
    ],
    tryIt:"Be gentle with every creature you meet today, and whisper, “You’re Krishna’s.”",
    anchor:"Verse connection: bhūtāni aśeṣāṇi — all living beings — seen as Krishna’s parts. The ant talk is our everyday example."
  },
  game:{
    type:"spot",
    title:"🎭 Who’s Behind the Costume?",
    walk:"Walk with a grown-up and greet every living being you see: “Hello, bird, you’re Krishna’s! Hello, tree, you’re Krishna’s!”",
    seated:"Put on a pretend mask, then take it off and say, “Under every costume, a soul who is Krishna’s!”",
    play:"Put on your knowledge glasses first. Then tap the hiding spots to find four living beings, and choose who they really are.",
    board:"Who’s Behind the Costume?",
    fieldLabel:"A busy park",
    unlock:{btn:"👓 Put on my knowledge glasses",hint:"The living beings are hiding! Tap the button to put on your knowledge glasses first.",msg:"Knowledge glasses on! Now tap the hiding spots to find who’s behind each costume."},
    tellAsk:"Who is this really?",
    toldMsg:"Yes! A soul who belongs to Krishna. Keep looking.",
    winMsg:"You saw past every costume! All living beings are Krishna’s parts, and so are you.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each one again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    badge:"🏅 Knowledge Glasses Badge! You learned that every living being is a part of Krishna, under a different costume.",
    tiles:[
      {emoji:"🪨",name:"A rock",msg:"Just a rock. Keep looking!"},
      {emoji:"🐄",name:"A cow eating grass",target:true,found:"A cow eating grass. Who is this really?",tell:{right:"A soul who is Krishna’s, wearing a cow costume.",silly:"Just a thing, nothing to do with Krishna.",sillyMsg:"Look past the costume! Try again."}},
      {emoji:"🪑",name:"A bench",msg:"Just a bench. Keep looking!"},
      {emoji:"🐦",name:"A little bird singing",target:true,found:"A little bird singing. Who is this really?",tell:{right:"A soul who is Krishna’s, wearing a bird costume.",silly:"Just a noisy bird, that’s all.",sillyMsg:"Put your glasses on! Try again."}},
      {emoji:"🗑️",name:"A bin",msg:"Just a bin. Keep looking!"},
      {emoji:"👵",name:"An old lady feeding pigeons",target:true,found:"An old lady feeding pigeons. Who is this really?",tell:{right:"A soul who is Krishna’s, wearing a grandma costume.",silly:"A stranger who has nothing to do with me.",sillyMsg:"She’s Krishna’s too! Try again."}},
      {emoji:"🌳",name:"A big tree",target:true,found:"A big tree giving shade. Who is this really?",tell:{right:"A soul who is Krishna’s, wearing a tree costume.",silly:"Just wood and leaves.",sillyMsg:"Even trees are living souls! Try again."}},
      {emoji:"🚲",name:"A bicycle",msg:"Just a bicycle. Keep looking!"},
      {emoji:"⛲",name:"A fountain",msg:"Just a fountain. Keep looking!"},
      {emoji:"🎈",name:"A balloon",msg:"Just a balloon. Keep looking!"}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two choices and the child picks, then waves hello to that being.",
    ages68:"Turn on Memory mode. After you find them all, the covers come back and you find each one again from memory.",
    anchor:"Verse connection: drakṣyasy ātmany atho mayi — you will see all beings in Me — and the purport’s point that bodily differences are māyā. The game is pretend play."
  },
  sound:{
    title:"🔔 World-Hug Sound Drill",
    intro:"Sometimes we feel alone or different from others. Lots of children feel that. Sit with a trusted grown-up and remember that everyone is Krishna’s family.",
    steps:[["🤗","Hug","Spread your arms wide."],["🌬️","Breathe","One slow breath."],["👓","See","Pretend to put on knowledge glasses."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Everyone is Krishna’s!"]],
    prompts:[
      "Round 1 of 3 · Arms wide. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then knowledge glasses on. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Everyone is Krishna’s!",
      "Three calls! You and your grown-up are both Krishna’s. Ask them to sing with you again soon."
    ],
    anchor:"Verse connection: mayi, in Me: all living beings belong to Krishna."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"moham",claps:"mo · ham",means:"illusion, confusion"},
      {sa:"bhūtāni",claps:"bhū · tā · ni",means:"living beings"}
    ],
    tryIt:"Clap each word, one clap for each part. For moham, cover your eyes like a mask. For bhūtāni, point to everyone around you."
  },
  home:{
    remember:"Every living being is Krishna’s, and so am I!",
    week:"Each day this week, notice one creature or person and say kindly, “You’re Krishna’s.” Be gentle with every living being.",
    ask:"Who did you see as Krishna’s today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 4.35, Kṛṣṇa says that having obtained real knowledge from a self-realized soul, Arjuna will never fall again into such illusion, for by this knowledge he will see that all living beings are but part of the Supreme, in other words, that they are Kṛṣṇa’s.",
      "In the purport, Śrīla Prabhupāda explains that the sense of existence separate from Kṛṣṇa is māyā (mā, not; yā, this). Citing the Brahma-saṁhitā, he describes Kṛṣṇa as the cause of all causes, with incarnations and living entities as His expansions, and notes that in the absolute world one minus one equals one. Bodily differences are māyā; Arjuna’s illusion was valuing temporary bodily relationships with his relatives over his eternal relationship with Kṛṣṇa. Liberation is being situated as Kṛṣṇa’s eternal servitor (Bhāgavatam 2.10.6).",
      "For children we focus on seeing every living being as Krishna’s and being gentle with them. The battlefield background of Arjuna’s confusion is mentioned here only for grown-ups.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: yena bhūtāny aśeṣāṇi drakṣyasy ātmany atho mayi.",
      "Fix-It Conversation: all living beings as Krishna’s parts.",
      "Who’s Behind the Costume?: bodily differences are māyā.",
      "Fearless Sound Drill: everyone is Krishna’s."
    ]
  }
});
