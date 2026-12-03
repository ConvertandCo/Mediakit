TAG('WHY US');
SCRIPT([
 {b:'s1',say:'Most stores are finished when the checkout works.',show:'Most stores are “finished” when the checkout works.'},
 {b:'o1',say:'Orders come in.'},
 {b:'o2',say:'Job done.'},
 {b:'s2',say:'Ours start where the tests are.'},
 {b:'s3',say:'The final price shown not left as maths.',show:'The final price shown… not left as maths.'},
 {b:'c2',say:'The delivery date by the button.'},
 {b:'c3',say:'Proof next to Add to cart.'},
 {b:'c4',say:'Tracking from day one.'},
 {b:'s4',say:'Not because it looks better.'},
 {b:'s5',say:'Because stores tested it and it sold more.',show:'Because stores tested it… and it sold more.'},
 {b:'s6',say:'We build the winners in.'},
 {b:'s7',say:'One hundred percent refund. DM build.',show:'100% refund. DM BUILD.'}]);
E({at:'s1',x:80,y:300,w:920,to:'s2',html:'<div class="h1">Most stores are “finished” when the <span class="or">checkout works.</span></div>'});
const ord=n=>`<div class="card" style="width:640px;padding:26px 34px;display:flex;justify-content:space-between;align-items:center;font-family:IM;font-size:32px">Order #${n}<span style="font-family:IB;color:#111">✓ Paid</span></div>`;
[[1041,0],[1042,.35],[1043,.7]].forEach(([n,d],i)=>E({at:'o1',d,x:220,y:820+i*150,to:'s2',a:'right',html:ord(n)}));
E({at:'o2',x:300,y:1050,to:'s2',a:'stamp',html:'<div style="border:9px solid #8e8e8e;color:#bdbdbd;font-family:LB;font-size:96px;padding:4px 34px;border-radius:22px;background:rgba(11,11,11,.85)">JOB DONE?</div>'});
E({at:'s2',x:80,y:250,w:920,to:'s4',html:'<div class="h1">Ours start where the <span class="or">tests</span> are.</div>'});
const row=(t,r)=>`<div class="dark" style="width:940px;box-sizing:border-box;padding:30px 36px;display:flex;justify-content:space-between;align-items:center">
 <div style="font-family:LM;font-size:42px;max-width:560px;line-height:1.15">${t}</div><div style="font-family:LB;font-size:40px;color:var(--or);text-align:right">${r}</div></div>`;
[['s3','Final price shown, not left as maths','+$102,350<br><span style="font-size:24px;font-family:IR;color:#8a8a8a">a month</span>'],
 ['c2','Delivery date by the button','Add to cart<br>+7%'],
 ['c3','Proof next to Add to cart','Tested'],
 ['c4','Tracking from day one','GA4 · Pixel<br>· Clarity']].forEach(([b,t,r],i)=>E({at:b,x:70,y:590+i*200,to:'s6',a:'left',html:row(t,r),dims:[['s4',null,.55]]}));
SRC('s3','s6','Results: the stores\' own A or B tests (convertibles.dev; Adobe case study, Manyavar Mohey), self-reported',1400);
E({at:'s4',x:80,y:250,w:920,to:'s6',html:'<div class="h1 mid" style="background:var(--bg)">Not because it looks better.</div>'});
E({at:'s5',x:80,y:250,w:920,to:'s6',html:'<div class="h1" style="background:var(--bg)">Because stores tested it… and it <span class="or">sold more.</span></div>'});
E({at:'s6',x:70,y:650,w:940,to:'s7',cls:'c',a:'pop',html:'<div class="h0">We build the<br><span class="or">winners</span> in.</div>'});
CTA('s7');
X('s1',0,'soft',-12);X('o1',0,'pop',-12);X('o1',.35,'pop',-13);X('o1',.7,'pop',-14);X('o2',0,'thud',-8);X('s2',0,'wl',-10);
X('s3',0,'click1',-10);X('c2',0,'click1',-10);X('c3',0,'click1',-10);X('c4',0,'click1',-10);X('s5',0,'soft',-14);X('s6',0,'ting3',-10);
ready();
