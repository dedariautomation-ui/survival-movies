/* ---------- perkakas episode: mobil terendam banjir ---------- */
lgrad('skyRain','#8FA3BC','#D3DCE4');
function bagTSB(par,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},par),b=G({},o);
  PA('M -120 -150 C -120 -230 120 -230 120 -150','none',b,{stroke:'#B4553A','stroke-width':20});
  R(-160,-160,320,330,C.coral,56,b);R(-160,-160,320,70,'#C8603F',40,b);EL(0,-150,128,26,'#5A2A1F',b);
  R(-120,20,240,130,'#C8603F',30,b);R(-70,-40,140,52,C.gold,10,b);TX(0,-6,'TAS SIAGA',26,C.ink,b,{'font-weight':800});
  LN('M -120 85 L 120 85','#9E4A33',5,b);return {o,b};}
const CRA=.3,CRY=128;
const legJ=ch=>[ch.Lthigh,ch.Rthigh,ch.Lshin,ch.Rshin,ch.Lfoot,ch.Rfoot,ch.root];
function standUp(ch,at,d=.4){const up=()=>legJ(ch).forEach(j=>j.apply()),e='power2.out';
  tl.to(legJ(ch).slice(0,6),{sy:1,duration:d,ease:e,onUpdate:up},at);tl.to(ch.root,{y:0,duration:d,ease:e,onUpdate:up},at);}
const PALM=(g,col=C.white)=>{R(-30,-8,60,60,col,18,g);[-27,-9,9,27].forEach((x,i)=>R(x-8,-60+(i===0||i===3?14:0),16,62,col,8,g));R(-58,4,18,46,col,9,g,{transform:'rotate(-32 -49 27)'});};
function jiggle(el,at,dur,amt,{period=.26,origin='50% 100%',prop='rotation'}={}){const n=Math.max(2,Math.round(dur/period)),arr=[0];
  for(let i=0;i<n;i++)arr.push((i%2?-1:1)*amt*(.65+.35*Math.abs(Math.sin(i*1.7+amt))));arr.push(0);
  tl.fromTo(el,{[prop]:0,transformOrigin:origin},{keyframes:{[prop]:arr},duration:dur,ease:'none',immediateRender:false},at);}
function drawOn(path,at,d=.5){const L=N('path',{d:path.getAttribute('d')},defsS).getTotalLength();path.setAttribute('stroke-dasharray',L);path.setAttribute('stroke-dashoffset',L);
  tl.to(path,{attr:{'stroke-dashoffset':0},duration:d,ease:'power2.out'},at);}
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20251118);
function rainBox(par,x0,x1,y0,y1,n=22,col='#BFD8F0'){const clip='rc'+(MID++);const cp=N('clipPath',{id:clip},defsS);R(x0,y0,x1-x0,y1-y0,'#fff',0,cp);
  const g=G({'clip-path':`url(#${clip})`},par),mv=G({},g),H=y1-y0;
  for(let k=0;k<2;k++)for(let i=0;i<n;i++){const x=x0+((i*97)%(x1-x0)),y=y0-H+k*H+((i*53)%H);LN(`M ${x} ${y} L ${x-14} ${y+60}`,col,4,mv,{opacity:.7});}
  return {mv,H};}
const rainOn=(r,at,dur)=>tl.fromTo(r.mv,{y:0},{y:r.H,duration:.45,repeat:Math.ceil(dur/.45),ease:'none',immediateRender:false},at);
const DOC=(g,t1,col)=>{R(-70,-92,140,184,C.white,6,g);R(-70,-92,140,40,col,6,g);TX(0,-64,t1,19,C.ink,g,{'font-weight':800});for(let k=0;k<5;k++)R(-50,-24+k*22,100,8,'#C9D4D8',3,g);};
const PILLS=g=>{R(-48,-30,96,60,C.white,10,g);R(-48,-30,96,60,'none',10,g,{stroke:C.coral,'stroke-width':5});R(-8,-20,16,40,C.coral,3,g);R(-20,-8,40,16,C.coral,3,g);};
const PHONE=g=>{R(-30,-56,60,112,'#22303C',12,g);R(-24,-46,48,84,'#7FB8D6',6,g);CI(0,48,5,C.metal,g);};
/* lapisan air: permukaan bergelombang; naik = y negatif */
function flood(p,y,{x0=-900,x1=2300,col='#5AABB8',op=.72,amp=12}={}){const g=G({},p);R(x0,y,x1-x0,1600,col,0,g,{opacity:op});
  const w=G({},g);let d=`M ${x0} ${y}`;for(let x=x0;x<x1+100;x+=100)d+=` Q ${x+25} ${y-amp} ${x+50} ${y} T ${x+100} ${y}`;
  PA(d+` L ${x1+100} ${y+14} L ${x0} ${y+14} Z`,'#8FD0DC',w,{opacity:.95});return {g,w};}
