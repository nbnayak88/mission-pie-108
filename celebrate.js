/* PIE 108 · Celebrations
   Confetti after every finished task in any verse lesson, a bigger burst when a whole verse lesson is complete,
   a full celebration when a Gītā chapter is complete, and room for certificates later.
   One small script, no library, nothing sent anywhere. Progress it remembers stays in this browser.
   - Quiet: no sound.
   - Reduced motion: a gentle glow and a short message instead of confetti.
   - Only fires right after the learner does something, so opening a finished lesson stays calm.
   API: PIE_CELEBRATE.fire("task" | "lesson" | "chapter" | "certificate", {el, key, persona, text}) */
(function(){
  "use strict";
  if(window.PIE_CELEBRATE)return;
  const ROSE=["#e11d74","#f472b6","#fb7185","#fda4af","#be185d","#ec4899","#fbcfe8"];
  const GOLD=["#f59e0b","#fbbf24","#fcd34d","#d97706"];
  /* Lessons per Bhagavad-gītā chapter, as grouped on Vedabase (657 in all) */
  const CH=[39,71,43,42,27,42,30,28,34,40,52,16,29,24,19,19,26,76];
  const RANK={task:1,lesson:2,chapter:3,certificate:4};
  const SIZE={task:{n:34,pow:7,spread:70,life:70},lesson:{n:110,pow:10,spread:100,life:110},
              chapter:{n:240,pow:13,spread:120,life:150},certificate:{n:420,pow:15,spread:140,life:190}};
  const LEDGER="pie108.celebrate.v1";
  /* Each engine's own record of finished lessons, keyed like "bg/2/47" */
  const ENGINE_STORE={"nep-a":"pie108.bg.nep-a.badges","nep-b":"pie108.cl.closed","nep-c":"pie108.ys.owned","nep-d":"pie108.ta.mastered"};
  const KEY_ATTR=[["data-gita-key",()=>"nep-a"],["data-cl-key",()=>"nep-b"],["data-ys-key",()=>"nep-c"],["data-ta-key",()=>"nep-d"],
                  ["data-sv-key",el=>el.getAttribute("data-sv-p")||"seva"],["data-wl-key",el=>el.getAttribute("data-wl-persona")||"lens"]];

  const reduced=()=>{try{return !!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return false}};
  const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v&&typeof v==="object"&&!Array.isArray(v)?v:d}catch{return d}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

  /* ---------- only celebrate what the learner just did ---------- */
  let lastAct=0,lastXY=null;
  ["pointerup","click","keyup","change","input"].forEach(t=>window.addEventListener(t,e=>{lastAct=Date.now();if(e&&typeof e.clientX==="number"&&(e.clientX||e.clientY))lastXY=[e.clientX,e.clientY]},true));
  const acted=()=>Date.now()-lastAct<2500;

  /* ---------- styles, toast ---------- */
  function styles(){
    if(document.getElementById("pie-cele-css"))return;
    const s=document.createElement("style");s.id="pie-cele-css";
    s.textContent=".pie-cele-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,16px);z-index:2147483001;max-width:min(92vw,420px);"+
      "background:#be185d;color:#fff;font-family:Comfortaa,'DM Sans',system-ui,sans-serif;font-weight:700;font-size:15px;line-height:1.35;text-align:center;"+
      "padding:12px 18px;border-radius:999px;box-shadow:0 10px 28px rgba(190,24,93,.35);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}"+
      ".pie-cele-toast.on{opacity:1;transform:translate(-50%,0)}.pie-cele-toast.gold{background:linear-gradient(90deg,#be185d,#d97706)}"+
      ".pie-cele-glow{animation:pieCeleGlow 1.2s ease-out 1}@keyframes pieCeleGlow{0%{box-shadow:0 0 0 0 rgba(236,72,153,.55)}100%{box-shadow:0 0 0 14px rgba(236,72,153,0)}}"+
      "@media (prefers-reduced-motion:reduce){.pie-cele-toast{transition:none}.pie-cele-glow{animation:none;outline:3px solid #f472b6;outline-offset:2px}}";
    (document.head||document.documentElement).appendChild(s);
  }
  let toastEl=null,toastT=0;
  function toast(text,gold){
    if(!text||!document.body)return;styles();
    if(!toastEl){toastEl=document.createElement("div");toastEl.className="pie-cele-toast";toastEl.setAttribute("role","status");toastEl.setAttribute("aria-live","polite");document.body.appendChild(toastEl)}
    toastEl.textContent=text;toastEl.classList.toggle("gold",!!gold);
    void toastEl.offsetWidth;toastEl.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>toastEl&&toastEl.classList.remove("on"),gold?4200:2600);
  }
  function glow(el){
    if(!el||!el.classList)return;styles();el.classList.remove("pie-cele-glow");void el.offsetWidth;el.classList.add("pie-cele-glow");
    setTimeout(()=>el.classList.remove("pie-cele-glow"),1400);
  }

  /* ---------- confetti on one shared canvas ---------- */
  let cv=null,cx=null,parts=[],raf=0;
  function canvas(){
    if(cv&&cv.isConnected)return cx;
    cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
    cv.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000";
    document.body.appendChild(cv);cx=cv.getContext&&cv.getContext("2d");
    if(!cx){cv.remove();cv=null;return null}
    size();return cx;
  }
  function size(){if(!cv)return;const d=window.devicePixelRatio||1;cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);cx.setTransform(d,0,0,d,0,0)}
  window.addEventListener("resize",()=>{if(cv)size()});
  function burst(x,y,level,angle){
    const S=SIZE[level],cols=level==="certificate"||level==="chapter"?ROSE.concat(GOLD,GOLD):level==="lesson"?ROSE.concat(GOLD[1]):ROSE;
    const base=(angle==null?-90:angle)*Math.PI/180,spread=S.spread*Math.PI/180;
    for(let i=0;i<S.n;i++){
      const a=base+(Math.random()-.5)*spread,v=S.pow*(.55+Math.random()*.6);
      parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.35,
        w:5+Math.random()*6,h:3+Math.random()*5,c:cols[(Math.random()*cols.length)|0],round:Math.random()<.3,t:0,life:S.life*(.8+Math.random()*.4)});
    }
    if(!raf)raf=requestAnimationFrame(tick);
  }
  function tick(){
    const W=innerWidth,H=innerHeight;cx.clearRect(0,0,W,H);
    parts=parts.filter(p=>p.t<p.life&&p.y<H+40);
    for(const p of parts){
      p.t++;p.vx*=.985;p.vy=p.vy*.985+.28;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
      cx.globalAlpha=Math.max(0,Math.min(1,(p.life-p.t)/25));cx.fillStyle=p.c;
      cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);
      if(p.round){cx.beginPath();cx.arc(0,0,p.h/1.6,0,Math.PI*2);cx.fill()}else cx.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2))+1);
      cx.restore();
    }
    cx.globalAlpha=1;
    if(parts.length)raf=requestAnimationFrame(tick);else{raf=0;if(cv){cv.remove();cv=null;cx=null}}
  }
  function origin(el){
    try{if(el&&el.getBoundingClientRect){const r=el.getBoundingClientRect();
      if(r.width||r.height){const x=r.left+r.width/2,y=r.top+Math.min(r.height/2,40);
        if(x>=0&&x<=innerWidth&&y>=0&&y<=innerHeight)return [x,y]}}}catch{}
    if(lastXY&&Date.now()-lastAct<2500)return lastXY;
    return [innerWidth/2,innerHeight*.55];
  }

  /* ---------- lesson and chapter bookkeeping ---------- */
  function who(el){
    for(let n=el;n&&n.getAttribute;n=n.parentElement)for(const [a,f] of KEY_ATTR)if(n.hasAttribute(a))return {key:n.getAttribute(a),persona:f(n)};
    return {key:"",persona:""};
  }
  function chapterDone(key,persona){
    const p=String(key||"").split("/");if(p[0]!=="bg")return 0;const c=+p[1];if(!(c>=1&&c<=18)||!persona)return 0;
    const L=read(LEDGER,{});L.done=L.done&&typeof L.done==="object"?L.done:{};L.ch=L.ch&&typeof L.ch==="object"?L.ch:{};
    const mine=L.done[persona]=L.done[persona]&&typeof L.done[persona]==="object"?L.done[persona]:{};mine[key]=1;
    const all=Object.assign({},ENGINE_STORE[persona]?read(ENGINE_STORE[persona],{}):{},mine);
    const n=Object.keys(all).filter(k=>all[k]&&k.split("/")[0]==="bg"&&+k.split("/")[1]===c).length;
    let hit=0;const ck=persona+"|bg|"+c;
    if(n>=CH[c-1]&&!L.ch[ck]){L.ch[ck]=1;hit=c}
    write(LEDGER,L);return hit;
  }

  /* ---------- fire ---------- */
  function show(level,el,text,who){
    if(!document.body)return;
    try{window.dispatchEvent(new CustomEvent("pie:celebrate",{detail:Object.assign({level},who||{})}))}catch{}
    if(reduced()){glow(el);toast(text||(level==="task"?"Task done ✓":""),level==="chapter"||level==="certificate");return}
    if(!canvas()){toast(text,level==="chapter"||level==="certificate");return}
    if(level==="task"||level==="lesson"){const [x,y]=origin(el);burst(x,y,level)}
    else{const W=innerWidth,H=innerHeight;burst(W*.12,H*.92,level,-62);burst(W*.88,H*.92,level,-118);
      setTimeout(()=>burst(W/2,H*.45,level==="certificate"?"chapter":"lesson"),260);
      if(level==="certificate")setTimeout(()=>{burst(W*.25,H*.7,"lesson",-80);burst(W*.75,H*.7,"lesson",-100)},620)}
    if(text)toast(text,level==="chapter"||level==="certificate");
  }
  function fire(level,o){
    o=o||{};if(!RANK[level])level="task";
    const el=o.el||null,w=el?who(el):{key:"",persona:""},key=o.key||w.key,persona=o.persona||w.persona;
    if(level==="lesson"){
      const c=chapterDone(key,persona);
      if(c){show("chapter",el,o.text||"Chapter "+c+" complete! Every verse done 🎉",{key,persona,lesson:true});return "chapter"}
      show("lesson",el,o.text||"Verse complete! 🏅",{key,persona,lesson:true});return "lesson";
    }
    show(level,el,o.text||(level==="chapter"?"Chapter complete! 🎉":level==="certificate"?"Certificate earned! 🎓":""),{key,persona});return level;
  }

  /* ---------- watch the lessons ----------
     task:   a progress checklist line turns green (data-xx-c1 … gets class "ok"), or a part's "done" note appears
     lesson: the lesson's closing badge appears (data-xx-closed, data-sv-badge, a Little Explorers game reward) */
  const fresh=new WeakMap();
  const isFresh=el=>{const now=Date.now();for(let n=el;n;n=n.parentElement){const t=fresh.get(n);if(t&&now-t<700)return true}return false};
  const TASK_OK=/^data-[a-z]{2}-c\d+$/,TASK_SHOW=/^data-[a-z]{2}-(ddone|bdone)$/,LESSON_SHOW=/^data-([a-z]{2}-closed|sv-badge|[a-z][a-z0-9]{1,3}-reward)$/;
  const has=(el,re)=>{for(const a of el.attributes)if(re.test(a.name))return true;return false};
  function levelOf(m){
    const el=m.target;if(!el||el.nodeType!==1)return 0;
    if(m.attributeName==="class"){
      const was=(" "+(m.oldValue||"")+" ").indexOf(" ok ")>=0,now=el.classList.contains("ok");
      return !was&&now&&has(el,TASK_OK)?RANK.task:0;
    }
    if(m.attributeName==="hidden"){
      if(m.oldValue===null||el.hasAttribute("hidden"))return 0;
      if(has(el,LESSON_SHOW))return RANK.lesson;
      if(has(el,TASK_SHOW))return RANK.task;
    }
    return 0;
  }
  function watch(){
    if(typeof MutationObserver!=="function"||!document.body)return;
    new MutationObserver(list=>{
      const now=Date.now();let best=0,bestEl=null;
      for(const m of list){
        if(m.type==="childList"){m.addedNodes.forEach(n=>{if(n.nodeType===1)fresh.set(n,now)});continue}
        const lv=levelOf(m);if(lv>best&&!isFresh(m.target)){best=lv;bestEl=m.target}
      }
      if(best&&acted())fire(best===RANK.lesson?"lesson":"task",{el:bestEl});
    }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden"],attributeOldValue:true});
  }
  if(document.body)watch();else document.addEventListener("DOMContentLoaded",watch);

  const isDone=(persona,key)=>!!doneKeys(persona)[key];
  /* every verse lesson this persona has finished in this browser: our own record plus the lesson engine's */
  function doneKeys(persona){
    const L=read(LEDGER,{}),mine=L.done&&L.done[persona]&&typeof L.done[persona]==="object"?L.done[persona]:{};
    const eng=ENGINE_STORE[persona]?read(ENGINE_STORE[persona],{}):{},out={};
    Object.keys(eng).concat(Object.keys(mine)).forEach(k=>{if((eng[k]||mine[k])&&/^bg\/\d+\//.test(k))out[k]=1});return out;
  }
  const chapterCount=(persona,c)=>Object.keys(doneKeys(persona)).filter(k=>+k.split("/")[1]===c).length;
  const chapterComplete=(persona,c)=>c>=1&&c<=18&&chapterCount(persona,c)>=CH[c-1];
  window.PIE_CELEBRATE={fire,CH,isDone,doneKeys,chapterCount,chapterComplete};
})();
