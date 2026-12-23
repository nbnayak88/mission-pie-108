/* PIE 108 · certificate designs. One drawing engine for the page, the PDF, the images and the thumbnails.
   The design is only a look: it travels in the link as &d=…, outside the certificate's own details (?c=…),
   so every certificate already issued keeps working and keeps its check code.
   To add a design: add a row to K.DESIGNS in cert-core.js, a palette in P and a frame in ART. */
(function(){
"use strict";
if(window.PIE_CERT_DESIGN)return;
const K=window.PIE_CERT_CORE,me=document.currentScript&&document.currentScript.src||location.href;
const BASE=window.PIE_CERT_ASSETS||{logo:new URL("sla-logo-160.png",me).href,latin:new URL("comfortaa-latin.woff2",me).href,ext:new URL("comfortaa-latin-ext.woff2",me).href};
const FAM="Comfortaa,system-ui,'Noto Sans',sans-serif";
const RL="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122",RE="U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF";
const face=(l,e)=>"@font-face{font-family:Comfortaa;font-weight:300 700;src:url("+l+") format('woff2');unicode-range:"+RL+"}@font-face{font-family:Comfortaa;font-weight:300 700;src:url("+e+") format('woff2');unicode-range:"+RE+"}";
{const s=document.createElement("style");s.textContent=face(BASE.latin,BASE.ext);document.head.appendChild(s)}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mc=document.createElement("canvas").getContext("2d");
const tw=(t,size,w,sp)=>{mc.font=w+" "+size+"px "+FAM;return mc.measureText(t).width+(sp||0)*t.length};

const P={
  royal:{title:"#0f2f6b",sub:"#0f2f6b",ink:"#1b2a49",mute:"#465372",name:["#7a4e00","#b67c10","#7a4e00"],acc:"#0f2f6b",orn:"#c8951f",seal:"#0f2f6b",box:"#d8c08a"},
  peacock:{title:"#0b5a60",sub:"#8a5a00",ink:"#123c40",mute:"#3e6265",name:["#7a4e00","#b67c10","#7a4e00"],acc:"#0b5a60",orn:"#c8951f",seal:"#0b5a60",box:"#a9cfcd"},
  lotus:{title:"#9d174d",sub:"#9d174d",ink:"#3b0a24",mute:"#6b2145",name:["#831843","#be185d","#831843"],acc:"#831843",orn:"#d19a2a",seal:"#9d174d",box:"#f3b6d2"},
  simple:{title:"#831843",sub:"#be185d",ink:"#3b0a24",mute:"#6b2145",name:["#3b0a24","#3b0a24","#3b0a24"],acc:"#831843",orn:"#f9a8d4",seal:"#be185d",box:"#fbcfe8"}
};
const lotus=(x,y,s,fill,extra)=>{let g="";for(const a of [-78,78,-52,52,-26,26,0])g+='<path transform="rotate('+a+')" d="M0 0C-24-28-20-68 0-96C20-68 24-28 0 0Z"/>';
  return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+fill+'" '+(extra||"")+'>'+g+'</g>'};
/* put the same drawing (made for the top-right corner, corner at 0,0) in the corners named */
const corners=(W,H,which,k,g)=>which.map(c=>{const t={tr:[W,0,1,1],bl:[0,H,-1,-1],tl:[0,0,-1,1],br:[W,H,1,-1]}[c];return '<g transform="translate('+t[0]+' '+t[1]+') scale('+t[2]*k+' '+t[3]*k+')">'+g+'</g>'}).join("");
const gold=(id,x2,y2)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+x2+'" y2="'+y2+'"><stop offset="0" stop-color="#8f5f0a"/><stop offset=".3" stop-color="#e9c25a"/><stop offset=".5" stop-color="#fbeab0"/><stop offset=".72" stop-color="#d4a02c"/><stop offset="1" stop-color="#8f5f0a"/></linearGradient>';

const ART={
  royal(W,H,u,k){
    let waves="";for(let i=0;i<9;i++)waves+='<path d="M0 '+(34+i*8)+'C-120 '+(66+i*5)+' -210 '+(6+i*9)+' -'+(400-i*12)+' '+(-6+i*3)+'"/>';
    const rib='<path d="M-470 0C-300 20-110 96 0 262L0 0Z" fill="#8fa9d6" opacity=".28"/>'+
      '<path d="M-336 0C-214 42-72 142 0 338L0 0Z" fill="url(#'+u+'n)"/><path d="M-240 0C-150 44-52 112 0 214L0 0Z" fill="#2459b8" opacity=".55"/>'+
      '<path d="M-372 0C-232 42-74 152 0 374L0 340C-72 142-214 40-338 0Z" fill="url(#'+u+'g)"/><path d="M-176 0C-108 42-40 86 0 142" fill="none" stroke="url(#'+u+'g)" stroke-width="6"/>';
    const br=(o)=>'<path d="M-'+(210)+' '+o+'H-'+o+'V150" fill="none" stroke="url(#'+u+'g)" stroke-width="3"/>';
    return {defs:gold(u+"g",1,1)+'<linearGradient id="'+u+'n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#071c47"/><stop offset=".55" stop-color="#17479a"/><stop offset="1" stop-color="#071c47"/></linearGradient><linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eef2f9"/></linearGradient>',
      g:'<rect width="'+W+'" height="'+H+'" fill="url(#'+u+'b)"/>'+lotus(W/2,H*.68,3.6*k,"#0f2f6b",'opacity=".014"')+
        '<g fill="none" stroke="#17479a" stroke-width="1" opacity=".28">'+corners(W,H,["tl","br"],k,waves)+'</g>'+
        '<rect x="36" y="36" width="'+(W-72)+'" height="'+(H-72)+'" fill="none" stroke="#17479a" stroke-width="2"/>'+corners(W,H,["tl","br"],1,br(48)+br(56))+corners(W,H,["tr","bl"],.86*k,rib)}},
  peacock(W,H,u,k){
    const T=(p,f,o)=>'<path d="M'+p+'Z" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>';
    const eye='<g transform="translate(-62 62) rotate(-135)"><path d="M0 66C-44 30-40-36 0-58C40-36 44 30 0 66Z" fill="url(#'+u+'g)"/><path d="M0 52C-34 24-31-28 0-47C31-28 34 24 0 52Z" fill="#0a7d78"/><path d="M0 34C-23 16-21-20 0-34C21-20 23 16 0 34Z" fill="#c98f1c"/><path d="M0 22C-16 12-15-15 0-25C15-15 16 12 0 22Z" fill="#12356f"/><circle cy="-8" r="6" fill="#4fd0c5"/></g>';
    const jew=T("-250 0L-168 0L-196 46","#0f8f8b")+T("-168 0L-196 46L-124 74","#0a5f66")+T("-168 0L-124 74L0 0","#13a39b")+T("0 0L-124 74L-74 124","#0b6d70")+T("0 0L-74 124L0 168","#1bb3a8")+T("-74 124L0 168L-46 196","#094f58")+T("0 168L-46 196L0 250","#0f8f8b")+
      '<g fill="none" stroke="url(#'+u+'g)" stroke-width="3.2" stroke-linejoin="round"><path d="M-250 0L-196 46L-124 74L-74 124L-46 196L0 250"/><path d="M-168 0L-196 46M-168 0L-124 74L0 0L-74 124L0 168L-46 196" stroke-width="1.8"/></g>'+eye;
    const small=T("-104 0L-52 52L0 0","#13a39b")+T("0 0L-52 52L0 104","#0a5f66")+'<path d="M-104 0L-52 52L0 104M0 0L-52 52" fill="none" stroke="url(#'+u+'g)" stroke-width="2.6"/>';
    return {defs:gold(u+"g",1,1)+'<linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d7f7f"/><stop offset=".5" stop-color="#07545c"/><stop offset="1" stop-color="#0d7f7f"/></linearGradient>',
      g:'<rect width="'+W+'" height="'+H+'" fill="url(#'+u+'b)"/><rect x="28" y="28" width="'+(W-56)+'" height="'+(H-56)+'" fill="#fffefa" stroke="url(#'+u+'g)" stroke-width="5"/><rect x="42" y="42" width="'+(W-84)+'" height="'+(H-84)+'" fill="none" stroke="#c8951f" stroke-width="1.2"/>'+
        corners(W,H,["tl","br"],.8*k,small)+corners(W,H,["tr","bl"],.92*k,jew)}},
  lotus(W,H,u,k){
    let ring=(r,n,s,f,o)=>{let g="";for(let i=0;i<n;i++)g+='<path transform="rotate('+(180+90*(i+.5)/n)+') translate(0 -'+r+') scale('+s+')" d="M0 30C-24 2-18-34 0-56C18-34 24 2 0 30Z"/>';return '<g fill="'+f+'" opacity="'+o+'">'+g+'</g>'};
    const m='<circle r="150" fill="#fce7f3"/>'+ring(142,7,.72,"#f3a6c8",.75)+ring(98,5,.72,"#db4f8d",.75)+ring(54,3,.72,"#9d174d",.85)+'<g fill="none" stroke="url(#'+u+'g)"><circle r="190" stroke-width="3"/><circle r="118" stroke-width="1.6"/><circle r="74" stroke-width="1.6"/></g><circle r="34" fill="url(#'+u+'g)"/>';
    const clip='<clipPath id="'+u+'c"><rect x="26" y="26" width="'+(W-52)+'" height="'+(H-52)+'"/></clipPath>';
    return {defs:gold(u+"g",1,1)+clip+'<linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9d174d"/><stop offset=".5" stop-color="#d23c7f"/><stop offset="1" stop-color="#9d174d"/></linearGradient><linearGradient id="'+u+'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9fc"/><stop offset="1" stop-color="#fffaf2"/></linearGradient>',
      g:'<rect width="'+W+'" height="'+H+'" fill="url(#'+u+'b)"/><rect x="26" y="26" width="'+(W-52)+'" height="'+(H-52)+'" fill="url(#'+u+'p)"/>'+lotus(W/2,H*.7,3.6*k,"#be185d",'opacity=".016"')+
        '<g clip-path="url(#'+u+'c)">'+corners(W,H,["tl","tr","bl","br"],1,'<g transform="translate(-26 26) scale('+.62*k+')">'+m+'</g>')+'</g><rect x="26" y="26" width="'+(W-52)+'" height="'+(H-52)+'" fill="none" stroke="url(#'+u+'g)" stroke-width="4"/>'}},
  simple(W,H,u){return {defs:gold(u+"g",1,1),g:'<rect width="'+W+'" height="'+H+'" fill="#fff"/><rect x="18" y="18" width="'+(W-36)+'" height="'+(H-36)+'" rx="26" fill="none" stroke="#f9a8d4" stroke-width="3"/><rect x="30" y="30" width="'+(W-60)+'" height="'+(H-60)+'" rx="18" fill="none" stroke="#fbcfe8" stroke-width="1.5"/>'}}
};

/* text helpers */
const T=(x,y,t,size,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+(o.w||400)+'" fill="'+(o.f||"#000")+'" text-anchor="'+(o.a||"middle")+'"'+(o.s?' letter-spacing="'+o.s+'"':'')+(o.i?' font-style="italic"':'')+'>'+esc(t)+'</text>'};
const fit=(t,size,w,max)=>{const x=tw(t,size,w);return x>max?Math.floor(size*max/x*10)/10:size};
function rich(html){const out=[];let b=false;html.split(/(<\/?b>)/).forEach(p=>{if(p==="<b>")b=true;else if(p==="</b>")b=false;else if(p)out.push([p,b?700:400])});return out}
/* wraps text that may hold <b>…</b>; returns [svg, lines] */
function para(x,y,html,size,lh,max,o){
  const words=[];let glue=false;rich(html).forEach(([t,w])=>{t.replace(/PIE 108/g,"PIE\u00a0108").split(/( +)/).forEach(p=>{if(!p)return;if(/^ +$/.test(p)){glue=false;return}if(glue&&words.length)words[words.length-1].push([p,w]);else words.push([[p,w]]);glue=true})});
  const sw=tw(" ",size,400),len=words.map(wd=>wd.reduce((a,[t,w])=>a+tw(t,size,w),0));
  const lay=m=>{const out=[[]];let cur=0;words.forEach((wd,i)=>{if(cur&&cur+sw+len[i]>m){out.push([]);cur=0}cur+=(cur?sw:0)+len[i];out[out.length-1].push(wd)});return out};
  let lines=lay(max);for(let m=max-10,n=lines.length;m>max*.55;m-=10){const t=lay(m);if(t.length>n)break;lines=t}  /* even line lengths, no lone last word */
  const g=lines.map((ln,i)=>'<text x="'+x+'" y="'+(y+i*lh)+'" font-size="'+size+'" fill="'+o.f+'" text-anchor="middle"'+(o.i?' font-style="italic"':'')+' xml:space="preserve">'+ln.map((wd,j)=>(j?" ":"")+wd.map(([t,w])=>'<tspan font-weight="'+w+'">'+esc(t)+'</tspan>').join("")).join("")+'</text>').join("");
  return [g,lines.length];
}
const flourish=(x,y,w,c)=>'<g fill="'+c+'"><path d="M'+(x-w)+' '+y+'H'+(x-34)+'M'+(x+34)+' '+y+'H'+(x+w)+'" stroke="'+c+'" stroke-width="1.6"/><circle cx="'+(x-w)+'" cy="'+y+'" r="3"/><circle cx="'+(x+w)+'" cy="'+y+'" r="3"/></g>'+lotus(x,y+9,.24,c);
function seal(x,y,r,p,u,top,bot){let d="";const n=28;for(let i=0;i<=n*2;i++){const a=Math.PI*i/n,q=i%2?r*.93:r;d+=(i?"L":"M")+(Math.cos(a)*q).toFixed(1)+" "+(Math.sin(a)*q).toFixed(1)}
  const ts=fit(top,r*.3,700,r*1.2),bs=fit(bot,r*.2,700,r*1.12);
  return '<g transform="translate('+x+' '+y+')"><path d="M'+(-r*.52)+' '+r*.6+'L'+(-r*.72)+' '+r*1.5+'L'+(-r*.36)+' '+r*1.28+'L'+(-r*.08)+' '+r*1.5+'L0 '+r*.7+'L'+r*.08+' '+r*1.5+'L'+r*.36+' '+r*1.28+'L'+r*.72+' '+r*1.5+'L'+r*.52+' '+r*.6+'Z" fill="'+p.seal+'"/><path d="'+d+'Z" fill="url(#'+u+'g)"/><circle r="'+r*.8+'" fill="'+p.seal+'"/><circle r="'+r*.72+'" fill="none" stroke="url(#'+u+'g)" stroke-width="1.6"/>'+
    lotus(0,-r*.2,r*.0036,"#f3d488")+T(0,r*.14,top,ts,{w:700,f:"#fff"})+T(0,r*.42,bot,bs,{w:700,f:"#f7dd9a"})+'</g>'}
function qr(x,y,s,text,p,cap,cs){const q=qrcode(0,"L");q.addData(text);q.make();const n=q.getModuleCount(),m=s/n;let d="";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c)){let e=c;while(e+1<n&&q.isDark(r,e+1))e++;d+="M"+c+" "+r+"h"+(e-c+1)+"v1h-"+(e-c+1)+"z";c=e}
  const pad=m*4;return '<rect x="'+(x-pad)+'" y="'+(y-pad)+'" width="'+(s+2*pad)+'" height="'+(s+2*pad)+'" rx="8" fill="#fff" stroke="'+p.box+'" stroke-width="1.5"/><path transform="translate('+x+' '+y+') scale('+m+')" d="'+d+'" fill="#000" shape-rendering="crispEdges"/>'+T(x+s/2,y+s+pad+cs*1.35,cap,cs,{f:p.mute,w:600})}
