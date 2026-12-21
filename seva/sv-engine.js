/* PIE 108 · Seva engine for the 12 adult personas (Persona 05–16) · U-A-S-R
   Understand (verse, purport points, a quick check)
   Apply (one practical task with steps, plus a persona tool: plan, streak, script, timer, glossary, questions or checklist)
   Serve (one act of service)
   Reflect (three levels and a private note).
   Lessons live in seva/<book>/CC/CC/V.js and call PIE_SEVA.define(key, spec); one file holds all 12 persona cards for a verse.
   Everything is saved only in this browser. No accounts, no scores against others. */
window.PIE_SEVA=(function(){
  "use strict";
  const VER="23",BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/sv-engine\.js.*$/,""):"seva/";
  const PERS={
    "bhakti-vriksha":["05","Bhakti Vriksha"],"homemaker":["06","Homemaker"],"youth-forum":["07","Youth Forum"],"vaishnavi-forum":["08","Vaishnavi Forum"],
    "professional":["09","Professional"],"entrepreneur":["10","Entrepreneur"],"academic":["11","Academic"],"facilitator":["12","Facilitator"],
    "parent":["13","Parent"],"exam-student":["14","Exam Student"],"newcomer":["15","Newcomer"],"retiree":["16","Retiree"]
  };
  /* key -> persona -> lesson title (so chips show without loading the lesson file) */
  const DONE={
    "sb/3/3/1":{"bhakti-vriksha":"A Circle That Serves Our Elders","homemaker":"A Home Without Hidden Worries","youth-forum":"Seven Days as a Worthy Son","vaishnavi-forum":"Bringing Peace to Someone’s Parents","professional":"Remove the Blocker, Then Prove It’s Gone","entrepreneur":"Build for Their Well-being","academic":"Reading a Summary Verse Closely","facilitator":"Session Plan: Caring for Parents as Service","parent":"What Our Children Learn From How We Care","exam-student":"Study That Brings Peace Home","newcomer":"Meet Kṛṣṇa, the Caring Son","retiree":"The Elder Who Was Set Free"},
    "sb/3/3/2":{"bhakti-vriksha": "A Circle That Honours Its Teachers", "homemaker": "A Home That Says Thank You", "youth-forum": "Be the Student Your Mentor Deserves", "vaishnavi-forum": "Grateful Learning, Graceful Giving", "professional": "Credit the Ones Who Trained You", "entrepreneur": "Pay Your Teachers First", "academic": "Learning by Hearing: A Close Reading", "facilitator": "Session Plan: The Grateful Student", "parent": "Teaching Our Children to Thank Their Teachers", "exam-student": "Hear It Once, Properly", "newcomer": "Kṛṣṇa Goes to School", "retiree": "The Teacher in You"},"sb/3/3/3":{"bhakti-vriksha":"A Circle That Answers Calls","homemaker":"Lakṣmī in the Home","youth-forum":"Integrity in How You Choose","vaishnavi-forum":"Rukmiṇī’s Courage","professional":"Answer the Call Like Garuḍa","entrepreneur":"Wealth That Belongs to Kṛṣṇa","academic":"Reading the Garuḍa Simile","facilitator":"Session Plan: The Sincere Call","parent":"Listening to Our Children’s Hearts","exam-student":"Ask for Help Early","newcomer":"Kṛṣṇa Answers Sincere Prayers","retiree":"Letters to Kṛṣṇa"},"sb/3/3/4":{"bhakti-vriksha":"A Circle Without Rivalry","homemaker":"Taming the Wild Bulls at Home","youth-forum":"Train for the Bar No One Clears","vaishnavi-forum":"Free From Comparison","professional":"Losing Well at Work","entrepreneur":"Compete Clean","academic":"Reading a Verse Without a Purport","facilitator":"Session Plan: Losing Well","parent":"Raising Gracious Losers","exam-student":"Tame the Hardest Paper","newcomer":"Kṛṣṇa the Unbeatable","retiree":"Pride Over a Lifetime"},"sb/3/3/5":{"bhakti-vriksha":"A Circle That Cools Anger","homemaker":"Love Returned at Home","youth-forum":"Anger Is Not Strength","vaishnavi-forum":"Devotion Over Appearance","professional":"Check the Motive Before You React","entrepreneur":"Everything Belongs to Kṛṣṇa","academic":"Ownership and Misjudgement in the Text","facilitator":"Session Plan: Anger and Assumptions","parent":"Cooling Anger, Teaching Ownership","exam-student":"Don’t Study Angry","newcomer":"Kṛṣṇa Returns Love","retiree":"The Fights That Weren’t Worth It"},"sb/3/3/6":{"bhakti-vriksha":"The Power of Good Association","homemaker":"The Home as Good Company","youth-forum":"Choose Your Brotherhood","vaishnavi-forum":"Friends Who Bring You Closer","professional":"Workplace Culture Is Association","entrepreneur":"Build a Culture of Good Association","academic":"Birth, Association and Character","facilitator":"Session Plan: Choosing Our Company","parent":"Who Are Our Children Spending Time With?","exam-student":"Study in Good Company","newcomer":"Why Devotee Company Matters","retiree":"Good Company in Later Life"},"sb/3/3/7":{"bhakti-vriksha":"A Circle That Welcomes the Hurting","homemaker":"A Home That Shelters","youth-forum":"Protect, Don’t Exploit","vaishnavi-forum":"The Friend Who Never Rejects","professional":"Second Chances at Work","entrepreneur":"Build Something That Shelters","academic":"Reading a Purport in Its Social Context","facilitator":"Session Plan: Shelter for the Distressed","parent":"Teaching Children Safety and Kindness","exam-student":"When You Feel Stuck","newcomer":"Kṛṣṇa, Friend of the Distressed","retiree":"Being Someone’s Shelter"},"sb/3/3/8":{"bhakti-vriksha":"Personal Care for Every Member","homemaker":"One-to-One Time With Each","youth-forum":"Present, Not Distracted","vaishnavi-forum":"Seen as an Individual","professional":"Tailor the Service","entrepreneur":"Every Customer, Personally","academic":"The Theology of Expansions","facilitator":"Session Plan: Seen and Known","parent":"Each Child, Personally","exam-student":"Study That Fits You","newcomer":"Kṛṣṇa’s Personal Love","retiree":"Time for Each One"},"sb/3/3/9":{"bhakti-vriksha":"Growing New Leaders","homemaker":"What Our Children Absorb","youth-forum":"Become Someone Worth Copying","vaishnavi-forum":"Qualities Worth Passing On","professional":"The Team Becomes Like Its Leader","entrepreneur":"Culture That Copies Itself","academic":"Reading Without a Purport, Again","facilitator":"Session Plan: Qualities We Pass On","parent":"Children Become Like Us","exam-student":"Study Habits Worth Copying","newcomer":"Kṛṣṇa’s Big Family","retiree":"Your Living Legacy"},"sb/3/3/10":{"bhakti-vriksha":"Let Every Member Be a Hero","homemaker":"Letting the Family Shine","youth-forum":"Strength That Lifts Others","vaishnavi-forum":"Quiet Strength","professional":"Lead by Making Others Heroes","entrepreneur":"The Founder as Charioteer","academic":"Ranchor and the Theology of Instrumentality","facilitator":"Session Plan: The Charioteer Leader","parent":"Helping Children Shine","exam-student":"Study as an Instrument","newcomer":"The Lord Who Shares the Glory","retiree":"Passing the Baton"},"sb/3/3/11":{"bhakti-vriksha":"Sharing the Load","homemaker":"A Household Team","youth-forum":"Face Your Inner Demons, Together","vaishnavi-forum":"You Don’t Have to Fight Alone","professional":"Do, Delegate or Escalate","entrepreneur":"Clearing Obstacles With a Team","academic":"Lists and Verbs Without a Purport","facilitator":"Session Plan: Nobody Wins Alone","parent":"Protecting Our Children Together","exam-student":"Defeat Your Study Obstacles","newcomer":"Kṛṣṇa the Protector","retiree":"Obstacles Overcome"},"sb/3/3/12":{"bhakti-vriksha":"Healing Rifts in the Circle","homemaker":"Peace at Home First","youth-forum":"Strength That Lasts","vaishnavi-forum":"The Peacemakers in the Family","professional":"Escalation Has a Cost","entrepreneur":"Power Is Borrowed","academic":"Studying Conflict Honestly","facilitator":"Facilitating Through Disagreement","parent":"When Siblings Fight","exam-student":"Rivalry Without Enmity","newcomer":"Why Is There a War in Scripture?","retiree":"Elders as Peacemakers"},"sb/3/3/13":{"bhakti-vriksha":"The Counsel in Your Circle","homemaker":"Which Voices Run Your Home?","youth-forum":"The Hype Squad Problem","vaishnavi-forum":"Counsel With Compassion","professional":"Choose Your Inner Circle","entrepreneur":"Beware the Yes-Men","academic":"Teaching Discernment","facilitator":"Holding Space for Honest Counsel","parent":"Who Advises Your Child?","exam-student":"Study Advice You Can Trust","newcomer":"Finding Good Association","retiree":"Wise Counsel From Experience"},"sb/3/3/14":{"bhakti-vriksha":"Carrying the Circle With Love","homemaker":"The Light Load of Love","youth-forum":"Heavy or Light?","vaishnavi-forum":"Carrying Family With Devotion","professional":"Lifting Burdens, Not Adding Them","entrepreneur":"Business That Lightens the Earth","academic":"Examining the Population Question","facilitator":"Sharing the Load in Groups","parent":"No Child Is a Burden","exam-student":"The Syllabus Is Heavy","newcomer":"What Is the World For?","retiree":"Lightening the Load for Others"},"sb/3/3/15":{"bhakti-vriksha":"Every Member’s Gift","homemaker":"A Clear-Minded Home","youth-forum":"No to the Buzz","vaishnavi-forum":"Offering Who You Are","professional":"Your Skills as Service","entrepreneur":"Instrument, Not Owner","academic":"Surrender and Individuality","facilitator":"Making Room for Every Voice","parent":"Talking About Intoxication","exam-student":"Clear Head Before Exams","newcomer":"Why Devotees Avoid Intoxication","retiree":"The Lord’s Plan in Every Departure"},"sb/3/3/16":{"bhakti-vriksha":"Raising the Right Leaders","homemaker":"Making the Family Glad","youth-forum":"Character Over Popularity","vaishnavi-forum":"Showing the Path","professional":"Deliberate Before You Decide","entrepreneur":"Putting the Right People in Charge","academic":"Leadership in Scripture","facilitator":"Ending on Gladness","parent":"Teaching Fairness","exam-student":"Think Before You Answer","newcomer":"The Path of the Saints","retiree":"Handing Over With Grace"},"sb/3/3/17":{"bhakti-vriksha":"Seeing Every Member as a Soul","homemaker":"The Lord Inside and Outside","youth-forum":"More Than Your Body","vaishnavi-forum":"Supporting Mothers","professional":"Protecting the Vulnerable at Work","entrepreneur":"Family-Friendly Business","academic":"Teaching the Soul–Body Distinction","facilitator":"Holding Gentle Space","parent":"Before They Were Born","exam-student":"You Are Not Your Marks","newcomer":"Who Am I?","retiree":"The Changing Body, the Unchanging Self"},"sb/3/3/18":{"bhakti-vriksha":"Leading by Following","homemaker":"Stewards, Not Owners","youth-forum":"Team of Brothers","vaishnavi-forum":"Content Communities","professional":"Accountable Leadership","entrepreneur":"The Owner Isn’t You","academic":"Models of Governance","facilitator":"Teams That Follow One Purpose","parent":"Siblings as a Team","exam-student":"Study as a Team","newcomer":"Following Kṛṣṇa Day by Day","retiree":"Stewardship in Later Years"},"sb/3/3/19":{"bhakti-vriksha":"A Regulated Circle","homemaker":"Enjoy Without Excess","youth-forum":"Unhooked","vaishnavi-forum":"Humility of the Supreme","professional":"Working Within the Rules","entrepreneur":"Enjoying Success Without Attachment","academic":"Sāṅkhya and the Balanced Life","facilitator":"Structure That Frees","parent":"Rules With Love","exam-student":"Rhythm Beats Cramming","newcomer":"Balance, Not Extremes","retiree":"Simple Living, High Thinking"},"sb/3/3/20":{"bhakti-vriksha":"A Circle That Smiles","homemaker":"Nectar Words at Home","youth-forum":"Kindness Online","vaishnavi-forum":"Joyful Devotion","professional":"Gentle Leadership","entrepreneur":"Character Over Fortune","academic":"Resolving an Apparent Contradiction","facilitator":"Warmth That Opens People","parent":"Your Smile Shapes Them","exam-student":"Kind Words in Stressful Times","newcomer":"Meeting Kṛṣṇa’s Smile","retiree":"A Gentle Presence"},"sb/3/3/21":{"bhakti-vriksha":"Affection in the Circle","homemaker":"Evenings Together","youth-forum":"Present With Your People","vaishnavi-forum":"Love That Points to Him","professional":"Work–Family Balance","entrepreneur":"The Founder at Home","academic":"The Original and the Shadow","facilitator":"Making Everyone Feel Valued","parent":"Quality Time","exam-student":"Rest and Relationships","newcomer":"A God Who Loves","retiree":"Grandparent Joy"},"sb/3/3/22":{"bhakti-vriksha":"Every Stage in the Circle","homemaker":"Household Life as Training","youth-forum":"Building the Foundations Now","vaishnavi-forum":"Detached, Yet Loving","professional":"Career Stages","entrepreneur":"Letting Go of the Business","academic":"The Āśrama System","facilitator":"Letting Groups Evolve","parent":"Letting Children Grow","exam-student":"This Stage, Fully Lived","newcomer":"Detachment Without Fear","retiree":"The Season of Detachment"},"sb/3/3/23":{"bhakti-vriksha":"Service Before Explanation","homemaker":"Kitchen Service as Understanding","youth-forum":"The Pull You Don’t See","vaishnavi-forum":"Faith Through Service","professional":"Humility About Control","entrepreneur":"Selling Without Exploiting","academic":"Ways of Knowing","facilitator":"Learning by Doing","parent":"Children Learn Kṛṣṇa by Serving","exam-student":"Desires and Discipline","newcomer":"Understanding Through Practice","retiree":"Deepening Through Service"}
  };
  const defs={},loading={};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pad=n=>String(n).padStart(2,"0");
  const label=key=>{const p=key.split("/");return (p[0]==="sb"?"SB ":p[0]==="bg"?"BG ":p[0].toUpperCase()+" ")+p.slice(1).map(pad).join(".")};
  const file=key=>{const p=key.split("/");return BASE+p[0]+"/"+p.slice(1,-1).map(pad).join("/")+"/"+p[p.length-1]+".js?v="+VER};
  const order=Object.keys(DONE);
  const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null||typeof v!=="object"||Array.isArray(v)?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
  const match=(key,id)=>Object.prototype.hasOwnProperty.call(PERS,id)&&Object.prototype.hasOwnProperty.call(DONE,key)&&!!DONE[key][id];
  const chip=(key,id)=>match(key,id)?'<span class="chip ok">🪔 '+esc(DONE[key][id])+' · Serve now</span>':"";
  const html=(key,id)=>match(key,id)?'<section id="pie-seva" class="pie-sv" data-sv-key="'+esc(key)+'" data-sv-p="'+esc(id)+'" aria-labelledby="pie-sv-title" lang="en"><p class="sv-load" role="status">Opening the lesson…</p></section>':"";
  function define(key,spec){defs[key]=spec}
  function load(key){
    if(defs[key])return Promise.resolve(defs[key]);
    if(loading[key])return loading[key];
    return loading[key]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=file(key);s.async=true;
      s.onload=()=>defs[key]?res(defs[key]):rej(new Error("missing"));s.onerror=()=>{delete loading[key];rej(new Error("load"))};document.head.appendChild(s)});
  }
  const arr=(v,n)=>Array.isArray(v)?v.slice(0,n):[];
  const txt=v=>typeof v==="string"?v.slice(0,2000):"";

  function render(root,s,key,pid){
    const c=s.cards[pid];if(!c){root.innerHTML='<p class="sv-load">This lesson is not ready for this persona yet.</p>';return}
    const [num,pname]=PERS[pid],LK="pie108.sv."+pid+"."+key.split("/").join(".");
    const raw=store.get(LK,{});
    const st={chk:Number.isInteger(raw.chk)&&raw.chk>=0&&raw.chk<c.check.opts.length?raw.chk:null,
      steps:arr(raw.steps,c.apply.steps.length).map(Boolean),when:txt(raw.when).slice(0,80),served:raw.served===true,
      snote:txt(raw.snote).slice(0,200),refl:txt(raw.refl),ex:raw.ex&&typeof raw.ex==="object"&&!Array.isArray(raw.ex)?raw.ex:{}};
    const save=()=>store.set(LK,st);
    const q=sel=>root.querySelector(sel),qa=sel=>[...root.querySelectorAll(sel)];
    const sec=(id,letter,word,title)=>'<div class="sv-sechead" id="sv-'+id+'"><span class="sv-letter" aria-hidden="true">'+letter+'</span><div><div class="sv-kicker">'+word+'</div><h3>'+title+'</h3></div></div>';
    const b=s.verse,X=c.extra||null;
    let h='<header class="sv-hero"><div class="sv-tag">'+esc(label(key))+' · Persona '+num+' · '+esc(pname)+' · U-A-S-R</div>'+
      '<h2 id="pie-sv-title">'+c.title+'</h2><p class="sv-hook">'+c.hook+'</p>'+
      '<dl class="sv-brief"><div><dt>Speaker</dt><dd>'+b.speaker+'</dd></div><div><dt>Listener</dt><dd>'+b.listener+'</dd></div><div><dt>Place</dt><dd>'+b.place+'</dd></div></dl>'+
      '<p class="sv-scene">'+b.summary+'</p>'+
      '<nav class="sv-jump" aria-label="Lesson parts"><button type="button" data-sv-jump="u">U · Understand</button><button type="button" data-sv-jump="a">A · Apply</button><button type="button" data-sv-jump="s">S · Serve</button><button type="button" data-sv-jump="r">R · Reflect</button></nav></header>';
    /* U */
    h+='<section class="sv-part" aria-labelledby="sv-u-h">'+sec("u","U","Understand",'<span id="sv-u-h">What the verse and purport say</span>')+
      '<aside class="sv-purport"><h4>'+(s.purportHead||"📜 What Śrīla Prabhupāda explains")+'</h4><ol>'+s.purport.map(p=>'<li>'+p+'</li>').join("")+'</ol><small>'+(s.purportSmall||"A retelling of the purport, not a quotation.")+' <a href="'+s.source+'" target="_blank" rel="noopener">Read the verse and purport on Vedabase ↗</a></small></aside>'+
      '<div class="sv-insight"><h4>🔑 For you as '+esc(pname==="Parent"?"a parent":pname==="Newcomer"?"a newcomer":pname==="Retiree"?"a retiree":pname==="Academic"?"an academic":pname==="Entrepreneur"?"an entrepreneur":pname==="Professional"?"a professional":pname==="Facilitator"?"a facilitator":pname==="Homemaker"?"a homemaker":pname==="Exam Student"?"an exam student":"part of "+pname)+'</h4><p>'+c.insight+'</p></div>'+
      '<div class="sv-check"><h4>✅ Quick check</h4><p class="sv-q">'+c.check.q+'</p><div class="sv-opts" role="group" aria-label="Choose an answer">'+
      c.check.opts.map((_,i)=>(i+(+num))%c.check.opts.length).map(i=>'<button type="button" class="sv-opt" data-sv-opt="'+i+'">'+c.check.opts[i]+'</button>').join("")+'</div><p class="sv-fb" data-sv-cfb role="status"></p></div>'+
      '<p class="sv-anchor"><b>Verse anchor:</b> '+c.anchor+'</p></section>';
    /* A */
    h+='<section class="sv-part" aria-labelledby="sv-a-h">'+sec("a","A","Apply",'<span id="sv-a-h">'+c.apply.title+'</span>')+'<p>'+c.apply.intro+'</p>'+
      '<ol class="sv-steps">'+c.apply.steps.map((t,i)=>'<li><label><input type="checkbox" data-sv-step="'+i+'"> <span>'+t+'</span></label></li>').join("")+'</ol>'+
      '<label class="sv-when">When will you do it? <input type="text" maxlength="80" data-sv-when placeholder="For example: Thursday evening"></label><p class="sv-fb" data-sv-afb role="status"></p>';
    if(X){
      h+='<div class="sv-tool sv-'+esc(X.type)+'" data-sv-tool><h4>'+X.title+'</h4>'+(X.intro?'<p class="sv-sub">'+X.intro+'</p>':"");
      if(X.type==="plan")h+='<ol class="sv-plan">'+X.rows.map(r=>'<li><span class="sv-time">'+r[0]+'</span><b>'+r[1]+'</b><span>'+r[2]+'</span></li>').join("")+'</ol><button type="button" class="sv-btn sv-ghost sv-small" data-sv-print>🖨️ Print this plan</button>';
      else if(X.type==="streak")h+='<div class="sv-days" role="group" aria-label="Seven-day tracker">'+X.days.map((d,i)=>'<button type="button" class="sv-day" data-sv-day="'+i+'" aria-pressed="false"><span>Day '+(i+1)+'</span>'+d+'</button>').join("")+'</div><p class="sv-fb" data-sv-xfb role="status"></p>';
      else if(X.type==="script")h+='<div class="sv-script">'+X.lines.map(l=>'<p><b>'+l[0]+':</b> '+l[1]+'</p>').join("")+'</div><button type="button" class="sv-btn sv-ghost sv-small" data-sv-copy>📋 Copy this script</button><p class="sv-fb" data-sv-xfb role="status"></p>';
      else if(X.type==="timer")h+='<p class="sv-focus"><b>Focus line:</b> '+X.focus+'</p><div class="sv-timer"><span class="sv-clock" data-sv-clock>'+pad(X.minutes)+':00</span><button type="button" class="sv-btn" data-sv-tstart>▶ Start</button><button type="button" class="sv-btn sv-ghost" data-sv-tstop disabled>■ Stop</button></div><p class="sv-fb" data-sv-xfb role="status"></p>';
      else if(X.type==="glossary")h+='<div class="sv-gloss">'+X.terms.map((t,i)=>'<button type="button" class="sv-term" data-sv-term="'+i+'" aria-expanded="false"><b>'+t[0]+'</b><span hidden>'+t[1]+'</span></button>').join("")+'</div>';
      else if(X.type==="questions")h+='<ol class="sv-qs">'+X.items.map(t=>'<li>'+t+'</li>').join("")+'</ol>';
      else if(X.type==="checklist")h+='<ul class="sv-cl">'+X.items.map((t,i)=>'<li><label><input type="checkbox" data-sv-ci="'+i+'"> '+t+'</label></li>').join("")+'</ul>';
      h+='</div>';
    }
    h+='</section>';
    /* S */
    h+='<section class="sv-part" aria-labelledby="sv-s-h">'+sec("s","S","Serve",'<span id="sv-s-h">'+c.serve.title+'</span>')+'<p>'+c.serve.text+'</p>'+
      '<label class="sv-check2"><input type="checkbox" data-sv-served> I did this service</label>'+
      '<label class="sv-when">What happened? (optional, only for you) <input type="text" maxlength="200" data-sv-snote placeholder="One line"></label><p class="sv-fb" data-sv-sfb role="status"></p></section>';
    /* R */
    h+='<section class="sv-part" aria-labelledby="sv-r-h">'+sec("r","R","Reflect",'<span id="sv-r-h">Make it last</span>')+
      '<ul class="sv-levels">'+c.reflect.levels.map((t,i)=>'<li><b>Level '+(i+1)+' · '+["Personal practice","In daily life","Share and sustain"][i]+':</b> '+t+'</li>').join("")+'</ul>'+
      '<label class="sv-refl"><span>'+c.reflect.prompt+'</span><textarea rows="4" data-sv-refl placeholder="Write it for yourself. Nobody else sees this."></textarea></label>'+
      '<div class="sv-log"><h4>📈 My progress</h4><ul class="sv-checklist"><li data-sv-c1>Answer the quick check</li><li data-sv-c2>Do every step of the task</li><li data-sv-c3>Do the service</li><li data-sv-c4>Write a reflection</li></ul>'+
      '<p class="sv-done" data-sv-badge role="status" hidden>🏅 '+c.badge+'</p>'+
      '<div class="sv-row"><button type="button" class="sv-btn sv-ghost sv-small" data-sv-reset>Start this lesson again</button></div></div></section>';
    h+='<footer class="sv-note"><h3>About this verse</h3>'+s.note.map(p=>'<p>'+p+'</p>').join("")+(c.note?'<p>'+c.note+'</p>':"")+
      '<p><a href="'+s.source+'" target="_blank" rel="noopener">Read the original verse, word meanings, translation and purport on Vedabase ↗</a></p><small>No account or AI service is needed. Your notes and progress stay only in this browser when storage is available.</small></footer>';
    root.innerHTML=h;

    const setMsg=(el,m)=>{if(el)el.textContent=m};
    function progress(){
      const f=[st.chk===c.check.a,c.apply.steps.every((_,i)=>st.steps[i]),st.served,st.refl.trim().length>=10];
      f.forEach((v,i)=>q("[data-sv-c"+(i+1)+"]").classList.toggle("ok",v));
      q("[data-sv-badge]").hidden=!f.every(Boolean);
    }
    function paintCheck(){
      qa("[data-sv-opt]").forEach(bt=>{const i=+bt.dataset.svOpt,picked=st.chk===i;bt.classList.toggle("ok",picked&&i===c.check.a);bt.classList.toggle("no",picked&&i!==c.check.a);bt.setAttribute("aria-pressed",String(picked));bt.disabled=st.chk===c.check.a});
      setMsg(q("[data-sv-cfb]"),st.chk==null?"":st.chk===c.check.a?"Yes. "+c.check.why:"Not quite. Read the purport points again and try another answer.");
    }
    qa("[data-sv-jump]").forEach(bt=>bt.onclick=()=>{const t=q("#sv-"+bt.dataset.svJump);if(t&&t.scrollIntoView)t.scrollIntoView({behavior:"smooth",block:"start"})});
    qa("[data-sv-opt]").forEach(bt=>bt.onclick=()=>{if(st.chk===c.check.a)return;st.chk=+bt.dataset.svOpt;save();paintCheck();progress()});
    qa("[data-sv-step]").forEach(cb=>{const i=+cb.dataset.svStep;cb.checked=!!st.steps[i];cb.onchange=()=>{st.steps[i]=cb.checked;save();
      const n=c.apply.steps.filter((_,j)=>st.steps[j]).length;setMsg(q("[data-sv-afb]"),n===c.apply.steps.length?"Every step done. Well done.":n+" of "+c.apply.steps.length+" steps done.");progress()}});
    const when=q("[data-sv-when]");when.value=st.when;when.oninput=()=>{st.when=when.value.slice(0,80);save()};
    const sv=q("[data-sv-served]");sv.checked=st.served;sv.onchange=()=>{st.served=sv.checked;save();setMsg(q("[data-sv-sfb]"),sv.checked?"Thank you for serving. "+c.serve.thanks:"");progress()};
    const sn=q("[data-sv-snote]");sn.value=st.snote;sn.oninput=()=>{st.snote=sn.value.slice(0,200);save()};
    const rf=q("[data-sv-refl]");rf.value=st.refl;rf.oninput=()=>{st.refl=rf.value.slice(0,2000);save();progress()};
    /* persona tools */
    let tick=null;
    if(X){
      if(X.type==="streak"){const days=arr(st.ex.days,7).map(Boolean);st.ex.days=days;
        const paint=()=>{qa("[data-sv-day]").forEach(bt=>{const i=+bt.dataset.svDay;bt.classList.toggle("on",!!days[i]);bt.setAttribute("aria-pressed",String(!!days[i]))});const n=days.filter(Boolean).length;setMsg(q("[data-sv-xfb]"),n?n+" of 7 days done."+(n===7?" A full week. Wonderful.":""):"")};
        qa("[data-sv-day]").forEach(bt=>bt.onclick=()=>{const i=+bt.dataset.svDay;days[i]=!days[i];st.ex.days=days;save();paint()});paint()}
      if(X.type==="checklist"){const it=arr(st.ex.items,X.items.length).map(Boolean);st.ex.items=it;
        qa("[data-sv-ci]").forEach(cb=>{const i=+cb.dataset.svCi;cb.checked=!!it[i];cb.onchange=()=>{it[i]=cb.checked;st.ex.items=it;save()}})}
      if(X.type==="glossary")qa("[data-sv-term]").forEach(bt=>bt.onclick=()=>{const sp=bt.querySelector("span"),open=sp.hidden;sp.hidden=!open;bt.setAttribute("aria-expanded",String(open))});
      if(X.type==="script")q("[data-sv-copy]").onclick=()=>{const t=X.lines.map(l=>l[0]+": "+l[1]).join("\n").replace(/<[^>]+>/g,"");
        const ok=()=>setMsg(q("[data-sv-xfb]"),"Script copied."),no=()=>setMsg(q("[data-sv-xfb]"),"Copy didn’t work here. Please select the text instead.");
        try{navigator.clipboard.writeText(t).then(ok,no)}catch{no()}};
      if(X.type==="plan")q("[data-sv-print]").onclick=()=>{try{const w=window.open("","_blank");if(!w)return;w.document.write('<!doctype html><meta charset="utf-8"><title>'+esc(label(key))+' plan</title><body style="font-family:system-ui,sans-serif;padding:24px;max-width:720px"><h2>'+esc(label(key))+' · '+c.title+'</h2><h3>'+X.title+'</h3><ol>'+X.rows.map(r=>'<li><b>'+r[0]+' · '+r[1]+'</b><br>'+r[2]+'</li>').join("")+'</ol></body>');w.document.close();w.focus();w.print()}catch{}};
      if(X.type==="timer"){let left=X.minutes*60;const clock=q("[data-sv-clock]"),go=q("[data-sv-tstart]"),stop=q("[data-sv-tstop]");const sprints=Number.isInteger(st.ex.sprints)&&st.ex.sprints>=0?st.ex.sprints:0;st.ex.sprints=sprints;
        const show=()=>{clock.textContent=pad(Math.floor(left/60))+":"+pad(left%60)};
        const end=done=>{clearInterval(tick);tick=null;go.disabled=false;stop.disabled=true;if(done){st.ex.sprints++;save();setMsg(q("[data-sv-xfb]"),"Sprint done. Take a real five-minute break. Sprints finished: "+st.ex.sprints+".")}left=X.minutes*60;show()};
        go.onclick=()=>{if(tick)return;go.disabled=true;stop.disabled=false;setMsg(q("[data-sv-xfb]"),"Sprint running. Phone away, one task only.");tick=setInterval(()=>{left--;show();if(left<=0)end(true)},1000)};
        stop.onclick=()=>{end(false);setMsg(q("[data-sv-xfb]"),"Stopped. You can start again any time.")};
        if(st.ex.sprints)setMsg(q("[data-sv-xfb]"),"Sprints finished: "+st.ex.sprints+".")}
    }
    q("[data-sv-reset]").onclick=()=>{if(tick){clearInterval(tick);tick=null}try{localStorage.removeItem(LK)}catch{}render(root,s,key,pid);const f=root.querySelector("[data-sv-opt]");if(f)f.focus()};
    paintCheck();progress();
    const n0=c.apply.steps.filter((_,j)=>st.steps[j]).length;if(n0)setMsg(q("[data-sv-afb]"),n0+" of "+c.apply.steps.length+" steps done.");
  }
  function bind(root){
    if(!root)return;
    const key=root.dataset.svKey,pid=root.dataset.svP;
    load(key).then(s=>render(root,s,key,pid)).catch(()=>{root.innerHTML='<p class="sv-load" role="status">This lesson could not load. Please check your connection and refresh the page.</p>'});
  }
  return {define,bind,html,chip,match,DONE,PERS};
})();