const waveOn=(f,at,dur,period=1)=>tl.fromTo(f.w,{x:0},{x:-100,duration:period,repeat:Math.ceil(dur/period),ease:'none',immediateRender:false},at);
function noSign(p,x,y,r){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${-r*.68} ${-r*.68} L ${r*.68} ${r*.68}`,C.coral,r*.16,g);return g;}
function okSign(p,x,y,r){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,r,'#3F9A6B',g);LN(`M ${-r*.45} 0 L ${-r*.1} ${r*.35} L ${r*.5} ${-r*.35}`,C.white,r*.18,g);return g;}
const BOLT=(g,s=1,col=C.gold)=>PA(`M ${10*s} ${-60*s} L ${-34*s} ${8*s} L ${-4*s} ${8*s} L ${-14*s} ${60*s} L ${34*s} ${-10*s} L ${4*s} ${-10*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s,'stroke-linejoin':'round'});
function warnTri(p,x,y){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));PA('M 0 -70 L 68 52 L -68 52 Z',C.gold,g,{stroke:C.ink,'stroke-width':7,'stroke-linejoin':'round'});BOLT(g,.55,C.ink);return g;}
/* meteran + saklar utama (MCB): kotak di dinding */
function mcb(p,x,y){const o={};LN(`M ${x+90} ${y-300} L ${x+90} ${y}`,C.ink,8,p);R(x,y,180,220,'#C9D1D3',14,p);R(x,y,180,220,'none',14,p,{stroke:'#8E9A9C','stroke-width':4});
  TX(x+90,y+30,'kWh',18,C.ink,p);R(x+28,y+44,124,50,'#1E2B33',6,p);o.digits=TX(x+90,y+82,'0128',32,'#9BE38B',p,{'font-family':DIGI});
  CI(x+90,y+150,34,'#E8ECEC',p);o.disk=G({},p);R(x+60,y+146,60,8,C.ink,3,o.disk);
  LN(`M ${x+90} ${y+220} L ${x+90} ${y+250}`,C.ink,8,p);R(x+20,y+250,140,170,'#3A4A5E',12,p);R(x+70,y+278,40,116,'#22303C',8,p);
  TX(x+135,y+296,'ON',15,C.cream,p);TX(x+135,y+392,'OFF',15,C.cream,p);
  o.knob=G({},p);o.knobR=R(x+74,y+284,32,46,'#5FBF7A',8,o.knob);o.kx=x+90;o.ky=y+330;return o;}
function knobOff(o,at){tl.to(o.knob,{y:58,duration:.2,ease:'back.out(2)'},at);tl.to(o.knobR,{attr:{fill:C.coral},duration:.1},at);tl.set(o.digits,{opacity:.08},at+.05);}
function ceilLamp(p,x,y){LN(`M${x} -900 L${x} ${y}`,C.ink,4,p);const g=G({},p);PA(`M ${x-66} ${y+50} L ${x-28} ${y} L ${x+28} ${y} L ${x+66} ${y+50} Z`,C.gold,g);
  const bulb=CI(x,y+60,20,C.flame,g),glow=CI(x,y+70,230,'url(#warmG)',g);return {g,bulb,glow};}
function helmet(ch){const h=ch.head.el;PA('M -86 -112 C -86 -205 86 -205 86 -112 Z',C.gold,h);R(-100,-120,200,16,'#E0A23A',8,h);R(-10,-196,20,80,'#E0A23A',6,h);}
function vest(ch){const t=ch.torso.el;R(-60,-104,120,12,'#EDEBE2',4,t,{opacity:.9});R(-60,-48,120,12,'#EDEBE2',4,t,{opacity:.9});}
const breathe=(ch,from)=>sway(ch.torso,from,2.2,1.5);
const blink=(ch,at)=>tl.to(ch.eyes,{keyframes:[{sy:.06,duration:.07},{sy:1,duration:.09}],onUpdate:ch.eyes.apply},at);

function bubble(p,cx,cy,r,bg='#F3E2C0'){const w=G({opacity:0},p);CI(cx-r*.7,cy+r*1.02,16,C.white,w);CI(cx-r*.95,cy+r*1.28,9,C.white,w);
  CI(cx,cy+8,r+6,C.deep,w,{opacity:.25});CI(cx,cy,r,C.white,w);const cid='bc'+(MID++),cp=N('clipPath',{id:cid},defsS);CI(cx,cy,r-8,'#fff',cp);
  const inn=G({'clip-path':`url(#${cid})`},w);R(cx-r,cy-r,2*r,2*r,bg,0,inn);return {w,inn};}
const FLAME=(g,s=1)=>{PA(`M 0 ${-70*s} C ${30*s} ${-36*s} ${40*s} ${-6*s} ${30*s} ${14*s} C ${20*s} ${34*s} ${-20*s} ${34*s} ${-30*s} ${14*s} C ${-40*s} ${-6*s} ${-20*s} ${-30*s} 0 ${-70*s} Z`,'#F28C38',g);
  PA(`M 0 ${-34*s} C ${14*s} ${-16*s} ${18*s} 0 ${12*s} ${12*s} C ${6*s} ${22*s} ${-6*s} ${22*s} ${-12*s} ${12*s} C ${-18*s} 0 ${-10*s} ${-16*s} 0 ${-34*s} Z`,'#FFD877',g);};
