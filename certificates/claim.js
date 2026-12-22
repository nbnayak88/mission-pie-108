/* PIE 108 · Certificate claim (Nano pilot)
   When a learner finishes a verse lesson in the pilot scope, a claim card appears at the end of the lesson.
   The learner types the name for the certificate and the email they use on TagMango, ticks the Code of Honour
   and the consent box, and gets a Certificate of Completion with a QR code and a verify link.
   - The IP address is read once from a free lookup service (ipify) at the moment of the claim.
   - The public certificate only ever carries the masked IP (49.36.xx.xx).
   - The full IP, email and consent time go only to the private webhook (Pabbly), when one is set below.
   - Nothing else leaves the browser. */
(function(){
  "use strict";
  if(window.PIE_CERT)return;
  const CONFIG=Object.assign({
    site:"https://nbnayak88.github.io/mission-pie-108/",
    webhook:"",                                  /* Pabbly webhook URL; empty = local preview only */
    pilot:{personas:["entrepreneur"],chapters:[2]},
    ipLookup:"https://api64.ipify.org?format=json"
  },window.PIE_CERT_CONFIG||{});
  const HONOUR="I will stay transparent and honest about what I have studied and practised, and I will take guidance from my counsellor, spiritual mentor or coach, if I have one.";
  const NAMES={"nep-a":"Little Explorers","nep-b":"Curious Learners","nep-c":"Young Seekers","nep-d":"Teen Achievers","bhakti-vriksha":"Bhakti Vriksha","homemaker":"Homemaker",
    "youth-forum":"Youth Forum","vaishnavi-forum":"Vaishnavi Forum","professional":"Professional","entrepreneur":"Entrepreneur","academic":"Academic","facilitator":"Facilitator",
    "parent":"Parent","exam-student":"Exam Student","newcomer":"Newcomer","retiree":"Retiree"};
  const STORE="pie108.certs.v1";
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read=()=>{try{const v=JSON.parse(localStorage.getItem(STORE)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch{return {}}};
  const write=v=>{try{localStorage.setItem(STORE,JSON.stringify(v))}catch{}};
  const verseLabel=key=>{const p=String(key).split("/");return p[0]==="bg"?"Bhagavad-gītā "+p[1]+"."+p[2]:key};
  const inPilot=(persona,key)=>{const p=String(key).split("/");return p[0]==="bg"&&CONFIG.pilot.personas.includes(persona)&&CONFIG.pilot.chapters.includes(+p[1])};

  /* masked IP: the first two parts only */
  function mask(ip){
    ip=String(ip||"").trim();
    if(/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)){const p=ip.split(".");return p[0]+"."+p[1]+".xx.xx"}
    if(/^[0-9a-f:]+$/i.test(ip)&&ip.includes(":")){const g=ip.split(":").filter(Boolean);return g.slice(0,2).join(":")+":xxxx:xxxx"}
    return "not recorded";
  }
  function newId(){
    const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let r="";
    try{const b=new Uint8Array(6);crypto.getRandomValues(b);b.forEach(x=>r+=A[x%A.length])}catch{for(let i=0;i<6;i++)r+=A[(Math.random()*A.length)|0]}
    return "PIE108-BG-N-"+new Date().getFullYear()+"-"+r;
  }
  const b64=o=>{const s=unescape(encodeURIComponent(JSON.stringify(o)));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
  const viewUrl=c=>CONFIG.site+"certificates/view/?id="+encodeURIComponent(c.id)+"#d="+b64(c);
  async function lookupIp(){
    try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
      const r=await fetch(CONFIG.ipLookup,{signal:ctl.signal,cache:"no-store"});clearTimeout(t);
      const j=await r.json();return String(j&&j.ip||"")}catch{return ""}
  }
  async function send(cert,email,ip,consentAt){
    if(!CONFIG.webhook)return "local";
    const f=new URLSearchParams();
    Object.entries(cert).forEach(([k,v])=>f.append(k,String(v)));
    f.append("email",email);f.append("ip_full",ip||"");f.append("consent_at",consentAt);f.append("honour_at",consentAt);f.append("honour_text",HONOUR);
    try{await fetch(CONFIG.webhook,{method:"POST",mode:"no-cors",body:f});return "sent"}catch{return "failed"}
  }

  function styles(){
    if(document.getElementById("pie-cert-css"))return;
    const s=document.createElement("style");s.id="pie-cert-css";
    s.textContent=".pie-claim{margin:20px 0 8px;border:2px solid #f9a8d4;border-radius:18px;padding:18px;background:linear-gradient(135deg,#fff1f7,#fff7ed);font-family:Comfortaa,'DM Sans',system-ui,sans-serif;color:#3b0a24}"+
      ".pie-claim h3{margin:0 0 4px;font-size:19px;color:#9d174d}.pie-claim .k{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#be185d;font-weight:700}"+
      ".pie-claim p{margin:6px 0;line-height:1.5}.pie-claim label{display:block;margin:10px 0 4px;font-weight:700;font-size:14px}"+
      ".pie-claim input[type=text],.pie-claim input[type=email]{width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #f9a8d4;border-radius:10px;font:inherit;background:#fff}"+
      ".pie-claim .tick{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:14px;line-height:1.45;background:#fff;border:1px solid #fbcfe8;border-radius:12px;padding:10px 12px}"+
      ".pie-claim .tick input{margin-top:3px;flex:0 0 auto;width:18px;height:18px}.pie-claim .honour{font-style:italic}"+
      ".pie-claim button{margin-top:12px;border:0;border-radius:999px;padding:11px 20px;font:inherit;font-weight:700;background:#be185d;color:#fff;cursor:pointer}"+
      ".pie-claim button[disabled]{opacity:.55;cursor:default}.pie-claim a.btn{display:inline-block;margin-top:10px;border-radius:999px;padding:10px 18px;background:#be185d;color:#fff;font-weight:700;text-decoration:none}"+
      ".pie-claim small{display:block;color:#6b2145;margin-top:8px;line-height:1.45}.pie-claim .msg{min-height:1.2em;color:#9d174d;font-weight:700}";
    (document.head||document.documentElement).appendChild(s);
  }

  function card(root,persona,key){
    if(!root||root.querySelector(".pie-claim"))return;
    styles();
    const mine=Object.values(read()).find(c=>c&&c.persona===persona&&c.key===key);
    const box=document.createElement("section");box.className="pie-claim";box.setAttribute("aria-label","Certificate of Completion");
    if(mine){
      box.innerHTML='<div class="k">Nano · One Verse</div><h3>🎓 Your certificate for '+esc(verseLabel(key))+'</h3>'+
        '<p>Certificate ID <b>'+esc(mine.id)+'</b>, issued to '+esc(mine.name)+'.</p><a class="btn" href="'+esc(viewUrl(mine))+'" target="_blank" rel="noopener">Open my certificate</a>';
      root.appendChild(box);return;
    }
    const id="pc"+Math.random().toString(36).slice(2,7);
    box.innerHTML='<div class="k">Nano · One Verse · Pilot</div><h3>🎓 Claim your Certificate of Completion</h3>'+
      '<p>You finished '+esc(verseLabel(key))+' as '+esc(NAMES[persona]||persona)+'. Complimentary for SuccessLabs members.</p>'+
      '<label for="'+id+'n">Name for the certificate</label><input type="text" id="'+id+'n" maxlength="60" autocomplete="name" required>'+
      '<label for="'+id+'e">Email you use on TagMango</label><input type="email" id="'+id+'e" maxlength="120" autocomplete="email" required>'+
      '<label class="tick"><input type="checkbox" data-h> <span><b>Code of Honour.</b> <span class="honour">'+esc(HONOUR)+'</span></span></label>'+
      '<label class="tick"><input type="checkbox" data-c> <span><b>Consent.</b> I agree that SuccessLabs Academy records my name, email and the IP address of this device to issue and verify my certificate. A free service (ipify) reads the IP. The public certificate shows my IP partly hidden. I can ask for this record to be removed.</span></label>'+
      '<button type="button" data-go>Create my certificate</button><p class="msg" role="status" aria-live="polite"></p>'+
      '<small>Under 18? Ask a parent to complete this in the parent’s name. This is a certificate of completion for study and practice, not a spiritual qualification.</small>';
    root.appendChild(box);
    const q=s=>box.querySelector(s),msg=q(".msg"),go=q("[data-go]");
    go.addEventListener("click",async()=>{
      const name=q("#"+id+"n").value.replace(/\s+/g," ").trim(),email=q("#"+id+"e").value.trim();
      if(name.length<2){msg.textContent="Type the name you want on the certificate.";q("#"+id+"n").focus();return}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent="Type the email you use on TagMango.";q("#"+id+"e").focus();return}
      if(!q("[data-h]").checked){msg.textContent="Tick the Code of Honour to continue.";q("[data-h]").focus();return}
      if(!q("[data-c]").checked){msg.textContent="Tick the consent box to continue.";q("[data-c]").focus();return}
      go.disabled=true;msg.textContent="Creating your certificate…";
      const ip=await lookupIp(),now=new Date().toISOString();
      const cert={id:newId(),level:"nano",levelName:"Nano · One Verse",book:"bg",key,verse:verseLabel(key),persona,personaName:NAMES[persona]||persona,
        name,issued:now,ip:mask(ip),honour:"yes"};
      const sent=await send(cert,email,ip,now);
      const all=read();all[cert.id]=cert;write(all);
      try{if(window.PIE_CELEBRATE)PIE_CELEBRATE.fire("certificate",{el:box,text:"Certificate created! 🎓"})}catch{}
      box.innerHTML='<div class="k">Nano · One Verse</div><h3>🎓 Your certificate is ready</h3>'+
        '<p>Certificate ID <b>'+esc(cert.id)+'</b>, issued to '+esc(cert.name)+'.</p>'+
        '<p>'+(sent==="sent"?"SuccessLabs will confirm it shortly, and then anyone can check it with the QR code.":"It becomes checkable by QR code once SuccessLabs confirms it.")+'</p>'+
        '<a class="btn" href="'+esc(viewUrl(cert))+'" target="_blank" rel="noopener">Open my certificate</a>';
    });
  }

  function place(key,persona){
    if(!inPilot(persona,key))return;
    const root=[...document.querySelectorAll("[data-wl-key][data-wl-persona]")].find(r=>r.getAttribute("data-wl-key")===key&&r.getAttribute("data-wl-persona")===persona);
    if(root&&root.querySelector(".wl-hero"))card(root,persona,key);
  }
  /* after a verse is completed */
  window.addEventListener("pie:celebrate",e=>{const d=e.detail||{};if(d.lesson&&d.key&&d.persona)setTimeout(()=>place(d.key,d.persona),400)});
  /* when a lesson that was already completed (or already has a certificate) is opened */
  function scan(){
    document.querySelectorAll("[data-wl-key][data-wl-persona]").forEach(r=>{
      const key=r.getAttribute("data-wl-key"),p=r.getAttribute("data-wl-persona");if(!inPilot(p,key)||!r.querySelector(".wl-hero")||r.querySelector(".pie-claim"))return;
      const has=Object.values(read()).some(c=>c&&c.persona===p&&c.key===key);
      const done=window.PIE_CELEBRATE&&PIE_CELEBRATE.isDone&&PIE_CELEBRATE.isDone(p,key);
      if(has||done)card(r,p,key);
    });
  }
  if(typeof MutationObserver==="function"){let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(scan,250)}).observe(document.documentElement,{childList:true,subtree:true})}
  window.PIE_CERT={mask,HONOUR,CONFIG,verseLabel,NAMES};
})();