const ist=d=>{try{return d.toLocaleString("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"long",year:"numeric"})}catch{return d.toISOString().slice(0,10)}};
const wrapSvg=(W,H,a,inner,label)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" font-family="'+FAM+'" '+(label?'role="img" aria-label="'+esc(label)+'"':'aria-hidden="true"')+'><defs>'+a.defs+'</defs>'+a.g+inner+'</svg>';
let n=0;const uid=()=>"p"+(++n)+"_";
const nameGrad=(u,p)=>'<linearGradient id="'+u+'t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+p.name[0]+'"/><stop offset=".5" stop-color="'+p.name[1]+'"/><stop offset="1" stop-color="'+p.name[2]+'"/></linearGradient>';
const FOOT=["Made in the learner’s browser on the Code of Honour. A certificate of completion for study and practice in a SuccessLabs learning programme;","it is not a spiritual qualification or title. Verse study follows Śrīla Prabhupāda’s Bhagavad-gītā As It Is on Vedabase."];
const valid=d=>K.DESIGNS.some(x=>x[0]===d)?d:K.DESIGNS[0][0];

function svg(c,d,shape,logo){
  d=valid(d);const p=P[d],f=K.facts(c),L=K.links(c,d),u=uid(),tall=shape==="tall",W=tall?1080:1123,H=tall?1350:794,X=W/2,a=ART[d](W,H,u,tall?1.3:1);
  a.defs+=nameGrad(u,p);let g="";logo=logo||BASE.logo;
  const img=(x,y,s)=>'<image href="'+logo+'" xlink:href="'+logo+'" x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'"/>';
  const child=f.isChild&&c.child?"with "+c.child:"",aw=f.award+" · "+f.scopeShort;
  const label=K.TITLE+". "+f.award+", "+f.scopeLabel+". Presented to "+c.name+(child?" "+child:"")+".";
  if(!tall){
    g+=img(84,76,92)+T(130,186,"SuccessLabs",13,{w:700,f:p.acc})+T(130,202,"Academy",13,{w:700,f:p.acc});
    g+=T(X+5,120,"CERTIFICATE",54,{w:700,f:p.title,s:9})+T(X+3,153,K.TITLE.replace(/^Certificate /,"").toUpperCase(),21,{w:700,f:p.sub,s:6});
    g+=T(X,189,"This certificate is presented to",14.5,{f:p.mute});
    const ns=fit(c.name,46,700,640);g+=T(X,238,c.name,ns,{w:700,f:"url(#"+u+"t)"});
    let y=238;if(child){y+=24;g+=T(X,y,child,16,{w:600,f:p.mute})}
    y+=26;g+=flourish(X,y,230,p.orn);y+=36;g+=T(X,y,aw,fit(aw,24,700,760),{w:700,f:p.acc});y+=27;
    let r=para(X,y,f.what,14.5,21,740,{f:p.ink});g+=r[0];y+=r[1]*21+8;
    r=para(X,y,"Code of Honour taken: “"+K.HONOUR+"”",11.5,17,720,{f:p.mute,i:1});g+=r[0];
    g+=seal(X,540,57,p,u,f.badge,f.scopeShort);
    g+=T(276,518,"Issued by",12,{f:p.mute})+'<path d="M176 532H376" stroke="'+p.orn+'" stroke-width="1.5"/>'+T(276,554,"Dr. Niladri Bihari Nayak",15,{w:700,f:p.acc})+T(276,573,"Founder, SuccessLabs Academy",12,{f:p.ink});
    g+=qr(792,478,112,L.verify,p,"Scan to check",11);
    const col=[[250,"Certificate ID",f.id],[460,"Issued",ist(f.issued)],[612,"Issued from",f.ip],[812,"Check at","…/mission-pie-108/certificates/verify"]];
    col.forEach(([x,k,v])=>g+=T(x,650,k,10.5,{w:700,f:p.acc})+T(x,666,v,11,{f:p.ink}));
    g+=T(X,693,"PIE 108 · Principle Is Everything · Applied Bhagavad-gītā · "+f.level,10.5,{w:700,f:p.acc});
    g+=T(X,710,FOOT[0],9,{f:p.mute})+T(X,722,FOOT[1],9,{f:p.mute});
  }else{
    g+=img(X-68,72,136)+T(X,240,"SuccessLabs Academy",24,{w:700,f:p.acc});
    g+=T(X+6,328,"CERTIFICATE",78,{w:700,f:p.title,s:11})+T(X+4,376,K.TITLE.replace(/^Certificate /,"").toUpperCase(),32,{w:700,f:p.sub,s:8});
    g+=T(X,440,"presented to",28,{f:p.mute});
    const ns=fit(c.name,70,700,860);g+=T(X,516,c.name,ns,{w:700,f:"url(#"+u+"t)"});
    let y=516;if(child){y+=42;g+=T(X,y,child,30,{w:600,f:p.mute})}
    y+=46;g+=flourish(X,y,300,p.orn);y+=66;g+=T(X,y,f.award,fit(f.award,46,700,860),{w:700,f:p.acc});y+=46;g+=T(X,y,f.scopeLabel.replace(/^the/,"The"),fit(f.scopeLabel,32,700,860),{w:700,f:p.acc});
    y+=56;const r=para(X,y,f.what.replace(/, working through.*$/,"."),29,42,840,{f:p.ink});g+=r[0];y+=r[1]*42;
    if(r[1]<5)g+=T(X,y+10,"Issued on the Code of Honour",23,{f:p.mute,i:1});
    g+=seal(330,1050,82,p,u,f.badge,f.scopeShort)+qr(666,968,170,L.verify,p,"Scan to check",20);
    g+=T(X,1226,"Dr. Niladri Bihari Nayak, Founder",24,{w:700,f:p.acc})+T(X,1258,f.id+" · "+ist(f.issued),21,{f:p.ink})+T(X,1286,"Study and practice, not a spiritual title",18,{f:p.mute});
  }
  return wrapSvg(W,H,a,g,label);
}
const thumb=d=>{const W=1123,H=794,u=uid(),p=P[d],a=ART[d](W,H,u,1);
  return wrapSvg(W,H,a,'<circle cx="150" cy="140" r="52" fill="#0b1f33"/><rect x="330" y="120" width="463" height="58" rx="10" fill="'+p.title+'"/><rect x="420" y="205" width="283" height="24" rx="8" fill="'+p.sub+'" opacity=".7"/><rect x="300" y="300" width="523" height="62" rx="16" fill="'+p.name[1]+'"/><g fill="'+p.ink+'" opacity=".35"><rect x="230" y="425" width="663" height="18" rx="6"/><rect x="290" y="462" width="543" height="18" rx="6"/></g>'+seal(W/2,600,62,p,u,"","")+'<rect x="790" y="535" width="110" height="110" fill="#222"/>')};

/* images: the same drawing with the font and logo packed inside, then onto a canvas */
const data=async u=>{if(/^data:/.test(u))return u;const b=await(await fetch(u)).blob();return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)})};
async function png(c,d,shape,scale){
  const [l,e,g]=await Promise.all([data(BASE.latin),data(BASE.ext),data(BASE.logo)]);
  const s=svg(c,d,shape,g).replace("<defs>","<style>"+face(l,e)+"</style><defs>"),tall=shape==="tall",W=tall?1080:1123,H=tall?1350:794;
  const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);await im.decode();await new Promise(r=>setTimeout(r,150));
  const cv=document.createElement("canvas");cv.width=W*scale;cv.height=H*scale;const x=cv.getContext("2d");x.drawImage(im,0,0,cv.width,cv.height);
  return new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error("image")),"image/png"));
}
/* the fixed social preview, 1200×630, used by tools/make_cert_og.py */
function og(o){const W=1200,H=630,u=uid(),p=P.royal,a=ART.royal(W,H,u,.92);let g='<image href="'+BASE.logo+'" x="92" y="78" width="118" height="118"/>';
  g+=T(W/2+30,140,"CERTIFICATE",60,{w:700,f:p.title,s:9})+T(W/2+28,180,K.TITLE.replace(/^Certificate /,"").toUpperCase(),23,{w:700,f:p.sub,s:7})+flourish(W/2,232,230,p.orn);
  a.defs+=nameGrad(u,p);g+=T(W/2,308,o.award,60,{w:700,f:"url(#"+u+"t)"})+T(W/2,356,o.line,27,{w:700,f:p.acc});
  g+=T(W/2,394,o.sub,fit(o.sub,21,400,820),{f:p.ink})+seal(W/2,486,56,p,u,o.badge,o.scope);
  g+=T(296,486,"SuccessLabs Academy",18,{w:700,f:p.acc})+T(904,486,"PIE 108",18,{w:700,f:p.acc})+T(904,511,"Principle Is Everything",15,{f:p.ink})+T(296,511,"Discover · Understand · Apply",15,{f:p.ink});
  return wrapSvg(W,H,a,g,"")}
const ready=()=>Promise.race([Promise.all(["400","700"].map(w=>document.fonts.load(w+" 20px Comfortaa","Gītā"))),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
window.PIE_CERT_DESIGN={svg,thumb,png,og,ready,valid,ist};
})();
