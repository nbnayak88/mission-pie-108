/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.18 · Auspicious Adventures
   Source: https://vedabase.io/en/library/sb/1/1/18/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/18",{
  title:"Auspicious Adventures",
  source:"https://vedabase.io/en/library/sb/1/1/18/",
  hook:"Most adventures need a hero who is pushed into action by trouble. This verse describes a Hero who acts completely freely, by His own power, and whose adventures bless everyone who hears them.",
  briefing:{
    speaker:"The sages of Naimiṣāraṇya, led by Śaunaka Ṛṣi",
    listener:"Sūta Gosvāmī, whom they call dhīman, ‘O wise one’",
    place:"The holy forest of Naimiṣāraṇya",
    mood:"Respectful, eager and joyful",
    scene:"The sages have asked Sūta to speak about the Lord’s many incarnations. Now they repeat their request, calling Sūta wise, and describe the stories they want to hear: auspicious adventures that the Lord, the supreme controller, performs freely by His own internal energy."
  },
  facts:[
    {q:"What do the sages call Sūta in this verse?",opts:["dhīman, ‘O sagacious one’","‘O young student’","‘O king’"],a:0,
     fact:"The word dhīman means ‘O sagacious one’. The sages respect Sūta’s wisdom.",src:"Verse"},
    {q:"How does the verse describe the stories of the incarnations?",opts:["Auspicious (śubhāḥ)","Frightening","Boring"],a:0,
     fact:"avatāra-kathāḥ śubhāḥ: the narratives of the incarnations are auspicious.",src:"Verse"},
    {q:"By what power does the Lord perform His pastimes?",opts:["By His own personal, internal energy","Because material nature forces Him","By borrowing power from the demigods"],a:0,
     fact:"īśvarasyātma-māyayā: the supreme controller acts by His own personal energies.",src:"Verse"},
    {q:"How many incarnations does the purport say the Lord appears in?",opts:["Many thousands","Only one","Exactly three"],a:0,
     fact:"Śrīla Prabhupāda says the Lord appears in many thousands of incarnational forms.",src:"Purport"},
    {q:"Who benefits from the Lord’s pastimes, according to the purport?",opts:["Both those present and those who hear about them","Only those who were there","Only the Lord"],a:0,
     fact:"The purport says both those present during the pastimes and those who hear about them are benefited.",src:"Purport"}
  ],
  words:[
    {clue:"Auspicious",tiles:["śu","bhāḥ"],extra:["ko","ra"],word:"śubhāḥ",means:"auspicious"},
    {clue:"O wise one",tiles:["dhī","man"],extra:["pu","se"],word:"dhīman",means:"O sagacious one"},
    {clue:"Freely, as He wishes",tiles:["svai","ram"],extra:["to","ki"],word:"svairam",means:"freely; pastimes performed at will"}
  ],
  purport:{
    intro:"This purport is very short: just three points. Here they are, plus one idea from the verse itself.",
    points:[
      "The Supreme Lord appears in many thousands of incarnational forms to create, maintain and dissolve the material worlds.",
      "Everything He does in those transcendental forms is completely auspicious.",
      "Both the people who were present during those pastimes and the people who hear about them are benefited.",
      "From the verse: the Lord does all this freely (svairam), by His own internal energy (ātma-māyā). He is the supreme controller (īśvara), not controlled."
    ]
  },
  duel:{
    title:"Logic Duel: Free, Auspicious, Beneficial",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You showed that the Lord acts freely, His stories are auspicious, and hearing them benefits us.",
    rounds:[
      {lvl:1,claim:"The sages think Sūta is not very clever.",verdict:false,
       why:[{t:"They call him dhīman, ‘O sagacious one’.",ok:true},{t:"They call him a beginner.",msg:"Look at the word they use to address him. What does dhīman mean?"},{t:"They don’t speak to Sūta at all.",msg:"They do! Find the word that addresses him."}],
       explain:"The sages, themselves learned, respect Sūta’s wisdom and ask him to speak.",src:"Verse"},
      {lvl:1,claim:"The stories of the Lord’s incarnations are auspicious.",verdict:true,
       why:[{t:"avatāra-kathāḥ śubhāḥ: the narratives of the incarnations are auspicious.",ok:true},{t:"Because they are long.",msg:"Length isn’t the point. Which word describes them?"},{t:"Because they always end at night.",msg:"Not mentioned! Look for śubhāḥ."}],
       explain:"śubhāḥ means auspicious: full of goodness and blessing.",src:"Verse"},
      {lvl:2,claim:"The Lord is forced by material nature to appear and act.",verdict:false,
       why:[{t:"The verse says He acts freely (svairam) by His own internal energy (ātma-māyā).",ok:true},{t:"Because He gets tired of the spiritual world.",msg:"The verse says nothing like that. How does it say He acts?"},{t:"Because the sages asked Him to.",msg:"The sages asked Sūta to tell the stories. What power does the Lord act by?"}],
       explain:"The Lord is īśvara, the supreme controller. He is never pushed by anything outside Himself.",src:"Verse"},
      {lvl:2,claim:"Only the people who were with the Lord long ago are benefited by His pastimes.",verdict:false,
       why:[{t:"The purport says both those present and those who hear about the pastimes are benefited.",ok:true},{t:"Because old things don’t matter today.",msg:"The purport says something about hearers today. What is it?"},{t:"Because nobody can hear the stories now.",msg:"We can hear them in the Bhāgavatam! What does the purport say happens?"}],
       explain:"That is why the sages want to hear: the stories carry their blessing to every listener.",src:"Purport"},
      {lvl:1,claim:"The Lord appears in many thousands of forms.",verdict:true,
       why:[{t:"The purport says He appears in many thousands of incarnational forms.",ok:true},{t:"Because He has many different families.",msg:"That’s not the reason. What does the purport say about His forms?"},{t:"Because each country chose its own God.",msg:"The purport speaks of one Lord in many forms. Find it."}],
       explain:"One Supreme Lord, many thousands of forms, all auspicious.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Blessing broadcaster",
    intro:"The purport says everyone who hears the Lord’s pastimes is benefited. This week, be a blessing broadcaster: hear the stories and help others hear them too.",
    options:[
      "Story share: retell one pastime of the Lord to someone in your family who hasn’t heard it, and ask what they liked.",
      "Listening corner: set up a cosy corner at home with a Kṛṣṇa storybook or audio, and invite your family to spend ten minutes there one evening.",
      "Thank-you note: write a note to the person who tells you Kṛṣṇa stories most often, saying which story blessed you most."
    ]
  },
  puppy:{
    focus:"śubhāḥ",focusMeans:"auspicious",
    link:"Auspicious stories deserve a calm, open mind. Settling your mind before you hear helps their blessing sink in."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.18. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped the request, the stories, the Lord’s free power and the blessing for everyone who hears.",
    slots:[
      {q:"Whom do the sages address?",a:"Sūta, the wise one (dhīman)",src:"Verse"},
      {q:"What do they ask him to describe?",a:"The stories of the Lord’s incarnations",src:"Verse"},
      {q:"How are the stories described?",a:"Auspicious (śubhāḥ)",src:"Verse"},
      {q:"By what power does the Lord act?",a:"His own internal energy",src:"Verse"},
      {q:"How many incarnations are there?",a:"Many thousands",src:"Purport"},
      {q:"Why does the Lord appear in them?",a:"To create, maintain and dissolve the material worlds",src:"Purport"},
      {q:"Who is benefited?",a:"Those present and those who hear",src:"Purport"}
    ],
    extra:["A list of the sages’ chores","A rule against telling stories at night"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.18.",
  anchors:{
    c:"avatāra-kathāḥ śubhāḥ, “the auspicious narratives of the incarnations”, with the purport on the many thousands of forms.",
    a:"svairam ātma-māyayā: the Lord acts freely by His own energy; the purport says hearers are benefited.",
    r:"śubhāḥ, auspicious: the Field Mission broadcasts the stories, and the Mind-Puppy routine prepares a calm mind to receive them."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.18 (paraphrased from Śrīla Prabhupāda’s translation): the sages ask the wise Sūta to narrate the transcendental pastimes of the Supreme Godhead’s many incarnations; such auspicious adventures and pastimes of the Lord, the supreme controller, are performed by His internal powers. Please read the exact translation on Vedabase.",
      "The purport is short: the Lord appears in many thousands of incarnations to create, maintain and destroy the material worlds; the activities He performs in those transcendental forms are all auspicious; and both those present and those who hear about them are benefited.",
      "Approach for ages 8–11 (C-A-R): we mention the dissolution of the material worlds once, as part of the Lord’s care for the universe, without dwelling on it. The verse’s ātma-māyā (internal energy) is explained simply as ‘His own power’; please don’t confuse it with the illusory energy that covers living beings, which children may meet later.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
