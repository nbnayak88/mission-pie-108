/* Curious Learners (NEP-B, ages 8–11) · BG 01.01 · The Question That Opens the Gītā
   Source: https://vedabase.io/en/library/bg/1/1/ (verse, word meanings and purport). Retold, not quoted, except the translation in the parent note. */
PIE_CURIOUS.define("bg/1/1",{
  title:"The Question That Opens the Gītā",
  source:"https://vedabase.io/en/library/bg/1/1/",
  hook:"How could a man sitting in a palace room see a field far away? And what does a king’s question tell us about his heart?",
  briefing:{
    speaker:"King Dhṛtarāṣṭra",
    listener:"Sañjaya, his secretary",
    place:"The king’s room, far from Kurukṣetra",
    mood:"Worried and unsure",
    scene:"Two groups of one royal family, the Kurus, have gathered at the holy field of Kurukṣetra, ready to fight over the kingdom. The king cannot go there, so he asks Sañjaya what is happening. His question is the very first verse of the Bhagavad-gītā."
  },
  facts:[
    {q:"Who speaks the very first words of the Bhagavad-gītā?",opts:["King Dhṛtarāṣṭra","Lord Kṛṣṇa","Arjuna"],a:0,
     fact:"The Gītā opens with a question from King Dhṛtarāṣṭra to Sañjaya: what did his sons and the sons of Pāṇḍu do at Kurukṣetra? Kṛṣṇa’s teachings come later, but this question sets the scene.",src:"Verse"},
    {q:"How could Sañjaya see a field far away while sitting in the king’s room?",opts:["By the mercy of his teacher, Vyāsa","From a very tall tower","He made a good guess"],a:0,
     fact:"Sañjaya was a student of Vyāsa. Śrīla Prabhupāda explains that by Vyāsa’s mercy, Sañjaya could see the field of Kurukṣetra even while sitting in the king’s room.",src:"Purport"},
    {q:"What special name does the verse give to Kurukṣetra?",opts:["Dharma-kṣetra, a holy place of dharma","The king’s royal garden","An ordinary empty field"],a:0,
     fact:"The verse calls Kurukṣetra dharma-kṣetra, a holy place. Śrīla Prabhupāda explains that the Vedas call it a place of pilgrimage, and that Kṛṣṇa Himself was present there on Arjuna’s side.",src:"Verse and purport"},
    {q:"The king said “my sons” and “the sons of Pāṇḍu”. What did those words show?",opts:["He was setting his nephews apart from his own family","He loved all the boys the same","He had forgotten their names"],a:0,
     fact:"Both groups belonged to one family, the Kurus. Śrīla Prabhupāda explains that by saying “my sons” and “the sons of Pāṇḍu”, the king was separating his nephews from the family, which shows how he was taking sides.",src:"Purport"},
    {q:"How does Śrīla Prabhupāda say we should study the Bhagavad-gītā?",opts:["With help from a devotee of Kṛṣṇa, without adding our own made-up meanings","By guessing what each line means","By reading only the first chapter"],a:0,
     fact:"Śrīla Prabhupāda explains that we should study the Gītā with the help of a devotee of Kṛṣṇa, without our own made-up interpretations, just as Arjuna heard it directly from Kṛṣṇa. Studied this way, it is the highest knowledge, because the Supreme Lord Himself spoke it.",src:"Purport"}
  ],
  words:[
    {clue:"In the place of pilgrimage (the holy field)",tiles:["dhar","ma","kṣe","tre"],extra:["kā","ya"],word:"dharma-kṣetre",means:"in the place of pilgrimage"},
    {clue:"My party (the king’s own sons)",tiles:["mā","ma","kāḥ"],extra:["dha","sañ"],word:"māmakāḥ",means:"my party (sons)"},
    {clue:"The one the king is speaking to",tiles:["sañ","ja","ya"],extra:["ma","kṣe"],word:"sañjaya",means:"O Sañjaya"}
  ],
  purport:{
    intro:"Śrīla Prabhupāda’s purport to this first verse explains how to read the whole Gītā, and what the king’s question really shows.",
    points:[
      "The Bhagavad-gītā is a science of God. We should study it with the help of a devotee of Kṛṣṇa and not add our own made-up meanings.",
      "Arjuna heard the Gītā directly from Kṛṣṇa. When we follow Arjuna’s way of understanding, through the line of teachers, it is greater than all other study, because Kṛṣṇa Himself spoke it.",
      "Kurukṣetra is a holy place mentioned in the Vedas, and Kṛṣṇa was there on Arjuna’s side. The king worried that this holy place would favour the Pāṇḍavas, who were good by nature.",
      "Sañjaya was Vyāsa’s student. By Vyāsa’s mercy he could see the field from the king’s room, so the king asked him what was happening.",
      "Both sides were one family, but the king called only his own sons “mine”. A farmer clears out weeds so the good crop can grow; in the same way, with Kṛṣṇa present, the side that went against dharma would be removed and the good king Yudhiṣṭhira would be established."
    ]
  },
  duel:{
    title:"Logic Duel: Guess or Guide?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You used evidence from the verse and the purport, not guesses. That is how Śrīla Prabhupāda says to study the Gītā.",
    rounds:[
      {lvl:1,claim:"Sañjaya saw the far-off field because he had extra-sharp eyesight.",verdict:false,
       why:[{t:"He saw it by the mercy of his teacher, Vyāsa.",ok:true},{t:"He climbed onto the palace roof to look.",msg:"The purport says he saw it while sitting in the king’s room. Try another reason."},{t:"Someone ran back and told him.",msg:"No messenger is mentioned. Check the purport again."}],
       explain:"Sañjaya’s eyes were ordinary. His teacher’s mercy let him see what no eyes could see from that room.",src:"Purport"},
      {lvl:2,claim:"To understand the Gītā, being clever is enough. You don’t need a teacher.",verdict:false,
       why:[{t:"Śrīla Prabhupāda says to study it with a devotee of Kṛṣṇa, without our own made-up meanings.",ok:true},{t:"The Gītā is too short to need a teacher.",msg:"Its length isn’t the point. What does the purport say about how to study it?"},{t:"Clever people always agree with each other.",msg:"That isn’t what the purport says. Look for the reason about a teacher."}],
       explain:"Even Arjuna, a great hero, heard the Gītā directly from Kṛṣṇa. Learning from a devotee keeps the meaning true, without guesswork.",src:"Purport"},
      {lvl:1,claim:"Kurukṣetra was just an ordinary field with no special meaning.",verdict:false,
       why:[{t:"The verse calls it dharma-kṣetra, a holy place, and Kṛṣṇa was there on Arjuna’s side.",ok:true},{t:"It was the king’s private garden.",msg:"The verse doesn’t say that. What name does it give the field?"},{t:"Nobody had ever been there before.",msg:"It was a famous place of pilgrimage. Try again."}],
       explain:"The Vedas call Kurukṣetra a place of pilgrimage. The king even worried that its holiness would help the Pāṇḍavas.",src:"Verse and purport"},
      {lvl:1,claim:"Dhṛtarāṣṭra’s sons and the sons of Pāṇḍu were really one family.",verdict:true,
       why:[{t:"They were all from the Kuru family, but the king called only his own sons “mine”.",ok:true},{t:"They had never met each other.",msg:"They were cousins who grew up in the same family. Try another reason."},{t:"They all lived in different countries.",msg:"That isn’t in the verse or purport. Look for the family clue."}],
       explain:"They were cousins from one family. By saying “my sons” and “the sons of Pāṇḍu”, the king was setting his nephews apart.",src:"Purport"},
      {lvl:2,claim:"The king’s question “What did they do?” shows he felt calm and sure.",verdict:false,
       why:[{t:"Śrīla Prabhupāda says the king was doubtful and worried about how things would go for his sons.",ok:true},{t:"The king already knew everything that had happened.",msg:"If he knew, he wouldn’t need to ask. Try again."},{t:"Kings never ask questions.",msg:"This king did ask! Look at what the purport says about his feelings."}],
       explain:"The king was far away, unsure and worried. His question shows the fear in his heart about the holy place and about his sons.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Make your field a dharma-kṣetra",
    intro:"Kurukṣetra was a holy field, a place for doing what is right. Your “field” is wherever you spend your day: your class, the playground or home. Pick one way to bring this verse into your field.",
    options:[
      "Learn from a teacher: ask a grown-up who knows the Gītā one question about it this week, and write down the answer.",
      "One family, not sides: after a team game, say “we played well” about everyone, not only your own team.",
      "A fair field: choose one fair or kind thing to do in your class this week, like sharing a turn or including someone left out."
    ]
  },
  puppy:{
    focus:"sañjaya",focusMeans:"the one who listened and reported carefully",
    link:"Sañjaya listened and reported carefully because his teacher helped him. A steady mind is a good listener too."
  },
  blueprint:{
    intro:"Map the parts of BG 1.1. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped who asks, whom, about whom, where, the question, the hidden feeling, and how the answer can come.",
    slots:[
      {q:"Who asks the question?",a:"King Dhṛtarāṣṭra",src:"Verse"},
      {q:"Whom does he ask?",a:"Sañjaya, his secretary",src:"Verse"},
      {q:"About whom?",a:"His sons and the sons of Pāṇḍu",src:"Verse"},
      {q:"Where are they?",a:"Kurukṣetra, the holy field of dharma",src:"Verse"},
      {q:"What is the question?",a:"“What did they do?”",src:"Verse"},
      {q:"What feeling is hidden in the question?",a:"Worry and doubt about his sons",src:"Purport"},
      {q:"How can the answer reach the king?",a:"Sañjaya sees by his teacher Vyāsa’s mercy",src:"Purport"}
    ],
    extra:["Kṛṣṇa speaks first","A picnic in the king’s garden"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped BG 1.1.",
  anchors:{
    c:"dharma-kṣetre kuru-kṣetre · māmakāḥ pāṇḍavāś caiva · sañjaya, with the purport on studying the Gītā through a devotee and on Vyāsa’s mercy.",
    a:"kim akurvata, “what did they do?”, with the purport on the king’s doubt, the holy field, and learning without made-up meanings.",
    r:"samavetāḥ, “assembled”: the blueprint maps who gathered where, and the Mind-Puppy routine trains the steady listening Sañjaya showed."
  },
  note:{
    paras:[
      "Bhagavad-gītā 1.1 (Śrīla Prabhupāda’s translation): “Dhṛtarāṣṭra said: O Sañjaya, after my sons and the sons of Pāṇḍu assembled in the place of pilgrimage at Kurukṣetra, desiring to fight, what did they do?”",
      "In the purport, Śrīla Prabhupāda explains that the Gītā is a theistic science to be understood with the help of a devotee of Kṛṣṇa, without personally motivated interpretation, following Arjuna, who heard it directly from the Lord; understood in this way it surpasses all Vedic study. Kurukṣetra is a place of pilgrimage praised in the Vedas, and Kṛṣṇa was present there on Arjuna’s side. Dhṛtarāṣṭra doubted his sons’ victory and feared the holy place would favour the virtuous Pāṇḍavas. Sañjaya, Vyāsa’s student, could see the field from the king’s room by Vyāsa’s mercy. Though both sides were one family, the king deliberately separated his nephews. Like a farmer removing unwanted plants from a paddy field, with Kṛṣṇa present Duryodhana’s party would be removed and the pious Yudhiṣṭhira established.",
      "Approach for ages 8–11 (C-A-R): learners predict before facts are revealed, build Sanskrit words from Vedabase’s word meanings, defend claims with evidence from the verse and purport, apply the verse in their own “field”, and track a 3-minute breath and chanting focus habit. The conflict is named plainly as a family dispute over a kingdom; fighting details and weapons are left out. Please never call any person a weed, and present the paddy-field example as Śrīla Prabhupāda gives it, about dharma being established, not as a judgement on anyone the child knows. Dhṛtarāṣṭra was blind; if it comes up, make clear that not seeing with the eyes is never a sign of being bad.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
