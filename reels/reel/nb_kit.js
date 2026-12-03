// December kit: black / white / deep orange. Timeline = spoken lines; every visual hangs off a beat name,
// so build.py's WARP (which rewrites K and CAP onto the voice) moves the visuals with the words.
var K={},CAP=[],DISP=[],S=[0],END=0,SFX=[],ELS=[];
const W=document.getElementById('world'),SUB=document.getElementById('sub');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p;
const eo=p=>1-Math.pow(1-p,3),eb=p=>{const c=1.5;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)},eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
function TAG(s){document.getElementById('tag').textContent=s}
// lines: {b:'s1'?, say:'spoken words', show:'on-screen subtitle' (optional), gap}
function SCRIPT(lines){let t=0.5;for(const l of lines){if(l.b)K[l.b]=+t.toFixed(3);CAP.push([+t.toFixed(3),l.say]);DISP.push(l.show===undefined?l.say:l.show);
  t+=l.say.split(/\s+/).length/2.6+(l.gap===undefined?0.3:l.gap);}END=+(t+1.4).toFixed(3);
  S=[0].concat(Object.keys(K).filter(k=>/^s\d+$/.test(k)).map(k=>K[k]));}
function X(b,d,n,g){SFX.push([+(K[b]+d).toFixed(3),n,g===undefined?-8:g])}
function E(o){const el=document.createElement('div');el.className='el '+(o.cls||'');el.innerHTML=o.html||'';
  const st={left:(o.x||0)+'px',top:(o.y||0)+'px'};if(o.w)st.width=o.w+'px';if(o.h)st.height=o.h+'px';Object.assign(el.style,st,o.style||{});
  (o.parent?o.parent.el:W).appendChild(el);o.el=el;ELS.push(o);return o;}
const T=(b,d=0)=>K[b]+d;
function render(t){W.style.transform=`scale(${1+0.018*t/Math.max(1,END)})`;
  for(const o of ELS){const el=o.el,t0=T(o.at,o.d||0),p=cl((t-t0)/(o.dur||0.42));
    const q=o.to?cl((t-T(o.to,o.td||0))/0.28):0;
    if(p<=0||q>=1){el.style.opacity=0;continue}
    let tr='',a=o.a||'up',e=eo(p);
    if(a==='up')tr=`translateY(${(1-e)*70}px)`;else if(a==='drop')tr=`translateY(${(e-1)*70}px)`;
    else if(a==='left')tr=`translateX(${(1-e)*-110}px)`;else if(a==='right')tr=`translateX(${(1-e)*110}px)`;
    else if(a==='pop')tr=`scale(${lerp(.82,1,eb(p))})`;else if(a==='stamp')tr=`scale(${lerp(1.7,1,eo(p))}) rotate(${o.rot||-6}deg)`;
    if(q>0)tr+=` translateY(${-q*40}px)`;
    let op=cl(p*2.2)*(1-q);
    if(o.dims)for(const [b0,b1,v] of o.dims){const k=cl((t-T(b0))/0.3)*(1-(b1?cl((t-T(b1))/0.3):0));op*=lerp(1,v,k);}
    el.style.opacity=op;el.style.transform=tr+(o.tr?' '+o.tr:'');
    if(o.on)for(const [b,c] of o.on)el.classList.toggle(c,t>=T(b));
    if(o.fx)o.fx(t-t0,el,o,t);}
  let i=-1;for(let k=0;k<CAP.length;k++)if(t>=CAP[k][0]-0.05)i=k;
  if(i>=0&&t<END-0.6){const txt=DISP[i];if(SUB.dataset.i!=String(i)){SUB.dataset.i=i;SUB.innerHTML=txt.replace(/(\$?\d[\d,.]*\+?%?|100% refund|DM BUILD|STEAL)/g,'<b>$1</b>');}
    const pp=cl((t-CAP[i][0]+0.05)/0.18);SUB.style.opacity=txt?pp:0;SUB.style.transform=`translateY(${(1-eo(pp))*16}px)`;}else SUB.style.opacity=0;}