const SPARK=(g,s=1)=>PA(`M 0 ${-40*s} L ${9*s} ${-10*s} L ${40*s} 0 L ${9*s} ${10*s} L 0 ${40*s} L ${-9*s} ${10*s} L ${-40*s} 0 L ${-9*s} ${-10*s} Z`,'#FFF3A0',g,{stroke:'#F4BC52','stroke-width':3*s});
/* tabung LPG hijau (tanpa merek); titik asal = tengah bawah; katup di y -272 */
function tabungAt(p,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),g=G({},o);
  R(-45,-16,90,16,'#4E8A33',6,g);R(-55,-200,110,186,'#6FAE4A',48,g);R(-55,-130,110,12,'#5B9A3A',0,g);
  PA('M -46 -182 C -46 -236 46 -236 46 -182 Z','#6FAE4A',g);R(-20,-246,40,40,'#5B9A3A',6,g);R(-40,-254,80,14,'#4E8A33',7,g);
  R(-10,-272,20,28,C.metal,4,g);R(8,-266,18,10,C.metal,3,g);EL(-24,-120,10,40,'#8DC86A',g,{opacity:.6});return g;}
/* tangan besar (close-up) — lengan dari kiri/kanan */
function bigHand(p,x,y,dir=1,sleeve=C.teal){const g=G({},p);R(dir>0?x-520:x,y-34,520,68,sleeve,30,g);R(dir>0?x-30:x+10,y-40,20,80,sh(sleeve,.85),8,g);EL(x+dir*26,y,50,38,C.skin,g);
  [-24,-6,12].forEach((dy,i)=>R(dir>0?x+40:x-90,y+dy,50,16,sh(C.skin,1.05-i*.03),8,g));R(dir>0?x+10:x-50,y-46,40,18,sh(C.skin,1.08),9,g);return g;}
const gasCloud=(p,x,y,s=1,op=.42)=>{const g=G({opacity:0},p);[[0,0,70],[60,-14,56],[-58,-8,52],[20,-40,44]].forEach(([dx,dy,r])=>EL(x+dx*s,y+dy*s,r*s,r*s*.62,'#B9E28E',g,{opacity:op}));return g;};


/* ================= EPISODE: MOBIL TERENDAM BANJIR ================= */
const addRain=(sc,n=64)=>{sc.rain=rainBox(sc.g,-800,1800,-300,2400,n,'#D6E6F4');};
const GLASS='#BFE3EE',CARW='#F4F1E8';
/* mobil sedan tampak samping, menghadap kanan; titik asal = tengah bawah (tanah). inside = kabin tembus pandang + penumpang */
function car(p,x,y,s=1,{col=CARW,inside=false}={}){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),j=J(G({},o)),b=j.el,r={o,j,b};
  [-160,160].forEach(wx=>{CI(wx,-52,54,'#263746',b);CI(wx,-52,22,C.metal,b);});
  const cab='M -200 -150 L -140 -320 L 120 -320 L 205 -150 Z';
  if(inside){PA(cab,'#4E5E6C',b);R(20,-252,30,200,'#3A4A5E',12,b);R(-190,-246,30,190,'#3A4A5E',12,b);}else PA(cab,col,b);
  r.ppl=G({},b);if(inside)EL(152,-192,10,34,'#263746',b,{transform:'rotate(-20 152 -192)'});
  R(-280,-160,560,112,col,46,b);R(-280,-104,560,10,sh(col,.85),4,b);
  LN('M 16 -150 L 16 -62 M -176 -150 L -176 -62',sh(col,.8),5,b);R(70,-136,40,10,sh(col,.7),5,b);R(-110,-136,40,10,sh(col,.7),5,b);
  EL(270,-124,10,18,'#FFE9A8',b);R(-286,-142,14,34,C.coral,6,b);
  r.winR='M -176 -152 L -127 -304 L -16 -304 L -16 -152 Z';r.winF='M 16 -152 L 16 -304 L 112 -304 L 184 -152 Z';
  if(inside){r.gR=PA(r.winR,GLASS,b,{opacity:.22});r.gF=PA(r.winF,GLASS,b,{opacity:.22});
    LN('M -200 -150 L -140 -320 L 120 -320 L 205 -150',col,26,b);R(-16,-322,32,172,col,6,b);}
  else{r.gR=PA(r.winR,GLASS,b);r.gF=PA(r.winF,GLASS,b);}
  return r;}
function rider(c,x,y,sc,opt,drive=false){if(!c.clip){c.clip='cc'+(MID++);R(-300,-340,600,290,'#fff',0,N('clipPath',{id:c.clip},defsS));}
  const wg=J(G({'clip-path':`url(#${c.clip})`},c.ppl)),ch=character(wg.el,x,y,sc,opt);ch.wg=wg;ch.sd.setAttribute('opacity',0);sit(ch);
  ch.belt=G({},ch.torso.el);LN('M 46 -150 L -44 4','#2C2A2E',16,ch.belt);R(-58,-12,30,22,C.metal,5,ch.belt);
  if(drive)pose(ch,{Larm:-55,Lfore:-50});return ch;}
function family(c,tag){return {b:rider(c,70,0,.55,{who:'bapak'+tag},true),
  k1:rider(c,-50,-30,.44,{who:'kakak'+tag,shirt:C.gold,pants:'#5D6B78'}),
  k2:rider(c,-125,-55,.38,{who:'adik'+tag,shirt:C.mint,pants:'#5D6B78',hair:'#3A2A22'})};}
