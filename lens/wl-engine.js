/* PIE 108 · Gītā lens engine for the adult personas (Persona 05–16).
   One shared verse core (verse, word meanings, Śrīla Prabhupāda's purport points, the objection and its answer),
   read from the Teen Achievers lesson files, plus a persona lens: chapter cases and an activity set written for that persona.
   Persona lenses live in lens/<group>.js and call PIE_LENS.persona(id, cfg).
   Everything is saved only in this browser. No accounts, no scores against others. */
window.PIE_LENS=(function(){
  "use strict";
  const VER="7",BASE=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/wl-engine\.js.*$/,""):"lens/";
  const MANTRA="Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare / Hare Rāma Hare Rāma Rāma Rāma Hare Hare";
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const txt=v=>typeof v==="string"?v:"";
  const P={};               /* persona id -> config */
  const GROUP={"professional":"work","entrepreneur":"work","bhakti-vriksha":"family","homemaker":"family","parent":"family","youth-forum":"young","vaishnavi-forum":"young","academic":"study","exam-student":"study","facilitator":"stages","newcomer":"stages","retiree":"stages"};   /* persona -> lens file */
  /* Which verses each persona has live. "all" means every Gītā lesson in the shared core. */
  const LIVE={"professional":"all","entrepreneur":"all","bhakti-vriksha":"all","homemaker":"all","parent":"all","youth-forum":"all","vaishnavi-forum":"all","academic":"all","exam-student":"all","facilitator":"all","newcomer":"all","retiree":"all"};
  const loading={};
  const core=()=>(typeof PIE_ACHIEVERS!=="undefined"&&PIE_ACHIEVERS.DONE)?PIE_ACHIEVERS.DONE:{};
  const isLive=(key,id)=>{const l=LIVE[id];if(!l)return false;if(!Object.prototype.hasOwnProperty.call(core(),key))return false;return l==="all"?key.startsWith("bg/"):l.includes(key)};
  const match=(key,id)=>isLive(key,id);
  const NAME={"professional":"Work Lens","entrepreneur":"Founder Lens","bhakti-vriksha":"Circle Lens","homemaker":"Home Lens","parent":"Parent Lens","youth-forum":"Youth Lens","vaishnavi-forum":"Vaishnavi Lens","academic":"Scholar Lens","exam-student":"Exam Lens","facilitator":"Session Guide","newcomer":"First Steps","retiree":"Second Innings"};
  const chip=(key,id)=>match(key,id)?'<span class="chip ok">💼 '+esc(core()[key])+' · Open the '+esc(NAME[id]||"lens")+'</span>':"";
  const html=(key,id)=>match(key,id)?'<section id="pie-lens" class="pie-wl" data-wl-key="'+esc(key)+'" data-wl-persona="'+esc(id)+'" aria-labelledby="pie-wl-title" lang="en"><p class="wl-load" role="status">Opening the lesson…</p></section>':"";
  function persona(id,cfg){P[id]=cfg}
  function loadPersona(id){
    if(P[id])return Promise.resolve(P[id]);const g=GROUP[id];if(!g)return Promise.reject(new Error("persona"));
    if(loading[g])return loading[g].then(()=>P[id]?P[id]:Promise.reject(new Error("missing")));
    loading[g]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=BASE+g+".js?v="+VER;s.async=true;s.onload=res;s.onerror=()=>{delete loading[g];rej(new Error("load"))};document.head.appendChild(s)});
    return loading[g].then(()=>P[id]?P[id]:Promise.reject(new Error("missing")));
  }
  const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null||typeof v!=="object"||Array.isArray(v)!==Array.isArray(d)?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
  const DAYS=["Mon","Tue","Wed","Thu","Fri"];
  const CALL=[["myth","Myth"],["partly","Partly true"],["mandate","Not the teaching"]];
  const REVIEW=[["kept","Kept it"],["partly","Partly"],["not","Not yet"]];
  const label=key=>{const p=key.split("/");return "Bhagavad-gītā "+p[1]+"."+p[2]};
  const setMsg=(el,m)=>{if(el)el.textContent=m};

  function render(root,key,id,s,cfg){
    const c=+key.split("/")[1],ch=(cfg.chapters&&cfg.chapters[c])||null;
    const LK="pie108.wl."+id+"."+key.split("/").slice(1).join(".");
    const st=Object.assign({ev:[],grid:{},call:"",note:"",case:"",kr:"",days:[],rv:"",anc:0},store.get(LK,{}));
    if(!Array.isArray(st.ev))st.ev=[];if(!Array.isArray(st.days))st.days=[];if(!st.grid||typeof st.grid!=="object"||Array.isArray(st.grid))st.grid={};
    const save=()=>store.set(LK,st);
    const q=x=>root.querySelector(x),qa=x=>[...root.querySelectorAll(x)];
    /* celebrations: a small burst per finished step, a bigger one when the whole verse is done */
    const gridFull=()=>cfg.grid.cells.every(([k])=>txt(st.grid[k]).trim());
    const allDone=()=>gridFull()&&!!st.call&&(!ch||!!txt(st.case).trim())&&!!st.rv;
    let wasDone=allDone();
    const cheer=el=>{try{if(!window.PIE_CELEBRATE)return;if(!wasDone&&allDone()){wasDone=true;PIE_CELEBRATE.fire("lesson",{el,key,persona:id})}else PIE_CELEBRATE.fire("task",{el,key,persona:id})}catch{}};
    const b=s.setup||{},keys=Object.keys(core()).filter(k=>k.startsWith("bg/")&&isLive(k,id)),i=keys.indexOf(key);
    const step=(n,t,sub)=>'<div class="wl-step"><span class="wl-n" aria-hidden="true">'+n+'</span><div><h3>'+t+'</h3>'+(sub?'<p class="wl-sub">'+sub+'</p>':"")+'</div></div>';
    let h='<header class="wl-hero"><div class="wl-tag">'+esc(label(key))+' · Persona '+esc(cfg.num)+' · '+esc(cfg.name)+' · '+esc(cfg.lensName)+'</div>'+
      '<h2 id="pie-wl-title">'+s.title+'</h2><p class="wl-hook">'+s.hook+'</p>'+
      '<p class="wl-desk"><span>'+esc(cfg.deskLabel)+'</span>'+s.bq+'</p></header>';
    /* 1 · Verse brief */
    h+='<section class="wl-card" aria-label="Verse brief">'+step(1,"Verse brief","Read it like a briefing: who is speaking, the key line and the words that carry it.")+
      '<p><b>'+(b.speaker||"")+'</b> to <b>'+(b.listener||"")+'</b>, '+(b.place||"")+'. '+(b.scene||"")+'</p>'+
      (s.line?'<p class="wl-line"><span>Key line</span> '+s.line+'</p>':"")+
      '<dl class="wl-gloss">'+(s.words||[]).map(w=>'<div><dt lang="sa">'+w.sa+'</dt><dd>'+esc(w.means)+'</dd></div>').join("")+'</dl>'+
      '<h4>What Śrīla Prabhupāda explains</h4><p class="wl-sub">Tick the point that speaks most to your '+esc(cfg.arena)+' this week.</p><ul class="wl-ev">'+
      s.purport.points.map((p,j)=>'<li><label><input type="checkbox" data-wl-ev="'+j+'"> <span>'+p+'</span></label></li>').join("")+'</ul>'+
      '<small>A summary in plain words, not a quotation. <a href="'+s.source+'" target="_blank" rel="noopener">Read the full purport on Vedabase ↗</a></small></section>';
    /* 2 · Persona grid */
    h+='<section class="wl-card" aria-label="'+esc(cfg.grid.title)+'">'+step(2,cfg.grid.title,cfg.grid.sub)+'<div class="wl-grid">'+
      cfg.grid.cells.map(([k,t,hint])=>'<label class="wl-cell"><b>'+esc(t)+'</b><span>'+esc(hint)+'</span><textarea data-wl-grid="'+k+'" rows="3" maxlength="400" placeholder="One concrete change…"></textarea></label>').join("")+
      '</div><p class="wl-fb" data-wl-gridfb role="status"></p></section>';
    /* 3 · Myth or mandate */
    h+='<section class="wl-card" aria-label="Myth or mandate">'+step(3,"Myth or mandate",esc(cfg.mythWho||"A colleague")+" says this about the verse. Make your call, then compare it with the purport.")+
      '<p class="wl-obj">“'+s.cross.objection+'”</p><div class="wl-pills" role="group" aria-label="My call">'+
      CALL.map(([k,l])=>'<button type="button" data-wl-call="'+k+'" aria-pressed="false">'+l+'</button>').join("")+'</div>'+
      '<div class="wl-ans" data-wl-ans hidden><p><b>What the purport shows:</b> '+s.cross.answer+'</p></div></section>';
    /* 4 · Chapter case */
    if(ch)h+='<section class="wl-card" aria-label="'+esc(cfg.caseLabel)+'">'+step(4,cfg.caseLabel+" · Chapter "+c,ch.theme)+
      '<p class="wl-case">'+ch.case+'</p><p><b>'+ch.ask+'</b></p><label class="wl-field"><span>Your answer</span><textarea data-wl-case rows="3" maxlength="600" placeholder="I would…"></textarea></label>'+
      '<button type="button" class="wl-btn" data-wl-casebtn>Compare with the chapter’s principle</button><p class="wl-take" data-wl-take hidden>'+ch.take+'</p></section>';
    /* 5 · Weekly commitment */
    h+='<section class="wl-card" aria-label="'+esc(cfg.week.title)+'">'+step(ch?5:4,cfg.week.title,cfg.week.sub)+
      '<label class="wl-field"><span>'+esc(cfg.week.stem)+'</span><input type="text" data-wl-kr maxlength="200" placeholder="'+esc((ch&&ch.kr)||cfg.week.ph)+'"></label>'+
      '<div class="wl-days" role="group" aria-label="Days I acted on it">'+DAYS.map((d,j)=>'<label><input type="checkbox" data-wl-day="'+j+'"> '+d+'</label>').join("")+'</div>'+
      '<p class="wl-sub">On Friday, review it honestly.</p><div class="wl-pills" role="group" aria-label="Friday review">'+REVIEW.map(([k,l])=>'<button type="button" data-wl-rv="'+k+'" aria-pressed="false">'+l+'</button>').join("")+'</div>'+
      '<p class="wl-fb" data-wl-krfb role="status"></p></section>';
    /* 6 · Anchor */
    h+='<section class="wl-card wl-anchor" aria-label="Steady anchor">'+step(ch?6:5,"Steady anchor",cfg.anchor)+
      '<p class="wl-mantra" lang="sa">'+MANTRA+'</p><button type="button" class="wl-btn" data-wl-anc>I chanted it once</button> <span class="wl-sub" data-wl-ancn></span>'+
      '<label class="wl-field"><span>'+esc(cfg.noteLabel)+'</span><textarea data-wl-note rows="2" maxlength="500" placeholder="'+esc(cfg.notePh)+'"></textarea></label>'+
      '<div class="wl-foot"><button type="button" class="wl-btn" data-wl-copy>Copy my notes</button><span class="wl-fb" data-wl-copyfb role="status"></span>'+
      '<span class="wl-nav">'+(keys[i-1]?'<button type="button" class="wl-btn g" data-wl-go="'+keys[i-1]+'">◀ '+esc(label(keys[i-1]).replace("Bhagavad-gītā ","BG "))+'</button>':"")+
      (keys[i+1]?'<button type="button" class="wl-btn g" data-wl-go="'+keys[i+1]+'">'+esc(label(keys[i+1]).replace("Bhagavad-gītā ","BG "))+' ▶</button>':"")+'</span></div></section>';
    root.innerHTML=h;root.style.setProperty("--wl",cfg.color);root.style.setProperty("--wl2",cfg.accent);
    /* wiring */
    qa("[data-wl-ev]").forEach(cb=>{cb.checked=st.ev.includes(+cb.dataset.wlEv);cb.addEventListener("change",()=>{const n=+cb.dataset.wlEv;st.ev=st.ev.filter(x=>x!==n);if(cb.checked)st.ev.push(n);save()})});
    qa("[data-wl-grid]").forEach(t=>{t.value=txt(st.grid[t.dataset.wlGrid]);t.addEventListener("input",()=>{const was=gridFull();st.grid[t.dataset.wlGrid]=t.value.slice(0,400);save();if(!was&&gridFull())cheer(q("[data-wl-gridfb]"));
      const n=cfg.grid.cells.filter(([k])=>txt(st.grid[k]).trim()).length;setMsg(q("[data-wl-gridfb]"),n===cfg.grid.cells.length?cfg.grid.done:n+" of "+cfg.grid.cells.length+" filled.")})});
    const drawCall=()=>{qa("[data-wl-call]").forEach(bt=>{const on=bt.dataset.wlCall===st.call;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")});q("[data-wl-ans]").hidden=!st.call};
    qa("[data-wl-call]").forEach(bt=>bt.addEventListener("click",()=>{const first=!st.call;st.call=bt.dataset.wlCall;save();drawCall();if(first)cheer(bt)}));
    if(ch){const ct=q("[data-wl-case]");ct.value=txt(st.case);ct.addEventListener("input",()=>{st.case=ct.value.slice(0,600);save()});
      q("[data-wl-casebtn]").addEventListener("click",()=>{if(!txt(st.case).trim()){ct.focus();return}const tk=q("[data-wl-take]"),first=tk.hidden;tk.hidden=false;if(first)cheer(tk)})}
    const kr=q("[data-wl-kr]");kr.value=txt(st.kr);kr.addEventListener("input",()=>{st.kr=kr.value.slice(0,200);save()});
    const drawWeek=()=>{qa("[data-wl-day]").forEach(cb=>cb.checked=st.days.includes(+cb.dataset.wlDay));qa("[data-wl-rv]").forEach(bt=>{const on=bt.dataset.wlRv===st.rv;bt.classList.toggle("on",on);bt.setAttribute("aria-pressed",on?"true":"false")})};
    qa("[data-wl-day]").forEach(cb=>cb.addEventListener("change",()=>{if(!txt(st.kr).trim()){cb.checked=false;setMsg(q("[data-wl-krfb]"),"Write your commitment first.");kr.focus();return}
      const n=+cb.dataset.wlDay;st.days=st.days.filter(x=>x!==n);if(cb.checked)st.days.push(n);st.days.sort();save();setMsg(q("[data-wl-krfb]"),st.days.length+" of 5 days.");drawWeek()}));
    qa("[data-wl-rv]").forEach(bt=>bt.addEventListener("click",()=>{if(!st.days.length){setMsg(q("[data-wl-krfb]"),"Tick at least one day before you review.");return}const first=!st.rv;st.rv=bt.dataset.wlRv;save();if(first)cheer(bt);
      setMsg(q("[data-wl-krfb]"),st.rv==="kept"?"Well done. Offer the result and choose next week’s commitment.":st.rv==="partly"?"Honest review. Keep the part that worked next week.":"No blame. Make it smaller and try again next week.");drawWeek()}));
    const drawAnc=()=>setMsg(q("[data-wl-ancn]"),st.anc?"Chanted "+st.anc+(st.anc===1?" time":" times")+" with this verse.":"");
    q("[data-wl-anc]").addEventListener("click",()=>{st.anc=(typeof st.anc==="number"?st.anc:0)+1;save();drawAnc()});
    const nt=q("[data-wl-note]");nt.value=txt(st.note);nt.addEventListener("input",()=>{st.note=nt.value.slice(0,500);save()});
    q("[data-wl-copy]").addEventListener("click",()=>{
      const lines=[label(key)+" · "+String(s.title).replace(/<[^>]*>/g,"")+" · "+cfg.name,
        ...cfg.grid.cells.map(([k,t])=>t+": "+txt(st.grid[k])),"My call: "+((CALL.find(x=>x[0]===st.call)||[,""])[1]),
        ch?"Case: "+txt(st.case):"",cfg.week.stem+" "+txt(st.kr),"Days: "+st.days.map(d=>DAYS[d]).join(", "),cfg.noteLabel+": "+txt(st.note)].filter(Boolean).join("\n");
      const done=()=>setMsg(q("[data-wl-copyfb]"),"Copied. Paste it into your LMS or journal.");
      try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(lines).then(done,()=>setMsg(q("[data-wl-copyfb]"),"Copy was blocked. Select your notes and copy them by hand."));return}}catch{}
      setMsg(q("[data-wl-copyfb]"),"Copy isn’t available here. Select your notes and copy them by hand.")});
    qa("[data-wl-go]").forEach(bt=>bt.onclick=()=>{const gp=bt.dataset.wlGo.split("/");if(typeof setVerse==="function")setVerse(gp[0],gp.slice(1),true);else location.hash=gp.join("-")});
    drawCall();drawWeek();drawAnc();
  }
  function bind(root){
    if(!root)return;const key=root.dataset.wlKey,id=root.dataset.wlPersona;
    if(typeof PIE_ACHIEVERS==="undefined"||!PIE_ACHIEVERS.load){root.innerHTML='<p class="wl-load" role="status">This lesson could not load. Refresh the page.</p>';return}
    Promise.all([PIE_ACHIEVERS.load(key),loadPersona(id)]).then(([s,cfg])=>{if(root.isConnected)render(root,key,id,s,cfg)})
      .catch(()=>{if(root.isConnected)root.innerHTML='<p class="wl-load" role="status">This lesson could not load. Check your connection and refresh the page.</p>'});
  }
  return {persona,bind,html,chip,match,LIVE};
})();