window.render=render;
// ---------- store mock-ups ----------
const PR={
 tee:`<svg viewBox="0 0 200 200"><path d="M62 30 L40 42 L14 70 L34 92 L52 78 L52 172 L148 172 L148 78 L166 92 L186 70 L160 42 L138 30 C130 44 116 50 100 50 C84 50 70 44 62 30Z" fill="#1d1d1d"/><path d="M80 34 C86 42 92 45 100 45 C108 45 114 42 120 34" stroke="#444" stroke-width="4" fill="none"/></svg>`,
 bottle:`<svg viewBox="0 0 200 200"><rect x="84" y="18" width="32" height="22" rx="4" fill="#1d1d1d"/><path d="M78 40 h44 v18 c18 8 24 22 24 40 v72 c0 8-6 14-14 14 H68 c-8 0-14-6-14-14 V98 c0-18 6-32 24-40Z" fill="#1d1d1d"/><rect x="62" y="104" width="76" height="48" rx="6" fill="#fff" opacity=".9"/></svg>`,
 hat:`<svg viewBox="0 0 200 200"><path d="M40 120 C40 70 70 46 104 46 C140 46 160 74 160 118 Z" fill="#1d1d1d"/><path d="M30 122 C70 112 150 110 186 128 C176 140 150 142 120 136 C90 132 54 134 30 132Z" fill="#333"/><circle cx="104" cy="44" r="7" fill="#333"/></svg>`,
 jar:`<svg viewBox="0 0 200 200"><rect x="62" y="34" width="76" height="26" rx="6" fill="#333"/><rect x="52" y="56" width="96" height="116" rx="18" fill="#1d1d1d"/><rect x="66" y="92" width="68" height="44" rx="6" fill="#fff" opacity=".9"/></svg>`};
function phone(o){const w=o.w||430,h=o.h||800;
  return `<div class="card" style="width:${w}px;height:${h}px;position:relative">
  ${o.banner?`<div style="background:#111;color:#fff;font-family:IB;font-size:22px;letter-spacing:1.5px;text-align:center;padding:16px 10px">${o.banner}</div>`:'<div style="height:24px"></div>'}
  <div style="margin:22px 26px 0;height:${o.ih||330}px;border-radius:24px;background:radial-gradient(circle at 40% 35%,#fafafa,#e3e3e3);display:flex;align-items:center;justify-content:center">
  <div style="width:${o.iw||220}px;height:${o.iw||220}px">${PR[o.img||'tee']}</div></div>
  <div style="padding:22px 30px 0"><div style="font-family:IM;font-size:30px">${o.name||'Classic tee'}</div>
  <div style="font-family:IB;font-size:40px;margin-top:8px">${o.price||'$40'}</div>${o.extra||''}</div>
  <div class="btn" style="position:absolute;left:30px;right:30px;bottom:30px">${o.btn||'Add to cart'}</div></div>`;}
function bar(p,label){return `<div style="margin-top:16px;font-family:IM;font-size:22px;color:#333">${label}</div>
  <div style="margin-top:10px;height:16px;border-radius:9px;background:#e5e5e5;overflow:hidden"><div class="fill" style="height:100%;width:${p*100}%;background:var(--or);border-radius:9px"></div></div>`;}