function roadBG(p,{sign=true}={}){const o={};R(-900,-900,3200,2600,'url(#skyRain)',0,p);
  [[100,420,1.2],[640,360,1.5],[1150,470,1.1],[-420,500,1.3],[1700,420,1.3]].forEach(([x,y,s])=>[[0,0,70],[60,-24,56],[120,0,64],[60,22,60]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,'#74839A',p)));
  PA('M -900 1500 C -500 1380 -100 1440 300 1400 C 700 1360 1100 1420 1500 1380 C 1800 1360 2100 1400 2300 1390 L 2300 1700 L -900 1700 Z','#7FA58A',p);
  [[-420,1460],[120,1430],[1320,1420],[1760,1420]].forEach(([x,y])=>{R(x-10,y-90,20,100,C.wood2,6,p);CI(x,y-130,60,'#5C9C6A',p);CI(x-34,y-100,40,'#6FAE78',p);});
  R(-900,1640,3200,14,'#8E9A9C',0,p);R(-900,1652,3200,1000,'#5D6B78',0,p);for(let i=0;i<16;i++)R(-860+i*220,1770,120,14,'#E6D5AC',4,p);
  if(sign){const g=G({},p);R(686,1400,14,260,'#5D6B78',4,g);PA('M 693 1230 L 783 1320 L 693 1410 L 603 1320 Z',C.gold,g,{stroke:C.ink,'stroke-width':6,'stroke-linejoin':'round'});
    LN('M 648 1340 q 11 -14 22 0 t 22 0 t 22 0 t 22 0','#2F6F9E',8,g);TX(693,1310,'BANJIR',22,C.ink,g,{'font-weight':800});o.sign=g;}
  return o;}
function pool(p,y,x0){const g=G({},p);R(x0,y,3000,70,'#5AABB8',0,g,{opacity:.72});const w=G({},g);let d=`M ${x0} ${y}`;for(let x=x0;x<x0+3100;x+=100)d+=` Q ${x+25} ${y-10} ${x+50} ${y} T ${x+100} ${y}`;
  PA(d+` L ${x0+3100} ${y+14} L ${x0} ${y+14} Z`,'#8FD0DC',w,{opacity:.95});return {g,w};}
const bob=(c,at,dur)=>tl.fromTo(c.j,{y:0},{y:-3,duration:.28,yoyo:true,repeat:Math.ceil(dur/.28),ease:'sine.inOut',onUpdate:c.j.apply,immediateRender:false},at);
const jto=(j,at,o,dur,ease='power2.inOut')=>tl.to(j,{...o,duration:dur,ease,onUpdate:j.apply},at);
function stopSign(p,x,y){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;}
function splashG(p,x,y){const g=G({opacity:0},p);[[-40,0,14],[0,-20,18],[40,-4,12],[-70,10,9],[70,14,10]].forEach(([dx,dy,r])=>CI(x+dx,y+dy,r,'#DFF3F7',g));return g;}
function bubbles(p,xs,y){return xs.map(x=>CI(x,y,8,'#DFF3F7',p,{opacity:0,stroke:'#8FD0DC','stroke-width':2}));}
const bubbleUp=(bs,at,y0,y1,reps=2)=>bs.forEach((b,i)=>tl.fromTo(b,{attr:{cy:y0},opacity:.9},{attr:{cy:y1},opacity:0,duration:.8,repeat:reps,ease:'sine.out',immediateRender:false},at+i*.22));

/* ============ PANGGUNG 1 — hujan deras, jalan tergenang, mobil lain nekat lewat ============ */
function roadStart(sc,tag){const p=sc.g;Object.assign(sc,roadBG(p));
  sc.c2=car(p,840,1668,.8,{col:C.coral});
  sc.c=car(p,300,1660,.8,{inside:true});sc.b=rider(sc.c,70,0,.55,{who:'bapak'+tag},true);
  EL(930,1650,60,16,'#5AABB8',p,{opacity:.72});sc.f=pool(p,1615,930);addRain(sc);}
const P1=scene('jalan');roadStart(P1,'');{const p=P1.g;P1.spl=splashG(p,1130,1590);P1.stop=stopSign(p,560,1090);}

/* ============ PANGGUNG 2 — putar balik; jangan masuk air; arus menghanyutkan mobil ============ */
const P2=scene('putar');{const p=P2.g;Object.assign(P2,roadBG(p));
  P2.c2=car(p,1180,1716,.8,{col:C.coral});P2.c2.j.r=4;P2.c2.j.apply();
  P2.c=car(p,300,1660,.8,{inside:true});P2.b=rider(P2.c,70,0,.55,{who:'bapak-p2'},true);
  EL(930,1650,60,16,'#5AABB8',p,{opacity:.72});P2.f=pool(p,1615,930);
  P2.flow=[0,1,2].map(i=>{const g=G({opacity:0},p),x=1020+i*150,y=1690+i*36;LN(`M ${x} ${y} l 90 0 M ${x+90} ${y} l -28 -20 M ${x+90} ${y} l -28 20`,C.white,10,g);return g;});
  P2.ut=G({opacity:0},G({transform:'translate(300,1080)'},p));CI(0,0,105,C.white,P2.ut,{stroke:'#3F9A6B','stroke-width':8});
  LN('M 40 60 L 40 -10 C 40 -70 -40 -70 -40 -10 L -40 20','#3F9A6B',24,P2.ut);PA('M -72 14 L -8 14 L -40 64 Z','#3F9A6B',P2.ut);
  P2.no=noSign(p,1180,1400,150);addRain(P2);}

