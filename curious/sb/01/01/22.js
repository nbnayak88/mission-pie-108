/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.22 · Captain for the Crossing
   Source: https://vedabase.io/en/library/sb/1/1/22/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/22",{
  title:"Captain for the Crossing",
  source:"https://vedabase.io/en/library/sb/1/1/22/",
  hook:"Would you sail across a stormy ocean on your own, with no map and no captain? The sages in this verse knew they needed a captain, and they were thrilled to find one.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī",
    place:"The Naimiṣa forest",
    mood:"Grateful and hopeful",
    scene:"The sages are worried about the age they live in, the age of Kali, which makes people lose their good qualities. It is like a huge ocean that is very hard to cross. They feel that providence has brought Sūta Gosvāmī to them, so that he can be the captain of their ship."
  },
  facts:[
    {q:"What do the sages compare Sūta Gosvāmī to?",opts:["The captain of a ship","A king on a throne","A guard at a gate"],a:0,
     fact:"“karṇa-dhāra ivārṇavam”: like the captain (karṇa-dhāraḥ) of a ship on the ocean (arṇavam).",src:"Verse"},
    {q:"Who, the sages say, arranged their meeting with Sūta Gosvāmī?",opts:["Providence (dhātrā)","A lucky coin","Their neighbours"],a:0,
     fact:"“tvaṁ naḥ sandarśito dhātrā”: you have been brought to us by providence.",src:"Verse"},
    {q:"What does sattva-haram mean, describing the age of Kali?",opts:["It wears away people’s good qualities","It makes everyone rich","It brings endless sunshine"],a:0,
     fact:"sattva-haram means that which takes away goodness. The verse calls Kali sattva-haraṁ puṁsām.",src:"Verse"},
    {q:"According to Śrīla Prabhupāda, what is the ship?",opts:["The message of Lord Kṛṣṇa in the Gītā and the Bhāgavatam","A wooden boat in the forest","A school bus"],a:0,
     fact:"The purport says the ship is the message of Lord Kṛṣṇa, in the Bhagavad-gītā and the Śrīmad-Bhāgavatam.",src:"Purport"},
    {q:"Whom should people accept as captain today, according to the purport?",opts:["Sūta Gosvāmī or his genuine representative","Anyone who shouts loudest","Nobody at all"],a:0,
     fact:"The purport says to follow the sages and accept Sūta Gosvāmī, or his bona fide representative, as the captain.",src:"Purport"}
  ],
  words:[
    {clue:"Captain of a ship",tiles:["kar","ṇa","dhā","raḥ"],extra:["mo","li"],word:"karṇa-dhāraḥ",means:"the captain of a ship"},
    {clue:"The ocean",tiles:["ar","ṇa","vam"],extra:["si","pu"],word:"arṇavam",means:"the ocean"},
    {clue:"By providence",tiles:["dhā","trā"],extra:["ku","ne"],word:"dhātrā",means:"by providence"}
  ],
  purport:{
    intro:"Here are the main points of Śrīla Prabhupāda’s purport for Curious Learners.",
    points:[
      "Human life is meant for self-realization: understanding who we really are and our relationship with Kṛṣṇa.",
      "The age of Kali makes it easy to forget this purpose, so it is like a dangerous ocean for human beings.",
      "In this age, people’s good qualities, such as memory, strength and kindness, gradually grow weaker.",
      "Many people are so busy chasing pleasures that they forget self-realization altogether.",
      "Wise people should be careful, and, like the sages, accept a real teacher, Sūta Gosvāmī or his genuine representative, as their captain.",
      "The ship that carries us across is Lord Kṛṣṇa’s message in the Bhagavad-gītā and the Śrīmad-Bhāgavatam."
    ]
  },
  duel:{
    title:"Logic Duel: Can You Cross Alone?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You proved why the sages wanted a captain and a ship.",
    rounds:[
      {lvl:1,claim:"The sages thought they could easily cross the ocean of Kali by themselves.",verdict:false,
       why:[{t:"The verse calls the ocean dustaram, very hard to cross, and they ask Sūta to be their captain.",ok:true},{t:"They were afraid of water.",msg:"The ocean is a comparison. What word describes how hard it is to cross?"},{t:"They had no boat.",msg:"Look for the word dustaram in the verse."}],
       explain:"dustaram means very difficult to cross, so the sages gladly accept Sūta Gosvāmī as their captain.",src:"Verse"},
      {lvl:1,claim:"The sages believed providence brought them to Sūta Gosvāmī.",verdict:true,
       why:[{t:"They say “tvaṁ naḥ sandarśito dhātrā”: you were brought to us by providence.",ok:true},{t:"Because they had booked a meeting.",msg:"Find the word dhātrā in the verse. What does it mean?"},{t:"Because he was lost in the forest.",msg:"The verse says who arranged the meeting. Look again."}],
       explain:"The sages see meeting a real teacher as a gift arranged by providence.",src:"Verse"},
      {lvl:2,claim:"The ship that carries us across is a real wooden boat.",verdict:false,
       why:[{t:"The purport says the ship is the message of Lord Kṛṣṇa in the Gītā and the Bhāgavatam.",ok:true},{t:"It is a ship made of gold.",msg:"The ship is a comparison. What does the purport say it stands for?"},{t:"There is no ship at all.",msg:"The purport names the ship. Find it."}],
       explain:"The captain is the real teacher, and the ship is Kṛṣṇa’s message. Together they carry us across.",src:"Purport"},
      {lvl:2,claim:"In the age of Kali, people’s good qualities grow stronger and stronger.",verdict:false,
       why:[{t:"The verse calls Kali sattva-haram, and the purport says memory, strength and good qualities decline.",ok:true},{t:"Because there are more machines.",msg:"Machines aren’t the point. What does sattva-haram mean?"},{t:"Because everyone is lazy.",msg:"The purport doesn’t blame laziness. What does the age itself do?"}],
       explain:"sattva-haram means it wears away goodness. That is why the sages want a captain and a strong ship.",src:"Verse and purport"},
      {lvl:1,claim:"Today, people can still accept a real captain like Sūta Gosvāmī.",verdict:true,
       why:[{t:"The purport says to accept Sūta Gosvāmī or his bona fide representative as captain.",ok:true},{t:"Because Sūta Gosvāmī is still sitting in the forest.",msg:"The purport mentions someone else too. Who?"},{t:"No, captains are only for the past.",msg:"Read the purport’s advice to wise people today."}],
       explain:"A genuine teacher who carries Sūta Gosvāmī’s message can still guide us across.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Find Your Captains",
    intro:"The sages were grateful to find a captain who knew the way. This week, notice the good guides in your life and spend time on Kṛṣṇa’s ship, His books.",
    options:[
      "Captain thank-you: write or draw a thank-you card for a teacher, parent or grandparent who guides you, and give it to them.",
      "Ship time: read or listen to Kṛṣṇa’s message (a Gītā verse or a Bhāgavatam story) for five minutes on four days this week.",
      "Ask the captain: write down one question about Kṛṣṇa and ask a devotee teacher. Write their answer in your notebook."
    ]
  },
  puppy:{
    focus:"karṇa-dhāraḥ",focusMeans:"the captain",
    link:"A good captain keeps a steady hand on the wheel even when waves come. Training your mind to stay steady for a few calm breaths helps you listen to your guides and hold on to Kṛṣṇa’s ship."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.22. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped the ocean, the captain, the ship and who arranged the meeting.",
    slots:[
      {q:"Who is speaking?",a:"The sages of Naimiṣāraṇya",src:"Verse and purport"},
      {q:"Who is the captain?",a:"Sūta Gosvāmī, or his genuine representative",src:"Verse and purport"},
      {q:"What is the ocean?",a:"The age of Kali",src:"Verse"},
      {q:"What does Kali do to people?",a:"Wears away their good qualities (sattva-haram)",src:"Verse"},
      {q:"Who arranged the meeting?",a:"Providence (dhātrā)",src:"Verse"},
      {q:"What is the ship?",a:"Kṛṣṇa’s message in the Gītā and Bhāgavatam",src:"Purport"},
      {q:"What is human life meant for?",a:"Self-realization",src:"Purport"}
    ],
    extra:["A pirate treasure map","A swimming race"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.22.",
  anchors:{
    c:"karṇa-dhāra ivārṇavam, “like a captain on the ocean”, with the purport’s ship of Kṛṣṇa’s message.",
    a:"dustaram and sattva-haram: the age is hard to cross and wears away goodness; the purport says to accept a real teacher as captain.",
    r:"tvaṁ naḥ sandarśito dhātrā, “providence brought us to you”: the Field Mission thanks our guides and spends time on the ship, and the Mind-Puppy routine trains a steady mind."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.22 (paraphrased from Śrīla Prabhupāda’s translation): the sages tell Sūta Gosvāmī that they think they have met him by the will of providence, so that they may accept him as captain of the ship for those who wish to cross the difficult ocean of Kali, which wears away all the good qualities of human beings. Please read the exact translation on Vedabase.",
      "We have used the purport’s points: human life is for self-realization; Kali is dangerous because it makes people forget this; the decline of good qualities; absorption in sense gratification; accepting Sūta Gosvāmī or his bona fide representative as captain; and the ship as Kṛṣṇa’s message in the Gītā and Bhāgavatam.",
      "Approach for ages 8–11 (C-A-R): the purport also speaks of shortening lifespans and sharply criticises education directed only to sense gratification. We mention the decline of qualities gently and leave the rest for older readers. Present the verse as a reason to value good teachers and Kṛṣṇa’s books, never as a reason to fear the future or to look down on school.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. Make clear to children that their “captains” are trusted adults their family knows. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
