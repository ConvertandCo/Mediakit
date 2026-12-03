TAG('A OR B');
SCRIPT([
 {b:'s1',say:'Store A: free shipping on everything.'},
 {b:'s2',say:'Store B: free shipping over seventy-five dollars.',show:'Store B: free shipping over $75.'},
 {b:'s3',say:'Which made more money?'},
 {b:'q2',say:'Most people say A.'},
 {b:'s4',say:'Comment your guess.',gap:.6},
 {b:'s5',say:'Store B.'},
 {b:'r1',say:'Revenue per visitor up fifteen percent.',show:'Revenue per visitor up 15%.'},
 {b:'r2',say:'Order value up ten.',show:'Order value up 10%.'},
 {b:'s6',say:'A threshold gives people a reason to add one more thing.'},
 {b:'s7',say:'Free on everything gives them none.'},
 {b:'s8',say:"Check yours: where's your threshold compared to your average order?"}]);
AB({inA:'s1',inB:'s2',vote:'s4',win:'s5',out:'s6',
 A:{banner:'FREE SHIPPING ON ALL ORDERS',img:'bottle',name:'Daily serum',price:'$38'},
 B:{banner:'FREE SHIPPING OVER $75',img:'bottle',name:'Daily serum',price:'$38',extra:bar(.5,'Add $37 more for free shipping')},
 fxB:(dt,el)=>{const f=el.querySelector('.fill');if(f)f.style.width=(50+8*Math.sin(dt*2))+'%';}});
E({at:'s3',x:70,y:1185,w:940,to:'s4',cls:'c',html:'<div class="h2">Which made more money?</div>'});
E({at:'q2',x:70,y:1300,w:940,to:'s4',cls:'c',a:'pop',html:'<span class="pill">MOST PEOPLE SAY A</span>'});
E({at:'s4',x:70,y:1210,w:940,to:'s5',cls:'c',a:'pop',html:'<div class="h1 or">Comment A or B</div>'});
E({at:'r1',x:70,y:1150,w:940,to:'s6',cls:'c',a:'pop',html:'<div class="h0 or">+15%</div><div class="h3">revenue per visitor</div>'});
E({at:'r2',x:70,y:1395,w:940,to:'s6',cls:'c',html:'<div class="h3"><span class="or">+10%</span> order value</div>'});
E({at:'r1',d:.4,x:70,y:1478,w:940,to:'s6',cls:'c',a:'fade',html:'<div class="src">Source: Intelligems, lifestyle brand, ~132,000 visitors (self-reported)</div>'});
// lesson
E({at:'s6',x:80,y:300,w:920,to:'s8',html:'<div class="h1">A threshold is a reason to add <span class="or">one more thing.</span></div>'});
E({at:'s6',d:.5,x:190,y:740,w:700,to:'s8',a:'pop',html:`<div class="card" style="padding:34px 38px"><div style="font-family:IM;font-size:30px" class="msg">You're $12 away from free shipping</div>
 <div style="margin-top:18px;height:22px;border-radius:11px;background:#e5e5e5;overflow:hidden"><div class="fill" style="height:100%;width:70%;background:var(--or)"></div></div></div>`,
 fx:(dt,el)=>{const p=cl((dt-1.6)/1.0);el.querySelector('.fill').style.width=(70+30*eio(p))+'%';el.querySelector('.msg').textContent=p>=1?'Free shipping unlocked':"You're $12 away from free shipping";}});
E({at:'s7',x:80,y:1080,w:920,to:'s8',html:'<div class="h2 mid">Free on everything gives them <span style="color:#fff">none.</span></div>'});
// check yours
E({at:'s8',x:70,y:330,a:'pop',html:'<span class="pill o">CHECK YOURS</span>'});
E({at:'s8',d:.2,x:70,y:450,w:940,html:"<div class=\"h1\">Where's your threshold vs your <span class=\"or\">average order?</span></div>"});
E({at:'s8',d:.7,x:70,y:900,w:940,a:'fade',html:`<div class="dark" style="padding:46px 50px">
 <div style="position:relative;height:150px"><div style="position:absolute;left:0;right:0;top:70px;height:8px;background:#3a3a3a;border-radius:4px"></div>
 <div style="position:absolute;left:44%;top:40px;width:6px;height:68px;background:#fff"></div><div style="position:absolute;left:30%;top:0;font-family:IM;font-size:28px">Average order</div>
 <div style="position:absolute;left:66%;top:40px;width:6px;height:68px;background:var(--or)"></div><div style="position:absolute;left:58%;top:118px;font-family:IM;font-size:28px;color:var(--or)">Free shipping</div></div>
 <div class="src" style="margin-top:20px">Set it a little above your average order.</div></div>`});
X('s1',0,'pop',-10);X('s2',0,'pop',-10);X('s3',0,'soft',-14);X('s4',0,'whoosh',-12);X('s5',0,'accept',-8);X('r1',0,'ting3',-12);X('r2',0,'ting1',-14);
X('s6',0,'wl',-10);X('s6',2.1,'accept',-12);X('s7',0,'soft',-14);X('s8',0,'click1',-10);
ready();
