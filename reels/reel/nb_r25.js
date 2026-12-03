TAG('WHY US');
SCRIPT([
 {b:'s1',say:'Most agencies take the money',show:'Most agencies take the money…'},
 {b:'l2',say:'install a theme',show:'…install a theme…'},
 {b:'l3',say:'and move on.',show:'…and move on.'},
 {b:'s2',say:"If it doesn't sell that's your problem.",show:"If it doesn't sell… that's your problem."},
 {b:'s3',say:'We do it the other way.'},
 {b:'s4',say:'Most of our time goes into understanding your customers before we build anything.',show:'Most of our time goes into understanding your customers… before we build anything.'},
 {b:'s5',say:"That's why we can put this behind it."},
 {b:'s6',say:'One hundred percent refund. DM build.',show:'100% refund. DM BUILD.'}]);
const ln=(t)=>`<div class="h1" style="position:relative;display:inline-block">${t}<div class="strike"></div></div>`;
const stk=(b)=>(dt,el,o,t)=>{const s=el.querySelector('.strike');if(s)s.style.width=(104*eio(cl((t-T(b))/.5)))+'%';};
[['s1','Take the money.',0],['l2','Install a theme.',1],['l3','Move on.',2]].forEach(([b,t,i])=>E({at:b,x:80,y:330+i*150,to:'s4',a:'left',html:ln(t),fx:stk('s3'),dims:[['s3',null,.5]]}));
E({at:'s2',x:80,y:860,w:920,to:'s3',html:'<div class="h2 mid">Doesn’t sell? <span style="color:#fff">Your problem.</span></div>'});
E({at:'s3',x:80,y:860,w:920,to:'s4',a:'pop',html:'<div class="h1 or">We do it the other way.</div>'});
E({at:'s4',x:80,y:300,w:920,to:'s5',html:'<div class="h2">Most of our time goes <span class="or">before</span> we build.</div>'});
['Your customers','Your product','Wireframe','Your brand'].forEach((t,i)=>E({at:'s4',d:.5+i*.45,x:80,y:560+i*150,to:'s5',a:'left',
 html:`<div class="dark" style="width:920px;box-sizing:border-box;padding:28px 34px;font-family:LM;font-size:44px;display:flex;gap:26px;align-items:center"><span class="or" style="font-family:LB">0${i+1}</span>${t}</div>`}));
E({at:'s4',d:2.4,x:80,y:1170,to:'s5',a:'pop',html:'<div style="width:920px;box-sizing:border-box;padding:24px 34px;border:3px dashed #444;border-radius:36px;font-family:LM;font-size:40px;color:#9a9a9a">05 &nbsp;Then we build.</div>'});
E({at:'s5',x:80,y:700,w:920,to:'s6',cls:'c',html:'<div class="h1">That’s why we can put <span class="or">this</span> behind it.</div>'});
CTA('s6');
X('s1',0,'pop',-12);X('l2',0,'pop',-12);X('l3',0,'pop',-12);X('s2',0,'soft',-14);X('s3',0,'snip',-8);X('s3',.1,'whoosh',-14);
[0,.5,.95,1.4,1.85].forEach(d=>X('s4',d+.5,'click1',-14));X('s5',0,'wl',-10);
ready();
