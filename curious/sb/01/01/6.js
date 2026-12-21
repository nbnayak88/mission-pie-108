/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.06 · The Spotless Teacher
   Source: https://vedabase.io/en/library/sb/1/1/6/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/6",{
  title:"The Spotless Teacher",
  source:"https://vedabase.io/en/library/sb/1/1/6/",
  hook:"What makes someone a teacher you can really trust: how clever they are, or how they live? In the sixth verse of the Bhāgavatam, the sages say it’s both.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī, seated on the vyāsāsana",
    place:"Naimiṣāraṇya, during the great sacrifice",
    mood:"Respectful, warm and appreciative",
    scene:"The sages have given Sūta Gosvāmī the seat of honour. Now they speak for the first time. Before asking their questions, they praise him: he is free from vice, and he has studied the Purāṇas, the histories and the scriptures of religion, and explained them to others."
  },
  facts:[
    {q:"Who is speaking in this verse?",opts:["The sages of Naimiṣāraṇya","Vyāsadeva","King Parīkṣit"],a:0,
     fact:"The verse begins “ṛṣayaḥ ūcuḥ”: the sages said.",src:"Verse"},
    {q:"What do the sages call Sūta?",opts:["Anagha, free from all vice","A beginner","A king"],a:0,
     fact:"“anagha”: one who is free from all vice.",src:"Verse"},
    {q:"Which books has Sūta studied and explained?",opts:["The Purāṇas, histories and scriptures of religion","Only cookery books","No books at all"],a:0,
     fact:"“purāṇāni setihāsāni … dharma-śāstrāṇi”: the Purāṇas with the histories, and the scriptures of religious life.",src:"Verse"},
    {q:"Which two activities does Śrīla Prabhupāda say are most important for spiritual progress?",opts:["Hearing (śravaṇa) and explaining (kīrtana)","Running and jumping","Writing and drawing"],a:0,
     fact:"The purport says hearing and explaining are more important than mere reading, and calls them śravaṇa and kīrtana.",src:"Purport"},
    {q:"Which famous histories does the purport include in the Vedic literature?",opts:["The Mahābhārata and the Rāmāyaṇa","Modern comics","The daily newspaper"],a:0,
     fact:"The purport says the Purāṇas and histories such as the Mahābhārata and Rāmāyaṇa are part of the Vedas.",src:"Purport"}
  ],
  words:[
    {clue:"Free from all vice",tiles:["a","na","gha"],extra:["ru","so"],word:"anagha",means:"sinless, faultless"},
    {clue:"Hearing",tiles:["śra","va","ṇa"],extra:["mi","to"],word:"śravaṇa",means:"hearing about Kṛṣṇa"},
    {clue:"Explaining, glorifying",tiles:["kīr","ta","na"],extra:["pu","ve"],word:"kīrtana",means:"explaining or chanting about Kṛṣṇa"}
  ],
  purport:{
    intro:"This purport explains what makes someone fit to sit in the teacher’s seat. Here are the main points for Curious Learners.",
    points:[
      "A gosvāmī is a true representative of Vyāsadeva, and he must be free from bad habits.",
      "Only a person with a spotless character should sit on the vyāsāsana and teach.",
      "A teacher must also know the holy scriptures well.",
      "The Purāṇas and histories such as the Mahābhārata and Rāmāyaṇa are part of the Vedic literature.",
      "Hearing and explaining are more important than just reading. Hearing is called śravaṇa, and explaining is called kīrtana.",
      "Only someone who has humbly heard from a proper teacher can explain correctly."
    ]
  },
  duel:{
    title:"Logic Duel: What Makes a Good Teacher?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You know what the sages and Śrīla Prabhupāda look for in a teacher.",
    rounds:[
      {lvl:1,claim:"A teacher of the Bhāgavatam only needs to be clever; how he lives doesn’t matter.",verdict:false,
       why:[{t:"The sages call Sūta anagha, free from vice, and the purport says a teacher must have spotless character.",ok:true},{t:"Cleverness is everything.",msg:"What word do the sages use for Sūta first?"},{t:"Teachers never have bad habits.",msg:"The purport sets a standard. What is it?"}],
       explain:"Character comes first in the verse: anagha. Knowledge comes next.",src:"Verse and purport"},
      {lvl:1,claim:"Sūta had studied the Purāṇas and also explained them to others.",verdict:true,
       why:[{t:"The verse says they were ākhyātāni, explained, and adhītāni, thoroughly studied.",ok:true},{t:"He only read them silently.",msg:"Find the word ākhyātāni. What does it mean?"},{t:"He had never seen them.",msg:"The sages say the opposite. Check the verse."}],
       explain:"Sūta both learned and taught, which is why the sages trusted him.",src:"Verse"},
      {lvl:2,claim:"Reading a holy book alone is always better than hearing it from someone.",verdict:false,
       why:[{t:"The purport says hearing (śravaṇa) and explaining (kīrtana) are more important than mere reading.",ok:true},{t:"Reading alone is fastest.",msg:"What does the purport say about hearing and reading?"},{t:"Books should never be read.",msg:"Reading is good, but the purport ranks something higher. What?"}],
       explain:"Knowledge is truly taken in by hearing from a qualified person and sharing it.",src:"Purport"},
      {lvl:2,claim:"Anyone can explain the Bhāgavatam correctly, even without hearing it from a teacher.",verdict:false,
       why:[{t:"The purport says only one who has humbly heard from a proper source can explain correctly.",ok:true},{t:"Explaining needs no learning.",msg:"How did Sūta learn? Check adhītāni."},{t:"Only kings can explain it.",msg:"The purport names a different qualification. What is it?"}],
       explain:"First hear humbly, then explain: that is the order of śravaṇa and kīrtana.",src:"Purport"},
      {lvl:1,claim:"The Mahābhārata and Rāmāyaṇa are counted as part of the Vedic literature.",verdict:true,
       why:[{t:"The purport says the Purāṇas and histories such as the Mahābhārata and Rāmāyaṇa are part of the Vedas.",ok:true},{t:"They are just story books.",msg:"The purport includes them in something bigger. What?"},{t:"The purport doesn’t mention them.",msg:"It does! Check the list of histories."}],
       explain:"The verse’s word setihāsāni, with the histories, points to these great works.",src:"Verse and purport"}
    ]
  },
  mission:{
    title:"Field Mission: Hear and Share",
    intro:"The purport says hearing and explaining are the main ways to grow spiritually. This week, practise both.",
    options:[
      "Story relay: hear one Bhāgavatam story from a grown-up, then tell it to a younger child or a friend the next day.",
      "Good-habit check: choose one habit that helps you be a good example, like telling the truth or keeping your room tidy, and keep it all week.",
      "Teacher thank-you: write a card to a teacher who lives what they teach, telling them what you learned from their example."
    ]
  },
  puppy:{
    focus:"śravaṇa",focusMeans:"hearing",
    link:"The purport says śravaṇa, hearing, comes before kīrtana, explaining. A calm, steady mind is the best listener."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.6. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped who speaks, to whom, what they praise and why it matters.",
    slots:[
      {q:"Who is speaking?",a:"The sages of Naimiṣāraṇya",src:"Verse"},
      {q:"To whom?",a:"Sūta Gosvāmī",src:"Verse"},
      {q:"What do they call him?",a:"Anagha, free from vice",src:"Verse"},
      {q:"What has he studied?",a:"Purāṇas, histories and religious scriptures",src:"Verse"},
      {q:"What else has he done?",a:"Explained them to others",src:"Verse"},
      {q:"What must a teacher’s character be like?",a:"Spotless",src:"Purport"},
      {q:"What are the two main practices?",a:"Hearing (śravaṇa) and explaining (kīrtana)",src:"Purport"}
    ],
    extra:["A football coach’s whistle","A library late fee"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.6.",
  anchors:{
    c:"anagha, free from vice: the purport’s standard of spotless character for the teacher’s seat.",
    a:"purāṇāni setihāsāni … dharma-śāstrāṇi: the scriptures Sūta studied, including the Mahābhārata and Rāmāyaṇa.",
    r:"ākhyātāny apy adhītāni: the Field Mission practises hearing and sharing (śravaṇa and kīrtana), and the Mind-Puppy routine trains a steady listening mind."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.6 (paraphrased from Śrīla Prabhupāda’s translation): The sages said: Respected Sūta Gosvāmī, you are completely free from all vice. You are well versed in all the scriptures famous for religious life, and in the Purāṇas and the histories, for you have gone through them under proper guidance and have also explained them. Please read the exact translation on Vedabase.",
      "We have used the purport’s points on the gosvāmī as Vyāsadeva’s representative, spotless character for the vyāsāsana, knowledge of scripture, the Purāṇas and histories (Mahābhārata, Rāmāyaṇa) as Vedic literature, hearing and explaining (śravaṇa and kīrtana) over mere reading, and learning by submissive hearing.",
      "Approach for ages 8–11 (C-A-R): the purport names four major vices (illicit sex, animal slaughter, intoxication and speculative gambling). For this age we say only ‘free from bad habits’; parents may explain further as they judge best. Use the lesson to admire good examples, never to judge or gossip about adults the children know.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
