/* Little Explorers · BG 09.11 · Not an Ordinary Boy!
   Source: https://vedabase.io/en/library/bg/9/11/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/9/11",{
  title:"Not an Ordinary Boy!",
  source:"https://vedabase.io/en/library/bg/9/11/",
  who:"Krishna tells Arjuna that when He comes to this world looking like a human, some people laugh at Him, because they don’t know He is the Supreme Lord of everyone.",
  teaches:"Śrīla Prabhupāda explains that Krishna plays like a boy, a friend and a cowherd, but He is never ordinary. His body is spiritual, full of bliss and knowledge. When He was born, He first showed Vasudeva and Devakī His four-armed form, then became a little baby. He controls the biggest planets and the tiniest atoms, and He is the boss of all bosses.",
  eee:["🤩 Emotion · Amazed and delighted, like discovering your quiet new friend is secretly a superhero","⛰️ Exaggeration · A little cowherd boy with a flute who lifts a whole mountain on his little finger for seven days and doesn’t even get tired, and some people still say, “He’s just an ordinary boy!”","☝️ Embodiment · Hold up your little finger like Krishna lifting Govardhana Hill, and smile: “Not an ordinary boy!”"],
  prabhupada:"Śrīla Prabhupāda explains that from the other explanations of the previous verses in this chapter, it is clear that the Supreme Personality of Godhead, although appearing like a human being, is not a common man. The Personality of Godhead, who conducts the creation, maintenance and annihilation of the complete cosmic manifestation, cannot be a human being. The Brahma-saṁhitā says that Kṛṣṇa is the supreme controller: in an office there is a director, and above him a secretary, a minister and a president; each is a controller but is controlled by another. Kṛṣṇa is the controller of all. His body is sac-cid-ānanda, eternal, blissful and full of knowledge. He appeared before His father and mother, Vasudeva and Devakī, as four-handed Nārāyaṇa, and then transformed Himself into an ordinary child. Similarly, Arjuna later asked to see His four-handed form, and Kṛṣṇa showed it and then returned to His humanlike form. In the Bhāgavatam (1.1.20) it is said that He played like a human being but performed superhuman activities. Those who do not know His transcendental nature think Him an ordinary man. He is the controller of both the infinite and the infinitesimal; devotees accept this and surrender to Him. Śrīla Viśvanātha Cakravartī Ṭhākura also warns devotees that one who worships the Deity in the temple but neglects other living beings, in whom the Lord dwells as Supersoul, is not perfect.",
  core:{
    title:"⛰️ The Boy Who Lifted a Mountain",
    line:"Krishna looks like a boy, but He is the Supreme Lord of everyone!",
    story:[
      "A little cowherd boy with a flute lifts a whole mountain, Govardhana Hill, on his little finger, and holds it up for seven days to keep everyone dry! And some people still say, “He’s just an ordinary boy!”",
      "Krishna told Arjuna that people who don’t know Him laugh at Him when He looks human. Śrīla Prabhupāda says Krishna’s body is spiritual, full of bliss. When He was born, He first showed His four-armed form, then became a baby! He is the boss of all bosses, playing like a friend."
    ],
    tryIt:"Hold up your little finger like Krishna lifting Govardhana Hill, and smile: “Not an ordinary boy!”",
    eee:"Emotion: amazed and delighted. Exaggeration: a mountain on a little finger for seven days. Embodiment: the Govardhana finger.",
    anchor:"Verse connection: mānuṣīṁ tanum āśritam paraṁ bhāvam ajānantaḥ — not knowing My supreme nature when I take a humanlike form — and the purport’s four-armed form at His birth."
  },
  fix:{
    title:"🤔 “Krishna is just a cartoon boy.”",
    talk:[
      ["Child","My friend said Krishna is just a cartoon boy."],
      ["Grown-up","Krishna does look like a beautiful boy. That’s His favourite way to play!"],
      ["Child","But is He just a boy?"],
      ["Grown-up","Krishna says some people don’t know who He really is. He lifted a whole mountain on His little finger!"],
      ["Child","A real boy couldn’t do that!"],
      ["Grown-up","Exactly. He plays like a boy, but He’s the Supreme Lord. You can tell your friend the Govardhana story kindly."],
      ["Child","I will! And I’ll show the little-finger trick!"]
    ],
    tryIt:"Tell someone the story of Krishna lifting Govardhana Hill, kindly and happily.",
    anchor:"Verse connection: avajānanti māṁ … mānuṣīṁ tanum āśritam — some look down on Me in a humanlike form. A friend’s comment is our everyday example."
  },
  game:{
    type:"spot",
    title:"🔍 Clues That Krishna Is God",
    walk:"Walk with a grown-up and find a small hill, mound or big rock. Hold up your little finger next to it: “Krishna lifted a whole mountain!”",
    seated:"Each time you find a clue, hold up your Govardhana finger.",
    play:"Put on your detective hat first. Then tap the village to find four clues that the cowherd boy is the Supreme Lord.",
    board:"Clues That Krishna Is God",
    fieldLabel:"Vṛndāvana village",
    unlock:{btn:"🕵️ Put on my detective hat",hint:"The clues are hiding! Tap the button to put on your detective hat first.",msg:"Detective hat on! Now tap the village to find the clues."},
    tellAsk:"What does this clue show?",
    toldMsg:"Yes! No ordinary boy could do that. Keep looking.",
    winMsg:"You found every clue! Krishna plays like a boy, but He is the Supreme Lord of everyone.",
    memStart:"You found them all! Memory mode: the clues are hidden again. Can you find each one?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🐄",name:"A grazing cow",msg:"Just a happy cow. Keep looking!"},
      {emoji:"⛰️",name:"Govardhana Hill on one finger",target:true,found:"Govardhana Hill on one finger! What does it show?",tell:{right:"Only the Supreme Lord could lift a mountain for seven days.",silly:"The mountain was made of feathers.",sillyMsg:"It was a real mountain! Try again."}},
      {emoji:"🧺",name:"A butter pot",msg:"Just a butter pot. Keep looking!"},
      {emoji:"🙌",name:"Four arms at His birth",target:true,found:"Four arms at His birth! What does it show?",tell:{right:"He first showed His parents His Nārāyaṇa form.",silly:"He was wearing a costume.",sillyMsg:"It was really Him! Try again."}},
      {emoji:"🌾",name:"A haystack",msg:"Just hay. Keep looking!"},
      {emoji:"👄",name:"The universe in His mouth",target:true,found:"The universe in His mouth! What does it show?",tell:{right:"Mother Yaśodā saw all the worlds inside Him.",silly:"He just ate too much butter.",sillyMsg:"Much more than butter! Try again."}},
      {emoji:"🪵",name:"A log",msg:"Just a log. Keep looking!"},
      {emoji:"🪈",name:"His flute calling everyone",target:true,found:"His flute calling everyone! What does it show?",tell:{right:"His music pulls every heart, even the animals and rivers.",silly:"It’s just a toy whistle.",sillyMsg:"Much more than a whistle! Try again."}},
      {emoji:"🦆",name:"A duck",msg:"Just a duck. Keep looking!"},
      {emoji:"🧶",name:"A ball of wool",msg:"Just wool. Keep looking!"}
    ],
    badge:"🏅 Krishna Detective Badge! You learned that Krishna looks like a boy, but He is the Supreme Lord of everyone.",
    ages35:"A grown-up reads each clue and tells the little story behind it. The child holds up a Govardhana finger for each.",
    ages68:"After playing, choose one clue and draw its story, then tell it to your family.",
    anchor:"Verse connection: mama bhūta-maheśvaram — I am the great Lord of all beings."
  },
  sound:{
    title:"🔔 Govardhana Sound Drill",
    intro:"The Vṛndāvana people sheltered under Govardhana Hill, safe with Krishna. Sit with a trusted grown-up and chant three times.",
    steps:[["☝️","Finger","Hold up your little finger."],["🌬️","Breathe","One slow, ordinary breath."],["⛰️","Shelter","Make a roof with your arms."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","Not an ordinary boy!"]],
    prompts:[
      "Round 1 of 3 · Hold up your little finger. Say Hare Krishna softly.",
      "Round 2 of 3 · Make your roof. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: Not an ordinary boy!",
      "Three mountain-strong calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: paraṁ bhāvam — His supreme nature."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"maheśvara",claps:"ma · heś · va · ra",means:"the great Lord of all"},
      {sa:"mānuṣī",claps:"mā · nu · ṣī",means:"looking like a human"}
    ],
    tryIt:"Clap each word. For maheśvara, put on a pretend crown. For mānuṣī, point to yourself and smile."
  },
  home:{
    remember:"Krishna looks like a boy, but He is the Supreme Lord of everyone!",
    week:"This week, tell one Krishna story each day that shows He’s not an ordinary boy.",
    ask:"Which Krishna story shows best that He’s the Supreme Lord?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 9.11, Kṛṣṇa says: Fools deride Me when I descend in the human form. They do not know My transcendental nature as the Supreme Lord of all that be.",
      "In the purport, Śrīla Prabhupāda explains that Kṛṣṇa is the supreme controller (Brahma-saṁhitā), with a sac-cid-ānanda body; He showed His four-armed form to Vasudeva and Devakī and to Arjuna, and performed superhuman acts while playing like a human (Bhāgavatam 1.1.20). Those who think Him an ordinary man lack knowledge. He also cites Viśvanātha Cakravartī Ṭhākura on respecting the Lord in all beings, not only in the temple Deity.",
      "For children we avoid calling anyone foolish and invite them to share Krishna’s stories kindly with friends who see Him as an ordinary boy.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: mānuṣīṁ tanum āśritam paraṁ bhāvam ajānantaḥ.",
      "Fix-It Conversation: avajānanti māṁ … mānuṣīṁ tanum āśritam.",
      "Clues That Krishna Is God: mama bhūta-maheśvaram.",
      "Fearless Sound Drill: paraṁ bhāvam."
    ]
  }
});