function endcard(lines){/* lines html */return `<div class="c">${lines}</div>`}
function ready(){window.ready=document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})))).then(()=>{render(0);return true});}
// A/B pair: two phones, labels, vote dim, winner ring. o={A:{phone opts},B:{...},inA,inB,vote,win,out,winner:'A'|'B',fxA,fxB,html(A/B) override}
function AB(o){const L=o.winner||'B',dim=[[o.vote,o.win,.45]];const res={};
 for(const [k,x,at] of [['A',70,o.inA],['B',580,o.inB]]){const lose=k!==L;
  res[k]=E({at,a:k==='A'?'left':'right',x,y:310,to:o.out,dims:lose?dim.concat([[o.win,null,.3]]):dim,on:lose?[]:[[o.win,'ring']],
   html:o[k].html||phone(o[k]),fx:o['fx'+k]});
  E({at,d:.15,a:'pop',x,y:186,to:o.out,dims:lose?[[o.win,null,.3]]:[],html:`<div class="lab">${k}</div>`,
   fx:lose?null:(dt,el,oo,t)=>el.firstChild.classList.toggle('o',t>=T(o.win))});
  if(!lose)E({at:o.win,d:.1,x:x+120,y:212,a:'pop',to:o.out,html:'<span class="pill f">WINNER</span>'});}
 return res;}
function CHECK(at,q,extra){E({at,x:70,y:330,a:'pop',html:'<span class="pill o">CHECK YOURS</span>'});
 E({at,d:.2,x:70,y:450,w:940,html:`<div class="h1">${q}</div>`});if(extra)E({at,d:.7,x:70,y:extra.y||980,w:940,a:'fade',html:extra.html});X(at,0,'click1',-10);}
function CTA(at){E({at,x:70,y:560,w:940,cls:'c',a:'pop',html:'<div class="h0" style="font-size:190px;letter-spacing:-7px">100%</div><div class="h1" style="margin-top:6px">refund.</div>'});
 E({at,d:.55,x:70,y:1010,w:940,cls:'c',a:'pop',html:'<span class="pill f" style="font-size:52px;padding:22px 48px;letter-spacing:6px">DM BUILD</span>'});
 X(at,0,'impact',-14);X(at,.55,'accept',-10);}
function SRC(at,to,txt,y){E({at,d:.4,x:70,y:y||1478,w:940,to,cls:'c',a:'fade',html:`<div class="src">${txt}</div>`});}
function tiles(items){return `<div class="card" style="width:430px;height:800px;padding:26px;box-sizing:border-box">
 <div style="font-family:IB;font-size:24px;letter-spacing:2px;color:#777;margin-bottom:18px">SHOP ALL</div>
 ${items.map(it=>`<div style="display:flex;align-items:center;gap:22px;margin-bottom:22px;background:#f3f3f3;border-radius:22px;padding:18px">
  <div style="width:150px;height:150px;border-radius:16px;background:radial-gradient(circle at 40% 35%,#fff,#e0e0e0);flex:none"><div style="width:130px;height:130px;margin:10px">${PR[it.img]}</div></div>
  <div><div style="font-family:IM;font-size:28px">${it.name}</div><div style="font-family:IB;font-size:52px;margin-top:6px">${it.price}</div>${it.note?`<div style="font-family:IB;font-size:24px;color:var(--or)">${it.note}</div>`:''}</div></div>`).join('')}
 <div class="btn" style="position:absolute;left:26px;right:26px;bottom:26px">Shop now</div></div>`;}
function confetti(at,x,y){E({at,x,y,a:'fade',dur:.05,html:Array.from({length:26},(_,i)=>`<i style="position:absolute;width:${10+i%3*4}px;height:${14+i%4*3}px;background:${i%3?'var(--or)':'#fff'};border-radius:2px"></i>`).join(''),
 fx:(dt,el)=>{[...el.children].forEach((c,i)=>{const a=(i/26)*Math.PI*2+i*.7,v=380+((i*53)%200);const px=Math.cos(a)*v*dt,py=Math.sin(a)*v*dt*.8-260*dt+700*dt*dt;
  c.style.transform=`translate(${px}px,${py}px) rotate(${dt*500+i*40}deg)`;c.style.opacity=cl(1.6-dt);});}});}
