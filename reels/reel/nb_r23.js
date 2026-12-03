TAG('A OR B');
SCRIPT([
 {b:'s1',say:"You're fourteen dollars away from a free hat.",show:'“You’re $14 away from a free hat.”'},
 {b:'s2',say:'Would you add one more thing?'},
 {b:'q2',say:'Enough people did to move the numbers.'},
 {b:'s3',say:"Here's the test."},
 {b:'a1',say:'Store A: free shipping over fifty dollars.',show:'Store A: free shipping over $50.'},
 {b:'b1',say:'Store B: the same plus a free hat over eighty.',show:'Store B: the same… plus a free hat over $80.'},
 {b:'s4',say:'Which made more?'},
 {b:'s5',say:'Comment A or B.',gap:.6},
 {b:'s6',say:'Store B.'},
 {b:'r1',say:'Order value up five percent',show:'Order value up 5%…'},
 {b:'r2',say:'from about sixty-six dollars to seventy-one.',show:'…from about $66 to $71.'},
 {b:'r3',say:"Conversion didn't move."},
 {b:'r4',say:'People just added a little more.'},
 {b:'s7',say:'But only if they can see how close they are.'},
 {b:'s8',say:'So put that line right above Add to cart and let it fill.',show:'So put that line right above Add to cart… and let it fill.'},
 {b:'s9',say:"You've unlocked your free hat."},
 {b:'s10',say:'Check yours: does a shopper know what they get for spending a bit more?'}]);
const hatBar=(lbl,p)=>`<div style="margin-top:14px;padding:16px 18px;border-radius:16px;background:#f4f4f4"><div class="msg" style="font-family:IB;font-size:22px">${lbl}</div>
 <div style="margin-top:10px;height:16px;border-radius:9px;background:#ddd;overflow:hidden"><div class="fill" style="height:100%;width:${p*100}%;background:var(--or)"></div></div></div>`;
E({at:'s1',x:325,y:300,to:'s3',a:'pop',html:phone({img:'tee',name:'Everyday tee',price:'$66',extra:hatBar("You're $14 away from a free hat",.82)}),
 fx:(dt,el)=>{el.querySelector('.fill').style.opacity=.75+.25*Math.sin(dt*6);}});
E({at:'s2',x:70,y:1185,w:940,to:'s3',cls:'c',html:'<div class="h2">Would you add one more thing?</div>'});
E({at:'q2',x:70,y:1300,w:940,to:'s3',cls:'c',a:'fade',html:'<div class="h3 mid">Enough people did to move the numbers.</div>'});
E({at:'s3',x:70,y:1190,w:940,to:'a1',cls:'c',a:'pop',html:'<span class="pill">THE TEST</span>'});
AB({inA:'a1',inB:'b1',vote:'s5',win:'s6',out:'s7',
 A:{banner:'FREE SHIPPING OVER $50',img:'tee',name:'Everyday tee',price:'$66'},
 B:{banner:'FREE SHIPPING OVER $50 · FREE HAT OVER $80',img:'tee',name:'Everyday tee',price:'$66',extra:hatBar("$14 away from a free hat",.82)}});
E({at:'s4',x:70,y:1185,w:940,to:'s5',cls:'c',html:'<div class="h2">Which made more?</div>'});
E({at:'s5',x:70,y:1210,w:940,to:'s6',cls:'c',a:'pop',html:'<div class="h1 or">Comment A or B</div>'});
E({at:'r1',x:70,y:1150,w:940,to:'s7',cls:'c',a:'pop',html:'<div class="h3">Order value</div><div class="h1"><span class="mid">$66</span> → <span class="or">$71</span></div>'});
E({at:'r3',x:70,y:1360,w:940,to:'s7',cls:'c',html:'<div class="h3">Conversion: <span class="mid">no change</span></div>'});
SRC('r1','s7','Source: Intelligems, skincare brand, ~114,000 visitors (self-reported)',1450);
E({at:'s7',x:80,y:220,w:920,to:'s10',cls:'c',html:'<div class="h2">Only if they can see <span class="or">how close they are.</span></div>'});
E({at:'s7',d:.3,x:325,y:470,to:'s10',a:'pop',html:phone({img:'tee',name:'Everyday tee',price:'$66',extra:hatBar("You're $14 away from a free hat",.82)}),
 fx:(dt,el,o,t)=>{const p=cl((t-T('s8',1.4))/Math.max(.4,T('s9')-T('s8',1.4)));el.querySelector('.fill').style.width=(82+18*eio(p))+'%';
  el.querySelector('.msg').textContent=p>=1?"You've unlocked your free hat":"You're $14 away from a free hat";}});
E({at:'s8',x:335,y:960,w:410,h:130,to:'s9',a:'pop',html:'<div style="width:100%;height:100%;border:7px solid var(--or);border-radius:24px;box-sizing:border-box"></div>'});
E({at:'s9',x:170,y:1310,w:740,to:'s10',a:'drop',html:`<div class="dark" style="padding:26px 34px;display:flex;align-items:center;gap:22px;background:#fff;color:#111;border:0">
 <svg width="54" height="54" viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#E2461B"/></svg>
 <div style="font-family:IB;font-size:36px">You've unlocked your free hat!</div></div>`});
confetti('s9',540,1000);
CHECK('s10','Does a shopper know what they get for <span class="or">spending a bit more?</span>');
X('s1',0,'pop',-10);X('s2',0,'soft',-14);X('s3',0,'click1',-12);X('a1',0,'pop',-10);X('b1',0,'pop',-10);X('s5',0,'whoosh',-12);X('s6',0,'accept',-8);X('r1',0,'ting3',-12);X('r3',0,'ting1',-14);
X('s7',0,'wl',-10);X('s8',0,'trace',-14);X('s8',1.4,'whoosh',-14);X('s9',0,'pop',-8);X('s9',.05,'ting4',-12);
ready();
