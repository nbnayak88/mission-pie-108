/* PIE 108 · Certificates of Completion, made in the learner's browser
   At the end of any Bhagavad-gītā verse lesson, for every persona, a card offers the certificates the learner has earned:
   - Nano · One Verse        when this verse lesson is complete
   - Micro · One Chapter     when every verse lesson of the chapter is complete
   - Module · One Section    when Chapters 1–6, 7–12 or 13–18 are complete, with a short capstone case
   - Full Stack · Whole Gītā when all 18 chapters and the three Modules are done, with the 40-day CHRO log and teaching one verse
   The learner types the name, takes the Code of Honour and gives consent. The IP is read once from ipify and only its first
   two parts are kept. The certificate lives in its own link; nothing is sent to SuccessLabs or anyone else.
   Children's personas (NEP A–D) get the certificate in the parent's name, with the child's first name if they wish. */
(function(){
  "use strict";
  if(window.PIE_CERT)return;
  const K=window.PIE_CERT_CORE;if(!K)return;
  const IPLOOKUP="https://api64.ipify.org?format=json";
  const STORE="pie108.certs.v2",NAME="pie108.certs.name",LOOK="pie108.certs.design";
  const look=()=>{const d=rd(LOOK,{}).d;return (K.DESIGNS||[]).some(x=>x[0]===d)?d:K.DESIGNS?K.DESIGNS[0][0]:""};
  const SW={royal:"linear-gradient(135deg,#0f2f6b 45%,#e0b13c 45% 55%,#fff 55%)",peacock:"linear-gradient(135deg,#0b6d70 45%,#e0b13c 45% 55%,#fffefa 55%)",lotus:"linear-gradient(135deg,#be185d 45%,#e0b13c 45% 55%,#fff5fa 55%)",simple:"linear-gradient(135deg,#f9a8d4 12%,#fff 12%)"};
  const ROOTS=[["data-gita-key",()=>"nep-a"],["data-cl-key",()=>"nep-b"],["data-ys-key",()=>"nep-c"],["data-ta-key",()=>"nep-d"],["data-wl-key",el=>el.getAttribute("data-wl-persona")]];
  const LOADING=".glload,.cl-load,.ys-load,.ta-load,.wl-load";
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rd=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v&&typeof v==="object"&&!Array.isArray(v)?v:d}catch{return d}};
  const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  const C=()=>window.PIE_CELEBRATE;
  const sectionOf=ch=>ch<=6?"1":ch<=12?"2":"3";
  const slot=(persona,l,s)=>persona+"|"+l+"|"+s;

  /* which certificates this lesson can offer, earned or not */
  function offers(persona,key){
    const p=key.split("/"),ch=+p[1],cel=C();if(!cel||!cel.chapterComplete)return [];
    const claimed=rd(STORE,{}),out=[];
    const add=(l,s,earned,need)=>out.push({l,s,earned,need,award:(K.AWARDS&&K.AWARDS[l])||(K.PATHS&&K.PATHS[s])||"",code:claimed[slot(persona,l,s)]||""});
    add("n",ch+"."+p[2],!!cel.isDone(persona,key),"Finish this verse lesson.");
    add("m",String(ch),cel.chapterComplete(persona,ch),cel.chapterCount(persona,ch)+" of "+cel.CH[ch-1]+" verse lessons in Chapter "+ch+" done.");
    const sec=sectionOf(ch),S=K.SECTIONS[sec];let secDone=true;for(let c=S.from;c<=S.to;c++)if(!cel.chapterComplete(persona,c))secDone=false;
    add("d",sec,secDone,"Complete every verse lesson of Chapters "+S.from+"–"+S.to+".");
    let all=true;for(let c=1;c<=18;c++)if(!cel.chapterComplete(persona,c))all=false;
    const mods=["1","2","3"].every(s=>claimed[slot(persona,"d",s)]);
    add("f","",all&&mods,"Complete all 18 chapters and claim the three Module certificates.");
    return out;
  }

  function styles(){
    if(document.getElementById("pie-cert-css"))return;
    const s=document.createElement("style");s.id="pie-cert-css";
    s.textContent=".pie-claim{margin:20px 0 8px;border:2px solid #f9a8d4;border-radius:18px;padding:18px;background:linear-gradient(135deg,#fff1f7,#fff7ed);font-family:Comfortaa,'DM Sans',system-ui,sans-serif;color:#3b0a24;max-width:100%;box-sizing:border-box}"+
      ".pie-claim h3{margin:0 0 4px;font-size:19px;color:#9d174d}.pie-claim .k{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#be185d;font-weight:700}"+
      ".pie-claim p{margin:6px 0;line-height:1.5}.pie-claim label.f{display:block;margin:10px 0 4px;font-weight:700;font-size:14px}"+
      ".pie-claim input[type=text],.pie-claim textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #f9a8d4;border-radius:10px;font:inherit;background:#fff}"+
      ".pie-claim .tick{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;background:#fff;border:1px solid #fbcfe8;border-radius:12px;padding:10px 12px;margin:8px 0}"+
      ".pie-claim .tick input{margin-top:3px;flex:0 0 auto;width:18px;height:18px}.pie-claim .honour{font-style:italic}"+
      ".pie-claim .looks{border:0;padding:0;margin:12px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.pie-claim .looks legend{font-weight:700;font-size:14px;margin-bottom:6px}.pie-claim .looks label{display:flex;gap:8px;align-items:center;background:#fff;border:1.5px solid #fbcfe8;border-radius:12px;padding:8px 10px;font-size:13px;font-weight:700;cursor:pointer}.pie-claim .looks label:has(:checked){border-color:#be185d;box-shadow:0 0 0 1px #be185d}.pie-claim .looks i{width:34px;height:24px;border-radius:4px;border:1px solid #e5c6d4;flex:0 0 auto}"+
      ".pie-claim .rows{display:grid;gap:10px;margin:12px 0}.pie-claim .row{background:#fff;border:1.5px solid #fbcfe8;border-radius:14px;padding:12px 14px}"+
      ".pie-claim .row.on{border-color:#f472b6}.pie-claim .row.off{opacity:.62}.pie-claim .rt{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap}"+
      ".pie-claim .rt b{color:#831843}.pie-claim .rt small{color:#6b2145}.pie-claim .tag{font-size:11px;font-weight:700;border-radius:999px;padding:3px 9px;background:#fde68a;color:#78350f}"+
      ".pie-claim button,.pie-claim a.btn{display:inline-block;margin-top:8px;border:0;border-radius:999px;padding:9px 16px;font:inherit;font-size:14px;font-weight:700;background:#be185d;color:#fff;cursor:pointer;text-decoration:none}"+
      ".pie-claim a.btn.g{background:#fff;color:#be185d;border:1.5px solid #f9a8d4}.pie-claim button[disabled]{opacity:.55;cursor:default}"+
      ".pie-claim small.n{display:block;color:#6b2145;margin-top:8px;line-height:1.45}.pie-claim .msg{min-height:1.2em;color:#9d174d;font-weight:700}";
    (document.head||document.documentElement).appendChild(s);
  }
  async function lookupIp(){
    try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
      const r=await fetch(IPLOOKUP,{signal:ctl.signal,cache:"no-store"});clearTimeout(t);const j=await r.json();return String(j&&j.ip||"")}catch{return ""}
  }
  const scopeText=o=>o.l==="n"?"Bhagavad-gītā "+o.s:o.l==="m"?"Chapter "+o.s:o.l==="d"?"Chapters "+K.SECTIONS[o.s].from+"–"+K.SECTIONS[o.s].to:"All 18 chapters";

  function card(root,persona,key){
    const list=offers(persona,key),any=list.some(o=>o.earned||o.code);
    let box=[...root.children].find(el=>el.classList&&el.classList.contains("pie-claim"));
    if(!any){if(box)box.remove();return}
    const sig=list.map(o=>o.l+o.earned+!!o.code).join();
    if(box&&box.dataset.sig===sig)return;
    styles();if(!box){box=document.createElement("section");box.className="pie-claim";box.setAttribute("aria-label","Certificates of Applied Study");root.appendChild(box)}
    box.dataset.sig=sig;
    const isChild=K.CHILD.includes(persona),open=list.filter(o=>o.earned&&!o.code),uid="pc"+Math.random().toString(36).slice(2,7);
    const row=o=>{const L=K.LEVELS[o.l],dec=o.code?K.decode(o.code):null,f=dec?K.facts(dec):null;
      let extra="";
      if(o.earned&&!o.code&&o.l==="d")extra='<label class="f" for="'+uid+'cap">Capstone case: one real situation, the verses that guide it, what you did and what changed (40 words or more)</label><textarea id="'+uid+'cap" rows="4" maxlength="1500" data-cap></textarea>';
      if(o.earned&&!o.code&&o.l==="f")extra='<label class="tick"><input type="checkbox" data-chro> <span>I kept a 40-day CHRO practice log: Chanting, Hearing, Reading and OmniServices.</span></label>'+
        '<label class="tick"><input type="checkbox" data-taught> <span>I taught one Nano verse study to someone else.</span></label>';
      return '<div class="row '+(o.earned||o.code?"on":"off")+'"><div class="rt"><div><b>'+esc(o.award||L.name)+'</b><br><small>'+esc(L.name+" · "+scopeText(o))+'</small></div>'+
        (f?'<span class="tag">Created</span>':o.earned?'<span class="tag">Earned</span>':'')+'</div>'+
        (f?'<a class="btn g" data-cert="'+esc(o.code)+'" href="'+esc(K.links(dec,look()).view)+'" target="_blank" rel="noopener">Open certificate '+esc(f.id)+'</a>':
         o.earned?extra+'<button type="button" data-claim="'+o.l+'">Create this certificate</button>':'<small>'+esc(o.need)+'</small>')+'</div>'};
    const saved=rd(NAME,{});
    box.innerHTML='<div class="k">Applied Bhagavad-gītā · Certificates of Applied Study</div><h3>🎓 Your certificates</h3>'+
      '<p>As '+esc(K.NAMES[K.PERSONAS.indexOf(persona)]||persona)+', you can create the certificates you have earned here. Complimentary for SuccessLabs members.</p>'+
      (open.length?(isChild?
        '<label class="f" for="'+uid+'n">Parent’s name (the certificate is issued in the parent’s name)</label><input type="text" id="'+uid+'n" maxlength="60" autocomplete="name" value="'+esc(saved.name||"")+'">'+
        '<label class="f" for="'+uid+'c">Child’s first name (optional)</label><input type="text" id="'+uid+'c" maxlength="40" value="'+esc(saved.child||"")+'">':
        '<label class="f" for="'+uid+'n">Name for the certificate</label><input type="text" id="'+uid+'n" maxlength="60" autocomplete="name" value="'+esc(saved.name||"")+'">')+
        '<label class="tick"><input type="checkbox" data-h> <span><b>Code of Honour.</b> <span class="honour">'+esc(K.HONOUR)+'</span></span></label>'+
        '<label class="tick"><input type="checkbox" data-ok> <span><b>Consent'+(isChild?" (parent)":"")+'.</b> I agree that the certificate shows my name and a partly hidden IP address of this device, read once by a free service (ipify). The certificate is kept only in its own link and in this browser.</span></label>'+
        (K.DESIGNS?'<fieldset class="looks"><legend>Choose your design (you can change it later)</legend>'+K.DESIGNS.map(x=>'<label><input type="radio" name="'+uid+'d" value="'+x[0]+'"'+(x[0]===look()?" checked":"")+'><i style="background:'+SW[x[0]]+'"></i><span>'+esc(x[1])+'</span></label>').join("")+'</fieldset>':""):"")+
      '<div class="rows">'+list.map(row).join("")+'</div><p class="msg" role="status" aria-live="polite"></p>'+
      '<small class="n">'+(isChild?"A parent completes this with the child. ":"")+'A certificate of completion records study and practice; it is not a spiritual qualification.</small>';
    const q=s=>box.querySelector(s),msg=q(".msg");
    box.querySelectorAll(".looks input").forEach(r=>r.addEventListener("change",()=>{wr(LOOK,{d:r.value});box.querySelectorAll("a[data-cert]").forEach(a=>a.href=K.links(K.decode(a.dataset.cert),r.value).view)}));
    box.querySelectorAll("[data-claim]").forEach(btn=>btn.addEventListener("click",async()=>{
      const l=btn.getAttribute("data-claim"),o=list.find(x=>x.l===l),rowEl=btn.closest(".row");
      const name=K.clean(q("#"+uid+"n").value),child=isChild?K.clean((q("#"+uid+"c")||{}).value):"";
      if(name.length<2){msg.textContent=isChild?"Type the parent’s name for the certificate.":"Type the name you want on the certificate.";q("#"+uid+"n").focus();return}
      if(!q("[data-h]").checked){msg.textContent="Tick the Code of Honour to continue.";q("[data-h]").focus();return}
      if(!q("[data-ok]").checked){msg.textContent="Tick the consent box to continue.";q("[data-ok]").focus();return}
      if(l==="d"){const t=rowEl.querySelector("[data-cap]");if(t.value.trim().split(/\s+/).filter(Boolean).length<40){msg.textContent="Write your capstone case in 40 words or more.";t.focus();return}
        const caps=rd("pie108.certs.capstones",{});caps[persona+"|"+o.s]=t.value.trim();wr("pie108.certs.capstones",caps)}
      if(l==="f"&&!(rowEl.querySelector("[data-chro]").checked&&rowEl.querySelector("[data-taught]").checked)){msg.textContent="Tick both Full Stack practice boxes to continue.";return}
      btn.disabled=true;msg.textContent="Creating your certificate…";
      const ip=await lookupIp();
      const c=K.make({level:l,scope:o.s,persona,name,child,ip});
      const all=rd(STORE,{});all[slot(persona,l,o.s)]=K.encode(c);wr(STORE,all);wr(NAME,{name,child});
      const f=K.facts(c);
      try{if(window.PIE_CELEBRATE)PIE_CELEBRATE.fire("certificate",{el:rowEl,text:(f.award||f.level)+" certificate created! 🎓"})}catch{}
      card(root,persona,key);
      const m=box.querySelector(".msg");if(m)m.textContent="Certificate "+f.id+" is ready. Open it to download, print or share.";
    }));
  }

  function rootsNow(){
    const out=[];
    ROOTS.forEach(([a,f])=>document.querySelectorAll("["+a+"]").forEach(el=>{const key=el.getAttribute(a)||"";const persona=f(el);
      if(/^bg\/\d+\/[\d-]+$/.test(key)&&persona&&K.PERSONAS.includes(persona)&&el.childElementCount&&!el.querySelector(LOADING))out.push([el,persona,key])}));
    return out;
  }
  function scan(){rootsNow().forEach(([el,p,k])=>card(el,p,k))}
  window.addEventListener("pie:celebrate",e=>{const d=e.detail||{};if(d.lesson)setTimeout(scan,500)});
  if(typeof MutationObserver==="function"){let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(scan,300)}).observe(document.documentElement,{childList:true,subtree:true})}
  window.PIE_CERT={offers,scan};
})();
