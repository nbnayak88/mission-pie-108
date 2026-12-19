/* Little Explorers · BG 03.33 · My Own Nature, Turned to Krishna
   Source: https://vedabase.io/en/library/bg/3/33/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/3/33",{
  title:"My Own Nature, Turned to Krishna",
  source:"https://vedabase.io/en/library/bg/3/33/",
  who:"Krishna tells Arjuna that even a learned person acts according to his own nature, because everyone follows the nature they have. What can just squashing it down do?",
  teaches:"Śrīla Prabhupāda explains that only Krishna consciousness frees us from the pull of the modes of nature; just knowing theory isn’t enough. So nobody should suddenly drop their duties to pretend to be a great yogi. It’s better to stay where we are and grow in Krishna consciousness with good guidance.",
  eee:["🌊 Emotion · Relieved and free, like a river finding its way","🏞️ Exaggeration · Trying to squash a whole river with your hands, then simply turning it to flow toward Krishna’s garden","↪️ Embodiment · Push your hands flat (squash!), then sweep them round in a curve (turn!)"],
  prabhupada:"Śrīla Prabhupāda explains that unless one is situated on the transcendental platform of Kṛṣṇa consciousness, he cannot get free from the influence of the modes of material nature, as confirmed by the Lord in the Seventh Chapter (7.14). Even for the most highly educated person on the mundane plane, it is impossible to get out of the entanglement of māyā simply by theoretical knowledge, or by separating the soul from the body. There are many so-called spiritualists who outwardly pose as advanced, but inwardly or privately are completely under particular modes of nature which they are unable to surpass. Academically one may be very learned, but because of long association with material nature he is in bondage. Kṛṣṇa consciousness helps one get out of the material entanglement even though one is engaged in prescribed duties. Therefore, without being fully in Kṛṣṇa consciousness, one should not give up occupational duties. No one should suddenly give up prescribed duties and become a so-called yogī or transcendentalist artificially. It is better to be in one’s position and try to attain Kṛṣṇa consciousness under superior training, so that one may be freed from the clutches of Kṛṣṇa’s māyā.",
  core:{
    title:"🏞️ Don’t squash the river, turn it",
    line:"I don’t squash who I am. I turn it toward Krishna!",
    story:[
      "Some children love to draw. Some love to run, or sing, or build, or cook. That’s their nature. Krishna told Arjuna that everyone acts by their own nature, and just squashing it down doesn’t work.",
      "Imagine trying to stop a whole river with your hands. Splash! It won’t work. But you can turn the river so it flows toward Krishna’s garden. Śrīla Prabhupāda says Krishna consciousness is what really changes us. So we don’t pretend to be a great yogi; we stay just as we are and use our nature for Krishna, with good guidance."
    ],
    tryIt:"Push your hands flat in front of you: “Squash!” Then sweep them round in a big curve: “Turn toward Krishna!” Which way feels better?",
    eee:"Emotion: relieved and free. Exaggeration: squashing a whole river versus turning it. Embodiment: pushing flat, then sweeping round.",
    anchor:"Verse connection: sadṛśaṁ ceṣṭate svasyāḥ prakṛteḥ … nigrahaḥ kiṁ kariṣyati — everyone acts by their nature; what can repression do? The purport says Kṛṣṇa consciousness is what frees us. The river is our own picture."
  },
  fix:{
    title:"🧘 “I’m going to be a yogi and never play again!”",
    talk:[
      ["Child","I’m going to be a great yogi! I’ll sit still all day and never play again!"],
      ["Grown-up","That’s a big plan! How long can you sit still right now?"],
      ["Child","Um… about ten seconds."],
      ["Grown-up","Śrīla Prabhupāda says we shouldn’t suddenly drop everything to pretend to be a yogi. It’s better to stay as we are and use what we love for Krishna."],
      ["Child","But I love running around!"],
      ["Grown-up","Then run to pick flowers for Krishna, or dance in kīrtana! That’s how your nature grows into devotion."],
      ["Child","I’ll be a dancing devotee!"]
    ],
    tryIt:"Think of something you love doing. Plan one way to do it for Krishna this week.",
    anchor:"Verse connection: nigrahaḥ kiṁ kariṣyati — what can repression do? The purport says no one should suddenly give up duties to become an artificial yogī. The yogi talk is our everyday example."
  },
  game:{
    type:"match",
    title:"↪️ Turn It Toward Krishna",
    walk:"Walk with a grown-up and notice how water flows: down a gutter, round a stone, along a stream. Talk about how a flow can be turned, not stopped.",
    seated:"Each person says what they love doing, and everyone suggests a way to do it for Krishna.",
    play:"Everyone has their own nature! Match each child to a way of turning what they love toward Krishna. Then answer a question.",
    board:"Turn It Toward Krishna",
    leftTitle:"What they love",
    rightTitle:"Turned toward Krishna",
    pairs:[
      {a:{emoji:"🏃",label:"Loves running about"},b:{emoji:"💃",label:"Dancing in kīrtana"},msg:"Yes! Running feet become dancing feet."},
      {a:{emoji:"🎨",label:"Loves drawing"},b:{emoji:"🖼️",label:"Drawing Krishna’s pastimes"},msg:"Yes! Colours for Krishna."},
      {a:{emoji:"🗣️",label:"Loves talking"},b:{emoji:"📖",label:"Telling Krishna stories to friends"},msg:"Yes! A chatty storyteller for Krishna."},
      {a:{emoji:"🧱",label:"Loves building"},b:{emoji:"🛕",label:"Building a little temple for Krishna"},msg:"Yes! A builder for Krishna."},
      {a:{emoji:"🍪",label:"Loves helping in the kitchen"},b:{emoji:"🍽️",label:"Helping cook an offering"},msg:"Yes! A kitchen helper for Krishna."},
      {a:{emoji:"🎵",label:"Loves music"},b:{emoji:"🥁",label:"Playing the drum for kīrtana"},msg:"Yes! Music for Krishna."}
    ],
    easy:[0,1,4],
    startMsg:"Tap a child first.",
    pickMsg:"Now tap how {x} can be turned toward Krishna.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What really helps us change and grow?",
      options:[
        {t:"Krishna consciousness, with good guidance",ok:1,msg:"Yes! That’s what Śrīla Prabhupāda says."},
        {t:"Squashing ourselves and pretending",ok:0,msg:"Squashing doesn’t work. Try again."},
        {t:"Just knowing lots of facts",ok:0,msg:"Facts alone aren’t enough. Try again."}
      ]
    },
    winMsg:"You turned every nature toward Krishna! We don’t squash who we are; we use it for Him.",
    badge:"🏅 River-Turner Badge! You learned that we don’t squash our nature; we turn it toward Krishna with good guidance.",
    ages35:"Turn on Easy mode for three pairs. Act out each activity when you match it.",
    ages68:"Play all six. Then add your own: what do you love, and how can you turn it toward Krishna?",
    anchor:"Verse connection: prakṛtiṁ yānti bhūtāni — all beings follow their nature — and the purport’s advice to stay in our position and seek Kṛṣṇa consciousness under guidance. The cards are pretend play."
  },
  sound:{
    title:"🔔 River-Turning Sound Drill",
    intro:"Sometimes we wish we were someone else. Lots of children feel that. Sit with a trusted grown-up and turn your river toward Krishna together.",
    steps:[["✋","Squash","Push your hands flat."],["🌬️","Breathe","One slow breath."],["↪️","Turn","Sweep your hands round."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Just as I am, for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Push your hands flat. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then sweep your hands round. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Just as I am, for Krishna!",
      "Three calls! Krishna’s names turn every heart toward Him. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: Kṛṣṇa consciousness, not repression, frees us."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"prakṛtim",claps:"pra · kṛ · tim",means:"nature"},
      {sa:"nigrahaḥ",claps:"ni · gra · haḥ",means:"repression"}
    ],
    tryIt:"Clap each word, one clap for each part. For prakṛtim, show something you love doing. For nigrahaḥ, push your hands flat, then shake your head: squashing doesn’t work!"
  },
  home:{
    remember:"I don’t squash who I am. I turn it toward Krishna!",
    week:"Notice each child’s gifts this week, and help them find one way to use those gifts for Krishna.",
    ask:"What do you love doing, and how did you do it for Krishna today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 3.33, Kṛṣṇa says that even a man of knowledge acts according to his own nature, for everyone follows the nature he has acquired from the three modes. What can repression accomplish?",
      "In the purport, Śrīla Prabhupāda explains that only Kṛṣṇa consciousness frees one from the modes (Bg. 7.14); theoretical knowledge cannot. Some pose as advanced spiritualists yet remain privately under the modes. No one should suddenly give up prescribed duties to become an artificial yogī; it is better to stay in one’s position and attain Kṛṣṇa consciousness under superior training.",
      "For this age group we focus on each child’s natural gifts and turning them toward Krishna. We don’t ask children to suppress their energy or personality.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: sadṛśaṁ ceṣṭate svasyāḥ prakṛteḥ … nigrahaḥ kiṁ kariṣyati.",
      "Fix-It Conversation: not giving up duties to pose as a yogī.",
      "Turn It Toward Krishna: prakṛtiṁ yānti bhūtāni, our nature used for Krishna.",
      "Fearless Sound Drill: Kṛṣṇa consciousness, not repression."
    ]
  }
});
