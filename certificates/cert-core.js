/* PIE 108 · certificate core, shared by the claim card, the certificate page, the verify page and the share pages.
   Certificates are made in the learner's browser. Everything a certificate says travels inside its own link
   (?c=…), so there is no server and no database. A short check code catches a link that was changed by accident;
   it is not a lock against forgery, so every certificate stands on the learner's Code of Honour. */
(function(){
  "use strict";
  if(window.PIE_CERT_CORE)return;
  const SITE="https://nbnayak88.github.io/mission-pie-108/";
  const HONOUR="I will stay transparent and honest about what I have studied and practised, and I will take guidance from my counsellor, spiritual mentor or coach, if I have one.";
  const PERSONAS=["nep-a","nep-b","nep-c","nep-d","bhakti-vriksha","homemaker","youth-forum","vaishnavi-forum","professional","entrepreneur","academic","facilitator","parent","exam-student","newcomer","retiree"];
  const NAMES=["Little Explorers","Curious Learners","Young Seekers","Teen Achievers","Bhakti Vriksha","Homemaker","Youth Forum","Vaishnavi Forum","Professional","Entrepreneur","Academic","Facilitator","Parent","Exam Student","Newcomer","Retiree"];
  const CHILD=["nep-a","nep-b","nep-c","nep-d"];
  const CHAPTERS=["Observing the Armies on the Battlefield of Kurukṣetra","Contents of the Gītā Summarized","Karma-yoga","Transcendental Knowledge",
    "Karma-yoga — Action in Kṛṣṇa Consciousness","Dhyāna-yoga","Knowledge of the Absolute","Attaining the Supreme","The Most Confidential Knowledge",
    "The Opulence of the Absolute","The Universal Form","Devotional Service","Nature, the Enjoyer and Consciousness","The Three Modes of Material Nature",
    "The Yoga of the Supreme Person","The Divine and Demoniac Natures","The Divisions of Faith","Conclusion — The Perfection of Renunciation"];
  const SECTIONS={"1":{from:1,to:6,theme:"action (karma)"},"2":{from:7,to:12,theme:"devotion (bhakti)"},"3":{from:13,to:18,theme:"knowledge (jñāna)"}};
  const LEVELS={n:{code:"N",name:"Nano · One Verse",badge:"NANO"},m:{code:"M",name:"Micro · One Chapter",badge:"MICRO"},
                d:{code:"D",name:"Module · One Section",badge:"MODULE"},f:{code:"F",name:"Full Stack · Whole Gītā",badge:"FULL STACK"}};

  /* the certificate's title, and the looks a learner can choose (the first is the default) */
  const TITLE="Certificate of Applied Study";
  const DESIGNS=[["royal","Royal Ribbon","Navy and gold"],["peacock","Peacock Jewel","Teal and gold"],["lotus","Rose Lotus","PIE 108 rose"],["simple","Simple","Light, saves ink"]];
  const AWARDS={n:"Verse in Practice",m:"Chapter in Practice",f:"Gītā in Practice"},PATHS={"1":"Action in Practice","2":"Devotion in Practice","3":"Knowledge in Practice"};

  /* FNV-1a, twice, as 8 hex: a check against accidental edits, not a security seal */
  function check(s){let a=0x811c9dc5,b=0x01000193^0x5bd1e995;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,0x01000193)>>>0;b=Math.imul(b^c,0x5bd1e995)>>>0}
    return (a>>>0).toString(16).padStart(8,"0").slice(0,4)+(b>>>0).toString(16).padStart(8,"0").slice(0,4)}
  const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  const b64d=s=>{s=String(s).replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return decodeURIComponent(escape(atob(s)))};
  const clean=s=>String(s==null?"":s).replace(/[|<>\x00-\x1f\x7f]/g,"").replace(/\s+/g," ").trim();

  function maskIp(ip){
    ip=String(ip||"").trim();
    if(/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)){const p=ip.split(".");return p[0]+"."+p[1]}
    if(/^[0-9a-f:]+$/i.test(ip)&&ip.includes(":")){const g=ip.split(":").filter(Boolean);return g.length>=2?g.slice(0,2).join(":"):""}
    return "";
  }
  const showIp=m=>!m?"not recorded":m.includes(":")?m+":xxxx:xxxx":m+".xx.xx";
  function rid(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let r="";try{const b=new Uint8Array(6);crypto.getRandomValues(b);b.forEach(x=>r+=A[x%A.length])}catch{for(let i=0;i<6;i++)r+=A[(Math.random()*A.length)|0]}return r}

  /* a certificate as an object */
  function make(o){
    const t=Math.floor((o.at||Date.now())/60000);
    return {l:o.level,s:String(o.scope||""),pi:PERSONAS.indexOf(o.persona),name:clean(o.name).slice(0,60),child:clean(o.child).slice(0,40),t,ip:maskIp(o.ip),r:o.rid||rid()};
  }
  const body=c=>[c.l,c.s,c.pi,c.name,c.child,c.t.toString(36),c.ip,c.r].join("|");
  const encode=c=>b64e(body(c)+"|"+check(body(c)));
  function decode(str){
    try{const p=b64d(str).split("|");if(p.length!==9)return null;
      const c={l:p[0],s:p[1],pi:+p[2],name:p[3],child:p[4],t:parseInt(p[5],36),ip:p[6],r:p[7]};
      if(!LEVELS[c.l]||!(c.pi>=0&&c.pi<16)||!/^[A-Z2-9]{6}$/.test(c.r)||!c.name||!isFinite(c.t))return null;
      c.intact=check(body(c))===p[8];return c}catch{return null}
  }
  /* readable facts about a certificate */
  function facts(c){
    const L=LEVELS[c.l],d=new Date(c.t*60000),year=d.getUTCFullYear(),persona=PERSONAS[c.pi],pname=NAMES[c.pi];
    let what="",scopeLabel="",slug="";
    if(c.l==="n"){const [ch,v]=c.s.split(".");scopeLabel="Bhagavad-gītā "+ch+"."+v;slug="n-ch"+String(+ch).padStart(2,"0");
      what="completed an Applied Bhagavad-gītā verse study of <b>"+scopeLabel+"</b> as <b>"+pname+"</b> in PIE 108, working through Discover, Understand and Apply, and committing to one practical application."}
    else if(c.l==="m"){const ch=+c.s;scopeLabel="Bhagavad-gītā Chapter "+ch;slug="m-ch"+String(ch).padStart(2,"0");
      what="completed every verse lesson of <b>Bhagavad-gītā Chapter "+ch+"</b>, "+(CHAPTERS[ch-1]||"")+", as <b>"+pname+"</b> in PIE 108."}
    else if(c.l==="d"){const S=SECTIONS[c.s]||{from:0,to:0,theme:""};scopeLabel="Bhagavad-gītā Chapters "+S.from+"–"+S.to;slug="d-s"+c.s;
      what="completed every verse lesson of <b>Bhagavad-gītā Chapters "+S.from+"–"+S.to+"</b>, the section on "+S.theme+", and wrote a capstone case, as <b>"+pname+"</b> in PIE 108."}
    else {scopeLabel="the whole Bhagavad-gītā";slug="f";
      what="completed all eighteen chapters and three modules of Applied Bhagavad-gītā as <b>"+pname+"</b> in PIE 108, kept a 40-day CHRO practice log (Chanting, Hearing, Reading, OmniServices) and taught a verse study to someone else."}
    const award=c.l==="d"?PATHS[c.s]||"Section in Practice":AWARDS[c.l],S=SECTIONS[c.s];
    const scopeShort=c.l==="n"?"BG "+c.s:c.l==="m"?"BG Chapter "+c.s:c.l==="d"&&S?"BG Chapters "+S.from+"–"+S.to:"All 18 Chapters";
    const id="PIE108-BG-"+L.code+"-"+year+"-"+c.r;
    return {id,award,scopeShort,level:L.name,badge:L.badge,persona,pname,what,scopeLabel,slug,issued:d,ip:showIp(c.ip),child:c.child,isChild:CHILD.includes(persona)};
  }
  const links=(c,d)=>{const q="?c="+encode(c)+(DESIGNS.some(x=>x[0]===d)?"&d="+d:""),f=facts(c);return {view:SITE+"certificates/view/"+q,verify:SITE+"certificates/verify/"+q,share:SITE+"certificates/s/"+f.slug+".html"+q}};

  window.PIE_CERT_CORE={SITE,TITLE,DESIGNS,AWARDS,PATHS,HONOUR,PERSONAS,NAMES,CHILD,CHAPTERS,SECTIONS,LEVELS,maskIp,showIp,make,encode,decode,facts,links,clean};
})();
