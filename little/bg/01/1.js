/* Little Explorers · BG 01.01 · Sañjaya’s Faraway Eyes
   Source: https://vedabase.io/en/library/bg/1/1/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/1/1",{
  title:"Sañjaya’s Faraway Eyes",
  source:"https://vedabase.io/en/library/bg/1/1/",
  who:"King Dhṛtarāṣṭra asks his helper Sañjaya what his sons and his brother Pāṇḍu’s sons did when they gathered on the holy field of Kurukṣetra.",
  teaches:"Sañjaya could see that faraway field because his teacher, Vyāsa, blessed him. We learn Krishna’s words best with the help of a good teacher.",
  eee:["🤔 Emotion · Curious and thankful","🔭 Exaggeration · Eyes that see over mountains","🙌 Embodiment · Telescope hands, then heart hands"],
  prabhupada:"The Bhagavad-gītā is Krishna’s own teaching. Śrīla Prabhupāda explains that we should learn it with the help of a devotee teacher, the way Arjuna heard it from Krishna, without changing its meaning to suit ourselves. Sañjaya could see the faraway field because his teacher Vyāsa blessed him.",
  core:{
    title:"🔭 My teacher helps me see far",
    line:"My teacher helps me see far, all the way to Krishna!",
    story:[
      "King Dhṛtarāṣṭra sat in his palace, far away from a big holy field called Kurukṣetra. He asked his helper Sañjaya, “What are my sons and my brother Pāṇḍu’s sons doing there?”",
      "Sañjaya could see the whole faraway field, as if his eyes could stretch over mountains and rivers! He could do it because his teacher, Vyāsa, had blessed him."
    ],
    tryIt:"Make two circles with your hands, like a telescope, and look far, far away. Then bring your hands to your heart and say, “Thank you, teacher!”",
    eee:"Emotion: curious and thankful. Exaggeration: eyes that stretch over mountains and rivers. Embodiment: telescope hands, then hands on heart.",
    anchor:"Verse connection: kim akurvata sañjaya — “what did they do, O Sañjaya?” The purport explains that Sañjaya could see the faraway field by the mercy of his teacher Vyāsa. The telescope hands are pretend play."
  },
  fix:{
    title:"🧸 The cousins are playing with MY blocks!",
    talk:[
      ["Child","My cousins came over and they’re playing with my blocks. Those are MINE!"],
      ["Grown-up","It feels hard when someone touches your special things. You might be worried they’ll break them or keep them."],
      ["Child","They don’t even live here."],
      ["Grown-up","In the Gita story, King Dhṛtarāṣṭra said “my sons” and “Pāṇḍu’s sons,” as if his nephews were not really his family. But they were all one family."],
      ["Child","So my cousins are my family too?"],
      ["Grown-up","Yes! Let’s keep one special toy safe on the shelf, and share the rest. Then you can all build together."]
    ],
    tryIt:"Next time someone visits, say “our blocks” instead of “my blocks” for one game.",
    anchor:"Verse connection: māmakāḥ pāṇḍavāś caiva — “my sons, and the sons of Pāṇḍu.” The purport says the king purposely set his nephews apart from the family. The cousins and blocks are our everyday example."
  },
  game:{
    type:"spot",
    title:"🔭 Sañjaya’s Faraway Eyes",
    walk:"Go outside or to a window with a grown-up. Make telescope hands and look as far as you can: a tree, a rooftop, a cloud. Then tell your grown-up one true thing you saw.",
    seated:"Look through your telescope hands across the room and name one thing far away.",
    play:"First ask teacher Vyāsa for faraway eyes. Then clear the fog on the faraway field to find four special things, and tell the king what you saw by choosing the true sentence.",
    board:"My Faraway Report",
    fieldLabel:"The faraway field of Kurukṣetra",
    unlock:{btn:"🙏 Ask teacher Vyāsa for faraway eyes",hint:"Sañjaya saw far only with his teacher’s blessing. Tap the button to ask teacher Vyāsa first.",msg:"Teacher Vyāsa blessed you with faraway eyes! Now tap the foggy spots to look at the faraway field."},
    memOnMsg:"Memory mode on: after telling the king, find each thing again from memory.",tellHint:"Tell the king: which sentence is true?",allDone:"All told!",countWord:"told",
    tellAsk:"King Dhṛtarāṣṭra asks: “What do you see?”",
    toldMsg:"True words! The king is listening. Keep looking for more.",
    winMsg:"You asked your teacher, looked far and told the king only what was true, just like Sañjaya!",
    memStart:"You told the king everything! Memory mode: the fog is back. Can you find each thing again?",
    memAsk:"The king asks: “Where were the {x}?” Tap the spot.",
    badge:"🏅 Faraway Eyes Badge! You asked your teacher for help, looked far, and told the king only what was true.",
    tiles:[
      {emoji:"🌳",name:"A tall tree",msg:"Just a tall tree. Keep looking!"},
      {emoji:"🐎",name:"Horses",target:true,found:"You found horses! Now tell the king.",tell:{right:"I see strong horses standing by the chariots.",silly:"I see horses eating ice cream.",sillyMsg:"Hee hee! Horses don’t eat ice cream. Sañjaya told only what he really saw. Try again."}},
      {emoji:"🌿",name:"Green grass",msg:"Soft green grass. Look somewhere else!"},
      {emoji:"⛰️",name:"A hill",msg:"A faraway hill. The special things are hiding elsewhere."},
      {emoji:"🦚",name:"A peacock",msg:"A peacock! Pretty, but keep looking for the special things."},
      {emoji:"🐘",name:"Elephants",target:true,found:"You found elephants! Now tell the king.",tell:{right:"I see big elephants waiting quietly.",silly:"I see elephants flying like kites.",sillyMsg:"Elephants can’t fly like kites! Choose what you really saw."}},
      {emoji:"🌸",name:"Flowers",msg:"Little flowers. Keep looking!"},
      {emoji:"🚩",name:"Flags",target:true,found:"You found flags! Now tell the king.",tell:{right:"I see bright flags waving in the wind.",silly:"I see flags singing a song.",sillyMsg:"Flags can wave, but they can’t sing! Choose what you really saw."}},
      {emoji:"🐦",name:"A little bird",msg:"A little bird flying by. Keep looking!"},
      {emoji:"🐚",name:"Conch shells",target:true,found:"You found conch shells! Now tell the king.",tell:{right:"I see conch shells, ready to be blown.",silly:"I see conch shells dancing on the clouds.",sillyMsg:"Shells don’t dance on clouds! Choose what you really saw."}},
      {emoji:"🌾",name:"A field of grain",msg:"Golden grain. Keep looking!"},
      {emoji:"🌤️",name:"The sunny sky",msg:"Just the sunny sky. The special things are on the ground."}
    ],
    ages35:"Turn on Easy mode so sparkles show where to look. A grown-up reads the two sentences and the child chooses.",
    ages68:"Turn on Memory mode. After you tell the king, the fog comes back and you find each thing again from memory.",
    anchor:"Verse connection: dharma-kṣetre kuru-kṣetre samavetāḥ — gathered at the holy place, Kurukṣetra; kim akurvata — what did they do? Asking Vyāsa first follows the purport: Sañjaya saw by his teacher’s mercy. The field, fog, animals and sentences are pretend play."
  },
  sound:{
    title:"🎵 When something feels too hard to understand",
    intro:"Do new words or big ideas sometimes feel confusing, or even a bit scary? Lots of children feel that. Sañjaya didn’t see the faraway field on his own. His teacher helped him. Sit with a trusted grown-up and try this together.",
    steps:[["🔭","Look far","Telescope hands."],["🙏","Ask","Fold your hands."],["👂","Listen","Hands behind your ears."],["💗","Heart","Hands on your heart."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","My teacher helps me see!"]],
    prompts:[
      "Round 1 of 3 · Make telescope hands. Say Hare Krishna softly.",
      "Round 2 of 3 · Fold your hands, like asking. Say it in your normal voice.",
      "Round 3 of 3 · Hands behind your ears, then on your heart. Say it together: My teacher helps me see!",
      "Three calls! When something still feels too hard, it’s brave to ask a trusted grown-up or teacher for help."
    ],
    anchor:"Verse connection: sañjaya — the helper who saw far with his teacher’s blessing, as the purport explains. Saying Krishna’s names together reminds us we don’t have to understand everything alone."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"dharma-kṣetre",claps:"dhar · ma · kṣe · tre",means:"in the holy place"},
      {sa:"māmakāḥ",claps:"mā · ma · kāḥ",means:"my side, my sons"}
    ],
    tryIt:"Clap each word slowly, one clap for each part, then say what it means. The king used the word for “mine” to split one family into two sides. What word could he have used instead?"
  },
  home:{
    remember:"My teacher helps me see far, all the way to Krishna.",
    week:"Ask a teacher or grown-up one question about Krishna, and say “our” instead of “mine” in one game.",
    ask:"Who helps you understand things that feel too hard?"
  },
  note:{
    paras:[
      "Bhagavad-gītā 1.1 opens the Gītā. King Dhṛtarāṣṭra asks Sañjaya what his sons and the sons of Pāṇḍu did after assembling at the place of pilgrimage, Kurukṣetra, desiring to fight. Sañjaya, his secretary and a student of Vyāsa, could see the battlefield while sitting in the king’s room, by Vyāsa’s mercy.",
      "In the purport, Śrīla Prabhupāda explains that the Gītā should be understood with the help of a devotee of Kṛṣṇa, without personally motivated interpretation, following Arjuna, who heard it directly from the Lord. Understood in this way, it surpasses all Vedic study, because it is spoken by the Supreme Personality of Godhead. He explains that Dhṛtarāṣṭra feared that the holy place would favour the virtuous Pāṇḍavas, doubted his sons’ victory, and deliberately separated his nephews from the family heritage. He compares the field to a paddy field where unwanted plants are removed: with Kṛṣṇa present, Duryodhana’s party would be removed and the pious Yudhiṣṭhira established.",
      "For this age group we focus on two points: learning Kṛṣṇa’s words with a good teacher’s help, as Sañjaya saw by his teacher’s blessing, and seeing family as one family rather than “my side” and “their side.” We leave out the coming battle and the image of unwanted plants being pulled out; please never call any person a weed or present later events as a punishment. Dhṛtarāṣṭra was blind; we do not mention this to the children, and if it comes up, please make clear that not seeing with the eyes is never a sign of being bad.",
      "The telescope hands, fog, animals, flags, conch shells, sentences, cousins and blocks are pretend play and everyday examples, not statements of the verse. The Sanskrit word meanings come from Vedabase’s word-for-word list. Sacred sound offers comfort alongside a trusted adult. Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: kim akurvata sañjaya, with the purport on Vyāsa’s mercy — learning with a teacher’s help.",
      "Fix-It Conversation: māmakāḥ pāṇḍavāś caiva — “my sons” and “Pāṇḍu’s sons” were really one family.",
      "Sañjaya’s Faraway Eyes: dharma-kṣetre kuru-kṣetre samavetāḥ … kim akurvata — ask the teacher, look far, tell what is true.",
      "Fearless Sound Drill: sañjaya — seeing with a teacher’s help, so we ask for help when things feel hard."
    ]
  }
});