// ---------- Steal This: browser frame + real screenshot + camera + orange boxes ----------
// o={at,to,src,url,iw (natural image width),date,cam:[[beat,d,{y,s,x}],...]}; boxes use natural image pixels
function SHOT(o){const FW=940,FH=1180,k=FW/o.iw;o.k=k;
 const s=E({at:o.at,to:o.to,x:70,y:300,a:'pop',html:`<div style="width:${FW}px;height:${FH+64}px;border-radius:28px;overflow:hidden;background:#1a1a1a;box-shadow:0 40px 80px rgba(0,0,0,.6)">
  <div style="height:64px;display:flex;align-items:center;gap:12px;padding:0 24px;background:#222"><i style="width:14px;height:14px;border-radius:50%;background:#555"></i><i style="width:14px;height:14px;border-radius:50%;background:#555"></i><i style="width:14px;height:14px;border-radius:50%;background:#555"></i>
  <div style="margin-left:18px;flex:1;height:38px;border-radius:19px;background:#333;color:#bbb;font-family:IR;font-size:22px;display:flex;align-items:center;padding:0 20px">${o.url}</div></div>
  <div class="vp" style="position:relative;width:${FW}px;height:${FH}px;overflow:hidden;background:#fff"><div class="cam" style="position:absolute;left:0;top:0;transform-origin:0 0"><img src="${o.src}" style="width:${FW}px;display:block"><div class="bx"></div></div></div></div>
  ${o.date?`<div class="src" style="margin-top:14px">Screenshot: ${o.date}</div>`:''}`,
  fx:(dt,el,oo,t)=>{let cur={x:0,y:0,s:1};for(const [b,d,c] of o.cam||[]){const p=eio(cl((t-T(b,d))/.7));cur={x:lerp(cur.x,c.x||0,p),y:lerp(cur.y,c.y||0,p),s:lerp(cur.s,c.s||1,p)};}
   el.querySelector('.cam').style.transform=`scale(${cur.s}) translate(${-cur.x*k}px,${-cur.y*k}px)`;}});
 o.el=s.el;return o;}
function BOX(sh,b){const k=sh.k,host=sh.el.querySelector('.bx');const d=document.createElement('div');
 Object.assign(d.style,{position:'absolute',left:b.x*k-8+'px',top:b.y*k-8+'px',width:b.w*k+16+'px',height:b.h*k+16+'px',border:'6px solid #E2461B',borderRadius:'14px',boxSizing:'border-box',opacity:0});host.appendChild(d);
 E({at:b.at,d:b.d||0,to:b.to,a:'fade',dur:.05,fx:(dt,el,oo,t)=>{const p=cl(dt/.35),q=b.to?cl((t-T(b.to))/.25):0;d.style.opacity=eo(p)*(1-q);d.style.transform=`scale(${lerp(1.15,1,eo(p))})`;}});
 X(b.at,b.d||0,'trace',-16);}
function STEALCTA(at){E({at,x:70,y:640,w:940,cls:'c',a:'pop',html:'<div class="h3 mid">Comment</div><div class="h0 or" style="font-size:170px;letter-spacing:-5px">STEAL</div><div class="h3" style="margin-top:20px">for the Shopify setup</div>'});X(at,0,'accept',-10);}
// example homepage built step by step: parts=[{at,html}] stacked inside a white card
function HOME(at,to,parts,y){const c=E({at,to,x:150,y:y||330,a:'pop',html:`<div class="card" style="width:780px;min-height:980px;position:relative"><div class="hp"></div></div>`});
 const host=c.el.querySelector('.hp');parts.forEach(p=>{const d=document.createElement('div');d.innerHTML=p.html;d.style.opacity=0;host.appendChild(d);
  E({at:p.at,d:p.d||0,to,a:'fade',dur:.05,fx:(dt,el,oo,t)=>{const q=cl(dt/.4);d.style.opacity=eo(q);d.style.transform=`translateY(${(1-eo(q))*30}px)`;}});X(p.at,p.d||0,'pop',-12);});return c;}
