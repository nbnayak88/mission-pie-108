/* Curious Learners (NEP-B, ages 8–11) · SB 01.01.03 · Ripe Fruit of the Wish Tree
   Source: https://vedabase.io/en/library/sb/1/1/3/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/1/1/3",{
  title:"Ripe Fruit of the Wish Tree",
  source:"https://vedabase.io/en/library/sb/1/1/3/",
  hook:"Imagine a tree that grows every kind of knowledge: cooking, medicine, building, music. Which fruit is the best one? The third verse of the Bhāgavatam picks it out for you.",
  briefing:{
    speaker:"Śrīla Vyāsadeva, who compiled the Śrīmad-Bhāgavatam",
    listener:"Thoughtful readers everywhere, whom he calls rasikāḥ and bhāvukāḥ",
    place:"The opening of the book, the last verse of the invocation",
    mood:"Joyful, inviting, almost like a festival announcement",
    scene:"Vyāsadeva has bowed to Kṛṣṇa and explained what makes the Bhāgavatam special. Now he invites everyone to taste it. He compares the Vedas to a wish-fulfilling tree and the Bhāgavatam to its ripest fruit, which reached us from the mouth of Śukadeva Gosvāmī."
  },
  facts:[
    {q:"What does the verse compare the Vedic literature to?",opts:["A wish-fulfilling tree","A deep ocean","A tall mountain"],a:0,
     fact:"“nigama-kalpa-taroḥ”: the Vedic literatures are like a desire tree.",src:"Verse"},
    {q:"What part of that tree is the Bhāgavatam?",opts:["Its fully ripened fruit","Its roots","Its dry leaves"],a:0,
     fact:"“galitaṁ phalam”: the fully matured fruit.",src:"Verse"},
    {q:"From whose mouth did this fruit come?",opts:["Śukadeva Gosvāmī","A king of Hastināpura","A clever merchant"],a:0,
     fact:"“śuka-mukhāt”: from the lips of Śukadeva Gosvāmī.",src:"Verse"},
    {q:"What does the name Śuka mean?",opts:["Parrot","Lion","River"],a:0,
     fact:"Śrīla Prabhupāda explains that śuka means parrot, and a fruit touched by a parrot’s beak is said to become sweeter.",src:"Purport"},
    {q:"Who passed the Bhāgavatam to Vyāsadeva before Śukadeva received it?",opts:["Nārada Muni","Brahmā’s neighbour","A forest deer"],a:0,
     fact:"The purport traces the line: Nārada to Vyāsadeva, Vyāsadeva to Śukadeva, and Śukadeva to Mahārāja Parīkṣit.",src:"Purport"}
  ],
  words:[
    {clue:"A wish-fulfilling tree",tiles:["kal","pa","ta","ru"],extra:["mo","di"],word:"kalpataru",means:"desire tree"},
    {clue:"Sweet taste, relish",tiles:["ra","sa"],extra:["vi","to"],word:"rasa",means:"a relishable taste or mellow"},
    {clue:"Parrot",tiles:["śu","ka"],extra:["ma","pa"],word:"śuka",means:"parrot, and the name of Śukadeva"}
  ],
  purport:{
    intro:"This purport explains why the Bhāgavatam is the cream of all Vedic knowledge. Here are the main points for Curious Learners.",
    points:[
      "The Vedas are like a wish-fulfilling tree: they contain knowledge of everything people need, from medicine and economics to spiritual realization.",
      "The Bhāgavatam is the ripe fruit, the cream of that knowledge, so we should hear it with great attention and respect.",
      "Every living being, from Brahmā down to a tiny ant, wants rasa, something sweet to enjoy. Kṛṣṇa is the source of all rasa.",
      "The Bhāgavatam came down a line of teachers: Nārada, Vyāsadeva, Śukadeva, and then King Parīkṣit.",
      "Śukadeva was liberated from birth, yet he was attracted to Kṛṣṇa’s pastimes. This shows the Lord is a person we can have a relationship with.",
      "Śuka means parrot. A fruit touched by a parrot is said to taste sweeter, and Śukadeva made the Bhāgavatam sweeter by presenting it beautifully. We should receive it from genuine teachers in his line."
    ]
  },
  duel:{
    title:"Logic Duel: Is This the Best Fruit?",
    intro:"Read each claim. Is it true or false? At Level 2 you must also prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! You tested every claim against the verse and the purport. The Bhāgavatam is the ripest fruit.",
    rounds:[
      {lvl:1,claim:"The Vedas only talk about spiritual things and nothing practical.",verdict:false,
       why:[{t:"The purport says the Vedas include medicine, economics, politics, science and more, as well as spiritual realization.",ok:true},{t:"The Vedas are only prayers.",msg:"The purport lists many subjects. Can you remember some?"},{t:"The Vedas have no knowledge at all.",msg:"The verse calls them a wish-tree. What does a wish-tree hold?"}],
       explain:"The Vedic wish-tree covers every human need, and the Bhāgavatam is its ripest fruit.",src:"Purport"},
      {lvl:1,claim:"Only some living beings want to enjoy sweet things in life.",verdict:false,
       why:[{t:"The purport says every being, from Brahmā to the ant, seeks rasa.",ok:true},{t:"Ants don’t want anything.",msg:"The purport names a very small creature. Which one?"},{t:"Only grown-ups want joy.",msg:"The purport says everyone. Who is at the top and who is at the bottom of its list?"}],
       explain:"The search for rasa is universal, and the Bhāgavatam points to Kṛṣṇa as its source.",src:"Purport"},
      {lvl:2,claim:"Śukadeva is called a parrot because he just repeated words without understanding them.",verdict:false,
       why:[{t:"The purport says it is because a parrot’s touch makes fruit sweeter, as Śukadeva made the Bhāgavatam sweeter.",ok:true},{t:"Because he had green clothes.",msg:"The purport gives a reason about fruit. What is it?"},{t:"Because parrots copy everything.",msg:"The purport says it is not about copying. What does a parrot do to a fruit?"}],
       explain:"Śukadeva did not merely repeat; he presented the Bhāgavatam so that it appeals to everyone.",src:"Purport"},
      {lvl:2,claim:"Anyone, even a person reading it just to earn money, can give you the real taste of the Bhāgavatam.",verdict:false,
       why:[{t:"The purport says it must be received through the line from Śukadeva, from his genuine representatives.",ok:true},{t:"Any reader is fine.",msg:"The purport talks about a line of teachers. Why does it matter?"},{t:"You should never listen to anyone.",msg:"The purport wants us to listen, but to the right teachers. Who?"}],
       explain:"Like fruit handed carefully from branch to hand, the Bhāgavatam’s taste is kept through genuine teachers.",src:"Purport"},
      {lvl:1,claim:"Even liberated souls enjoy the taste of the Bhāgavatam.",verdict:true,
       why:[{t:"The verse says it is relishable for all, including liberated souls (ālayam).",ok:true},{t:"Liberated souls don’t enjoy anything.",msg:"The verse says something surprising. Find the word ālayam."},{t:"Only beginners like it.",msg:"Śukadeva was liberated from birth. Did he enjoy it?"}],
       explain:"Śukadeva, liberated from birth, was still attracted to Kṛṣṇa’s pastimes. That shows how sweet they are.",src:"Verse and purport"}
    ]
  },
  mission:{
    title:"Field Mission: Taste It Again",
    intro:"The verse says to drink the Bhāgavatam again and again. This week, become a taster and notice what makes things sweet.",
    options:[
      "Story replay: hear one Bhāgavatam story twice this week, and write down something new you noticed the second time.",
      "Teacher line: draw the line Nārada → Vyāsadeva → Śukadeva → Parīkṣit, then add who told the story to you.",
      "Fruit offering: offer one ripe fruit to Kṛṣṇa, then share it with your family, telling them about the wish-tree."
    ]
  },
  puppy:{
    focus:"muhuḥ",focusMeans:"again and again",
    link:"Vyāsadeva says to taste the Bhāgavatam muhuḥ, again and again. A calm, patient mind can come back to the same thing and find it sweeter each time."
  },
  blueprint:{
    intro:"Map the parts of SB 1.1.3. Each box asks a question about the verse or the purport. Two labels don’t belong in this verse at all.",
    done:"🧩 Blueprint complete! You mapped the tree, the fruit, the parrot and the tasters.",
    slots:[
      {q:"What are the Vedas compared to?",a:"A wish-fulfilling tree",src:"Verse"},
      {q:"What is the Bhāgavatam?",a:"Its fully ripened fruit",src:"Verse"},
      {q:"Whose mouth did it come from?",a:"Śukadeva Gosvāmī",src:"Verse"},
      {q:"What does śuka mean?",a:"Parrot",src:"Purport"},
      {q:"What do all beings seek?",a:"Rasa, a sweet taste to enjoy",src:"Purport"},
      {q:"Who is it sweet for?",a:"Everyone, including liberated souls",src:"Verse"},
      {q:"How often should we taste it?",a:"Again and again (muhuḥ)",src:"Verse"}
    ],
    extra:["A secret recipe for mango pickle","A tree house in Mathurā"]
  },
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 1.1.3.",
  anchors:{
    c:"nigama-kalpa-taror galitaṁ phalam: the Vedas as a wish-tree and the Bhāgavatam as its ripe fruit, with the purport on rasa.",
    a:"śuka-mukhāt: the line of teachers from Nārada to Śukadeva, and the parrot who makes fruit sweeter.",
    r:"pibata … muhuḥ: the Field Mission tastes the Bhāgavatam again and again, and the Mind-Puppy routine trains patient attention."
  },
  note:{
    paras:[
      "Śrīmad-Bhāgavatam 1.1.3 (paraphrased from Śrīla Prabhupāda’s translation): O expert and thoughtful people, relish the Bhāgavatam, the mature fruit of the desire tree of Vedic literature. It came from the lips of Śukadeva Gosvāmī, so it has become even more tasteful, although its nectarean juice was already relishable for all, including liberated souls. Please read the exact translation on Vedabase.",
      "We have used the purport’s points on the Vedas as a wish-fulfilling tree of all knowledge, the Bhāgavatam as its cream, the universal search for rasa with Kṛṣṇa as its reservoir, the line from Nārada to Vyāsadeva to Śukadeva, Śukadeva’s liberated attraction to the Lord as a person, the parrot comparison, and receiving the Bhāgavatam through disciplic succession.",
      "Approach for ages 8–11 (C-A-R): we leave for older readers the full list of twelve rasas (some of which, such as horror and conjugal love, need mature discussion), the purport’s example of love turning to violence, the fact that Parīkṣit heard the Bhāgavatam seven days before his death, and its warnings about professional reciters and misinterpretations of the rāsa dance. Present the “line of teachers” as a reason to hear from trusted devotees, never as a reason to look down on anyone.",
      "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."
    ]
  }
});
