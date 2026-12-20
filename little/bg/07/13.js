/* Little Explorers · BG 07.13 · The Big Costume Party
   Source: https://vedabase.io/en/library/bg/7/13/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/7/13",{
  title:"The Big Costume Party",
  source:"https://vedabase.io/en/library/bg/7/13/",
  who:"Krishna tells Arjuna that the whole world is confused by the three moods of nature, so people don’t recognise Him, who is above them all and never runs out.",
  teaches:"Śrīla Prabhupāda explains that the three moods make people forget Krishna. People think they are their bodies and stick labels on themselves, but bodies and labels are temporary, like costumes. Even calm, good people often stop at thinking of God as just light, and miss Krishna’s beautiful personal form. Kṛṣṇa consciousness lifts us above all three moods.",
  eee:["🎭 Emotion · Playful and surprised, like finding out who’s really inside the dinosaur costume","🦖 Exaggeration · A costume party so wild that everyone forgets who they are: “I’m REALLY a dinosaur!” “I’m REALLY a pirate!” “I’m REALLY a banana!” Nobody remembers the host, Krishna!","🧥 Embodiment · Pretend to put on a costume, then pretend to take it off, point to your heart and say, “Inside, I’m a soul, Krishna’s child!”"],
  prabhupada:"Śrīla Prabhupāda explains that the whole world is enchanted by the three modes of material nature. Those who are bewildered by these three modes cannot understand that transcendental to this material nature is the Supreme Lord, Kṛṣṇa. Every living entity under the influence of material nature has a particular type of body and particular psychological and biological activities accordingly. But these designations are temporary; one does not know what one is going to be in the next life. Under the spell of the illusory energy, one thinks of oneself in terms of the bodily conception of life, as American, Indian, Russian or Hindu, Muslim, etc. If one becomes entangled with the modes of material nature, one forgets the Supreme Personality of Godhead, who is behind these modes. Those in passion and ignorance cannot understand the Supreme, and even those in goodness often stop at the impersonal Brahman, not understanding the Lord’s personal form, full of beauty, opulence, knowledge, strength, fame and renunciation. Those who are actually situated in Kṛṣṇa consciousness are liberated.",
  core:{
    title:"🦖 “I’m REALLY a banana!”",
    line:"My body is like a costume. Inside, I’m a soul, Krishna’s child, and Krishna is the host of the party!",
    story:[
      "Imagine a costume party so wild that everyone forgets who they are: “I’m REALLY a dinosaur!” “I’m REALLY a pirate!” “I’m REALLY a banana!” They forget to say hello to the host who invited them all: Krishna!",
      "Krishna told Arjuna that the three moods confuse the world, so people forget Him. Śrīla Prabhupāda says our bodies and labels are temporary, like costumes. Inside, we’re souls, and Krishna is above it all."
    ],
    tryIt:"Pretend to put on a costume, then take it off, point to your heart and say, “Inside, I’m a soul, Krishna’s child!”",
    eee:"Emotion: playful and surprised. Exaggeration: the guest who thinks he’s really a banana. Embodiment: taking off the pretend costume.",
    anchor:"Verse connection: tribhir guṇa-mayair bhāvair… mohitaṁ nābhijānāti mām ebhyaḥ param avyayam — bewildered by the three modes, the world doesn’t know Me, who am above them — and the purport’s temporary designations."
  },
  fix:{
    title:"👗 “I’m only my new clothes!”",
    talk:[
      ["Child","Look at my new sparkly dress! Now I’m the most special girl in the whole world!"],
      ["Grown-up","It’s a lovely dress! Were you special yesterday, in your old clothes?"],
      ["Child","Um… yes?"],
      ["Grown-up","Śrīla Prabhupāda says our bodies and outfits are like costumes. The real you inside is a soul, and that’s always special to Krishna."],
      ["Child","So I’m special to Krishna in any clothes?"],
      ["Grown-up","In any clothes, any day!"],
      ["Child","Then I’ll wear my dress to show Krishna, and remember the real me inside!"]
    ],
    tryIt:"Next time you dress up, say, “Nice costume! Inside, I’m Krishna’s soul.”",
    anchor:"Verse connection: mohitam — bewildered by outward things. The new dress is our everyday example."
  },
  game:{
    type:"spot",
    title:"🎭 Who’s Inside the Costume?",
    walk:"Walk with a grown-up and notice people in different clothes, uniforms and outfits. Whisper, “Inside each one, a soul, Krishna’s child!”",
    seated:"Each time you find a costume, pretend to take it off and point to your heart: “A soul inside!”",
    play:"Remember Krishna first. Then tap the hiding spots to find four costumes, and choose who is really inside.",
    board:"Who’s Inside the Costume?",
    fieldLabel:"The costume party",
    unlock:{btn:"🪈 Remember Krishna, the host",hint:"The costumes are hiding! Tap the button to remember Krishna, the host of the party, first.",msg:"Krishna remembered! Now tap the hiding spots to find the costumes."},
    tellAsk:"Who is really inside this costume?",
    toldMsg:"Yes! A soul, Krishna’s child. Keep looking.",
    winMsg:"You saw past every costume! Bodies change like costumes, but inside each one is a soul, and Krishna is above it all.",
    memStart:"You found them all! Memory mode: the covers are back. Can you find each costume again?",
    memAsk:"Where did you see this: {x}? Tap the spot.",
    tiles:[
      {emoji:"🎈",name:"A balloon",msg:"Just a balloon. Keep looking!"},
      {emoji:"🦖",name:"A dinosaur costume",target:true,found:"A dinosaur costume. Who is really inside?",tell:{right:"A soul, Krishna’s child.",silly:"A real dinosaur, ROAR!",sillyMsg:"It’s just a costume! Try again."}},
      {emoji:"🎊",name:"Confetti",msg:"Just confetti. Keep looking!"},
      {emoji:"👨‍🚀",name:"An astronaut suit",target:true,found:"An astronaut suit. Who is really inside?",tell:{right:"A soul, Krishna’s child.",silly:"Only the spacesuit, nobody else.",sillyMsg:"Look inside! Try again."}},
      {emoji:"🍰",name:"A party cake",msg:"Just cake. Keep looking!"},
      {emoji:"👴",name:"An old grandpa body",target:true,found:"An old grandpa body. Who is really inside?",tell:{right:"A soul, Krishna’s child, who was once a baby too.",silly:"Just wrinkles, nothing more.",sillyMsg:"There’s a soul inside! Try again."}},
      {emoji:"🎁",name:"A present",msg:"Just a present. Keep looking!"},
      {emoji:"🧒",name:"My own body",target:true,found:"My own body. Who is really inside?",tell:{right:"Me, a soul, Krishna’s child.",silly:"Just bones and a tummy.",sillyMsg:"You’re a soul inside! Try again."}},
      {emoji:"🪅",name:"A piñata",msg:"Just a piñata. Keep looking!"},
      {emoji:"🎶",name:"Party music",msg:"Just music. Keep looking!"}
    ],
    badge:"🏅 Costume Party Badge! You learned that bodies and labels are like costumes, and inside each one is a soul. Krishna is above the three moods.",
    ages35:"A grown-up reads each costume. The child pretends to unzip it and says, “A soul inside!” before choosing.",
    ages68:"After playing, draw yourself in three different costumes, with the same little soul-spark inside each.",
    anchor:"Verse connection: mām ebhyaḥ param avyayam — Me, above these modes and inexhaustible."
  },
  sound:{
    title:"🔔 Soul Inside Sound Drill",
    intro:"Whatever costume your body wears today, the soul inside loves Krishna. Sit with a trusted grown-up and let it sing.",
    steps:[["🎭","Costume","Pretend to take off a costume."],["🌬️","Breathe","One slow, ordinary breath."],["💛","Soul","Point to your heart."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","A soul inside, Krishna’s child!"]],
    prompts:[
      "Round 1 of 3 · Take off your pretend costume. Say Hare Krishna softly.",
      "Round 2 of 3 · Point to your heart. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: A soul inside, Krishna’s child!",
      "Three calls! Ask a trusted grown-up to chant with you again soon."
    ],
    anchor:"Verse connection: avyayam, never running out."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"mohitam",claps:"mo · hi · tam",means:"confused, tricked"},
      {sa:"avyayam",claps:"av · ya · yam",means:"never running out"}
    ],
    tryIt:"Clap each word. For mohitam, spin around dizzy. For avyayam, make a big circle that never ends."
  },
  home:{
    remember:"My body is like a costume. Inside, I’m a soul, Krishna’s child, and Krishna is the host of the party!",
    week:"Each morning this week as you dress, say, “Nice costume! Inside, I’m Krishna’s soul.”",
    ask:"Whose costume did you see past today?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 7.13, Kṛṣṇa says: Deluded by the three modes (goodness, passion and ignorance), the whole world does not know Me, who am above the modes and inexhaustible.",
      "In the purport, Śrīla Prabhupāda explains that the modes bewilder the world, giving people temporary bodies and designations (he names nationality, religion and social class as examples). Even those in goodness often stop at impersonal Brahman; Kṛṣṇa consciousness transcends all three modes.",
      "For children we use costumes to teach that bodies and labels are temporary and every person is a soul. We do not sort people or groups into modes or classes.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: tribhir guṇa-mayair bhāvair… mohitaṁ nābhijānāti.",
      "Fix-It Conversation: mohitam.",
      "Who’s Inside the Costume?: mām ebhyaḥ param avyayam.",
      "Fearless Sound Drill: avyayam."
    ]
  }
});
