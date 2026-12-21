/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.04 · A Thousand-Year Gift
   Source: https://vedabase.io/en/library/sb/1/1/4/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/4",{
  title:"A Thousand-Year Gift",
  source:"https://vedabase.io/en/library/sb/1/1/4/",
  hook:"Would you work on a project for a thousand years if it helped everyone in the world? In the fourth verse of the Bhāgavatam, a group of sages did just that.",
  briefing:{
    speaker:"The narration of the Bhāgavatam, now telling the story",
    listener:"Every reader of the Bhāgavatam",
    place:"Naimiṣāraṇya, a holy forest dear to Lord Viṣṇu",
    mood:"Peaceful, serious and full of good will",
    scene:"The first three verses introduced the Bhāgavatam. Now the story begins. In the holy forest of Naimiṣāraṇya, great sages led by Śaunaka Ṛṣi have gathered to perform a sacrifice that will last a thousand years, to please the Lord and His devotees. Soon they will ask Sūta Gosvāmī to speak."
  },
  facts:[
    {q:"Where did the sages gather?",opts:["In the forest of Naimiṣāraṇya","On top of Mount Everest","In a big city palace"],a:0,
     fact:"“naimiṣe animiṣa-kṣetre”: in the forest of Naimiṣāraṇya, a place especially dear to Lord Viṣṇu.",src:"Verse"},
    {q:"Who led the sages?",opts:["Śaunaka Ṛṣi","Śukadeva Gosvāmī","King Parīkṣit"],a:0,
     fact:"“ṛṣayaḥ śaunakādayaḥ”: the sages headed by Śaunaka.",src:"Verse"},
    {q:"How long was their sacrifice meant to last?",opts:["A thousand years","One afternoon","Seven days"],a:0,
     fact:"“sahasra-samam”: a thousand years.",src:"Verse"},
    {q:"For whom did they perform it?",opts:["For the Lord and His devotees","For their own fame","For a prize of gold"],a:0,
     fact:"“svargāya lokāya”: for the Lord and for His devotees who are always connected with Him.",src:"Verse"},
    {q:"What picture does Śrīla Prabhupāda use to show why serving the Lord helps everyone?",opts:["Watering the root of a tree feeds every leaf","Painting every leaf green","Building a fence around the tree"],a:0,
     fact:"The purport says the Lord is like the root of a tree and all beings are its branches and leaves; watering the root nourishes them all.",src:"Purport"}
  ],
  words:[
    {clue:"The holy forest of the sages",tiles:["nai","mi","ṣa"],extra:["ko","ru"],word:"naimiṣa",means:"Naimiṣāraṇya, the sages’ forest"},
    {clue:"A great sacrifice",tiles:["sat","ram"],extra:["po","li"],word:"satram",means:"a sacrifice"},
    {clue:"A thousand",tiles:["sa","has","ra"],extra:["mu","te"],word:"sahasra",means:"one thousand"}
  ],
  purport:{
    intro:"This purport explains why the sages chose this place and this kind of work. Here are the main points for Curious Learners.",
    points:[
      "The first three verses introduced the Bhāgavatam; from this verse, the main story begins, as it was told again at Naimiṣāraṇya.",
      "Scripture says Brahmā imagined a great wheel around the universe, with its hub fixed at Naimiṣāraṇya. That makes it a very special place for sacrifice.",
      "Work done only for ourselves keeps us tied up; work offered to Viṣṇu and His devotees brings peace and good fortune to everyone.",
      "The sages were true friends of all living beings. They accepted hard work so that everyone could be helped.",
      "The Lord is like the root of a tree, and all living beings are like its branches and leaves. Watering the root feeds them all; a branch cut off dries up.",
      "For our age, Lord Caitanya taught that singing the holy names together is the way to reconnect with the Lord, and the Bhāgavatam has the same purpose."
    ]
  },
  duel:{
    title:"Logic Duel: Root or Leaves?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You found the root of every claim in the verse and purport.",
    rounds:[
      {lvl:1,claim:"The sages performed their sacrifice to become famous.",verdict:false,
       why:[{t:"The verse says the sacrifice was for the Lord and His devotees (svargāya lokāya).",ok:true},{t:"Sages always want fame.",msg:"Check the verse: for whom was the sacrifice?"},{t:"There was no reason.",msg:"The verse gives a reason. Find svargāya lokāya."}],
       explain:"Their goal was the Lord’s pleasure and the good of His devotees, not their own glory.",src:"Verse"},
      {lvl:1,claim:"Naimiṣāraṇya was just an ordinary forest the sages happened to find.",verdict:false,
       why:[{t:"The verse calls it a place dear to Viṣṇu, and the purport says Brahmā fixed the hub of a great wheel there.",ok:true},{t:"All forests are the same.",msg:"The verse uses a special word, animiṣa-kṣetre. What does it mean?"},{t:"It was chosen by chance.",msg:"The purport explains why it was special. What did Brahmā do?"}],
       explain:"Naimiṣāraṇya is a holy place, especially dear to Lord Viṣṇu and chosen for sacrifice.",src:"Verse and purport"},
      {lvl:2,claim:"If you want to help everyone, it’s best to water every leaf one by one.",verdict:false,
       why:[{t:"The purport says watering the root nourishes the whole tree, while watering leaves separately doesn’t work.",ok:true},{t:"Leaves need the most water.",msg:"What does the purport say about watering the leaves alone?"},{t:"Trees don’t need water.",msg:"The purport’s picture is about how water reaches the leaves. How?"}],
       explain:"Serving the Lord, the root, helps every living being, the branches and leaves.",src:"Purport"},
      {lvl:2,claim:"The sages were willing to go through hardship for the good of others.",verdict:true,
       why:[{t:"The purport says they were sincere friends of all beings and accepted hardship to serve the Lord for everyone’s benefit.",ok:true},{t:"They liked being uncomfortable.",msg:"The purport gives a different reason. Who were they helping?"},{t:"They had nothing better to do.",msg:"The purport calls them friends of everyone. Why did they work so hard?"}],
       explain:"A thousand-year sacrifice is a gift of time and effort for the whole world.",src:"Purport"},
      {lvl:1,claim:"For our age, singing the holy names together is a way to reconnect with the Lord.",verdict:true,
       why:[{t:"The purport says congregational chanting, taught by Lord Caitanya, is the way to awaken in this age.",ok:true},{t:"Only thousand-year sacrifices work today.",msg:"The purport names a different method for our age. What is it?"},{t:"Nothing works today.",msg:"The purport gives a clear remedy. Who taught it?"}],
       explain:"Saṅkīrtana, chanting together, waters the root in our age.",src:"Purport"}
    ]
  },
  mission:{
    title:"Field Mission: Water the Root",
    intro:"The purport says serving the Lord is like watering the root, and it helps every leaf. This week, try root-watering in your own life.",
    options:[
      "Plant watch: water a plant only at its root for a week and draw how it looks each day.",
      "Group kīrtana: join or start a short family kīrtana and notice how everyone feels afterwards.",
      "Offering first: before sharing food, a drawing or a gift, offer it to Kṛṣṇa first, then give it to others."
    ]
  },
  puppy:{
    focus:"sahasra-samam",focusMeans:"for a thousand years",
    link:"The sages kept up their sacrifice for a thousand years. Training your mind to stay steady, even for a few breaths, is the beginning of that kind of patience."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.4. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped where, who, what, how long, for whom and why.",
    slots:[
      {q:"Where did they gather?",a:"Naimiṣāraṇya, a forest dear to Viṣṇu",src:"Verse"},
      {q:"Who gathered?",a:"Great sages",src:"Verse"},
      {q:"Who led them?",a:"Śaunaka Ṛṣi",src:"Verse"},
      {q:"What did they perform?",a:"A great sacrifice",src:"Verse"},
      {q:"How long would it last?",a:"A thousand years",src:"Verse"},
      {q:"For whom was it done?",a:"The Lord and His devotees",src:"Verse"},
      {q:"What picture explains why it helps all?",a:"Watering the root of a tree",src:"Purport"}
    ],
    extra:["A cricket stadium","A thousand-year birthday cake"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.4.",
  anchors:{
    c:"naimiṣe … ṛṣayaḥ śaunakādayaḥ: who gathered and where, with the purport on why Naimiṣāraṇya is special.",
    a:"satraṁ svargāya lokāya: work offered to the Lord and His devotees, explained by the root-of-the-tree picture.",
    r:"sahasra-samam: the Field Mission practises root-watering and kīrtana, and the Mind-Puppy routine trains steady patience."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.4 (paraphrased from Śrīla Prabhupāda’s translation): Once, in a holy place in the forest of Naimiṣāraṇya, great sages headed by Śaunaka assembled to perform a great thousand-year sacrifice for the satisfaction of the Lord and His devotees. Please read the exact translation on Vedabase.",
      "We have used the purport’s points on this verse beginning the main subject, Brahmā’s wheel with its hub at Naimiṣāraṇya, work offered to Viṣṇu versus work that binds, the sages as friends of all beings, the root-of-the-tree comparison, and congregational chanting as the remedy for this age.",
      "Approach for ages 8–11 (C-A-R): we leave for older readers the purport’s statement that sacrifices at Naimiṣāraṇya reduce the strength of demoniac people, and its critique of atheistic leaders and godless society. Present the root picture as a reason to serve Kṛṣṇa joyfully, never as a reason to ignore people’s individual needs or feelings.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
