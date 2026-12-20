/* Little Explorers · BG 07.25 · Krishna’s Magic Curtain
   Source: https://vedabase.io/en/library/bg/7/25/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/7/25",{
  title:"Krishna’s Magic Curtain",
  source:"https://vedabase.io/en/library/bg/7/25/",
  who:"Krishna tells Arjuna that He doesn’t show Himself to everyone. He is covered by His own special power, yoga-māyā, so many people don’t know that He is unborn and never runs out.",
  teaches:"Śrīla Prabhupāda explains that even when Krishna walked on earth, not everyone recognised Him. At a great assembly, a king objected to Krishna being honoured, but grandfather Bhīṣma declared Him the Supreme Lord. The Pāṇḍavas knew Him, but many didn’t. Queen Kuntī prayed that Krishna is covered by yoga-māyā. Krishna reveals Himself to His devotees, who see Him as the source of all joy.",
  eee:["🎪 Emotion · Excited and lucky, like being let backstage to meet the star of the show","🕵️ Exaggeration · A whole crowd walking right past Krishna saying, “Who’s that? Just some cowherd boy!” while one little devotee jumps up and down: “It’s KRISHNA! It’s really Him!”","🫣 Embodiment · Hide behind your hands like a curtain, then open them slowly with a big smile: “Krishna shows Himself to those who love Him!”"],
  prabhupada:"Śrīla Prabhupāda explains that it may be argued that since Kṛṣṇa was present on this earth and was visible to everyone, why is He not manifest to everyone now? But actually He was not manifest to everyone. When Kṛṣṇa was present there were only a few people who could understand Him to be the Supreme Personality of Godhead. In the assembly of Kurus, when Śiśupāla spoke against Kṛṣṇa being elected president of the assembly, Bhīṣma supported Him and proclaimed Him to be the Supreme God. Similarly, the Pāṇḍavas and a few others knew that He was the Supreme, but not everyone. He was not revealed to the nondevotees and the common man. Kṛṣṇa was revealed to His devotees as the reservoir of all pleasure, but to the unintelligent nondevotees He was covered by His internal potency. In the prayers of Kuntī in the Śrīmad-Bhāgavatam, she prays that the Lord is covered by the curtain of yoga-māyā and thus ordinary people cannot understand Him. The Īśopaniṣad prays that the golden covering, the brahma-jyoti, be removed so the devotee can see the Lord’s eternal form of bliss and knowledge. In the Śrīmad-Bhāgavatam, Brahmā prays that even scientists cannot estimate the Lord’s energies. The Lord is unborn and avyaya, inexhaustible; His eternal form is bliss and knowledge, and His energies are all inexhaustible.",
  core:{
    title:"🕵️ “Just some cowherd boy!”",
    line:"Krishna hides behind His magic curtain, and lifts it for those who love Him!",
    story:[
      "A whole crowd walks right past Krishna: “Who’s that? Just some cowherd boy!” But one little devotee jumps up and down: “It’s KRISHNA! It’s really Him!” How did she know? Krishna lifted His magic curtain for her!",
      "Krishna told Arjuna that He is covered by His special power, yoga-māyā. Śrīla Prabhupāda says that’s why not everyone recognised Him, but grandfather Bhīṣma, Queen Kuntī and the Pāṇḍavas knew. Krishna shows Himself to those who love Him."
    ],
    tryIt:"Hide behind your hands like a curtain, then open them slowly with a big smile: “Krishna shows Himself to those who love Him!”",
    eee:"Emotion: excited and lucky. Exaggeration: the crowd walking right past Krishna. Embodiment: the hand-curtain reveal.",
    anchor:"Verse connection: nāhaṁ prakāśaḥ sarvasya yoga-māyā-samāvṛtaḥ — I am not shown to everyone, covered by yoga-māyā — and the purport’s Bhīṣma, the Pāṇḍavas and Kuntī."
  },
  fix:{
    title:"😕 “Why can’t everyone see Krishna?”",
    talk:[
      ["Child","If Krishna is right there in the temple, why doesn’t everyone love Him?"],
      ["Grown-up","Krishna says He has a magic curtain called yoga-māyā."],
      ["Child","A curtain? Who does He open it for?"],
      ["Grown-up","Śrīla Prabhupāda says Krishna shows Himself to His devotees, who love Him. Like Queen Kuntī and grandfather Bhīṣma."],
      ["Child","So if I love Krishna, He’ll open the curtain for me?"],
      ["Grown-up","Little by little, yes. Chanting His names helps a lot."],
      ["Child","Hare Krishna! Please open the curtain, Krishna!"]
    ],
    tryIt:"When you see Krishna’s picture or Deity today, whisper, “Please show Yourself to me, Krishna.”",
    anchor:"Verse connection: mūḍho ’yaṁ nābhijānāti loko mām — the world does not recognise Me. The temple question is our everyday example."
  },
  game:{
    type:"match",
    title:"🫣 Who Saw Behind the Curtain?",
    walk:"Walk with a grown-up and play peekaboo behind trees or a curtain at home. Each time you reveal yourself, say, “Krishna shows Himself to those who love Him!”",
    seated:"For each match, hide your face, then peek out with a smile.",
    play:"Match each person or thing to what they knew or did about Krishna. Then answer a question.",
    board:"Who Saw Behind the Curtain?",
    leftTitle:"Who or what",
    rightTitle:"What happened",
    pairs:[
      {a:{emoji:"👴",label:"Grandfather Bhīṣma"},b:{emoji:"📣",label:"Declared Krishna the Supreme Lord"},msg:"He saw behind the curtain!"},
      {a:{emoji:"🏹",label:"The Pāṇḍava brothers"},b:{emoji:"💛",label:"Knew Krishna was the Supreme"},msg:"They saw behind the curtain!"},
      {a:{emoji:"👑",label:"Queen Kuntī"},b:{emoji:"🙏",label:"Prayed about the yoga-māyā curtain"},msg:"She knew Krishna’s secret!"},
      {a:{emoji:"🪷",label:"Lord Brahmā"},b:{emoji:"🔭",label:"Said no scientist can measure Krishna"},msg:"Krishna’s energy never runs out!"},
      {a:{emoji:"🎭",label:"Yoga-māyā"},b:{emoji:"🫣",label:"Krishna’s magic curtain"},msg:"It hides Him from those who don’t love Him."},
      {a:{emoji:"🧒",label:"A loving little devotee"},b:{emoji:"✨",label:"Krishna shows Himself"},msg:"The curtain lifts for love!"}
    ],
    easy:[0,2,5],
    startMsg:"Tap someone on the left first.",
    pickMsg:"Now tap what {x} knew or did.",
    wrongMsg:"Hmm, that doesn’t match {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"Who does Krishna lift His magic curtain for?",
      options:[
        {t:"Those who love Him",ok:1,msg:"Yes! He shows Himself to His devotees."},
        {t:"Only the cleverest scientists",ok:0,msg:"Even scientists can’t measure Him! Try again."},
        {t:"Nobody, ever",ok:0,msg:"Bhīṣma, Kuntī and the Pāṇḍavas saw Him! Try again."}
      ]
    },
    winMsg:"You matched them all! Krishna hides behind yoga-māyā, and lifts the curtain for those who love Him.",
    badge:"🏅 Magic Curtain Badge! You learned that Krishna is covered by yoga-māyā, and He shows Himself to devotees who love Him.",
    ages35:"Play the easy pairs first. A grown-up reads each card, and the child plays peekaboo for every match.",
    ages68:"Play all six pairs. Then tell the story of grandfather Bhīṣma standing up for Krishna at the great assembly.",
    anchor:"Verse connection: yoga-māyā-samāvṛtaḥ — covered by yoga-māyā."
  },
  sound:{
    title:"🔔 Magic Curtain Sound Drill",
    intro:"Chanting is like asking Krishna to lift His curtain. Sit with a trusted grown-up and call Him lovingly.",
    steps:[["🫣","Hide","Cover your eyes."],["🌬️","Breathe","One slow, ordinary breath."],["✨","Peek","Open your hands slowly."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Please show Yourself, Krishna!"]],
    prompts:[
      "Round 1 of 3 · Cover your eyes. Say Hare Krishna softly.",
      "Round 2 of 3 · Peek out. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Please show Yourself, Krishna!",
      "Three loving calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: prakāśaḥ, revealed."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"yoga-māyā",claps:"yo · ga · mā · yā",means:"Krishna’s special curtain"},
      {sa:"ajam",claps:"a · jam",means:"never born, always there"}
    ],
    tryIt:"Clap each word. For yoga-māyā, draw a curtain closed with your hands. For ajam, make a big circle: no beginning!"
  },
  home:{
    remember:"Krishna hides behind His magic curtain, and lifts it for those who love Him!",
    week:"Each day this week, ask Krishna, “Please show Yourself to me,” and chant His names.",
    ask:"When did you feel close to Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 7.25, Kṛṣṇa says: I am never manifest to the foolish and unintelligent. For them I am covered by My internal potency, and therefore they do not know that I am unborn and infallible.",
      "In the purport, Śrīla Prabhupāda explains that even when Kṛṣṇa was present, few recognised Him: Bhīṣma defended Him against Śiśupāla’s objection, and the Pāṇḍavas knew Him. He cites Kuntī’s prayers (yoga-māyā), Īśopaniṣad 15 (the golden covering, brahma-jyoti), and Brahmā’s prayer that His energies cannot be measured. He is unborn and inexhaustible.",
      "For children we keep the joyful picture of a curtain that lifts for love. The assembly conflict is told only as Bhīṣma speaking up for Krishna.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: nāhaṁ prakāśaḥ sarvasya yoga-māyā-samāvṛtaḥ.",
      "Fix-It Conversation: mūḍho ’yaṁ nābhijānāti loko mām.",
      "Who Saw Behind the Curtain?: yoga-māyā-samāvṛtaḥ.",
      "Fearless Sound Drill: prakāśaḥ."
    ]
  }
});
