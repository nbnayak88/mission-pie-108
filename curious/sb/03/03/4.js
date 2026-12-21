/* Curious Learners (NEP-B, ages 8–11) · SB 03.03.04 · The Bull-Taming Challenge
   Source: https://vedabase.io/en/library/sb/3/3/4/ (verse and word meanings; this verse has no purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/3/3/4",{
  title:"The Bull-Taming Challenge",
  source:"https://vedabase.io/en/library/sb/3/3/4/",
  hook:"A king set a challenge nobody could pass: tame his wild bulls. Many proud princes tried. What happened when Kṛṣṇa stepped forward?",
  briefing:{speaker:"Uddhava, Kṛṣṇa’s dear friend",listener:"Vidura, who is asking about Kṛṣṇa",place:"An open contest (svayaṁvara) for Princess Nāgnajitī",mood:"Bold, calm and unstoppable",
    scene:"Princess Nāgnajitī’s father held a contest: whoever could tame his strong, wild bulls could marry her. The bulls had never been controlled by anyone. Kṛṣṇa tamed them and married the princess. Some proud princes who had failed were jealous and tried to fight Him, but Kṛṣṇa defeated them and was not hurt at all."},
  facts:[
    {q:"Which princess is this verse about?",opts:["Nāgnajitī","Rukmiṇī","Devakī"],a:0,fact:"The verse names her: Nāgnajitī. Kṛṣṇa married her after the contest.",src:"Verse"},
    {q:"What was the challenge?",opts:["To tame strong, wild bulls","To win a running race","To answer riddles"],a:0,fact:"The verse speaks of “kakudminaḥ”, big humped bulls whose noses had never been pierced, meaning nobody had ever controlled them.",src:"Verse"},
    {q:"What is a svayaṁvara?",opts:["An open contest where a princess’s husband is chosen","A kind of chariot","A festival of lamps"],a:0,fact:"The verse says this happened at a “svayaṁvara”, an open contest held to choose a princess’s husband.",src:"Verse"},
    {q:"How did the jealous princes feel after Kṛṣṇa won?",opts:["Their pride was broken, but they still wanted to fight","They were happy for Him","They went home quietly"],a:0,fact:"The verse calls them “tad-bhagna-mānān”, those whose pride was broken, and says they still wanted the princess.",src:"Verse"},
    {q:"Was Kṛṣṇa hurt in the fight?",opts:["No, He was not hurt at all","Yes, badly","He ran away"],a:0,fact:"The verse uses the word “akṣataḥ”, which means unhurt. Kṛṣṇa won without a scratch.",src:"Verse"}
  ],
  words:[
    {clue:"Big humped bulls",tiles:["ka","kud","mi","naḥ"],extra:["ru","so"],word:"kakudminaḥ",means:"bulls with big humps"},
    {clue:"Having tamed",tiles:["da","mi","tvā"],extra:["ba","ke"],word:"damitvā",means:"having controlled"},
    {clue:"Unhurt",tiles:["a","kṣa","taḥ"],extra:["mu","ri"],word:"akṣataḥ",means:"without a scratch"}
  ],
  purport:{head:"📜 Verse Decoder · this verse has no purport",intro:"Śrīla Prabhupāda gives no purport for this verse, so here are the points from the verse and its word meanings.",points:[
    "Princess Nāgnajitī’s husband was chosen at an open contest called a svayaṁvara.",
    "The challenge was to tame strong, humped bulls that had never been controlled.",
    "Kṛṣṇa tamed the bulls and married Nāgnajitī.",
    "Proud princes whose pride was broken still wanted her and tried to fight; the verse calls them foolish.",
    "Kṛṣṇa defeated them and stayed completely unhurt."]},
  duel:{title:"Logic Duel: Who Really Won?",intro:"Read each claim. Is it true or false? At Level 2, prove it with the best reason from the verse.",
    done:"🧠 Duel complete! Kṛṣṇa met the challenge, and pride lost.",
    rounds:[
      {lvl:1,claim:"Lots of people had already tamed these bulls.",verdict:false,why:[{t:"The verse says the bulls’ noses had never been pierced, so nobody had controlled them.",ok:true},{t:"They were baby cows.",msg:"The verse says they were big humped bulls. Try again."},{t:"The princess tamed them first.",msg:"That isn’t in the verse. Look at the word meanings."}],explain:"Nobody had ever tamed them. Kṛṣṇa did what no one else could.",src:"Verse"},
      {lvl:1,claim:"Kṛṣṇa was hurt in the fight.",verdict:false,why:[{t:"The verse says “akṣataḥ”: He was unhurt.",ok:true},{t:"He had a small scratch.",msg:"The verse uses a word that means not even a scratch. Which word?"},{t:"Baladeva fought for Him.",msg:"The verse says Kṛṣṇa Himself defeated them."}],explain:"Akṣataḥ means unhurt. The Lord can never be defeated.",src:"Verse"},
      {lvl:2,claim:"The princes who attacked Kṛṣṇa were wise.",verdict:false,why:[{t:"The verse calls them “ajñān”, foolish, because they were greedy for what wasn’t theirs.",ok:true},{t:"They were the best fighters in the land.",msg:"Strong isn’t the same as wise. What word does the verse use?"},{t:"They were helping the king.",msg:"They wanted the princess for themselves. Try again."}],explain:"Being jealous and grabbing for what isn’t yours is foolish, however strong you are.",src:"Verse"},
      {lvl:2,claim:"When their pride was broken, the princes became humble.",verdict:false,why:[{t:"The verse says that even with broken pride they were still eager to grab the princess.",ok:true},{t:"They said sorry to Kṛṣṇa.",msg:"The verse says the opposite. What did they do?"},{t:"They became Kṛṣṇa’s friends.",msg:"Not in this verse. Look at ‘gṛdhyataḥ’."}],explain:"Losing should make us humble. The princes let jealousy take over instead.",src:"Verse"}]},
  mission:{title:"Field Mission: Tame your own wild bull",intro:"Kṛṣṇa tamed the wild bulls. We each have a ‘wild bull’ inside: a habit that runs off on its own. Pick one mission for this week.",options:[
    "Bull of anger: when you lose a game or argument, take three slow breaths and say “well played” instead of sulking.",
    "Bull of jealousy: when a friend wins something, congratulate them out loud, even if you wanted it too.",
    "Bull of laziness: pick one hard job you keep avoiding (tidying, practice, homework) and do it first, before anything fun."]},
  puppy:{focus:"damitvā",focusMeans:"having tamed",link:"Kṛṣṇa tamed bulls no one could control. Bringing your wandering mind back, again and again, is how we tame our own wild thoughts."},
  blueprint:{intro:"Map the parts of SB 3.3.4. Two labels don’t belong in this verse at all.",done:"🧩 Blueprint complete! You mapped the contest, the challenge, the winner, the jealous princes and the result.",slots:[
    {q:"Who tells the story?",a:"Uddhava",src:"Verse context"},
    {q:"Which princess?",a:"Nāgnajitī",src:"Verse"},
    {q:"What kind of event?",a:"An open contest (svayaṁvara)",src:"Verse"},
    {q:"What was the challenge?",a:"Taming wild humped bulls",src:"Verse"},
    {q:"Who tried to fight Kṛṣṇa?",a:"Jealous princes whose pride was broken",src:"Verse"},
    {q:"How was Kṛṣṇa after the fight?",a:"Completely unhurt",src:"Verse"}],extra:["A dragon race","A cooking competition"]},
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 3.3.4.",
  anchors:{c:"kakudminaḥ aviddha-nasaḥ damitvā: the untamed bulls that Kṛṣṇa tamed.",a:"tad-bhagna-mānān … gṛdhyataḥ ajñān: proud, greedy princes called foolish.",r:"damitvā, ‘having tamed’: the Field Mission tames our own ‘wild bulls’, and the Mind-Puppy routine tames a wandering mind."},
  note:{paras:[
    "Śrīmad-Bhāgavatam 3.3.4 (paraphrased from Śrīla Prabhupāda’s translation): At the svayaṁvara of Princess Nāgnajitī, Kṛṣṇa subdued humped bulls whose noses had never been pierced and married her. Foolish princes, though their pride had been broken, still wanted the princess and attacked Him; Kṛṣṇa, unhurt, struck them down with His own weapons. Please read the exact translation on Vedabase. This verse has no purport.",
    "Approach for ages 8–11 (C-A-R): we say the jealous princes tried to fight and that Kṛṣṇa defeated them without being hurt. We leave out the weapons and wounds. Please present this as the Lord’s invincibility, never as a reason to fight a rival or a sore loser. The practical lessons are taming our own ‘wild bulls’ (anger, jealousy, laziness) and being gracious when we lose.",
    "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."]}
});
