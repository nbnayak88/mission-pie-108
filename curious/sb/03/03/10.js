/* Curious Learners (NEP-B, ages 8–11) · SB 03.03.10 · Kṛṣṇa Lets His Friends Win
   Source: https://vedabase.io/en/library/sb/3/3/10/ (verse, word meanings and purport). Retold, not quoted. */
PIE_CURIOUS.define("sb/3/3/10",{
  title:"Kṛṣṇa Lets His Friends Win",
  source:"https://vedabase.io/en/library/sb/3/3/10/",
  hook:"Big armies surrounded Kṛṣṇa’s city. Kṛṣṇa could have beaten them all by Himself. Instead, He did something surprising. What?",
  briefing:{speaker:"Uddhava, Kṛṣṇa’s dear friend",listener:"Vidura, who is asking about Kṛṣṇa",place:"Around the city of Mathurā",mood:"Clever, generous and kind",
    scene:"Powerful kings like Kālayavana, Jarāsandha and Śālva surrounded Mathurā with their armies. Kṛṣṇa didn’t defeat them Himself. He planned it so that His devotees could win and become famous, and He let them have the glory."},
  facts:[
    {q:"Who surrounded Mathurā with armies?",opts:["Kālayavana, Jarāsandha, Śālva and others","Indra and the demigods","The Pāṇḍavas"],a:0,fact:"The verse names Kāla (Kālayavana), Māgadha (Jarāsandha), Śālva and others.",src:"Verse"},
    {q:"Did Kṛṣṇa defeat them by Himself?",opts:["No, He let His devotees do it","Yes, alone","Nobody defeated them"],a:0,fact:"The translation says the Lord let His own men show their power.",src:"Verse"},
    {q:"What nickname did Kṛṣṇa get because He seemed to run away?",opts:["Ranchor","Garuḍa","Hari"],a:0,fact:"Śrīla Prabhupāda says Kṛṣṇa is called Ranchor, ‘one who left the fighting’, because He seemed to run away. It was part of His plan.",src:"Purport"},
    {q:"Which devotee helped against Jarāsandha?",opts:["Bhīma","Uddhava","Sāndīpani"],a:0,fact:"The purport says Bhīma defeated the King of Magadha, Jarāsandha.",src:"Purport"},
    {q:"At Kurukṣetra, who did Kṛṣṇa let be the hero?",opts:["Arjuna","Duryodhana","Indra"],a:0,fact:"The purport says Kṛṣṇa planned the battle but let Arjuna be the hero, while He drove the chariot.",src:"Purport"}
  ],
  words:[
    {clue:"Surrounding (the city)",tiles:["run","dha","taḥ"],extra:["mi","so"],word:"rundhataḥ",means:"surrounding"},
    {clue:"Of His own people",tiles:["sva","puṁ","sām"],extra:["ra","ki"],word:"sva-puṁsām",means:"of His own devotees"},
    {clue:"Power, brilliance",tiles:["te","jaḥ"],extra:["bu","na"],word:"tejaḥ",means:"power"}
  ],
  purport:{intro:"Here is what Śrīla Prabhupāda explains about this verse.",points:[
    "After Kaṁsa was gone, Kālayavana, Jarāsandha and Śālva surrounded Mathurā.",
    "Kṛṣṇa seemed to run away, so He is called Ranchor, but it was His plan.",
    "He arranged for His devotees to defeat the attackers: Mucukunda and Bhīma.",
    "Kṛṣṇa likes to let His devotees share His glory.",
    "At Kurukṣetra He planned everything but let Arjuna be the hero, driving his chariot. That shows His love for His devotees."]},
  duel:{title:"Logic Duel: Who Gets the Glory?",intro:"Read each claim. Is it true or false? At Level 2, prove it with the best reason from the verse or purport.",
    done:"🧠 Duel complete! Kṛṣṇa loves to let His devotees shine.",
    rounds:[
      {lvl:1,claim:"Kṛṣṇa was scared of the armies.",verdict:false,why:[{t:"The purport says He only seemed to leave; His plan was to let His devotees win.",ok:true},{t:"He was too small.",msg:"Kṛṣṇa is God. Look at the purport’s reason."},{t:"He was tired.",msg:"Not in the purport. Try again."}],explain:"Kṛṣṇa is never afraid. ‘Ranchor’ is a loving nickname for His clever plan.",src:"Purport"},
      {lvl:1,claim:"Kṛṣṇa let His devotees show their strength.",verdict:true,why:[{t:"The verse says He let His own men display their power (sva-puṁsāṁ tejaḥ).",ok:true},{t:"He did everything Himself.",msg:"The verse says the opposite. Try again."},{t:"He asked Indra to fight.",msg:"Not in this verse."}],explain:"Kṛṣṇa gives His friends a chance to shine.",src:"Verse"},
      {lvl:2,claim:"Arjuna did everything at Kurukṣetra without Kṛṣṇa’s help.",verdict:false,why:[{t:"The purport says Kṛṣṇa planned it all and drove Arjuna’s chariot, letting Arjuna be the hero.",ok:true},{t:"Kṛṣṇa wasn’t there.",msg:"He was driving the chariot! Try again."},{t:"Bhīma did it.",msg:"The purport names Arjuna as the hero there."}],explain:"Kṛṣṇa did the planning and let Arjuna have the glory.",src:"Purport"},
      {lvl:2,claim:"Letting devotees win shows Kṛṣṇa’s kindness.",verdict:true,why:[{t:"The purport says it shows His mercy to His pure devotees.",ok:true},{t:"It shows He was lazy.",msg:"The purport says something kinder."},{t:"It shows He didn’t care.",msg:"Look at the purport’s last point."}],explain:"Sharing glory is one of the ways Kṛṣṇa shows love.",src:"Purport"}]},
  mission:{title:"Field Mission: Let others shine",intro:"Kṛṣṇa let His friends win and get the praise. We can help others shine too. Pick one mission for this week.",options:[
    "Pass the ball: in a game or group project, help someone else score or present, and cheer for them.",
    "Praise a helper: when something good happens, say who helped make it happen, even if you did a lot too.",
    "Be a chariot driver: help a sibling or friend get ready for something important (a test, a show), then let them have the spotlight."]},
  puppy:{focus:"Ranchor",focusMeans:"the One who left the fighting",link:"Kṛṣṇa didn’t need to show off. A calm mind doesn’t need to win every time either."},
  blueprint:{intro:"Map the parts of SB 3.3.10. Two labels don’t belong in this verse at all.",done:"🧩 Blueprint complete! You mapped the armies, the city, the nickname and who got the glory.",slots:[
    {q:"Which city was surrounded?",a:"Mathurā",src:"Verse"},
    {q:"Who surrounded it?",a:"Kālayavana, Jarāsandha, Śālva and others",src:"Verse"},
    {q:"Who did Kṛṣṇa let win?",a:"His own devotees",src:"Verse"},
    {q:"What nickname did He get?",a:"Ranchor",src:"Purport"},
    {q:"Who defeated Jarāsandha?",a:"Bhīma",src:"Purport"},
    {q:"Who was the hero at Kurukṣetra?",a:"Arjuna",src:"Purport"}],extra:["A dragon army","A robot"]},
  badge:"Lesson explored! You collected the facts, built the words, proved your reasons and mapped SB 3.3.10.",
  anchors:{c:"kāla-māgadha-śālvādīn … rundhataḥ puram: the kings surrounding Mathurā.",a:"sva-puṁsāṁ teja ādiśat, with the purport on Ranchor, Bhīma and Arjuna.",r:"The Field Mission lets others shine; the Mind-Puppy routine trains a mind that doesn’t need to show off."},
  note:{paras:[
    "Śrīmad-Bhāgavatam 3.3.10 (paraphrased from Śrīla Prabhupāda’s translation): Kālayavana, the King of Magadha, Śālva and others besieged Mathurā with their armies. The Lord did not kill them personally, but let His own men display their power. Please read the exact translation on Vedabase.",
    "In the purport, Śrīla Prabhupāda explains that after Kaṁsa’s death, Kālayavana, Jarāsandha and Śālva surrounded Mathurā. The Lord appeared to flee, and so is called Ranchor, but He planned to destroy them through His devotees: Mucukunda killed Kālayavana and Bhīma killed Jarāsandha. The Lord likes to give His devotees the glory, as at Kurukṣetra, where He planned everything but made Arjuna the hero (nimitta-mātraṁ bhava savyasācin). This shows His mercy to His pure devotees.",
    "Approach for ages 8–11 (C-A-R): we say the devotees ‘defeated’ the attacking kings and leave out the killing. Please present the story as Kṛṣṇa’s generosity in letting others shine, never as a model for fighting.",
    "The missions, examples and blueprint labels are teaching tools, not statements of the verse. The Mind-Puppy routine uses ordinary, comfortable breathing (no breath holding), is always optional, and works best with a trusted grown-up nearby. Progress is saved only in this browser, with no scores against other children."]}
});