/* ============ PANGGUNG 3 — air naik: tetap tenang, lepas sabuk, sabuk anak (yang besar dulu) ============ */
const P3=scene('sabuk');{const p=P3.g;Object.assign(P3,roadBG(p,{sign:false}));
  P3.c=car(p,450,1660,1,{inside:true});Object.assign(P3,family(P3.c,'-p3'));
  P3.ring=[[-50,-212,46],[-125,-212,40]].map(([x,y,r])=>CI(x,y,r,'none',P3.c.b,{stroke:C.gold,'stroke-width':7,opacity:0}));
  P3.f=flood(p,1640,{amp:10});P3.bub=bubbles(p,[260,380,560,700],1700);addRain(P3,44);}

/* ============ PANGGUNG 4 — turunkan kaca selagi listrik hidup; macet → pecahkan di tepi ============ */
const P4=scene('jendela');{const p=P4.g;Object.assign(P4,roadBG(p,{sign:false}));
  P4.c=car(p,450,1660,1,{inside:true});Object.assign(P4,family(P4.c,'-p4'));const b=P4.c.b;
  const cid='wc'+(MID++),cp=N('clipPath',{id:cid},defsS);PA(P4.c.winF,'#fff',cp);
  P4.gw=G({'clip-path':`url(#${cid})`},b);P4.gl=G({},P4.gw);PA(P4.c.winF,'#CFEAF2',P4.gl,{opacity:.55});LN('M 40 -196 L 86 -290 M 72 -176 L 108 -250',C.white,9,P4.gl,{opacity:.7});
  P4.cracks=[[-44,-8],[-30,-40],[-6,-50],[-52,-30],[-20,-22]].map(([dx,dy])=>LN(`M 166 -164 l ${dx} ${dy}`,C.white,4,P4.gl));
  P4.pw=G({opacity:0},G({transform:'translate(250,-330)'},b));P4.pwc=CI(0,0,40,'#3F9A6B',P4.pw,{stroke:C.white,'stroke-width':5});BOLT(P4.pw,.45,C.white);
  P4.ham=J(G({opacity:0},b),232,-146);{const h=P4.ham.el;R(-9,-6,18,110,C.coral,8,h);R(-44,-34,70,30,'#263746',8,h);PA('M -44 -30 L -66 -19 L -44 -8 Z','#263746',h);}
  P4.shards=[0,1,2,3,4,5,6,7].map(i=>PA('M 0 -10 L 9 6 L -8 7 Z','#DFF3F7',b,{opacity:0,transform:`translate(${150+(i%4)*8},${-180+(i>>2)*14})`}));
  P4.f=flood(p,1600,{amp:10});addRain(P4,44);}

/* ============ PANGGUNG 5 — pintu ditahan tekanan air; jangan menunggu; air lewat jendela ============ */
const P5=scene('pintu');{const p=P5.g;Object.assign(P5,roadBG(p,{sign:false}));
  P5.c=car(p,450,1660,1,{inside:true});Object.assign(P5,family(P5.c,'-p5'));
  P5.door=LN('M 16 -56 L 16 -304 L 112 -304 L 184 -152 L 262 -152 L 262 -56 Z',C.coral,8,P5.c.b,{'stroke-dasharray':'22 14',opacity:0});
  P5.f=flood(p,1570,{amp:10});P5.bub=bubbles(p,[300,420,560,680],1700);
  P5.arr=[[350,1560,0],[800,1500,180],[590,1720,-90]].map(([x,y,a])=>{const g=G({opacity:0},G({transform:`translate(${x},${y}) rotate(${a}) scale(.85)`},p));PA('M -60 -18 L 10 -18 L 10 -40 L 60 0 L 10 40 L 10 18 L -60 18 Z','#2F6F9E',g,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});return g;});
  P5.no=noSign(p,590,1530,115);
  P5.watch=G({opacity:0},G({transform:'translate(330,1240)'},p));R(-14,-96,28,22,C.ink,5,P5.watch);CI(0,0,70,C.white,P5.watch,{stroke:C.ink,'stroke-width':8});
  P5.hand=J(G({},P5.watch));LN('M 0 0 L 0 -50',C.coral,8,P5.hand.el);CI(0,0,8,C.ink,P5.watch);
  P5.no2=noSign(p,540,1430,95);addRain(P5,44);}

