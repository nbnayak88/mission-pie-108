/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.08 · The Student Teachers Trust
   Source: https://vedabase.io/en/library/sb/1/1/8/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/8",{
  title:"The Student Teachers Trust",
  source:"https://vedabase.io/en/library/sb/1/1/8/",
  hook:"Have you noticed some teachers share extra tips with certain students? In this verse the sages explain why Sūta Gosvāmī received every treasure his teachers had.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī, their learned speaker",
    place:"The forest of Naimiṣāraṇya, during a long sacrifice",
    mood:"Respectful, confident and eager to learn",
    scene:"Thousands of sages have gathered in the Naimiṣa forest. In the previous verses they praised Sūta Gosvāmī for studying all the scriptures under great teachers like Vyāsadeva. Now they explain why they trust him: he was a gentle, devoted student, so his teachers held nothing back from him."
  },
  facts:[
    {q:"What word do the sages use to address Sūta in this verse?",opts:["saumya, gentle one","rājan, O king","vīra, O warrior"],a:0,
     fact:"The sages call him saumya, which means gentle or pure-hearted. Their trust in him begins with his character.",src:"Verse"},
    {q:"Why did Sūta’s teachers give him all their favour?",opts:["Because he was a humble, devoted student","Because he paid them the most money","Because he was the loudest in class"],a:0,
     fact:"The verse says teachers share even confidential knowledge with a snigdha śiṣya, a loving, devoted disciple.",src:"Verse"},
    {q:"According to the purport, what is the key to success in spiritual life?",opts:["Pleasing one’s spiritual master and receiving his blessings","Reading as many books as possible alone","Winning debates"],a:0,
     fact:"Śrīla Prabhupāda says success depends on satisfying the spiritual master and receiving his sincere blessings.",src:"Purport"},
    {q:"Whose prayers to the spiritual master does Śrīla Prabhupāda mention?",opts:["Śrīla Viśvanātha Cakravartī Ṭhākura’s","Arjuna’s","King Parīkṣit’s"],a:0,
     fact:"He refers to the famous eight verses Viśvanātha Cakravartī Ṭhākura wrote in praise of the spiritual master.",src:"Purport"},
    {q:"Which great teacher favoured Sūta Gosvāmī, according to the purport?",opts:["Śrīla Vyāsadeva","Rāvaṇa","Duryodhana"],a:0,
     fact:"Sūta’s learned and self-realized teachers, including Vyāsadeva, gave him their full favour because he was qualified.",src:"Purport"}
  ],
  words:[
    {clue:"Gentle, pure-hearted one",tiles:["sau","mya"],extra:["ka","ri"],word:"saumya",means:"gentle one"},
    {clue:"Of the disciple",tiles:["śi","ṣya","sya"],extra:["ma","no"],word:"śiṣyasya",means:"of the disciple"},
    {clue:"The spiritual teachers",tiles:["gu","ra","vaḥ"],extra:["dhī","pu"],word:"guravaḥ",means:"the spiritual masters"}
  ],
  purport:{
    intro:"This purport is short and clear. Here are its main points for Curious Learners.",
    points:[
      "Success in spiritual life depends on pleasing one’s spiritual master and receiving his sincere blessings.",
      "Śrīla Viśvanātha Cakravartī Ṭhākura wrote eight famous verses praising the spiritual master.",
      "Those verses say that by the teacher’s kindness we receive Kṛṣṇa’s kindness; without it, progress is very hard.",
      "A disciple should be humble and willing to follow a genuine spiritual teacher.",
      "Sūta Gosvāmī had all these qualities, so his great teachers, including Vyāsadeva, gave him their full favour.",
      "That is why the sages of Naimiṣāraṇya trusted Sūta and were eager to hear from him."
    ]
  },
  duel:{
    title:"Logic Duel: What Makes a Student Trusted?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You found why gentle students receive the most from their teachers.",
    rounds:[
      {lvl:1,claim:"In this verse, Sūta Gosvāmī is speaking to the sages.",verdict:false,
       why:[{t:"The sages are speaking to Sūta, calling him saumya.",ok:true},{t:"Vyāsadeva is speaking to Brahmā.",msg:"Look at who is addressed as saumya. Who is talking to him?"},{t:"Nobody is speaking; it is a list.",msg:"The verse addresses someone directly. Find the word tvaṁ, you."}],
       explain:"From verse 4 onward, the sages led by Śaunaka are asking Sūta questions. Here they explain why they trust him.",src:"Verse"},
      {lvl:1,claim:"Teachers share their deepest knowledge with a gentle, devoted student.",verdict:true,
       why:[{t:"The verse says teachers tell even confidential things to a snigdha śiṣya.",ok:true},{t:"Teachers only share with the cleverest student.",msg:"The verse names a quality, but it isn’t cleverness. Which one?"},{t:"Teachers never share anything special.",msg:"Look for guhyam, confidential. Who receives it?"}],
       explain:"brūyuḥ snigdhasya śiṣyasya guravo guhyam apy uta: teachers reveal even confidential truths to a loving disciple.",src:"Verse"},
      {lvl:2,claim:"In spiritual life, a student can succeed while ignoring the teacher’s guidance.",verdict:false,
       why:[{t:"The purport says success depends on pleasing the spiritual master and receiving his blessings.",ok:true},{t:"Books are enough on their own.",msg:"The purport names something books can’t replace. What is it?"},{t:"Teachers don’t matter after you start.",msg:"Check Viśvanātha Cakravartī’s prayers in the purport."}],
       explain:"Śrīla Prabhupāda explains that the teacher’s satisfaction opens the way to Kṛṣṇa’s mercy.",src:"Purport"},
      {lvl:2,claim:"The sages trusted Sūta because of how he had learned, not just what he knew.",verdict:true,
       why:[{t:"The verse links his knowledge to his teachers’ favour (tad-anugrahāt), which came because he was gentle.",ok:true},{t:"They trusted him because he was famous.",msg:"Fame isn’t mentioned. What does tad-anugrahāt point to?"},{t:"They didn’t really trust him.",msg:"The purport says they were sure he was a bona fide teacher. Why?"}],
       explain:"His knowledge came “by their favour”, and that favour came from his humble, devoted character.",src:"Verse and purport"},
      {lvl:1,claim:"Vyāsadeva was one of Sūta Gosvāmī’s teachers.",verdict:true,
       why:[{t:"The purport names Vyāsadeva among the teachers who favoured Sūta.",ok:true},{t:"Vyāsadeva was Sūta’s student.",msg:"Check the purport. Who taught whom?"},{t:"They never met.",msg:"The purport names him directly. Look again."}],
       explain:"Sūta learned from great, self-realized teachers, including Vyāsadeva, the compiler of the Bhāgavatam.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Be a saumya student",
    intro:"Sūta’s teachers trusted him because he was gentle and devoted. This week, practise being the kind of student a teacher loves to teach.",
    options:[
      "Thank-you note: write a short card to a teacher, coach or parent who has taught you something, saying exactly what you learned.",
      "Question of the day: each day ask one respectful question in class or at home, and listen to the whole answer before speaking.",
      "Helper hands: offer one small help to a teacher this week, like tidying books or carrying something, without being asked."
    ]
  },
  puppy:{
    focus:"saumya",focusMeans:"gentle one",
    link:"The sages trusted Sūta because he was saumya, gentle. A calm, steady mind is what lets you listen gently instead of rushing to speak."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.8. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped who speaks, to whom, why the teachers shared and what the sages ask.",
    slots:[
      {q:"Who is speaking?",a:"The sages of Naimiṣāraṇya",src:"Verse"},
      {q:"Whom do they address?",a:"Sūta Gosvāmī, the gentle one",src:"Verse"},
      {q:"What did his teachers give him?",a:"All their favour and knowledge",src:"Verse"},
      {q:"What kind of student receives confidential knowledge?",a:"A humble, devoted disciple",src:"Verse"},
      {q:"What is the key to spiritual success?",a:"Pleasing the spiritual master",src:"Purport"},
      {q:"Which great teacher favoured Sūta?",a:"Śrīla Vyāsadeva",src:"Purport"},
      {q:"What do the sages ask Sūta to do?",a:"Tell them all he has learned",src:"Verse"}
    ],
    extra:["A cricket match","Sūta’s new chariot"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.8.",
  anchors:{
    c:"saumya and tad-anugrahāt: Sūta knows the truth by his teachers’ favour, earned through gentleness.",
    a:"brūyuḥ snigdhasya śiṣyasya guravo guhyam: teachers share deeply with a devoted student, and the purport says pleasing the teacher is the key to success.",
    r:"saumya, gentle one: the Field Mission practises being a trusted student, and the Mind-Puppy routine trains the calm that gentle listening needs."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.8 (paraphrased from Śrīla Prabhupāda’s translation): the sages tell Sūta Gosvāmī that, because he is submissive, his spiritual masters have given him all the favours shown to a gentle disciple, so he can tell them everything he has learned from them. Teachers reveal even confidential knowledge to a humble, devoted student. Please read the exact translation on Vedabase.",
      "We have used all the main points of the short purport: pleasing the spiritual master as the key to success, Viśvanātha Cakravartī Ṭhākura’s prayers to the spiritual master, the need for a submissive attitude toward a bona fide teacher, Sūta’s qualifications and Vyāsadeva’s favour, and the sages’ confidence in him.",
      "Approach for ages 8–11 (C-A-R): the purport speaks of obedience to a bona fide spiritual master. For this age we present it as respect, gratitude and willingness to learn, and we remind children that respect never means doing something that feels unsafe or keeping a secret from their parents. If a child mentions any adult asking them to keep secrets, follow your safeguarding procedures.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
