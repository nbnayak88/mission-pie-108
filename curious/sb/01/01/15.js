/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.15 · The River and the Saint
   Source: https://vedabase.io/en/library/sb/1/1/15/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/15",{
  title:"The River and the Saint",
  source:"https://vedabase.io/en/library/sb/1/1/15/",
  hook:"Millions of people travel to bathe in the holy Ganges. Yet the sages in this verse say there is something that purifies even faster. What could beat the Ganges?",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī, whom they address by name",
    place:"The holy forest of Naimiṣāraṇya",
    mood:"Admiring, humble and grateful",
    scene:"The sages have just praised the power of Kṛṣṇa’s holy name. Now they praise His devotees. They compare two ways of becoming pure: bathing in the Ganges again and again, and simply coming close to a great sage who has taken full shelter of Kṛṣṇa’s lotus feet."
  },
  facts:[
    {q:"How does the Ganges water purify, according to the verse?",opts:["Through prolonged use, again and again","Instantly, with one drop","It does not purify at all"],a:0,
     fact:"“svardhuny-āpo ’nusevayā”: the water of the Ganges purifies by being used over time.",src:"Verse"},
    {q:"How quickly do the sages who have taken shelter of Kṛṣṇa’s feet purify others?",opts:["At once, simply by association","After many years of study","Only on holy days"],a:0,
     fact:"“sadyaḥ punanty upaspṛṣṭāḥ”: they purify at once, simply by contact or association.",src:"Verse"},
    {q:"Who can take shelter of Kṛṣṇa’s lotus feet, according to the purport?",opts:["Anyone, whatever their birth","Only people from special families","Only priests"],a:0,
     fact:"Śrīla Prabhupāda cites the Bhagavad-gītā: anyone, whatever their birth, can take shelter of the Lord and go back to Godhead.",src:"Purport"},
    {q:"What does taking shelter of the Lord’s feet mean, says the purport?",opts:["Taking shelter of His pure devotees","Touching a statue","Walking barefoot"],a:0,
     fact:"The purport explains that taking shelter of the Lord’s lotus feet means taking shelter of His pure devotees.",src:"Purport"},
    {q:"Why are pure devotees given names like Prabhupāda or Viṣṇupāda?",opts:["They represent the Lord’s lotus feet","They are very tall","They live near rivers"],a:0,
     fact:"Śrīla Prabhupāda explains that such devotees represent the lotus feet of the Lord, so they are called Prabhupāda and Viṣṇupāda.",src:"Purport"}
  ],
  words:[
    {clue:"Great sages",tiles:["mu","na","yaḥ"],extra:["ri","so"],word:"munayaḥ",means:"great sages"},
    {clue:"They purify",tiles:["pu","nan","ti"],extra:["ka","me"],word:"punanti",means:"sanctify, make pure"},
    {clue:"The sacred Ganges",tiles:["svar","dhu","nī"],extra:["la","po"],word:"svardhunī",means:"the sacred Ganges"}
  ],
  purport:{
    intro:"Here are the main points of the purport for Curious Learners.",
    points:[
      "Pure devotees of the Lord are even more powerful in purifying than the Ganges.",
      "The Ganges gives spiritual benefit through long use; a pure devotee’s mercy can purify at once.",
      "The Bhagavad-gītā says anyone, whatever their birth, can take shelter of the Lord and return to Him.",
      "Taking shelter of the Lord’s lotus feet means taking shelter of His pure devotees, who are called Prabhupāda or Viṣṇupāda.",
      "Devotees are honoured like the Lord because they do His most confidential work: helping lost souls come home to Him.",
      "A sincere student honours the spiritual master as the Lord’s representative, but thinks of himself as a humble servant of the Lord’s servants."
    ]
  },
  duel:{
    title:"Logic Duel: What Purifies Fastest?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You showed how pure devotees purify others, and why we honour them.",
    rounds:[
      {lvl:1,claim:"The verse says the Ganges has no spiritual power.",verdict:false,
       why:[{t:"It says the Ganges does purify, through prolonged use.",ok:true},{t:"It says rivers are only for swimming.",msg:"Look at svardhuny-āpo ’nusevayā. What does the Ganges water do?"},{t:"It never mentions the Ganges.",msg:"It does! Find the word svardhunī."}],
       explain:"The Ganges is sacred and purifying. The sages’ point is that pure devotees purify even more quickly.",src:"Verse"},
      {lvl:1,claim:"Only people born in certain families can take shelter of Kṛṣṇa.",verdict:false,
       why:[{t:"The purport quotes the Gītā: anyone, whatever their birth, can take shelter.",ok:true},{t:"Kṛṣṇa only accepts very rich people.",msg:"The purport says something very different. Who can take shelter?"},{t:"Nobody can take shelter of Kṛṣṇa.",msg:"The verse speaks of sages who have taken shelter. And the purport says who else can."}],
       explain:"Śrīla Prabhupāda cites the Bhagavad-gītā to show the door is open to everyone.",src:"Purport"},
      {lvl:2,claim:"To take shelter of Kṛṣṇa’s lotus feet, we take shelter of His pure devotees.",verdict:true,
       why:[{t:"The purport says this directly, and that is why such devotees are called Prabhupāda or Viṣṇupāda.",ok:true},{t:"Because devotees have big feet.",msg:"It isn’t about size! What do the devotees represent?"},{t:"Because Kṛṣṇa is too busy to help.",msg:"That’s not the reason. Why does the purport connect devotees with the Lord’s feet?"}],
       explain:"Pure devotees represent the Lord’s lotus feet, so coming close to them is coming close to Kṛṣṇa.",src:"Purport"},
      {lvl:2,claim:"Pure devotees are honoured like the Lord because they do His most confidential service.",verdict:true,
       why:[{t:"The purport says they help bring lost souls back to Kṛṣṇa, which is the Lord’s own wish.",ok:true},{t:"Because they ask everyone to praise them.",msg:"The purport says the true disciple stays humble. Why are devotees honoured?"},{t:"Because they never make mistakes about anything.",msg:"The purport gives a different reason. What service do they do for Kṛṣṇa?"}],
       explain:"They are honoured for whom they serve and what they do: bringing souls home to Kṛṣṇa.",src:"Purport"},
      {lvl:1,claim:"Just being close to a great devotee can help purify a person.",verdict:true,
       why:[{t:"upaspṛṣṭāḥ: simply by association, they purify at once.",ok:true},{t:"Because they wear special clothes.",msg:"Clothes aren’t mentioned. What word in the verse means association?"},{t:"Because they live in a forest.",msg:"Look for upaspṛṣṭāḥ. What does it say happens?"}],
       explain:"The verse’s key word is upaspṛṣṭāḥ, contact or association. Good company changes us.",src:"Verse"}
    ]
  },
  mission:{
    title:"Field Mission: Good-company detective",
    intro:"The sages say being close to Kṛṣṇa’s devotees purifies us quickly. This week, notice how the people around you affect your heart, and choose to spend time with devotees.",
    options:[
      "Company check: each evening, write one person you spent time with today and how you felt afterwards: lighter, the same or heavier.",
      "Devotee time: with your family, spend one hour at a temple programme, kīrtana or Sunday school, and sit close enough to really listen.",
      "Thank-you card: make a card for a devotee who has helped you love Kṛṣṇa more, and give it to them with your family."
    ]
  },
  puppy:{
    focus:"pāda",focusMeans:"lotus feet",
    link:"Taking shelter of the Lord’s lotus feet means staying close to His devotees. A calm, quiet mind helps us really listen when a devotee speaks."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.15. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped the two ways of purifying, how fast each works, and why we honour pure devotees.",
    slots:[
      {q:"Who is being spoken to?",a:"Sūta Gosvāmī",src:"Verse"},
      {q:"Whose feet have the sages taken shelter of?",a:"The Lord’s lotus feet",src:"Verse"},
      {q:"How do the sages purify others?",a:"At once, simply by association",src:"Verse"},
      {q:"How does the Ganges purify?",a:"Through prolonged use",src:"Verse"},
      {q:"Who can take shelter of the Lord?",a:"Anyone, whatever their birth",src:"Purport"},
      {q:"Why are devotees called Prabhupāda?",a:"They represent the Lord’s lotus feet",src:"Purport"},
      {q:"How does a sincere disciple see himself?",a:"As a servant of the Lord’s servants",src:"Purport"}
    ],
    extra:["A boat race on the Ganges","A list of the sages’ favourite foods"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.15.",
  anchors:{
    c:"sadyaḥ punanty upaspṛṣṭāḥ, “they purify at once by association”, compared with the Ganges’ slower purification.",
    a:"yat-pāda-saṁśrayāḥ, with the purport: taking shelter of the Lord’s feet means taking shelter of His pure devotees.",
    r:"pāda, lotus feet: the Field Mission seeks good company, and the Mind-Puppy routine helps us listen well when devotees speak."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.15 (paraphrased from Śrīla Prabhupāda’s translation): the sages tell Sūta that great sages who have completely taken shelter of the Lord’s lotus feet can sanctify others immediately upon contact, whereas the water of the Ganges sanctifies only after prolonged use. Please read the exact translation on Vedabase.",
      "The purport explains that pure devotees purify more powerfully than the Ganges; that anyone may take shelter of the Lord, as the Gītā says; that taking shelter of His feet means taking shelter of pure devotees, called Prabhupāda or Viṣṇupāda; that they are honoured for doing the Lord’s most confidential service; and that a sincere disciple honours the spiritual master while remaining a humble servant of the Lord’s servants.",
      "Approach for ages 8–11 (C-A-R): we mention that anyone, whatever their birth, can take shelter, without going into the purport’s list of social classes. The idea that the spiritual master is honoured as equal to the Lord is introduced simply as respect for His representative; deeper discussion is for older readers. Speak of the Ganges with respect; the comparison praises devotees, it does not belittle the river.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. ‘Good company’ means company that families and trusted adults know and approve; children should be with a parent or carer at programmes, and no adult should ever ask a child to keep secrets. The Mind-Puppy routine uses ordinary breathing, is optional, and progress is saved only in this browser."
    ]
  }
});