/* ============ PANGGUNG 6 — keluar lewat jendela, anak dulu; tinggalkan mobil, naik ke tempat tinggi ============ */
const P6=scene('keluar');{const p=P6.g;Object.assign(P6,roadBG(p,{sign:false}));
  PA('M -900 1290 C -400 1270 -100 1300 120 1390 C 230 1440 300 1540 340 1700 L -900 1700 Z','#8DB86A',p);LN('M -900 1290 C -400 1270 -100 1300 120 1390 C 230 1440 300 1540 340 1700','#6F9C50',10,p);
  [[-520,1282],[-300,1290]].forEach(([x,y])=>{R(x-12,y-120,24,130,C.wood2,6,p);CI(x,y-160,74,'#5C9C6A',p);CI(x-40,y-120,50,'#6FAE78',p);});
  P6.c=car(p,600,1660,1,{inside:true});Object.assign(P6,family(P6.c,'-p6'));
  P6.f=flood(p,1560,{x0:250,amp:10});P6.bub=bubbles(p,[420,560,700],1690);
  P6.ok=okSign(p,-40,1110,64);addRain(P6);}

/* ============ PANGGUNG 7 — layar ponsel: 30 cm air deras; 4 kartu urutan; lalu jalan (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'AIR DERAS',26,C.gold,scr,{'font-family':DIGI});
  P7.ill=G({},scr);const cid='sc'+(MID++),cp=N('clipPath',{id:cid},defsS);R(330,680,420,420,'#fff',0,cp);const box=G({'clip-path':`url(#${cid})`},P7.ill);
  R(330,700,420,350,'#24344E',0,box);R(330,1052,420,60,'#4A5663',0,box);
  P7.mini=car(box,540,1052,.42,{col:CARW});
  P7.wat=G({},box);R(330,1052,420,80,'#5AABB8',0,P7.wat,{opacity:.8});{let d='M 300 1052';for(let x=300;x<800;x+=40)d+=` q 10 -6 20 0 t 20 0`;LN(d,'#8FD0DC',4,P7.wat);}
  P7.mk=G({opacity:0},P7.ill);LN('M 340 1024 L 404 1024',C.coral,5,P7.mk,{'stroke-dasharray':'8 6'});LN('M 372 1050 L 372 1028 M 364 1036 L 372 1028 L 380 1036 M 364 1042 L 372 1050 L 380 1042',C.white,3,P7.mk);
  TX(380,996,'30 cm',30,C.white,P7.mk,{'font-family':DIGI});
  P7.flow=[0,1].map(i=>{const g=G({opacity:0},P7.ill),x=370+i*150,y=1074;LN(`M ${x} ${y} l 60 0 M ${x+60} ${y} l -16 -12 M ${x+60} ${y} l -16 12`,C.white,6,g);return g;});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#7FC6DD',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;LN(`M ${x-62} ${y-62} L ${x+50} ${y+52}`,'#2C2A2E',22,c.g);R(x-26,y-18,52,34,C.metal,7,c.g);R(x-9,y-10,18,18,C.coral,4,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;PA(`M ${x-62} ${y+56} L ${x-62} ${y-56} L ${x+16} ${y-56} L ${x+66} ${y+56} Z`,GLASS,c.g,{stroke:C.ink,'stroke-width':6,'stroke-linejoin':'round'});LN(`M ${x} ${y-36} L ${x} ${y+30} M ${x-18} ${y+12} L ${x} ${y+30} L ${x+18} ${y+12}`,C.coral,9,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;PA(`M ${x-62} ${y+56} L ${x-62} ${y-20} L ${x+16} ${y-20} L ${x+60} ${y+56} Z`,'#4E5E6C',c.g,{stroke:C.ink,'stroke-width':6,'stroke-linejoin':'round'});LN(`M ${x-10} ${y+30} C ${x-10} ${y-30} ${x+20} ${y-50} ${x+50} ${y-56} M ${x+30} ${y-70} L ${x+50} ${y-56} L ${x+34} ${y-36}`,'#3F9A6B',10,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;CI(x-30,y-30,22,C.skin,c.g);R(x-50,y-6,40,62,C.gold,14,c.g);CI(x+34,y-44,26,C.skin2,c.g,{opacity:.6});R(x+10,y-16,48,72,C.teal,16,c.g,{opacity:.6});}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('jalan-akhir');roadStart(P7k,'');

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.95,15.71,25.00,32.64,42.58,49.33,61.05];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const famIdle=(sc,at,e='cemas')=>[sc.b,sc.k1,sc.k2].forEach(c=>{idle(c,at);face(c,e,at);});

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,520,1300,1.2);
idle(P1.b,0);face(P1.b,'datar',0);rainOn(P1.rain,0,T[1]+.6);waveOn(P1.f,0,T[1]+.3,1.2);bob(P1.c,0,T[1]);
// "dan mobil lain nekat lewat"
jto(P1.c2.j,A(0,2.5),{x:420},2.2,'power1.in');jto(P1.c2.j,A(0,3.3),{y:50,r:3},1.1,'power1.out');
tl.fromTo(P1.spl,{opacity:0,y:0},{keyframes:{opacity:[0,1,0]},y:-50,duration:.6,repeat:2,ease:'none',immediateRender:false},A(0,3.4));
// "Ikut menerobos saja?"
cam(P1,A(0,4.45),380,1440,1.9,.7,'power2.inOut');face(P1.b,'cemas',A(0,4.7));
// "Jangan dulu."
cam(P1,A(0,6.05),520,1300,1.2,.5,'power2.inOut');pop(P1.stop,A(0,6.38),.36);face(P1.b,'kaget',A(0,6.4));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,520,1300,1.2);idle(P2.b,T[1]);face(P2.b,'datar',T[1]);rainOn(P2.rain,T[1]-.3,T[2]-T[1]+.6);waveOn(P2.f,T[1]-.3,T[2]-T[1]+.6,1.2);
// "Putar balik dan cari jalan lain"
pop(P2.ut,A(1,.15),.35);jto(P2.c.j,A(1,.55),{sx:-1},.5);jto(P2.c.j,A(1,1.1),{x:-760},1.3,'power2.in');hide(P2.ut,A(1,1.9),.25);
// "Jangan pernah menyetir masuk ke air banjir"
cam(P2,A(1,2.2),1180,1340,1.2,.6,'power2.inOut');pop(P2.no,A(1,2.6),.35);
// "arus yang deras bisa menghanyutkan mobil"
hide(P2.no,A(1,4.6),.25);P2.flow.forEach((g,i)=>tl.fromTo(g,{opacity:0,x:-40},{keyframes:{opacity:[0,1,1,0]},x:70,duration:.8,repeat:2,ease:'none',immediateRender:false},A(1,4.8)+i*.2));
jto(P2.c2.j,A(1,5.1),{x:380},2.2,'sine.in');tl.to(P2.c2.j,{keyframes:{r:[4,-6,8,-4,9]},duration:2.2,ease:'none',onUpdate:P2.c2.j.apply},A(1,5.1));cam(P2,A(1,5.1),1330,1340,1.2,2.0,'sine.inOut');

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,440,1430,1.9);famIdle(P3,T[2]);rainOn(P3.rain,T[2],T[3]-T[2]+.3);waveOn(P3.f,T[2],T[3]-T[2]+.3,1.2);
// "air mulai naik"
tl.to(P3.f.g,{y:-95,duration:2.6,ease:'sine.inOut'},A(2,.1));bubbleUp(P3.bub,A(2,.5),1700,1580,2);
// "tetap tenang"
face(P3.b,'datar',A(2,3.0));tl.to(P3.b.torso,{sy:1.04,duration:.5,yoyo:true,repeat:1,onUpdate:P3.b.torso.apply},A(2,3.0));
// "Lepas sabuk pengaman"
rot(P3.b.Lfore,A(2,4.0),-120,.3);tl.to(P3.b.belt,{opacity:0,y:-30,duration:.3,ease:'power2.in'},A(2,4.5));rot(P3.b.Lfore,A(2,4.9),-50,.3);
// "bantu lepas sabuk anak-anak, mulai dari yang paling besar"
cam(P3,A(2,5.4),340,1440,2.1,.6,'power2.inOut');rot(P3.b.Rarm,A(2,5.6),60,.4);rot(P3.b.head,A(2,5.6),-12,.3);
pop(P3.ring[0],A(2,7.3),.3);tl.to(P3.k1.belt,{opacity:0,y:-30,duration:.3,ease:'power2.in'},A(2,7.6));face(P3.k1,'senang',A(2,7.7));hide(P3.ring[0],A(2,8.1),.2);
pop(P3.ring[1],A(2,8.2),.3);tl.to(P3.k2.belt,{opacity:0,y:-30,duration:.3,ease:'power2.in'},A(2,8.45));face(P3.k2,'senang',A(2,8.55));hide(P3.ring[1],A(2,8.9),.2);

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,590,1450,2.6);famIdle(P4,T[3],'datar');[P4.b,P4.k1,P4.k2].forEach(c=>c.belt.setAttribute('opacity',0));rainOn(P4.rain,T[3],T[4]-T[3]+.3);waveOn(P4.f,T[3],T[4]-T[3]+.3,1.2);
// "turunkan kaca jendela samping"
tl.to(P4.gl,{y:150,duration:1.3,ease:'power1.inOut'},A(3,.7));
// "selagi listriknya masih hidup"
pop(P4.pw,A(3,2.5),.3);tl.to(P4.pw,{scale:1.12,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:3},A(3,2.9));
// "Kalau macet"
tl.to(P4.gl,{y:0,duration:.35,ease:'power2.out'},A(3,4.0));tl.to(P4.pwc,{attr:{fill:'#8E9A9C'},duration:.15},A(3,4.45));face(P4.b,'cemas',A(3,4.45));
tl.to(P4.gl,{keyframes:{y:[0,7,0,7,0]},duration:.6,ease:'none'},A(3,4.5));
// "pecahkan kacanya di bagian tepi"
hide(P4.pw,A(3,5.2),.2);show(P4.ham.el,A(3,5.35),.2);
[5.75,6.15].forEach(s=>tl.to(P4.ham,{keyframes:[{x:36,r:14,duration:.14},{x:0,r:0,duration:.07}],onUpdate:P4.ham.apply},A(3,s)));
gsap.set(P4.cracks,{opacity:0});P4.cracks.forEach((c,i)=>{tl.set(c,{opacity:1},A(3,5.96));drawOn(c,A(3,5.96)+i*.03,.2);});
tl.to(P4.gl,{opacity:0,duration:.08},A(3,6.36));hide(P4.ham.el,A(3,6.6),.25);
P4.shards.forEach((s,i)=>tl.fromTo(s,{opacity:1,x:0,y:0},{opacity:0,x:40+(i%4)*22,y:30+(i>>2)*40+(i%3)*10,rotation:90+i*30,duration:.6,ease:'power2.out',immediateRender:false},A(3,6.36)));
face(P4.b,'senang',A(3,6.6));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,530,1450,1.3);famIdle(P5,T[4]);[P5.b,P5.k1,P5.k2].forEach(c=>c.belt.setAttribute('opacity',0));rainOn(P5.rain,T[4],T[5]-T[4]+.3);waveOn(P5.f,T[4],T[5]-T[4]+.3,1.2);
// "Pintu jangan didorong"
show(P5.door,A(4,0),.2);pop(P5.no,A(4,.3),.3);
// "karena tekanan air dari luar menahannya"
hide([P5.no,P5.door],A(4,1.35),.2);P5.arr.forEach((g,i)=>pop(g,A(4,1.55)+i*.15,.3));
P5.arr.forEach(g=>tl.to(g,{scale:1.15,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:5},A(4,2.1)));
// "Jangan menunggu juga"
hide(P5.arr,A(4,3.85),.25);pop(P5.watch,A(4,4.1),.3);spin(P5.hand,A(4,4.1),1.0);
// "Begitu air melewati jendela"
hide(P5.watch,A(4,5.55),.25);tl.to(P5.f.g,{y:-130,duration:1.6,ease:'sine.inOut'},A(4,5.8));bubbleUp(P5.bub,A(4,5.9),1700,1450,2);[P5.k1,P5.k2,P5.b].forEach(c=>face(c,'kaget',A(4,6.4)));
// "kacanya tidak bisa dibuka lagi"
pop(P5.no2,A(4,7.85),.3);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,340,1330,1.2);famIdle(P6,T[5],'datar');[P6.b,P6.k1,P6.k2].forEach(c=>c.belt.setAttribute('opacity',0));rainOn(P6.rain,T[5]-.3,T[6]-T[5]+.6);waveOn(P6.f,T[5]-.3,T[6]-T[5]+.6,1.2);bubbleUp(P6.bub,T[5],1690,1580,4);
const exitTo=(ch,at,mid,end)=>{tl.set(ch.wg.el,{attr:{'clip-path':'none'}},at);tl.to(ch.wg,{keyframes:[{x:mid[0],y:mid[1],duration:.42,ease:'power2.out'},{x:end[0],y:end[1],duration:.5,ease:'power2.in'}],onUpdate:ch.wg.apply},at);standUp(ch,at+.95,.35);};
// "Keluar lewat jendela, anak-anak lebih dulu"
exitTo(P6.k1,A(5,.2),[-40,-250],[-400,-232]);exitTo(P6.k2,A(5,1.55),[-35,-250],[-405,-235]);face(P6.k1,'senang',A(5,1.3));face(P6.k2,'senang',A(5,2.6));
// "Tinggalkan mobilnya"
exitTo(P6.b,A(5,3.15),[-60,-270],[-455,-236]);face(P6.b,'senang',A(5,4.2));
// "lalu naik ke tempat yang lebih tinggi"
cam(P6,A(5,4.4),110,1250,1.2,1.6,'sine.inOut');
[[P6.k2,0],[P6.k1,.1],[P6.b,.2]].forEach(([c,d])=>{walk(c,A(5,4.5)+d,1.56,-230/c.scale);tl.to(c.wg,{y:'-=70',duration:1.56,ease:'none',onUpdate:c.wg.apply},A(5,4.5)+d);});
pop(P6.ok,A(5,5.7),.3);

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
// "Air deras setinggi kira-kira tiga puluh senti saja"
tl.fromTo(P7.wat,{y:30},{y:-28,duration:2.0,ease:'sine.out',immediateRender:false},A(6,.2));show(P7.mk,A(6,1.9),.3);
// "sudah bisa menghanyutkan kebanyakan mobil"
P7.flow.forEach((g,i)=>tl.fromTo(g,{opacity:0,x:-20},{keyframes:{opacity:[0,1,1,0]},x:40,duration:.7,repeat:2,ease:'none',immediateRender:false},A(6,3.0)+i*.25));
jto(P7.mini.j,A(6,3.2),{x:240,y:-14},1.9,'sine.in');tl.to(P7.mini.j,{keyframes:{r:[0,-5,4,-6,3]},duration:1.9,ease:'none',onUpdate:P7.mini.j.apply},A(6,3.2));
// "Ingat urutannya"
hide(P7.ill,A(6,5.4),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'AIR DERAS';}},A(6,5.63));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.7)+i*.09,.3));
[6.90,7.85,8.89,9.59].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke jalan (sama dengan awal P1)
slide(A(6,10.6),P7,P7k,'x',96);setCam(P7k,520,1300,1.2);idle(P7k.b,A(6,10.6));face(P7k.b,'datar',A(6,10.6));rainOn(P7k.rain,A(6,10.5),1.5);waveOn(P7k.f,A(6,10.5),1.5,1.2);
tl.to({},{duration:.01},DUR-.01);
