/* Mission PIE 108: in-page study tools for Śrīmad-Bhāgavatam 3.3. No network AI. */
const PIE_CHAPTER_3 = (() => {
  "use strict";
  const lang = ["en","or","hi"];
  const ui = {
    studio:["Chapter 3 · Verse Studio","ଅଧ୍ୟାୟ ୩ · ଶ୍ଲୋକ ଅଭ୍ୟାସ","अध्याय ३ · श्लोक अभ्यास"],
    context:["Story context","କାହାଣୀର ପ୍ରସଙ୍ଗ","कथा का संदर्भ"],
    read:["Read translation and purport","ଅନୁବାଦ ଓ ତାତ୍ପର୍ଯ୍ୟ ପଢ଼ନ୍ତୁ","अनुवाद और तात्पर्य पढ़ें"],
    jump:["Jump to verse","ଶ୍ଲୋକ ବାଛନ୍ତୁ","श्लोक चुनें"],
    sheet:["Online activity sheet","ଅନଲାଇନ୍ ଅଭ୍ୟାସପତ୍ର","ऑनलाइन गतिविधि-पत्र"],
    persona:["Choose your persona","ନିଜ ଶିକ୍ଷା ଭୂମିକା ବାଛନ୍ତୁ","अपनी सीखने की भूमिका चुनें"],
    d:["Discover","ଖୋଜନ୍ତୁ","खोजें"],u:["Understand","ବୁଝନ୍ତୁ","समझें"],a:["Apply","ପ୍ରୟୋଗ କରନ୍ତୁ","अपनाएँ"],
    evidence:["Verse evidence","ଶ୍ଲୋକର ପ୍ରମାଣ","श्लोक से प्रमाण"],
    save:["Save to this persona’s journal","ଏହି ଭୂମିକାର ଦିନଲିପିରେ ରଖନ୍ତୁ","इस भूमिका की डायरी में सहेजें"],
    journal:["Open journal","ଦିନଲିପି ଖୋଲନ୍ତୁ","डायरी खोलें"],
    private:["Private to this browser. Saving adds notes without replacing earlier entries.","ଏହି ବ୍ରାଉଜରରେ ରହେ। ପୁରୁଣା ଟିପ୍ପଣୀ ନ ହଟାଇ ନୂଆ ଟିପ୍ପଣୀ ଯୋଡ଼ାଯାଏ।","इस ब्राउज़र में रहता है। नई टिप्पणी जुड़ती है, पुरानी नहीं मिटती।"],
    saved:["Added to journal.","ଦିନଲିପିରେ ଯୋଡ଼ାଗଲା।","डायरी में जोड़ दिया गया।"],
    fail:["Browser storage is unavailable; notes could not be saved.","ବ୍ରାଉଜରରେ ସଂରକ୍ଷଣ ହୋଇପାରିଲା ନାହିଁ।","ब्राउज़र में नोट सहेजे नहीं जा सके।"],
    blank:["Write at least one note first.","ଆଗେ ଗୋଟିଏ ଟିପ୍ପଣୀ ଲେଖନ୍ତୁ।","पहले कम से कम एक टिप्पणी लिखें।"],
    game:["Verse challenge","ଶ୍ଲୋକ ଚ୍ୟାଲେଞ୍ଜ","श्लोक चुनौती"],
    correct:["That fits the text.","ଏହା ଶ୍ଲୋକ ସହ ମେଳ ଖାଏ।","यह श्लोक से मेल खाता है।"],
    retry:["Try again. Check the linked verse.","ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ। ଶ୍ଲୋକଟି ଦେଖନ୍ତୁ।","फिर कोशिश करें। जुड़े श्लोक को देखें।"],
    chat:["Talk to the characters","ପାତ୍ରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ","पात्रों से बातचीत"],
    simulation:["Scripted study simulation · not a quotation · no AI service","ଅଭ୍ୟାସ ସଂଳାପ · ମୂଳ ଉକ୍ତି ନୁହେଁ · AI ସେବା ନାହିଁ","अभ्यास-संवाद · मूल कथन नहीं · कोई AI सेवा नहीं"],
    ask:["Ask a short question","ଛୋଟ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ","एक छोटा सवाल पूछें"],
    send:["Ask","ପଚାରନ୍ତୁ","पूछें"],
    unknown:["This guide does not have a scripted answer for that question. Try the prompt above or read the linked verse.","ଏହି ପ୍ରଶ୍ନ ପାଇଁ ପ୍ରସ୍ତୁତ ଉତ୍ତର ନାହିଁ। ଉପର ପ୍ରଶ୍ନ ବା ଶ୍ଲୋକ ଦେଖନ୍ତୁ।","इस सवाल का तैयार उत्तर नहीं है। ऊपर का प्रश्न या जुड़ा श्लोक देखें।"],
    flow:["Animated swimlane","ଆନିମେଟେଡ୍ ଘଟଣାପ୍ରବାହ","एनिमेटेड स्विमलेन"],
    map:["Chapter mind map","ଅଧ୍ୟାୟ ମନମାନଚିତ୍ର","अध्याय का माइंड मैप"],
    journey:["Journey map","ଯାତ୍ରା ମାନଚିତ୍ର","यात्रा मानचित्र"],
    architecture:["ArchiMate-inspired view","ArchiMate ଶୈଳୀର ଦୃଶ୍ୟ","ArchiMate-प्रेरित दृश्य"],
    advance:["Step","ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ","अगला चरण"],play:["Play","ଚଲାନ୍ତୁ","चलाएँ"],pause:["Pause","ବିରାମ","रोकें"],reset:["Replay","ପୁଣି ଚଲାନ୍ତୁ","फिर चलाएँ"],
    lens:["Learning lens, not a scriptural claim. The reflection does not change the story.","ଏହା ଶିକ୍ଷା ଦୃଷ୍ଟିକୋଣ, ଶାସ୍ତ୍ରର ଦାବି ନୁହେଁ। ଚିନ୍ତନ କାହାଣୀକୁ ବଦଳାଏ ନାହିଁ।","यह सीखने का दृष्टिकोण है, शास्त्रीय दावा नहीं। चिंतन कथा को नहीं बदलता।"]
  };
  const lanes = [
    ["Uddhava → Vidura","ଉଦ୍ଧବ → ବିଦୁର","उद्धव → विदुर"],["Kṛṣṇa / Baladeva","କୃଷ୍ଣ / ବଳଦେବ","कृष्ण / बलदेव"],
    ["Other participants","ଅନ୍ୟ ପାତ୍ର","अन्य पात्र"],["Learner reflection","ଶିକ୍ଷାର୍ଥୀଙ୍କ ଚିନ୍ତନ","शिक्षार्थी का चिंतन"]
  ];
  const focus = {
    1:["map"],2:["game","chat"],3:["journey"],4:["game"],6:["flow"],7:["game","chat"],9:["map"],10:["architecture"],12:["journey"],13:["game","chat"],
    14:["flow"],16:["game","chat"],17:["architecture"],20:["journey"],19:["map","game"],23:["chat"],24:["flow"],25:["journey"],26:["architecture"],28:["game","chat"]
  };
  const roleName={uddhava:["Ask Uddhava","ଉଦ୍ଧବଙ୍କୁ ପଚାରନ୍ତୁ","उद्धव से पूछें"],vidura:["Think with Vidura","ବିଦୁରଙ୍କ ସହ ଭାବନ୍ତୁ","विदुर के साथ सोचें"],yudhishthira:["Reflect with Yudhiṣṭhira","ଯୁଧିଷ୍ଠିରଙ୍କ ସହ ଚିନ୍ତନ","युधिष्ठिर के साथ चिंतन"]};
  const pCue=[
    ["Draw one kind action.","ଗୋଟିଏ ଦୟାର କାମ ଆଙ୍କନ୍ତୁ।","दया का एक काम चित्र में दिखाएँ।"],
    ["Put three events in order and tell a friend.","ତିନୋଟି ଘଟଣା କ୍ରମରେ ରଖି ସାଙ୍ଗକୁ କୁହନ୍ତୁ।","तीन घटनाएँ क्रम में रखकर दोस्त को सुनाएँ।"],
    ["Name a pressure a friend might feel and offer a kind response.","ସାଙ୍ଗ ଉପରେ ଥିବା ଚାପ ଚିହ୍ନଟ କରି ସହାନୁଭୂତିରେ ଉତ୍ତର ଦିଅନ୍ତୁ।","दोस्त पर पड़ने वाला दबाव पहचानें और संवेदनशील जवाब दें।"],
    ["Defend a choice with a verse and name a trade-off.","ଶ୍ଲୋକ ଆଧାରରେ ଗୋଟିଏ ବିକଳ୍ପ ବୁଝାନ୍ତୁ ଓ ତାହାର ସୀମା କୁହନ୍ତୁ।","श्लोक के आधार पर एक चुनाव और उसकी सीमा समझाएँ।"],
    ["Write an open question for your reflection circle.","ଚିନ୍ତନ ମଣ୍ଡଳୀ ପାଇଁ ଏକ ଖୋଲା ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ।","अपने चिंतन समूह के लिए एक खुला प्रश्न लिखें।"],
    ["Choose one practical way to care for someone at home.","ଘରେ କାହାରି ଯତ୍ନ ନେବାର ଏକ କାମ ବାଛନ୍ତୁ।","घर में किसी की देखभाल का एक व्यावहारिक काम चुनें।"],
    ["Rehearse a respectful response to unhelpful advice.","ଖରାପ ପରାମର୍ଶକୁ ସମ୍ମାନରେ ଉତ୍ତର ଦେବାର ଅଭ୍ୟାସ କରନ୍ତୁ।","अनुपयोगी सलाह को सम्मानपूर्वक जवाब देने का अभ्यास करें।"],
    ["Plan one way to include a person who might be overlooked.","ଅଣଦେଖା ହେଉଥିବା ଜଣେ ବ୍ୟକ୍ତିଙ୍କୁ ସାମିଲ କରିବା ଉପାୟ ଭାବନ୍ତୁ।","किसी अनदेखे व्यक्ति को शामिल करने का एक तरीका सोचें।"],
    ["Record a team decision, its owner, and a follow-up.","ଦଳର ନିଷ୍ପତ୍ତି, ଦାୟିତ୍ୱରେ କିଏ ଓ ପରବର୍ତ୍ତୀ କାମ ଲେଖନ୍ତୁ।","टीम का निर्णय, ज़िम्मेदार व्यक्ति और अगला कदम लिखें।"],
    ["Name one decision risk and one small test of value.","ଗୋଟିଏ ନିଷ୍ପତ୍ତିର ବିପଦ ଓ ମୂଲ୍ୟ ଯାଞ୍ଚର ଛୋଟ ଉପାୟ ଲେଖନ୍ତୁ।","एक निर्णय का जोखिम और उसके मूल्य की छोटी जाँच लिखें।"],
    ["Separate one textual observation from one inference.","ପାଠର ତଥ୍ୟ ଓ ନିଜ ଅନୁମାନକୁ ଅଲଗା କରନ୍ତୁ।","पाठ में लिखी बात और अपने अनुमान को अलग करें।"],
    ["Write a debrief question that invites more than one viewpoint.","ଏକାଧିକ ମତକୁ ଆମନ୍ତ୍ରଣ କରୁଥିବା ଆଲୋଚନା ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ।","एक समीक्षा प्रश्न लिखें जो कई दृष्टिकोण आमंत्रित करे।"],
    ["Retell the scene in child-friendly words and ask one question.","ଶିଶୁ ବୁଝିବା ଭାଷାରେ କାହାଣୀ କହି ଗୋଟିଏ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।","दृश्य को बच्चों की भाषा में सुनाएँ और एक सवाल पूछें।"],
    ["Make a memory cue and explain it without looking.","ସ୍ମରଣ ସଙ୍କେତ ତିଆରି କରି ନ ଦେଖି ବୁଝାନ୍ତୁ।","एक याद-संकेत बनाएँ और बिना देखे समझाएँ।"],
    ["Pick one unfamiliar word and ask a sincere first question.","ଗୋଟିଏ ଅଜଣା ଶବ୍ଦ ବାଛି ମନରୁ ଏକ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।","एक अपरिचित शब्द चुनें और अपना पहला सवाल पूछें।"],
    ["Write a short mentoring reflection from your experience.","ନିଜ ଅନୁଭବରୁ ଏକ ଛୋଟ ମାର୍ଗଦର୍ଶନ ଟିପ୍ପଣୀ ଲେଖନ୍ତୁ।","अपने अनुभव से मार्गदर्शन की एक छोटी टिप्पणी लिखें।"]
  ];
  const arcLabels=[
    ["Motivation","ପ୍ରେରଣା","प्रेरणा"],["Actors & responsibilities","ପାତ୍ର ଓ ଦାୟିତ୍ୱ","पात्र और ज़िम्मेदारी"],
    ["Actions","କାର୍ଯ୍ୟ","कार्य"],["Outcomes","ଫଳାଫଳ","परिणाम"]
  ];
  let l=1,activePersona="",flowTimer=0; const drafts=new Map(),completed=new Map();
  try{const v=localStorage.getItem("pie108.sb33.lang");if(lang.includes(v))l=lang.indexOf(v)}catch{}
  const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]);
  const t=x=>esc(Array.isArray(x)?x[l]:x),label=k=>t(ui[k]),tag=n=>"SB 3.3."+n;
  const source=n=>'<a target="_blank" rel="noopener" href="https://vedabase.io/en/library/sb/3/3/'+n+'/">'+tag(n)+' ↗</a>';
  const jump=(n,s)=>'<button type="button" class="c3link" data-c3-go="'+n+'">'+s+'</button>';
  const box=(k,h)=>'<section class="c3box" data-c3-artifact="'+k+'"><h3>'+label(k)+'</h3>'+h+'</section>';
  const verseN=key=>/^sb\/3\/3\/(?:[1-9]|1[0-9]|2[0-8])$/.test(key)?Number(key.split("/").pop()):0;
  function html(key) {
    if(!verseN(key))return "";
    return '<section id="pie-chapter-3" aria-label="SB 3.3 verse studio"></section>';
  }
  function bind(root,api) {
    if(!root||!globalThis.PIE_SB33_DATA)return;
    const data=globalThis.PIE_SB33_DATA,n=verseN(api.key);
    if(!n)return;
    clearInterval(flowTimer);
    const ep=data.episodes.find(x=>n>=x.start&&n<=x.end);
    const context=i=>t(data.verses[i-1]);
    const compact=i=>'<strong>'+tag(i)+'</strong><span>'+context(i)+'</span>';
    const dialog=data.dialogue.find(x=>x.v===n);
    const list=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
    const evidence=j=>'<span class="c3ref">'+source(j)+'</span>';
    const flow=()=>{
      const span=list(ep.start,ep.end);
      const steps=[{lane:0,shape:"start",text:t(lanes[0]),v:span[0]},...span.map((v,i)=>({lane:([7,9,18,24,25,26,27,28].includes(v)?2:1),shape:"task",v,text:context(v)})),
        {lane:3,shape:"decision",text:t(ep.apply),v:ep.end},{lane:3,shape:"end",text:label("a"),v:ep.end}];
      const xy=i=>[31+i*82,31+steps[i].lane*54];
      const w=62+(steps.length-1)*82;
      const graph='<svg class="c3history" aria-hidden="true" viewBox="0 0 '+w+' 223"><defs><marker id="c3arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>'+
        [58,112,166].map(y=>'<path class="c3gridline" d="M0 '+y+'H'+w+'"/>').join("")+
        steps.map((step,i)=>{const [x,y]=xy(i);if(!i)return "";const [px,py]=xy(i-1);const mid=(px+x)/2;return '<path class="c3path" marker-end="url(#c3arrow)" d="M'+(px+16)+' '+py+'H'+mid+'V'+y+'H'+(x-17)+'"/>'}).join("")+
        steps.map((step,i)=>{const [x,y]=xy(i);const shape=step.shape==="task"?'<rect x="'+(x-16)+'" y="'+(y-12)+'" width="32" height="24" rx="6"/>':step.shape==="decision"?'<polygon points="'+x+','+(y-17)+' '+(x+17)+','+y+' '+x+','+(y+17)+' '+(x-17)+','+y+'"/>':'<circle cx="'+x+'" cy="'+y+'" r="14" '+(step.shape==="end"?'style="stroke-width:4"':'')+'/>';return '<g class="c3shape">'+shape+'</g><text x="'+x+'" y="'+y+'">'+(i+1)+'</text>'}).join("")+
        '<circle class="c3token" cx="'+xy(0)[0]+'" cy="'+(xy(0)[1]-19)+'" r="7" data-c3-token/></svg>';
      const coords=steps.map((step,i)=>xy(i).join(",")).join(";");
      return box("flow",'<p>'+label("lens")+'</p><div class="c3actions">'+["play","pause","advance","reset"].map(k=>'<button type="button" data-c3-flow="'+k+'">'+label(k)+'</button>').join("")+'</div>'+graph+'<div data-c3-coords="'+coords+'" class="c3flow" role="group" aria-label="'+label("flow")+'">'+lanes.map((v,j)=>'<div class="c3lane"><b>'+t(v)+'</b><div class="c3nodes">'+steps.map((s,i)=>s.lane!==j?'':'<button type="button" data-c3-step="'+i+'" class="c3node" title="'+s.text+'"><i class="'+s.shape+'" aria-hidden="true"></i><span>'+String(i+1)+'. '+tag(s.v)+'</span></button>').join("")+'</div></div>').join("")+'</div><div class="c3line" aria-hidden="true">'+steps.map((s,i)=>'<span data-c3-edge="'+i+'">'+(i+1)+'</span>').join('<b>→</b>')+'</div><p class="c3steptext" role="status"></p><div class="c3stepsource"></div><ol class="c3textflow">'+steps.map(s=>'<li>'+s.text+' '+source(s.v)+'</li>').join("")+'</ol>');
    };
    const map=()=>box("map",'<div class="c3mind"><b>'+label("studio")+'</b><div>'+data.episodes.map(e=>jump(e.start,'<strong>'+e.start+'–'+e.end+'</strong><span>'+t(e.title)+'</span>')).join("")+'</div></div>');
    const journey=()=>box("journey",'<div class="c3journey">'+list(ep.start,ep.end).map(i=>jump(i,compact(i))).join("")+'</div><div class="c3trip">'+["d","u","a"].map((k,i)=>'<div><b>'+label(k)+'</b><p>'+t(ep[["discover","understand","apply"][i]])+'</p></div>').join("")+'</div>');
    const architecture=()=>{
      const a=data.architecture?.[n];
      const cols=a||[ep.discover,ep.understand,data.verses[n-1],ep.apply];
      return box("architecture",'<p>'+label("lens")+'</p><div class="c3diagram">'+cols.map((s,i)=>'<article><span>'+t(arcLabels[i])+'</span><p>'+t(s)+'</p>'+evidence(i===0?ep.start:i===3?ep.end:n)+'</article>').join("")+'</div>');
    };
    const sequences={2:[1,2],7:[6,7,8],28:[25,26,28]};
    const seqLabels=[
      ["Put the events in narrative order.","ଘଟଣାକୁ କାହାଣୀ କ୍ରମରେ ସଜାନ୍ତୁ।","घटनाओं को कथा के क्रम में रखें।"],
      ["Order complete","କ୍ରମ ସମ୍ପୂର୍ଣ୍ଣ","क्रम पूरा"],
      ["Not quite. Reset and try again.","ଠିକ୍ ନୁହେଁ। ପୁଣି ଆରମ୍ଭ କରନ୍ତୁ।","सही नहीं। फिर शुरू करें।"],
      ["Reset order","କ୍ରମ ପୁଣି ସଜାନ୍ତୁ","क्रम फिर बनाएँ"]
    ];
    const game=()=>{
      const order=[0,1,2].map((_,i)=>(i+n)%3);
      return box("game",'<p>'+t(ep.question)+'</p><div class="c3actions c3choices">'+order.map(i=>'<button type="button" data-c3-choice="'+i+'">'+t(ep.choices[i])+'</button>').join("")+'</div><p role="status" class="c3feedback"></p>'+(sequences[n]?'<div class="c3sequence"><h4>'+t(seqLabels[0])+'</h4><div class="c3actions">'+[...sequences[n]].reverse().map(i=>'<button type="button" data-c3-order="'+i+'">'+context(i)+'</button>').join("")+'</div><p class="c3orderfeedback" role="status"></p><button type="button" data-c3-order-reset>'+t(seqLabels[3])+'</button></div>':""));
    };
    const chat=()=>!dialog?"":box("chat",'<h4>'+t(roleName[dialog.role])+'</h4><p class="c3small">'+label("simulation")+'</p><button type="button" data-c3-preset>'+t(dialog.q)+'</button><form class="c3ask"><label>'+label("ask")+'<input name="question" maxlength="160" autocomplete="off" required></label><button type="submit">'+label("send")+'</button></form><div class="c3answer" aria-live="polite"></div>');
    const artifacts={flow,map,journey,architecture,game,chat};
    if(!api.people.some(p=>p.id===activePersona))activePersona=api.initialPersona||api.people[0].id;
    function paint(){
      clearInterval(flowTimer);
      root.lang=lang[l];
      root.innerHTML='<div class="c3header"><div><div class="c3tag">'+label("studio")+' · '+tag(n)+'</div><h2>'+t(ep.title)+'</h2></div><label><span class="c3sr">Language</span><select data-c3-lang>'+["English","ଓଡ଼ିଆ","हिन्दी"].map((s,i)=>'<option value="'+i+'"'+(i===l?' selected':'')+'>'+s+'</option>').join("")+'</select></label></div>'
      +'<div class="c3context"><b>'+label("context")+'</b><p>'+context(n)+'</p><a target="_blank" rel="noopener" href="https://vedabase.io/en/library/sb/3/3/'+n+'/">'+label("read")+' ↗</a></div>'
      +'<label class="c3jump">'+label("jump")+' <select data-c3-jump>'+list(1,28).map(i=>'<option value="'+i+'"'+(i===n?' selected':'')+'>'+tag(i)+'</option>').join("")+'</select></label>'
      +(focus[n]||[]).map(k=>artifacts[k]()).join("")
      +'<details class="c3box c3sheet"><summary>'+label("sheet")+'</summary><div class="c3works"></div></details>';
      const sel=root.querySelector("[data-c3-lang]");sel.onchange=()=>{l=Number(sel.value);try{localStorage.setItem("pie108.sb33.lang",lang[l])}catch{}paint();root.querySelector("[data-c3-lang]").focus()};
      root.querySelector("[data-c3-jump]").onchange=e=>api.go(+e.target.value);
      root.querySelectorAll("[data-c3-go]").forEach(b=>b.onclick=()=>api.go(+b.dataset.c3Go));
      root.querySelectorAll("[data-c3-choice]").forEach(b=>b.onclick=()=>{const ok=b.dataset.c3Choice==="0";root.querySelectorAll("[data-c3-choice]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));root.querySelector(".c3feedback").innerHTML=(ok?label("correct")+" "+t(ep.feedback):label("retry"))+" "+source(ep.check||n)});
      const seq=root.querySelector(".c3sequence");
      if(seq){let picked=[];const buttons=[...seq.querySelectorAll("[data-c3-order]")], out=seq.querySelector(".c3orderfeedback");const reset=()=>{picked=[];buttons.forEach(b=>{b.disabled=false;b.removeAttribute("aria-pressed")});out.textContent=""};seq.querySelector("[data-c3-order-reset]").onclick=reset;buttons.forEach(b=>b.onclick=()=>{b.disabled=true;b.setAttribute("aria-pressed","true");picked.push(Number(b.dataset.c3Order));out.innerHTML=picked.map(source).join(" → ")+(picked.length===buttons.length?" · "+t(picked.every((v,j)=>v===sequences[n][j])?seqLabels[1]:seqLabels[2]):"")})}
      function answer(q,preset){
        const fold=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
        const hit=preset||fold(q)===fold(dialog.q[l])||dialog.aliases.some(a=>fold(q).includes(fold(a)));
        root.querySelector(".c3answer").innerHTML='<p><b>'+t(roleName[dialog.role])+':</b> '+(hit?t(dialog.a):label("unknown"))+'</p>'+source(dialog.v);
      }
      if(root.querySelector(".c3ask")){
        root.querySelector(".c3ask").onsubmit=e=>{e.preventDefault();answer(e.currentTarget.elements.question.value,false)};
        root.querySelector("[data-c3-preset]").onclick=()=>answer("",true);
      }
      if(root.querySelector(".c3flow")){
        let i=0;const nodes=[...root.querySelectorAll("[data-c3-step]")].sort((a,b)=>Number(a.dataset.c3Step)-Number(b.dataset.c3Step)),edges=[...root.querySelectorAll("[data-c3-edge]")],lines=[...root.querySelectorAll(".c3textflow li")];
        const pause=()=>{clearInterval(flowTimer);flowTimer=0};
        const token=root.querySelector("[data-c3-token]"), coords=root.querySelector(".c3flow").dataset.c3Coords.split(";").map(x=>x.split(",").map(Number));
        const show=()=>{if(token){token.setAttribute("cx",coords[i][0]);token.setAttribute("cy",coords[i][1]-19)}nodes.forEach((x,j)=>{x.classList.toggle("c3on",j===i);x.setAttribute("aria-current",j===i?"step":"false")});edges.forEach((x,j)=>x.classList.toggle("c3on",j===i));root.querySelector(".c3steptext").innerHTML=lines[i].innerHTML};
        const next=()=>{if(!root.isConnected||i>=nodes.length-1){pause();return;}i++;show();if(i===nodes.length-1)pause()};
        root.querySelectorAll("[data-c3-flow]").forEach(b=>b.onclick=()=>{const a=b.dataset.c3Flow;if(a==="pause")pause();else if(a==="advance"){pause();next()}else if(a==="reset"){pause();i=0;show();if(!matchMedia("(prefers-reduced-motion: reduce)").matches)flowTimer=setInterval(next,2200)}else if(!matchMedia("(prefers-reduced-motion: reduce)").matches){if(i===nodes.length-1){i=0;show()}if(!flowTimer)flowTimer=setInterval(next,2200)}else next()});
        nodes.forEach((b,j)=>b.onclick=()=>{pause();i=j;show()});show();
      }
      sheet();
    }
    function sheet(){
      const key=n+"|"+activePersona,person=api.people.find(p=>p.id===activePersona),draft=drafts.get(key)||{};
      const inner=root.querySelector(".c3works");
      inner.innerHTML='<label>'+label("persona")+'<select data-c3-persona>'+api.people.map(p=>'<option value="'+esc(p.id)+'"'+(p.id===activePersona?' selected':'')+'>'+esc(p.name)+'</option>').join("")+'</select></label>' +
        '<p class="c3cue">'+t(pCue[person.n-1])+'</p>'+["d","u","a"].map((f,i)=>'<label class="c3field"><b>'+label(f)+'</b><span>'+t(ep[["discover","understand","apply"][i]])+'</span><textarea data-c3-field="'+f+'" maxlength="1800" rows="2">'+esc(draft[f])+'</textarea></label>').join("")+
        '<p class="c3small">'+label("evidence")+': '+source(n)+' · '+label("private")+'</p><div class="c3actions"><button type="button" data-c3-save>'+label("save")+'</button><button type="button" data-c3-journal>'+label("journal")+'</button></div><p role="status" class="c3saved">'+(completed.has(key)?label("saved"):"")+'</p>';
      inner.querySelector("[data-c3-persona]").onchange=e=>{activePersona=e.target.value;sheet();inner.querySelector("[data-c3-persona]").focus()};
      inner.querySelectorAll("[data-c3-field]").forEach(f=>f.oninput=()=>{draft[f.dataset.c3Field]=f.value;drafts.set(key,draft);completed.delete(key);inner.querySelector(".c3saved").textContent=""});
      inner.querySelector("[data-c3-journal]").onclick=()=>api.open(activePersona);
      inner.querySelector("[data-c3-save]").onclick=()=>{const out=inner.querySelector(".c3saved");if(!Object.values(draft).some(s=>s.trim())){out.innerHTML=label("blank");return;}if(!api.save(activePersona,draft)){out.innerHTML=label("fail");return;}completed.set(key,true);drafts.delete(key);inner.querySelectorAll("[data-c3-field]").forEach(f=>{f.value="";delete draft[f.dataset.c3Field]});out.innerHTML=label("saved")};
    }
    paint();
  }
  return {html,bind};
})();
