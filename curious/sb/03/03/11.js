/* Curious Learners (NEP-B, ages 8–11) · SB 03.03.11 · The Protector’s Long List
   Source: https://vedabase.io/en/library/sb/3/3/11/ (verse and word meanings; this verse has no purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/3/3/11",{
  title:"The Protector’s Long List",
  source:"https://vedabase.io/en/library/sb/3/3/11/",
  hook:"This verse is a list of big troublemakers that Kṛṣṇa stopped, some by Himself and some with help. How many names can you remember?",
  briefing:{speaker:"Uddhava, Kṛṣṇa’s dear friend",listener:"Vidura, who is asking about Kṛṣṇa",place:"Many places across the world",mood:"Protective, strong and caring",
    scene:"Uddhava lists powerful demon kings who were troubling the world: Śambara, Dvivida, Bāṇa, Mura, Balvala, Dantavakra and others. Kṛṣṇa stopped some of them Himself, and some were stopped by His companions, like His brother Baladeva. The world was safer because of Him."},
  facts:[
    {q:"Which of these names is in the verse?",opts:["Śambara","Garuḍa","Uddhava"],a:0,fact:"The verse begins with Śambara, then Dvivida, Bāṇa, Mura and Balvala.",src:"Verse"},
    {q:"Did Kṛṣṇa stop all of them by Himself?",opts:["No, some were stopped by His companions","Yes, all alone","None were stopped"],a:0,fact:"The verse says He killed some Himself (avadhīt) and had others killed by companions (ghātayat), like Baladeva.",src:"Verse"},
    {q:"Who is one companion who helped Kṛṣṇa?",opts:["Baladeva, His brother","Kaṁsa","Narakāsura"],a:0,fact:"The translation names Baladeva among those who helped.",src:"Verse"},
    {q:"Which word means ‘and others’?",opts:["anyān ca","eva ca","daśa"],a:0,fact:"‘Anyān ca’ means ‘and others too’. The list is even longer than the names given.",src:"Verse"},
    {q:"Does this verse have a purport?",opts:["No, only the verse and word meanings","Yes","Two purports"],a:0,fact:"Śrīla Prabhupāda gives no purport for this verse on Vedabase.",src:"Vedabase"}
  ],
  words:[
    {clue:"A demon king named first",tiles:["śam","ba","ram"],extra:["ku","di"],word:"śambaram",means:"Śambara"},
    {clue:"And others too",tiles:["an","yān","ca"],extra:["mo","ri"],word:"anyān ca",means:"and others"},
    {clue:"Caused to be stopped (by others)",tiles:["ghā","ta","yat"],extra:["pu","so"],word:"ghātayat",means:"had them defeated by others"}
  ],
  purport:{head:"📜 Verse Decoder · this verse has no purport",intro:"Śrīla Prabhupāda gives no purport for this verse, so here are the points from the verse and its word meanings.",points:[
    "The verse lists demon kings: Śambara, Dvivida, Bāṇa, Mura, Balvala and Dantavakra.",
    "There were many others too (anyān ca).",
    "Kṛṣṇa defeated some of them Himself.",
    "Others were defeated by His companions, such as Baladeva.",
    "Kṛṣṇa protected the world from those who were troubling it."]},
  duel:{title:"Logic Duel: The Protector",intro:"Read each claim. Is it true or false? At Level 2, prove it with the best reason from the verse.",
    done:"🧠 Duel complete! Kṛṣṇa protects the world, with help from His team.",
    rounds:[
      {lvl:1,claim:"The verse names only one troublemaker.",verdict:false,why:[{t:"It names Śambara, Dvivida, Bāṇa, Mura, Balvala, Dantavakra and others.",ok:true},{t:"It names only Kaṁsa.",msg:"Kaṁsa was in verse 1. Look at this list again."},{t:"It names none.",msg:"Try reading the names again."}],explain:"It’s a long list. Kṛṣṇa protected the world from many troublemakers.",src:"Verse"},
      {lvl:1,claim:"Kṛṣṇa worked with His companions.",verdict:true,why:[{t:"The verse says He had some defeated by others, like Baladeva (ghātayat).",ok:true},{t:"He never had help.",msg:"Look at the word ghātayat."},{t:"Only Uddhava helped.",msg:"The translation names Baladeva."}],explain:"Even the strongest works as a team.",src:"Verse"},
      {lvl:2,claim:"This verse has a long purport.",verdict:false,why:[{t:"Vedabase shows no purport for this verse.",ok:true},{t:"Yes, it has ten pages.",msg:"Check again: there is no purport here."},{t:"The purport is in Sanskrit only.",msg:"There is no purport at all for this verse."}],explain:"We learn from the verse and its word meanings.",src:"Vedabase"},
      {lvl:2,claim:"‘Anyān ca’ means there were more troublemakers than those named.",verdict:true,why:[{t:"Yes, it means ‘and others too’.",ok:true},{t:"It means ‘only these’.",msg:"Check the word meanings again."},{t:"It means ‘ten’.",msg:"That’s ‘daśa’. Try again."}],explain:"The list is longer than the names in the verse.",src:"Verse"}]},
  mission:{title:"Field Mission: Stop an inner troublemaker",intro:"Kṛṣṇa stopped troublemakers in the world. We all have little ‘troublemakers’ inside, like grumpiness or lying. With Kṛṣṇa’s help, and our team at home, we can stop them. Pick one mission for this week.",options:[
    "Grumble-stopper: each time you want to grumble, say one thing you’re thankful for instead.",
    "Truth-keeper: tell the truth all week, even about small things, and own up quickly if you slip.",
    "Team helper: ask a parent or sibling to help you beat one bad habit together, like Kṛṣṇa and Baladeva working together."]},
  puppy:{focus:"Hari",focusMeans:"the One who takes away troubles",link:"Kṛṣṇa removed many troubles from the world. When troubled thoughts come, gently bring your mind back to His names."},
  blueprint:{intro:"Map the parts of SB 3.3.11. Two labels don’t belong in this verse at all.",done:"🧩 Blueprint complete! You mapped the list, the helpers and the big idea.",slots:[
    {q:"The first name in the list?",a:"Śambara",src:"Verse"},
    {q:"Another name in the list?",a:"Bāṇa",src:"Verse"},
    {q:"Another name in the list?",a:"Dantavakra",src:"Verse"},
    {q:"Who helped Kṛṣṇa?",a:"Companions like Baladeva",src:"Verse"},
    {q:"Were there more than those named?",a:"Yes, ‘and others’",src:"Verse"},
    {q:"What was Kṛṣṇa doing for the world?",a:"Protecting it",src:"Verse"}],extra:["Mickey Mouse","A friendly dragon"]},
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 3.3.11.",
  anchors:{c:"śambaraṁ dvividaṁ bāṇaṁ muraṁ balvalam … dantavakrādīn: the list of troublemakers.",a:"avadhīt … ghātayat: some by Himself, some through companions.",r:"The Field Mission stops an inner troublemaker with help; the Mind-Puppy routine turns to Hari when troubled thoughts come."},
  note:{paras:[
    "Śrīmad-Bhāgavatam 3.3.11 (paraphrased from Śrīla Prabhupāda’s translation): The Lord killed demons such as Śambara, Dvivida, Bāṇa, Mura, Balvala and others like Dantavakra; some He killed Himself and others were killed by companions such as Baladeva. Please read the exact translation on Vedabase. This verse has no purport.",
    "Approach for ages 8–11 (C-A-R): we say Kṛṣṇa ‘stopped’ or ‘defeated’ the troublemakers and do not describe killing. The ‘inner troublemaker’ activity is our own application, not a statement of the verse. Present Kṛṣṇa as the protector of the world, never as a model for fighting people.",
    "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."]}
});
