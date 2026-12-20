/* Little Explorers · BG 08.13 · Oṁ and Hare Krishna, Krishna’s Own Sound
   Source: https://vedabase.io/en/library/bg/8/13/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/8/13",{
  title:"Oṁ and Hare Krishna, Krishna’s Own Sound",
  source:"https://vedabase.io/en/library/bg/8/13/",
  who:"Krishna tells Arjuna that a person who chants the holy sound oṁ while remembering Him, right to the very end of their journey here, reaches the highest place.",
  teaches:"Śrīla Prabhupāda explains that oṁ and Krishna are not different: oṁ is Krishna’s sound. And the Hare Krishna mantra has oṁ inside it! Chanting Hare Krishna is the best way for this age. Devotees who chant with love go to Krishna’s own home, Goloka Vṛndāvana.",
  eee:["🔔 Emotion · Joyful and tingly, like hearing your favourite song come on","🐚 Exaggeration · A conch shell blown so loudly that the sound travels across the sky, past the moon, all the way to Krishna’s home!","🎵 Embodiment · Hum a soft “oṁ”, then burst into a happy “Hare Krishna!” with your arms in the air."],
  prabhupada:"Śrīla Prabhupāda explains that it is clearly stated here that oṁ, Brahman and Lord Kṛṣṇa are not different. The impersonal sound of Kṛṣṇa is oṁ, but the sound Hare Kṛṣṇa contains oṁ. The chanting of the Hare Kṛṣṇa mantra is clearly recommended for this age. So if one quits his body at the end of life chanting Hare Kṛṣṇa, Hare Kṛṣṇa, Kṛṣṇa Kṛṣṇa, Hare Hare / Hare Rāma, Hare Rāma, Rāma Rāma, Hare Hare, he certainly reaches one of the spiritual planets, according to the mode of his practice. The devotees of Kṛṣṇa enter the Kṛṣṇa planet, Goloka Vṛndāvana. For the personalists there are also innumerable planets, known as Vaikuṇṭha planets, in the spiritual sky, whereas the impersonalists remain in the brahma-jyoti.",
  core:{
    title:"🐚 The Sound That Reaches Krishna’s Home",
    line:"Oṁ is Krishna’s sound, and Hare Krishna carries me all the way to Him!",
    story:[
      "Toooot! A devotee blows a conch shell so loudly the sound travels across the sky, past the moon, all the way to Krishna’s home! Holy sounds are special: they come from Krishna and take us back to Him.",
      "Krishna told Arjuna that chanting oṁ and remembering Him leads to the highest place. Śrīla Prabhupāda says oṁ is Krishna’s own sound, and the Hare Krishna mantra has oṁ inside it! Chanting Hare Krishna with love takes devotees home to Goloka Vṛndāvana."
    ],
    tryIt:"Hum a soft “oṁ”, then burst into a happy “Hare Krishna!” with your arms in the air.",
    eee:"Emotion: joyful and tingly. Exaggeration: the conch sound reaching Krishna’s home. Embodiment: soft oṁ, then a happy Hare Krishna.",
    anchor:"Verse connection: oṁ ity ekākṣaraṁ brahma vyāharan mām anusmaran — chanting oṁ, the one holy syllable, remembering Me — and the purport’s Hare Kṛṣṇa contains oṁ."
  },
  fix:{
    title:"🔊 “It’s too noisy here!”",
    talk:[
      ["Child","There are so many noises: cars, horns, the TV. My ears are tired!"],
      ["Grown-up","Some sounds make us tired. Some sounds make us happy and peaceful."],
      ["Child","Which sounds are the happiest?"],
      ["Grown-up","Krishna’s sounds! Śrīla Prabhupāda says oṁ is Krishna’s sound, and Hare Krishna has oṁ inside."],
      ["Child","So if I chant, it’s like adding a happy sound?"],
      ["Grown-up","Yes! Let’s chant softly together and see how it feels."],
      ["Child","Hare Krishna… my ears feel better already!"]
    ],
    tryIt:"When things feel noisy, chant one soft Hare Krishna and listen to how it sounds inside you.",
    anchor:"Verse connection: vyāharan — vibrating the holy sound. A noisy street is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔔 Find Krishna’s Sounds",
    walk:"Walk with a grown-up and listen. Which sounds are noisy? Which could be Krishna sounds: a temple bell, birds singing, someone chanting? Hum “oṁ” at the end.",
    seated:"Each time you find a Krishna sound, cup your hands behind your ears and smile.",
    play:"Open your listening ears first. Then tap the noisy town to find four Krishna sounds, and choose why each is special.",
    board:"Find Krishna’s Sounds",
    fieldLabel:"A noisy town",
    unlock:{btn:"👂 Open my listening ears",hint:"The Krishna sounds are hiding! Tap the button to open your listening ears first.",msg:"Listening ears open! Now tap the town to find the Krishna sounds."},
    tellAsk:"Why is this sound special?",
    toldMsg:"Yes! A sound that brings us to Krishna. Keep listening.",
    winMsg:"You found every Krishna sound! Oṁ is Krishna’s sound, and Hare Krishna, with oṁ inside, carries us all the way to Him.",
    memStart:"You found them all! Memory mode: the noise is back. Can you find each Krishna sound again?",
    memAsk:"Where did you hear this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🚗",name:"A honking car",msg:"Just a car horn. Keep listening!"},
      {emoji:"🕉️",name:"The sound oṁ",target:true,found:"The sound oṁ! Why is it special?",tell:{right:"Oṁ is Krishna’s own sound.",silly:"It’s the sound of a sneeze.",sillyMsg:"Not a sneeze! Try again."}},
      {emoji:"📻",name:"A loud radio",msg:"Just a loud radio. Keep listening!"},
      {emoji:"🎶",name:"Hare Krishna chanting",target:true,found:"Hare Krishna chanting! Why is it special?",tell:{right:"It has oṁ inside and carries us to Krishna.",silly:"It’s only for making noise.",sillyMsg:"It’s much more than noise! Try again."}},
      {emoji:"🚧",name:"Builders drilling",msg:"Just drilling. Keep listening!"},
      {emoji:"🐚",name:"A conch shell",target:true,found:"A conch shell! Why is it special?",tell:{right:"It’s blown to call everyone to Krishna.",silly:"It’s a phone ringing.",sillyMsg:"Not a phone! Try again."}},
      {emoji:"🐕",name:"A barking dog",msg:"Just a dog barking. Keep listening!"},
      {emoji:"🔔",name:"A temple bell",target:true,found:"A temple bell! Why is it special?",tell:{right:"It rings when we offer things to Krishna.",silly:"It means school is over.",sillyMsg:"That’s a different bell! Try again."}},
      {emoji:"📢",name:"A loudspeaker",msg:"Just a loudspeaker. Keep listening!"},
      {emoji:"🌧️",name:"Rain on the roof",msg:"Just rain on the roof. Keep listening!"}
    ],
    badge:"🏅 Krishna Sound Badge! You learned that oṁ is Krishna’s own sound, and chanting Hare Krishna, with oṁ inside, carries us to Him.",
    ages35:"A grown-up reads each sound and makes it softly. The child cups their ears for every Krishna sound.",
    ages68:"After playing, make a list of Krishna sounds you can hear at home this week.",
    anchor:"Verse connection: oṁ ity ekākṣaraṁ brahma — oṁ, the one holy syllable."
  },
  sound:{
    title:"🔔 Oṁ to Hare Krishna Sound Drill",
    intro:"Hare Krishna has oṁ inside it. Sit with a trusted grown-up and chant three times.",
    steps:[["🕉️","Oṁ","Hum a soft oṁ."],["🌬️","Breathe","One slow, ordinary breath."],["🐚","Conch","Pretend to blow a conch."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Krishna’s sound takes me home!"]],
    prompts:[
      "Round 1 of 3 · Hum a soft oṁ, then say Hare Krishna.",
      "Round 2 of 3 · Pretend to blow a conch. Say it again.",
      "Round 3 of 3 · Arms up! Say it together: Krishna’s sound takes me home!",
      "Three holy-sound calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: vyāharan mām anusmaran — chanting and remembering Me."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"oṁ",claps:"oṁ",means:"Krishna’s holy sound"},
      {sa:"paramāṁ gatim",claps:"pa · ra · māṁ · ga · tim",means:"the highest place"}
    ],
    tryIt:"Clap each word. For oṁ, hum it softly. For paramāṁ gatim, reach up as high as you can."
  },
  home:{
    remember:"Oṁ is Krishna’s sound, and Hare Krishna carries me all the way to Him!",
    week:"This week, listen for Krishna sounds every day (a bell, a conch, chanting) and chant along when you hear one.",
    ask:"Which Krishna sound did you hear today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 8.13, Kṛṣṇa says: After being situated in this yoga practice and vibrating the sacred syllable oṁ, the supreme combination of letters, if one thinks of the Supreme Personality of Godhead and quits his body, he will certainly reach the spiritual planets.",
      "In the purport, Śrīla Prabhupāda explains that oṁ, Brahman and Kṛṣṇa are not different; oṁ is Kṛṣṇa’s impersonal sound, and the Hare Kṛṣṇa mantra contains oṁ. Chanting it at the end of life brings one to Goloka Vṛndāvana (devotees of Kṛṣṇa), the Vaikuṇṭha planets (personalists) or the brahma-jyoti (impersonalists).",
      "For children we celebrate holy sounds and chanting. The end of life is described only as “the very end of the journey here”.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: oṁ ity ekākṣaraṁ brahma vyāharan mām anusmaran.",
      "Fix-It Conversation: vyāharan.",
      "Find Krishna’s Sounds: oṁ ity ekākṣaraṁ brahma.",
      "Fearless Sound Drill: vyāharan mām anusmaran."
    ]
  }
});
