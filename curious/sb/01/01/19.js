/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.19 · Never Tired of Hearing
   Source: https://vedabase.io/en/library/sb/1/1/19/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/19",{
  title:"Never Tired of Hearing",
  source:"https://vedabase.io/en/library/sb/1/1/19/",
  hook:"A new video game is thrilling for a week, then it sits on the shelf. Why do some people read the same book about Kṛṣṇa all their lives and still say it gets better?",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī, their teacher",
    place:"The Naimiṣa forest, during a long sacrifice",
    mood:"Eager, hungry to hear more",
    scene:"Thousands of sages have gathered in the forest of Naimiṣāraṇya. They have already asked Sūta Gosvāmī to tell them about Kṛṣṇa. Now they explain why they keep asking: they never get tired of hearing about Him. For those who love Kṛṣṇa, every story tastes sweeter at every step."
  },
  facts:[
    {q:"What do the sages say they never get tired of?",opts:["Hearing the pastimes of the Lord","Eating sweets","Sitting in the forest"],a:0,
     fact:"“vayaṁ tu na vitṛpyāmaḥ”: we never become tired. They mean tired of hearing the Lord’s pastimes (uttama-śloka-vikrame).",src:"Verse"},
    {q:"What does uttama-śloka mean?",opts:["The Lord, who is praised with the best prayers","A very long book","A clever poet"],a:0,
     fact:"uttama-śloka describes the Lord, who is glorified by excellent hymns and prayers.",src:"Verse"},
    {q:"How often do the stories taste sweet to those who love them?",opts:["At every step","Only the first time","Only on festival days"],a:0,
     fact:"“svādu svādu pade pade”: relishable, sweeter and sweeter, at every step.",src:"Verse"},
    {q:"According to Śrīla Prabhupāda, which books can you read all your life and keep finding something new?",opts:["The Bhagavad-gītā and the Śrīmad-Bhāgavatam","Old newspapers","A phone book"],a:0,
     fact:"The purport says one may read the Gītā and the Bhāgavatam throughout life and still find new light in them.",src:"Purport"},
    {q:"How does the purport describe ordinary news compared with news about the Lord?",opts:["Ordinary news is static; news of the Lord is dynamic","Both are exactly the same","Ordinary news is always better"],a:0,
     fact:"Śrīla Prabhupāda says mundane news is static while transcendental news is dynamic, because spirit is dynamic.",src:"Purport"}
  ],
  words:[
    {clue:"Sweet, relishable",tiles:["svā","du"],extra:["ka","mi"],word:"svādu",means:"sweet, relishable"},
    {clue:"The Lord, praised with the best prayers",tiles:["ut","ta","ma","ślo","ka"],extra:["ru","pi"],word:"uttama-śloka",means:"the Lord, glorified by excellent prayers"},
    {clue:"Those who know the taste",tiles:["ra","sa","jñā","nām"],extra:["lo","ve"],word:"rasajñānām",means:"of those who can relish the mellows (rasa-jñānām)"}
  ],
  purport:{
    intro:"Here are the main points of Śrīla Prabhupāda’s purport for Curious Learners.",
    points:[
      "Ordinary stories, fiction and history are very different from the pastimes of the Lord.",
      "Great histories like the Rāmāyaṇa, the Mahābhārata and the Purāṇas tell of the Lord’s incarnations, so they stay fresh however many times you read them.",
      "You can read the Bhagavad-gītā or the Bhāgavatam your whole life and keep finding something new.",
      "Ordinary news is static, like something standing still. News of the Lord is dynamic, alive and growing, because spirit is dynamic.",
      "Worldly things soon make us feel full and tired of them. Hearing about the Lord never does.",
      "Books about the Lord grow brighter and clearer the more we study them and understand them."
    ]
  },
  duel:{
    title:"Logic Duel: Why Doesn’t It Get Old?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You proved why Kṛṣṇa’s stories stay fresh, from the verse and the purport.",
    rounds:[
      {lvl:1,claim:"The sages had heard enough and wanted to stop.",verdict:false,
       why:[{t:"They say “vayaṁ tu na vitṛpyāmaḥ”: we never get tired of hearing.",ok:true},{t:"They were busy with other work.",msg:"Look at what the sages actually say in the first line."},{t:"Sūta Gosvāmī ran out of stories.",msg:"The verse is about the listeners. What do they say about themselves?"}],
       explain:"Far from stopping, they ask for more, because the Lord’s pastimes never make them tired.",src:"Verse"},
      {lvl:1,claim:"A story about Kṛṣṇa tastes sweeter at every step to those who love Him.",verdict:true,
       why:[{t:"The verse says “svādu svādu pade pade” for those who relish (rasa-jñānām).",ok:true},{t:"Because it is always a new story.",msg:"The verse says sweet at every step, even when you hear it again. Who enjoys it?"},{t:"Because it has sweets in it.",msg:"Ha! The sweetness is about the taste of hearing. Find the words in the verse."}],
       explain:"The sweetness is for rasa-jñānām, those who have a taste for Kṛṣṇa. The taste grows as we hear.",src:"Verse"},
      {lvl:2,claim:"Reading the Bhāgavatam once is enough to know everything in it.",verdict:false,
       why:[{t:"The purport says you can read it all your life and keep finding new light.",ok:true},{t:"It is too short to read again.",msg:"The Bhāgavatam is a big book. What does the purport say about reading it for a lifetime?"},{t:"Only teachers can read it twice.",msg:"The purport speaks about anyone who reads it. What do they keep finding?"}],
       explain:"Śrīla Prabhupāda says one can read the Gītā and the Bhāgavatam throughout life and still find new light in them.",src:"Purport"},
      {lvl:2,claim:"Yesterday’s news and the Lord’s pastimes get old in the same way.",verdict:false,
       why:[{t:"The purport says mundane news is static, but news of the Lord is dynamic, because spirit is dynamic.",ok:true},{t:"Because news is always on television.",msg:"Think about the purport’s two words: static and dynamic."},{t:"Because old things are always bad.",msg:"The purport isn’t saying old is bad. Why do the Lord’s pastimes stay fresh?"}],
       explain:"Something static stands still and soon feels stale. Something dynamic, alive, keeps growing. That is the difference the purport points out.",src:"Purport"},
      {lvl:1,claim:"Worldly fun soon leaves us feeling full, but hearing about the Lord does not.",verdict:true,
       why:[{t:"The purport says worldly activities quickly satisfy and tire us, while devotional ones never do.",ok:true},{t:"Because worldly fun is always naughty.",msg:"The purport isn’t calling fun naughty. What happens after a while?"},{t:"Because hearing is easier than playing.",msg:"It is not about easy or hard. Look at what the purport says about getting tired."}],
       explain:"Even a favourite game or snack can feel like “enough” after a while. The sages never feel that about Kṛṣṇa.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: The Second Listen",
    intro:"The sages heard Kṛṣṇa’s stories again and again and found them sweeter each time. This week, test it for yourself: hear one Kṛṣṇa story more than once and look for something new.",
    options:[
      "New detail hunt: hear the same Kṛṣṇa story on three different days. Each time, write or draw one detail you didn’t notice before.",
      "Story swap: ask two different people to tell you the same Kṛṣṇa story. Compare what each one noticed.",
      "Boredom check: write down one toy, show or game that felt exciting at first and boring later. Then write one Kṛṣṇa story that still feels fresh."
    ]
  },
  puppy:{
    focus:"svādu svādu",focusMeans:"sweeter and sweeter",
    link:"The sages listened so closely that every word tasted sweet. Training your mind to stay with one thing for a few calm breaths helps you listen that way too."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.19. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped who speaks, what they never tire of, who enjoys it and why it stays fresh.",
    slots:[
      {q:"Who is speaking?",a:"The sages of Naimiṣāraṇya",src:"Verse and purport"},
      {q:"To whom are they speaking?",a:"Sūta Gosvāmī",src:"Verse and purport"},
      {q:"What do they never get tired of?",a:"Hearing the Lord’s pastimes",src:"Verse"},
      {q:"How is the Lord described?",a:"uttama-śloka, praised with the best prayers",src:"Verse"},
      {q:"Who finds it sweet at every step?",a:"Those who have a taste for Him (rasa-jñānām)",src:"Verse"},
      {q:"How is ordinary news described?",a:"Static, soon stale",src:"Purport"},
      {q:"How is news of the Lord described?",a:"Dynamic, always fresh",src:"Purport"}
    ],
    extra:["A cooking competition","A race to finish the book first"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.19.",
  anchors:{
    c:"vayaṁ tu na vitṛpyāmaḥ, “we never tire”, with the purport on why the Lord’s pastimes stay fresh while ordinary news goes stale.",
    a:"svādu svādu pade pade and rasa-jñānām: the taste grows step by step for those who love to hear; the purport’s static and dynamic news.",
    r:"yac-chṛṇvatām, “for those who hear”: the Field Mission practises hearing a story again, and the Mind-Puppy routine trains the steady attention that good listening needs."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.19 (paraphrased from Śrīla Prabhupāda’s translation): the sages tell Sūta Gosvāmī that they never tire of hearing the transcendental pastimes of the Lord, who is glorified by hymns and prayers; those who have developed a taste for a relationship with Him relish hearing His pastimes at every moment. Please read the exact translation on Vedabase.",
      "We have used the purport’s main points: the difference between mundane stories and the Lord’s pastimes; the Rāmāyaṇa, Mahābhārata and Purāṇas staying fresh; lifelong reading of the Gītā and Bhāgavatam; static and dynamic news; and how devotional hearing never satiates.",
      "Approach for ages 8–11 (C-A-R): the purport also places mundane literature in the mode of ignorance, explains why impersonalists who repeat “ahaṁ brahmāsmi” find it stale and turn to the Bhāgavatam, and calls Māyāvāda philosophy mundane. We leave those comparisons for older readers. Present this verse as an invitation to enjoy hearing, never as a reason to look down on other children’s books, games or hobbies.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
