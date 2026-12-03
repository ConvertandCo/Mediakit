TAG('A OR B');
SCRIPT([
 {b:'s1',say:'Two products. Both ninety-nine dollars.',show:'Two products. Both $99.'},
 {b:'s2',say:'Store A keeps them both at ninety-nine.',show:'Store A keeps them both at $99.'},
 {b:'s3',say:'Store B: one goes up to one twenty-five',show:'Store B: one goes up to $125…'},
 {b:'b2',say:'the other down to ninety.',show:'…the other down to $90.'},
 {b:'s4',say:'Which made more profit?'},
 {b:'s5',say:'Comment A or B.',gap:.6},
 {b:'s6',say:'Store B.'},
 {b:'r1',say:'Profit per visitor up fifty-five percent.',show:'Profit per visitor up 55%.'},
 {b:'s7',say:'And the version that cut both prices in half?'},
 {b:'l1',say:'It lost.'},
 {b:'s8',say:'Check yours: have you ever tested a higher price?'}]);
E({at:'s1',x:70,y:1190,w:940,to:'s2',cls:'c',html:'<div class="h2">Both <span class="or">$99</span></div>'});
AB({inA:'s2',inB:'s3',vote:'s5',win:'s6',out:'s7',
 A:{html:tiles([{img:'jar',name:'Protein blend',price:'$99'},{img:'bottle',name:'Greens powder',price:'$99'}])},
 B:{html:tiles([{img:'jar',name:'Protein blend',price:'$125',note:'▲ UP $26'},{img:'bottle',name:'Greens powder',price:'$90',note:'▼ DOWN $9'}])},
 fxB:(dt,el,o,t)=>{const n=el.querySelectorAll('[style*="var(--or)"]');n.forEach((x,i)=>x.style.opacity=i===1?cl((t-T('b2'))/.3):1);}});
E({at:'s4',x:70,y:1185,w:940,to:'s5',cls:'c',html:'<div class="h2">Which made more profit?</div>'});
E({at:'s5',x:70,y:1210,w:940,to:'s6',cls:'c',a:'pop',html:'<div class="h1 or">Comment A or B</div>'});
E({at:'r1',x:70,y:1150,w:940,to:'s7',cls:'c',a:'pop',html:'<div class="h0 or">+54.7%</div><div class="h3">profit per visitor</div>'});
SRC('r1','s7','Source: convertibles.dev, wellness brand (self-reported)',1420);
E({at:'s7',x:80,y:320,w:920,to:'s8',html:'<div class="h1">And the version that cut both prices <span class="or">in half?</span></div>'});
E({at:'s7',d:.5,x:325,y:720,to:'s8',a:'pop',html:tiles([{img:'jar',name:'Protein blend',price:'$50'},{img:'bottle',name:'Greens powder',price:'$50'}]),dims:[['l1',null,.45]]});
E({at:'l1',x:340,y:1000,to:'s8',a:'stamp',html:'<div style="border:10px solid var(--or);color:var(--or);font-family:LB;font-size:130px;padding:6px 40px;border-radius:24px;background:rgba(11,11,11,.85)">LOST</div>'});
CHECK('s8','Have you ever tested a <span class="or">higher price?</span>');
X('s1',0,'soft',-12);X('s2',0,'pop',-10);X('s3',0,'pop',-10);X('b2',0,'click',-14);X('s5',0,'whoosh',-12);X('s6',0,'accept',-8);X('r1',0,'ting3',-12);X('s7',0,'wl',-10);X('l1',0,'thud',-6);
ready();
