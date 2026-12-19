/* Little Explorers · BG 04.13 · Everyone Has a Part in Krishna’s Plan
   Source: https://vedabase.io/en/library/bg/4/13/ (verse, word meanings and purport). Paraphrased, not quoted. */
PIE_GITA.define("bg/4/13",{
  title:"Everyone Has a Part in Krishna’s Plan",
  source:"https://vedabase.io/en/library/bg/4/13/",
  who:"Krishna tells Arjuna that He created the four groups of society according to people’s qualities and work. Though He made this system, He Himself is not changed by it and stays beyond it.",
  teaches:"Śrīla Prabhupāda explains that Krishna is the source of everything. Society has thinkers and teachers, leaders and protectors, farmers and traders, and workers and helpers, according to people’s qualities and work. This order is meant to lift everyone toward Krishna consciousness. Krishna is above all these groups, and a devotee of Krishna rises above them too.",
  eee:["🤝 Emotion · Proud to belong, like being part of a great team","🏰 Exaggeration · A huge, happy kingdom where every single person does their part, all working together for Krishna","🙌 Embodiment · Act out a teacher, a protector, a farmer and a builder, then all fold hands to Krishna"],
  prabhupada:"Śrīla Prabhupāda explains that the Lord is the creator of everything; everything is born of Him, everything is sustained by Him, and everything, after annihilation, rests in Him. He is therefore the creator of the four divisions of the social order, beginning with the intelligent class, technically called brāhmaṇas, situated in the mode of goodness; next the administrative class, the kṣatriyas, in the mode of passion; the mercantile men, the vaiśyas, in a mixture of passion and ignorance; and the śūdras, or labourer class, in the mode of ignorance. In spite of creating these four divisions, Lord Kṛṣṇa does not belong to any of them, because He is not one of the conditioned souls who form human society. Human society is similar to animal society, but to elevate men from the animal status these divisions are created by the Lord for the systematic development of Kṛṣṇa consciousness. The tendency of a particular man toward work is determined by the modes of material nature he has acquired, as described in the Eighteenth Chapter. A person in Kṛṣṇa consciousness, however, is above even the brāhmaṇas: though brāhmaṇas by quality are supposed to know Brahman, most of them approach only the impersonal Brahman, while a Vaiṣṇava, a person in Kṛṣṇa consciousness, knows the Supreme Personality of Godhead and His plenary expansions like Rāma, Nṛsiṁha and Varāha. And as Kṛṣṇa is transcendental to this system of four divisions, a person in Kṛṣṇa consciousness is also transcendental to all divisions of human society, whether of community, nation or species.",
  core:{
    title:"🏰 Krishna’s great team",
    line:"Everyone has a special part, and we all serve Krishna together!",
    story:[
      "Think of a great team. Some people are thinkers and teachers. Some are leaders and protectors. Some grow food and look after the cows. Some build and help. Krishna told Arjuna that He arranged people into groups like this, by their qualities and the work they do.",
      "Śrīla Prabhupāda says this plan is meant to help everyone come closer to Krishna. And here’s something special: Krishna is above all the groups, and when we love Krishna, we rise above them too! A devotee sees every person, every family and even every animal as part of Krishna’s family."
    ],
    tryIt:"Act out each part: a teacher reading, a protector standing guard, a farmer planting, a builder hammering. Then everyone folds hands together: “All for Krishna!”",
    eee:"Emotion: proud to belong. Exaggeration: a huge kingdom where everyone does their part for Krishna. Embodiment: acting out each part, then folding hands together.",
    anchor:"Verse connection: cātur-varṇyaṁ mayā sṛṣṭaṁ guṇa-karma-vibhāgaśaḥ — the four divisions, created by Me according to quality and work; tasya kartāram api māṁ viddhy akartāram — I am their creator, yet a nondoer. The team is our own picture."
  },
  fix:{
    title:"😤 “My job is more important than yours!”",
    talk:[
      ["Child","I’m the leader in our game, so I’m more important than everyone else!"],
      ["Grown-up","Can a team win with only a leader?"],
      ["Child","No… we need defenders and runners too."],
      ["Grown-up","Krishna told Arjuna that society has different parts, by people’s qualities and work. Śrīla Prabhupāda says they’re all meant to help everyone come to Krishna."],
      ["Child","So everyone’s part matters?"],
      ["Grown-up","Every part matters. And a devotee sees everyone as Krishna’s, so nobody is left out."],
      ["Child","Then I’ll be a leader who thanks everyone on the team!"]
    ],
    tryIt:"Thank someone today for the part they play in your family or class.",
    anchor:"Verse connection: guṇa-karma-vibhāgaśaḥ — divisions by quality and work. The purport says the system is meant to elevate everyone toward Kṛṣṇa consciousness. The team talk is our everyday example."
  },
  game:{
    type:"match",
    title:"🤝 Every Part for Krishna",
    walk:"Walk with a grown-up and spot people doing different parts: a teacher, a police officer, a shopkeeper, a builder, a farmer’s field. Say thank you for each one.",
    seated:"Take turns acting out a job, and everyone says how that job can serve Krishna.",
    play:"Everyone has a part in Krishna’s plan! Match each part to how it can serve Krishna. Then answer a question.",
    board:"Every Part for Krishna",
    leftTitle:"The part",
    rightTitle:"Serving Krishna",
    pairs:[
      {a:{emoji:"📖",label:"Thinkers and teachers"},b:{emoji:"🧑‍🏫",label:"Teaching everyone about Krishna"},msg:"Yes! Sharing Krishna’s knowledge."},
      {a:{emoji:"🛡️",label:"Leaders and protectors"},b:{emoji:"🏘️",label:"Keeping everyone safe and fair"},msg:"Yes! Protecting Krishna’s people."},
      {a:{emoji:"🌾",label:"Farmers and traders"},b:{emoji:"🐄",label:"Growing food and caring for the cows"},msg:"Yes! Feeding Krishna’s family."},
      {a:{emoji:"🔨",label:"Workers and helpers"},b:{emoji:"🛕",label:"Building temples and helping everyone"},msg:"Yes! Helping hands for Krishna."},
      {a:{emoji:"🙏",label:"A devotee of Krishna"},b:{emoji:"🌍",label:"Seeing everyone as Krishna’s family"},msg:"Yes! A devotee rises above all the groups."},
      {a:{emoji:"💙",label:"Krishna"},b:{emoji:"✨",label:"The creator of all, beyond every group"},msg:"Yes! Krishna made the plan but is above it."}
    ],
    easy:[0,2,4],
    startMsg:"Tap a part first.",
    pickMsg:"Now tap how {x} can serve Krishna.",
    wrongMsg:"Hmm, that doesn’t go with {x}. Try another!",
    finishStart:"All matched! Now answer a question.",
    finish:{
      ask:"What does Krishna say the groups are based on?",
      options:[
        {t:"People’s qualities and the work they do",ok:1,msg:"Yes! Guṇa and karma: qualities and work."},
        {t:"Who is the most important",ok:0,msg:"Every part matters. Try again."},
        {t:"Who has the most toys",ok:0,msg:"Not toys! Try again."}
      ]
    },
    winMsg:"You matched every part! Everyone has a special part in Krishna’s plan, and a devotee sees everyone as Krishna’s family.",
    badge:"🏅 Krishna’s Team Badge! You learned that everyone has a part in Krishna’s plan, by their qualities and work, and a devotee sees everyone as Krishna’s.",
    ages35:"Turn on Easy mode for three pairs. Act out each part when you match it.",
    ages68:"Play all six. Then think about what qualities you have, and how you might serve Krishna with them one day.",
    anchor:"Verse connection: cātur-varṇyaṁ mayā sṛṣṭaṁ guṇa-karma-vibhāgaśaḥ — the four divisions, by quality and work. The cards are pretend play."
  },
  sound:{
    title:"🔔 Krishna’s Team Sound Drill",
    intro:"Sometimes we wonder if our part matters. It does! Sit with a trusted grown-up and sing as part of Krishna’s team.",
    steps:[["🤝","Team","Hold hands with your grown-up."],["🌬️","Breathe","One slow breath."],["🙌","Together","Raise your joined hands."],["🎶","Sing","Sing Krishna’s names."]],
    call:[["Grown-up","Hare Krishna!"],["Child","Hare Rama!"],["Together","All of us for Krishna!"]],
    prompts:[
      "Round 1 of 3 · Hold hands. Say Hare Krishna softly.",
      "Round 2 of 3 · One slow breath, then raise your hands together. Say it again.",
      "Round 3 of 3 · Look at your grown-up. Say it together: All of us for Krishna!",
      "Three calls! Everyone can sing Krishna’s names, whatever their part. Ask a trusted grown-up to sing with you again soon."
    ],
    anchor:"Verse connection: all parts of society united in Kṛṣṇa consciousness."
  },
  word:{
    title:"Two words from the verse",
    cards:[
      {sa:"guṇa-karma",claps:"gu · ṇa · kar · ma",means:"quality and work"},
      {sa:"akartāram",claps:"a · kar · tā · ram",means:"as the nondoer"}
    ],
    tryIt:"Clap each word, one clap for each part. For guṇa-karma, show a talent you have, then do a little job. For akartāram, point up: Krishna made it all, but stays above it!"
  },
  home:{
    remember:"Everyone has a special part, and we all serve Krishna together!",
    week:"Notice and thank someone each day this week for the part they play: a teacher, a shopkeeper, a bus driver, a family member.",
    ask:"What special part can you play for Krishna?"
  },
  note:{
    paras:[
      "In Bhagavad-gītā 4.13, Kṛṣṇa says that according to the three modes of material nature and the work associated with them, the four divisions of human society are created by Him. Although He is the creator of this system, He is the nondoer, being unchangeable.",
      "In the purport, Śrīla Prabhupāda explains that the Lord is the source of everything and created the four divisions: brāhmaṇas (goodness), kṣatriyas (passion), vaiśyas (passion and ignorance) and śūdras (ignorance). Kṛṣṇa does not belong to any division. The system is meant to elevate people from the animal status toward Kṛṣṇa consciousness, and one’s tendencies come from the modes acquired. A Vaiṣṇava is above even the brāhmaṇas, and like Kṛṣṇa, a Kṛṣṇa conscious person is transcendental to all divisions of community, nation or species.",
      "For this age group we describe the groups by qualities and work, as the verse does, and stress that every part matters and that a devotee sees everyone as Krishna’s family. We avoid ranking people or linking roles to birth with children.",
      "Every movement is optional, and a seated version is fine."
    ],
    anchors:[
      "Core Lesson: cātur-varṇyaṁ mayā sṛṣṭaṁ guṇa-karma-vibhāgaśaḥ … akartāram avyayam.",
      "Fix-It Conversation: every part matters, meant to elevate all to Kṛṣṇa consciousness.",
      "Every Part for Krishna: divisions by quality and work, and the devotee beyond them.",
      "Fearless Sound Drill: all of society singing Krishna’s names."
    ]
  }
});
