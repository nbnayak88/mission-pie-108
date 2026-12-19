/* Little Explorers · BG 04.08 · Krishna Comes for His Devotees
   Source: https://vedabase.io/en/library/bg/4/8/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/4/8",{
  title:"Krishna Comes for His Devotees",
  source:"https://vedabase.io/en/library/bg/4/8/",
  who:"Krishna tells Arjuna: “To deliver the devotees, to stop those who do wrong, and to set up religion again, I appear age after age.”",
  teaches:"Śrīla Prabhupāda explains that a sādhu, a holy person, is someone fully in Krishna consciousness. Krishna has many helpers, so His main reason for coming is to be with His devotees and give them joy. In this age, He came as Lord Caitanya, who spread the chanting of the holy names everywhere and saved people with mercy instead of fighting.",
  eee:["💛 Emotion · Loved and cared for, like a child whose friend came all the way to see them","🎉 Exaggeration · A kīrtana parade so big and happy that it dances through every town and village in the world","💃 Embodiment · Dance with arms raised, like Lord Caitanya leading the kīrtana"],
  prabhupada:"Śrīla Prabhupāda explains that, according to Bhagavad-gītā, a sādhu (holy man) is a man in Kṛṣṇa consciousness; a person may appear to be irreligious, but if he has the qualifications of Kṛṣṇa consciousness wholly and fully, he is to be understood to be a sādhu. Duṣkṛtām applies to those who do not care for Kṛṣṇa consciousness. The Lord has many, many agents capable of dealing with the miscreants, but He descends especially to appease His devotees, who are always harassed by the miscreants, sometimes even by their own kinsmen, as Prahlāda Mahārāja was by his father, and as Devakī and Vasudeva were. Lord Kṛṣṇa appeared mainly to deliver Devakī; the other activities happened at the same time. As described in the Caitanya-caritāmṛta (Madhya 20.263–264), there are puruṣa-avatāras, guṇa-avatāras, līlā-avatāras, śakty-āveśa avatāras, manvantara-avatāras and yuga-avatāras, and Lord Śrī Kṛṣṇa is the fountainhead of all avatāras. He descends to satisfy His pure devotees, who are very much anxious to see Him in His original Vṛndāvana pastimes. The words yuge yuge indicate an incarnation in the age of Kali also; as stated in the Śrīmad-Bhāgavatam, this is Lord Caitanya, who spread the worship of Kṛṣṇa by the saṅkīrtana movement, congregational chanting of the holy names, throughout India, and predicted that it would be broadcast all over the world. Lord Caitanya is indirectly described in the Upaniṣads, Mahābhārata and Bhāgavatam, and He delivers even the miscreants by His causeless mercy.",
  core:{
    title:"🎉 The happy kīrtana parade",
    line:"Krishna comes because He loves His devotees, and in our age He came with a song!",
    story:[
      "Krishna told Arjuna why He comes again and again: to take care of His devotees, to stop those who do wrong, and to bring back goodness. Śrīla Prabhupāda says Krishna has lots of helpers to deal with troublemakers. So His biggest reason for coming is His devotees. He loves them so much!",
      "And in our age, Krishna came in a very sweet way, as Lord Caitanya! Instead of fighting, He sang and danced Krishna’s names with everyone, rich and poor, young and old. Imagine a kīrtana parade so big and happy that it dances through every town in the world. Lord Caitanya said that one day it would, and now it does!"
    ],
    tryIt:"Raise your arms high and dance like Lord Caitanya, singing, “Hare Krishna!” Invite everyone in the room to join your parade.",
    eee:"Emotion: loved and cared for. Exaggeration: a kīrtana parade through every town in the world. Embodiment: dancing with arms raised.",
    anchor:"Verse connection: paritrāṇāya sādhūnāṁ … dharma-saṁsthāpanārthāya sambhavāmi yuge yuge — to deliver the devotees and re-establish religion, I appear age after age. The purport names Lord Caitanya and saṅkīrtana for this age."
  },
  fix:{
    title:"😟 “Does Krishna only care about grown-up devotees?”",
    talk:[
      ["Child","Does Krishna come for big, important devotees only?"],
      ["Grown-up","Śrīla Prabhupāda says a devotee is anyone who loves Krishna and is in Krishna consciousness. Do you love Krishna?"],
      ["Child","Yes!"],
      ["Grown-up","Then you’re one of His devotees! Krishna told Arjuna that He comes for His devotees."],
      ["Child","Does that mean nothing bad will ever happen to me?"],
      ["Grown-up","Hard things can still happen, and that’s why we have grown-ups to help. But Krishna is always with you, always loving you, and He never leaves His devotees."],
      ["Child","Then I’ll keep singing to Him, like in Lord Caitanya’s parade!"]
    ],
    tryIt:"Sing Krishna’s names today and imagine you’re part of Lord Caitanya’s happy parade.",
    anchor:"Verse connection: paritrāṇāya sādhūnām — for the deliverance of the devotees. The purport says a sādhu is one in Kṛṣṇa consciousness, and that the Lord descends especially for His devotees. The ‘important devotees’ talk is our everyday example."
  },
  game:{
    type:"path",
    title:"💃 Join Lord Caitanya’s Parade",
    walk:"Walk with a grown-up and sing Hare Krishna softly as you go, like a tiny parade. Wave to people kindly as you pass.",
    seated:"Clap and sway, raising your arms like Lord Caitanya.",
    play:"Dance along with Lord Caitanya’s kīrtana parade! When something blocks the way, choose the kind and joyful way.",
    board:"Join Lord Caitanya’s Parade",
    goal:"🌍",
    blockEmoji:"🚧",
    clearEmoji:"🎶",
    startMsg:"Tap Hop to start dancing.",
    askMsg:"Something’s in the way! What would Lord Caitanya’s dancers do?",
    winMsg:"The parade reached the whole world! Lord Caitanya came with mercy and song, and you danced along.",
    stones:[
      {emoji:"🌸",msg:"Hop! The parade begins."},
      {block:{text:"A grumpy man shouts, “Stop that noise!”",good:"Smile kindly and keep singing gently.",bad:"Shout back at him.",goodMsg:"Mercy, not fighting! The parade goes on.",badMsg:"Lord Caitanya was always kind. Try again."}},
      {emoji:"🌸",msg:"Hop! Keep dancing."},
      {block:{text:"A shy child is watching from a window.",good:"Wave and invite them to join.",bad:"Ignore them.",goodMsg:"Everyone is welcome!",badMsg:"Lord Caitanya invited everyone. Try again."}},
      {block:{text:"Someone says, “Only grown-ups can sing.”",good:"Say, “Everyone can sing Krishna’s names!” and keep clapping.",bad:"Stop singing and sit down sadly.",goodMsg:"Yes! Saṅkīrtana is for everyone.",badMsg:"Your voice is welcome! Try again."}},
      {emoji:"🌸",msg:"Hop! Almost there."},
      {block:{text:"You feel tired.",good:"Clap softly and keep singing with your friends.",bad:"Run off and forget about the parade.",goodMsg:"Together we keep going!",badMsg:"Friends help each other keep going. Try again."}}
    ],
    badge:"🏅 Kīrtana Parade Badge! You learned that Krishna comes for His devotees, and in our age He came as Lord Caitanya, sharing the holy names with everyone.",
    ages35:"Turn on Easy mode so a 🌸 marks the kind and joyful answer. A grown-up reads both choices, and the child dances a little at each stone.",
    ages68:"Play without the 🌸. Then ask a grown-up to tell you how Lord Caitanya’s kīrtana spread around the world.",
    anchor:"Verse connection: sambhavāmi yuge yuge — I appear age after age — and the purport’s description of Lord Caitanya’s saṅkīrtana for this age. The parade is pretend play."
  },
  sound:{
    title:"🔔 Lord Caitanya’s Kīrtana Sound Drill",
    intro:"Singing together can feel a little shy at first. That’s okay! Sit with a trusted grown-up and join Lord Caitanya’s song together.",
    steps:[["🙌","Raise","Raise your arms."],["🌬️","Breathe","One slow breath."],["💃","Sway","Sway side to side."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna Hare Krishna!"],["Child","Krishna Krishna Hare Hare!"],["Together","Hare Rama Hare Rama, Rama Rama Hare Hare!"]],
    prompts:[
      "Round 1 of 3 · Raise your arms. Sing the first line softly.",
      "Round 2 of 3 · One slow breath, then sway. Sing it again.",
      "Round 3 of 3 · Look at your grown-up. Sing the whole mantra together!",
      "Three rounds! That’s the same song Lord Caitanya shared with the world. Ask a trusted grown-up to sing it with you every day."
    ],
    anchor:"Verse connection: saṅkīrtana, Lord Caitanya’s gift for this age."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"sādhūnām",claps:"sā · dhū · nām",means:"of the devotees"},
      {sa:"yuge yuge",claps:"yu · ge · yu · ge",means:"millennium after millennium"}
    ],
    tryIt:"Clap each word, one clap for each part. For sādhūnām, fold your hands like a devotee. For yuge yuge, turn round and round: age after age, Krishna comes!"
  },
  home:{
    remember:"Krishna comes because He loves His devotees, and in our age He came with a song!",
    week:"Have a little family kīrtana parade round the house this week, in honour of Lord Caitanya.",
    ask:"Why did Lord Caitanya come?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 4.8, Kṛṣṇa says that to deliver the pious and to annihilate the miscreants, as well as to re-establish the principles of religion, He Himself appears, millennium after millennium.",
      "In the purport, Śrīla Prabhupāda defines a sādhu as one in Kṛṣṇa consciousness, and duṣkṛtām as those who do not care for it. The Lord has many agents to deal with miscreants; He descends especially for His devotees, who are sometimes harassed even by their own kin, as Prahlāda was by Hiraṇyakaśipu and Devakī and Vasudeva by Kaṁsa. Citing the Caitanya-caritāmṛta, he lists kinds of avatāras, with Kṛṣṇa as their source. In Kali-yuga the Lord appears as Lord Caitanya, who spread saṅkīrtana and delivers even the miscreants by causeless mercy.",
      "For this age group we focus on Krishna’s love for His devotees and on Lord Caitanya’s kīrtana. We don’t tell children that devotees are protected from all harm; we say Krishna is always with them and loves them, and that trusted grown-ups help with hard things. The persecution stories and the destruction of demons are kept for grown-ups.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: paritrāṇāya sādhūnāṁ … sambhavāmi yuge yuge, with Lord Caitanya for this age.",
      "Fix-It Conversation: who a sādhu is, and Kṛṣṇa’s love for His devotees.",
      "Join Lord Caitanya’s Parade: saṅkīrtana spreading everywhere by mercy.",
      "Fearless Sound Drill: the mahā-mantra, Lord Caitanya’s gift."
    ]
  }
});
