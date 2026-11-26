/* ---------- perkakas episode: tersengat listrik ---------- */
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

/* ================= EPISODE: TERSENGAT LISTRIK ================= */
const D1='M 850 1250 C 850 1420 760 1380 668 1440 C 690 1500 720 1540 730 1590',D1p='M 960 1250 C 940 1420 760 1380 668 1440 C 690 1500 720 1540 730 1590',D2='M 850 1250 C 850 1500 800 1640 760 1650 C 750 1655 740 1640 730 1590';
/* teras samping rumah, siang: pompa air, genangan, stopkontak luar, kabel terkelupas */
function yardDay(p,{off=false}={}){const o={};R(-900,-900,3200,2400,'url(#skyDay)',0,p);o.sun=CI(200,520,64,'#FFD877',p);
  [[420,600,1],[-80,700,.8]].forEach(([x,y,s])=>[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,p,{opacity:.85})));
  PA('M -900 1450 C -400 1380 200 1420 700 1390 C 1100 1370 1600 1420 2300 1400 L 2300 1500 L -900 1500 Z','#86B064',p);R(-900,1460,3200,1600,'#9CC47A',0,p);
  for(let i=0;i<12;i++){const x=-300+i*90,y=1500+(i*41)%140;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#6F9C50',4,p);}
  for(let i=0;i<7;i++)R(-60+i*120,1380,16,110,'#C9A27A',4,p);R(-70,1400,800,12,'#C9A27A',4,p);
  o.tree=J(G({},p),40,1480);R(-15,-380,30,380,C.wood2,8,o.tree.el);CI(0,-430,110,'#5C9C6A',o.tree.el);CI(-60,-380,74,'#6FAE78',o.tree.el);
  R(790,640,1500,1020,'#F3E4C4',0,p);R(790,1600,1500,60,'#D9C29A',0,p);R(750,590,1600,60,'#B4553A',0,p);
  R(960,860,230,260,C.cream,12,p);R(976,876,198,228,'#BFE3EE',4,p);LN('M 1075 876 L 1075 1104',C.cream,8,p);
  R(560,1660,1800,40,'#C9C2B4',0,p);EL(690,1676,220,22,'#7FC6DD',p,{opacity:.85});o.rip=G({},p);EL(690,1676,120,12,'none',o.rip,{stroke:C.white,'stroke-width':3,opacity:.7});
  LN('M 782 1616 L 806 1616 L 806 1470 L 840 1470',C.metal,14,p);R(690,1596,112,64,'#5AABB8',14,p);R(700,1548,84,54,'#3A4A5E',10,p);R(712,1560,40,10,'#5D6B78',4,p);CI(770,1628,10,C.white,p,{stroke:C.ink,'stroke-width':3});
  R(822,1196,56,76,C.cream,10,p,{stroke:'#C9B68E','stroke-width':4});R(836,1214,8,22,'#3A4A5E',3,p);R(856,1214,8,22,'#3A4A5E',3,p);
  o.cable=LN(off?D2:D1,C.ink,7,p);o.plug=G({},p);R(832,1210,36,44,'#22303C',7,o.plug);
  o.fray=G({},G({transform:off?'translate(760,1650)':'translate(668,1440)'},p));LN('M -10 -6 L 10 6',C.gold,9,o.fray);LN('M -4 -12 l -8 -8 M 8 -10 l 8 -10',C.gold,4,o.fray);
  o.fraySp=G({opacity:0},o.fray);SPARK(G({transform:'translate(0,-6)'},o.fraySp),.55);
  o.bolts=[[430,1010,.6],[664,960,.55],[676,1250,.5]].map(([x,y,s])=>{const g=G({opacity:0},p);BOLT(G({transform:`translate(${x},${y})`},g),s);return g;});
  return o;}
const victim=(p,who='tetangga')=>{const v=character(p,540,1660,1.3,{who,shirt:C.coral,pants:'#5D6B78',hair:'#3A2A22',skin:C.skin2});pose(v,{Rarm:-16});return v;};
function shockOn(o,v,at,dur){const n=Math.max(1,Math.round(dur/.3));tl.to(v.root,{keyframes:{x:[0,5,-5,4,-4,0]},duration:.3,repeat:n-1,ease:'none',onUpdate:v.root.apply},at);
  o.bolts.forEach((b,i)=>tl.fromTo(b,{opacity:0},{keyframes:{opacity:[0,1,1,0]},duration:.5,repeat:Math.max(0,Math.round((dur-i*.17)/.5)-1),ease:'none',immediateRender:false},at+i*.17));
  tl.fromTo(o.fraySp,{opacity:0},{keyframes:{opacity:[1,0,1,0]},duration:.24,repeat:Math.max(0,Math.round(dur/.24)-1),ease:'none',immediateRender:false},at);
  tl.to(o.rip,{scaleX:1.5,opacity:.2,svgOrigin:'690 1676',duration:.8,repeat:Math.max(0,Math.round(dur/.8)-1),ease:'sine.out'},at);}
const dots=(p,n=5)=>[...Array(n)].map(()=>CI(0,0,9,'#FFE36A',p,{opacity:0,stroke:C.gold,'stroke-width':3}));
const FLOWP='M 850 1250 C 850 1420 760 1380 668 1440 L 608 1222';
function stopSign(p,x,y){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;}

/* ============ PANGGUNG 1 — tetangga kesetrum; mau ditarik → jangan sentuh ============ */
const P1=scene('teras');{const p=P1.g;Object.assign(P1,yardDay(p));P1.v=victim(p);P1.b=character(p,120,1660,1.3,{who:'bapak'});P1.stop=stopSign(p,365,960);}

/* ============ PANGGUNG 2 — tubuhnya masih dialiri listrik; pegang = ikut kesetrum ============ */
const P2=scene('aliran');{const p=P2.g;Object.assign(P2,yardDay(p));P2.v=victim(p,'tetangga-2');P2.b=character(p,190,1660,1.3,{who:'bapak-p2'});P2.dots=dots(p);
  P2.bub=bubble(p,280,740,150,'#F3E4C4');{const q=G({transform:'translate(-50,0)'},P2.bub.inn);const fig=(x,col)=>{R(x-28,728,56,86,col,16,q);CI(x,696,30,C.skin,q);};fig(266,C.teal);fig(394,C.coral);
    P2.join=LN('M 296 764 L 366 764',C.skin,13,q);
    P2.z1=LN('M 440 676 l -16 24 l 18 6 l -16 26 l 18 6 l -14 24','#FFE36A',8,q);P2.z2=LN('M 220 676 l 16 24 l -18 6 l 16 26 l -18 6 l 14 24','#FFE36A',8,q,{opacity:0});
    P2.bb=[[330,660,.45],[250,850,.36]].map(([x,y,s])=>{const g=G({opacity:0},q);BOLT(G({transform:`translate(${x},${y})`},g),s);return g;});}
  P2.warn=warnTri(p,480,760);}

/* ============ PANGGUNG 3a — cabut colokan ============ */
const P3=scene('colokan');{const p=P3.g;Object.assign(P3,yardDay(p));P3.v=victim(p,'tetangga-3');P3.dots=dots(p);
  P3.hand=bigHand(p,930,1232,-1,C.teal);gsap.set(P3.hand,{x:560});P3.ok=okSign(p,760,1130,60);}
/* ============ PANGGUNG 3b — atau matikan dari meteran ============ */
const P3m=scene('meteran');{const p=P3m.g;room(p,'#F3E4C4',1660,'#B98A64');R(-900,-900,2900,150,'#E4D0A8',0,p);
  R(170,760,160,210,C.wood,8,p);R(184,774,132,182,'#FFF8EA',4,p);R(184,774,132,46,C.coral,4,p);TX(250,808,'NOV',26,C.white,p);TX(250,916,'26',76,C.ink,p,{'font-family':DIGI});
  P3m.m=mcb(p,450,640);R(690,1290,220,20,C.wood,6,p);R(706,1310,16,350,C.wood2,4,p);R(878,1310,16,350,C.wood2,4,p);R(740,1230,60,60,C.coral,10,p);R(820,1250,50,40,C.teal,8,p);
  P3m.hand=bigHand(p,650,930,-1,C.teal);gsap.set(P3m.hand,{x:620});P3m.ok=okSign(p,740,860,60);}

/* ============ PANGGUNG 4 — dorong kabel pakai gagang sapu kayu; jangan logam/basah ============ */
const P4=scene('sapu');{const p=P4.g;Object.assign(P4,yardDay(p));P4.v=victim(p,'tetangga-4');
  P4.b=character(p,200,1660,1.3,{who:'bapak-p4'});
  P4.broom=G({},p);{const g=P4.broom;LN('M 190 1340 L 640 1436','#B98A5E',16,g);LN('M 250 1350 L 600 1425','#9C6847',3,g);PA('M 192 1314 L 126 1284 L 106 1380 L 186 1368 Z','#E6C36A',g);LN('M 136 1298 L 122 1370 M 156 1306 L 144 1372 M 176 1314 L 166 1368','#C9A040',4,g);}gsap.set(P4.broom,{x:-140,y:-30});
  P4.q=bubble(p,270,760,120,'#F3E4C4');{const q=G({transform:'translate(-60,0)'},P4.q.inn);R(290,700,80,120,'#3A4A5E',12,q);R(318,716,24,88,'#22303C',6,q);R(321,720,18,34,'#5FBF7A',5,q);LN('M 282 692 L 378 828 M 378 692 L 282 828',C.coral,12,q);}
  P4.ok=okSign(p,440,1300,56);
  P4.bad=bubble(p,280,740,150,'#F3E4C4');{const q=G({transform:'translate(-50,0)'},P4.bad.inn);const m=G({transform:'rotate(-14 330 690)'},q);R(240,678,180,24,C.metal,12,m);LN('M 256 686 L 400 686',C.white,4,m,{opacity:.7});
    R(286,762,96,74,'#7FB8D6',16,q);LN('M 302 786 L 366 786 M 302 808 L 366 808','#5AA0C4',4,q);[300,334,366].forEach(x=>CI(x,850,6,'#7FB8D6',q));
    P4.n1=noSign(q,330,690,46);P4.n2=noSign(q,334,800,46);}}

/* ============ PANGGUNG 5 — kaki kering: sandal karet / papan kayu; jangan di genangan ============ */
const P5=scene('kaki');{const p=P5.g;R(-900,-900,3400,2400,'#F3E4C4',0,p);R(-900,1500,3400,1500,'#C9C2B4',0,p);R(-900,1484,3400,20,'#B5AE9E',0,p);
  for(let i=0;i<9;i++)LN(`M ${-300+i*260} 1504 L ${-420+i*300} 1960`,'#B5AE9E',4,p);
  R(-200,1380,1900,124,'#D9C29A',0,p);
  P5.board=G({},p);R(230,1650,480,40,C.wood,6,P5.board);LN('M 250 1664 L 690 1664 M 270 1678 L 660 1678',C.wood2,3,P5.board);gsap.set(P5.board,{x:-760});
  [[390,1],[540,.9]].forEach(([x,k])=>{R(x-50,700,100,890,sh('#3A4A5E',k),40,p);EL(x+12,1612,74,30,sh(C.skin,k),p);R(x-70,1630,170,22,C.coral,11,p);LN(`M ${x-30} 1632 C ${x-10} 1580 ${x+40} 1580 ${x+62} 1632`,'#B4553A',10,p);});
  P5.ring=G({opacity:0},p);EL(470,1626,220,56,'none',P5.ring,{stroke:C.gold,'stroke-width':8,'stroke-dasharray':'22 14'});
  P5.sh=[[250,1560],[700,1540]].map(([x,y])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),.6);return g;});
  P5.ok=okSign(p,690,1440,54);
  EL(1050,1700,290,46,'#7FC6DD',p,{opacity:.9});P5.rip=G({},p);EL(1050,1700,150,22,'none',P5.rip,{stroke:C.white,'stroke-width':4,opacity:.8});
  LN('M 1500 1560 C 1300 1560 1200 1640 1110 1694',C.ink,8,p);LN('M 1116 1690 l -14 10',C.gold,9,p);
  P5.sp=G({opacity:0},p);SPARK(G({transform:'translate(1096,1690)'},P5.sp),.7);
  P5.bolt=G({opacity:0},p);BOLT(G({transform:'translate(1010,1560)'},P5.bolt),1);
  P5.no=noSign(p,1050,1640,170);}

/* ============ PANGGUNG 6 — korban lepas: telepon 119, cek napas, temani ============ */
const P6=scene('ambulans');{const p=P6.g;Object.assign(P6,yardDay(p,{off:true}));P6.v=character(p,560,1660,1.3,{who:'tetangga-6',shirt:C.coral,pants:'#5D6B78',hair:'#3A2A22',skin:C.skin2});sit(P6.v);
  P6.breath=[0,1,2].map(i=>{const g=G({opacity:0},p);CI(610+i*8,1290,10+i*3,C.white,g,{opacity:.9});return g;});
  P6.b=character(p,330,1660,1.3,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Lhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.bub=bubble(p,430,730,150,'#16243A');{const q=P6.bub.inn;TX(430,666,'AMBULANS',22,C.mint,q,{'font-family':DIGI});
    P6.numG=G({opacity:0},q);TX(430,762,'119',88,C.white,P6.numG,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(430,824,20,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(430,824,22,'#3F9A6B',q);
    PA('M 420 816 C 424 830 436 836 442 832 L 440 826 L 434 826 C 430 822 426 818 426 814 L 426 808 L 420 806 Z',C.white,q);}
  P6.heart=G({opacity:0},G({transform:'translate(0,-90)'},p));PA('M 450 1010 C 420 970 370 1000 400 1040 L 450 1090 L 500 1040 C 530 1000 480 970 450 1010 Z',C.coral,P6.heart,{stroke:C.white,'stroke-width':6});}

/* ============ PANGGUNG 7 — layar ponsel: periksa ke dokter; urutan 4 langkah; kembali ke teras (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'PERIKSA KE DOKTER',26,C.gold,scr,{'font-family':DIGI});
  P7.doc=G({},scr);R(470,690,140,140,C.white,28,P7.doc);R(522,712,36,96,C.coral,8,P7.doc);R(492,742,96,36,C.coral,8,P7.doc);
  P7.ecg=LN('M 350 900 L 440 900 L 462 860 L 490 950 L 520 830 L 548 930 L 572 900 L 730 900',C.mint,8,P7.doc);
  P7.fine=G({opacity:0},scr);CI(440,1030,58,C.gold,P7.fine);CI(420,1016,7,C.ink,P7.fine);CI(460,1016,7,C.ink,P7.fine);LN('M 414 1042 C 428 1062 452 1062 466 1042',C.ink,6,P7.fine);
  P7.hid=G({opacity:0},scr);PA('M 640 1010 C 610 970 560 1000 590 1040 L 640 1090 L 690 1040 C 720 1000 670 970 640 1010 Z',C.coral,P7.hid);LN('M 640 1000 l -12 24 l 20 8 l -12 30','#16243A',6,P7.hid);
  P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#9BD68B',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  P7.slots=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,g=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,g,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',g,{'font-family':DIGI});return g;});
  {const c=P7.cards[0],x=c.cx,y=c.cy;CI(x,y,60,C.coral,c.g);PALM(G({transform:`translate(${x},${y+4}) scale(.62)`},c.g));}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x+10,y-50,60,96,C.white,10,c.g,{stroke:'#C9B68E','stroke-width':4});R(x+28,y-22,8,26,'#3A4A5E',3,c.g);R(x+46,y-22,8,26,'#3A4A5E',3,c.g);R(x-66,y-24,44,44,'#22303C',8,c.g);R(x-22,y-14,16,6,C.metal,2,c.g);R(x-22,y+4,16,6,C.metal,2,c.g);LN(`M ${x-66} ${y-2} C ${x-90} ${y+10} ${x-84} ${y+50} ${x-60} ${y+62}`,C.ink,6,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;LN(`M ${x+70} ${y-60} C ${x+30} ${y-10} ${x+70} ${y+20} ${x+40} ${y+66}`,C.ink,7,c.g);LN(`M ${x-78} ${y+40} L ${x+36} ${y-12}`,'#B98A5E',16,c.g);LN(`M ${x-60} ${y+34} L ${x+20} ${y-3}`,'#9C6847',3,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-74,y-64,62,124,'#22303C',12,c.g);R(x-67,y-52,48,90,'#7FB8D6',6,c.g);TX(x+38,y+18,'119',44,C.coral,c.g,{'font-family':DIGI});}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('teras-akhir');{const p=P7k.g;Object.assign(P7k,yardDay(p));P7k.v=victim(p,'tetangga-k');P7k.b=character(p,120,1660,1.3,{who:'bapak'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.18,12.33,17.66,26.09,32.49,40.78,53.4];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,390,1180,1.25);
idle(P1.b,0);face(P1.b,'senang',0);face(P1.v,'kaget',0);shockOn(P1,P1.v,0,T[1]);sway(P1.tree,0,1.5,2.2);
walk(P1.b,A(0,.0),1.0,(190-120)/1.3);face(P1.b,'kaget',A(0,1.0));
cam(P1,A(0,1.2),600,1310,1.6,.8,'power2.inOut');cam(P1,A(0,3.0),390,1170,1.3,.7,'power2.inOut');
// "Refleks mau menariknya?"
rot(P1.b.Rarm,A(0,3.5),-78,.4);rot(P1.b.Rfore,A(0,3.5),-10,.4);rot(P1.b.Larm,A(0,3.6),-50,.4);rot(P1.b.torso,A(0,3.6),8,.4);
// "Jangan sentuh dulu."
pop(P1.stop,A(0,5.25),.36);['Rarm','Rfore','Larm'].forEach(k=>rot(P1.b[k],A(0,5.4),0,.25));
tl.to(P1.stop,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},A(0,5.8));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,640,1310,1.6);
idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);face(P2.v,'kaget',T[1]);shockOn(P2,P2.v,T[1],T[2]-T[1]);flowAlong(P2.dots,FLOWP,T[1],.9);
// "Kalau kamu pegang,"
cam(P2,A(1,1.9),390,1080,1.25,.7,'power2.inOut');pop(P2.bub.w,A(1,2.2),.35,'0% 100%');
tl.fromTo(P2.z1,{opacity:1},{keyframes:{opacity:[1,.2,1,.2]},duration:.4,repeat:6,ease:'none',immediateRender:false},A(1,2.2));
P2.join.setAttribute('opacity',0);tl.set(P2.join,{attr:{opacity:1}},A(1,2.6));drawOn(P2.join,A(1,2.6),.4);
// "kamu ikut kesetrum."
tl.fromTo(P2.z2,{opacity:0},{keyframes:{opacity:[1,.2,1,.2,1]},duration:.5,repeat:2,ease:'none',immediateRender:false},A(1,3.57));
P2.bb.forEach((b,i)=>pop(b,A(1,3.6)+i*.15,.25));shake(P2,A(1,3.62),10);face(P2.b,'kaget',A(1,3.6));pop(P2.warn,A(1,3.9),.3);

/* ---- P3a: cabut colokan ---- */
cut(T[2],P2,P3);setCam(P3,790,1300,1.8);face(P3.v,'kaget',T[2]);shockOn(P3,P3.v,T[2],2.35);flowAlong(P3.dots,FLOWP,T[2],.8,2);
tl.fromTo(P3.hand,{x:560},{x:0,duration:.45,ease:'power2.out',immediateRender:false},A(2,1.5));
tl.to([P3.hand,P3.plug],{x:'+=110',duration:.25,ease:'back.out(2)'},A(2,2.25));tl.to(P3.cable,{attr:{d:D1p},duration:.25,ease:'back.out(2)'},A(2,2.25));
face(P3.v,'cemas',A(2,2.4));pop(P3.ok,A(2,2.45),.3);
/* ---- P3b: meteran ---- */
slide(A(2,2.72),P3,P3m,'x',96);setCam(P3m,540,900,1.5);
tl.fromTo(P3m.m.disk,{rotation:0,svgOrigin:'540 794'},{rotation:360,svgOrigin:'540 794',duration:.55,repeat:2,ease:'none',immediateRender:false},A(2,2.8));
tl.fromTo(P3m.hand,{x:620},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(2,3.35));
knobOff(P3m.m,A(2,4.25));tl.to(P3m.hand,{y:58,duration:.2,ease:'back.out(2)'},A(2,4.25));tl.to(P3m.hand,{x:720,duration:.35,ease:'power2.in'},A(2,4.65));pop(P3m.ok,A(2,4.55),.3);

/* ---- P4: sapu kayu ---- */
cut(T[3],P3m,P4);setCam(P4,390,1150,1.25);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);face(P4.v,'kaget',T[3]);shockOn(P4,P4.v,T[3],A(3,2.6)-T[3]);
pop(P4.q.w,A(3,.1),.35,'0% 100%');hide(P4.q.w,A(3,1.6),.25);
// "Dorong kabelnya pakai benda kering,"
rot(P4.b.Rarm,A(3,1.8),-52,.3);rot(P4.b.Rfore,A(3,1.8),-20,.3);rot(P4.b.Larm,A(3,1.8),-38,.3);rot(P4.b.Lfore,A(3,1.8),-50,.3);
tl.to(P4.broom,{x:0,y:0,duration:.4,ease:'power2.out'},A(3,1.95));cam(P4,A(3,2.0),520,1300,1.5,.6,'power2.inOut');
tl.to(P4.broom,{x:70,y:80,duration:.3,ease:'power2.in'},A(3,2.5));tl.to(P4.cable,{attr:{d:D2},duration:.35,ease:'power2.in'},A(3,2.55));tl.to(P4.fray,{x:92,y:210,duration:.35,ease:'power2.in'},A(3,2.55));
rot(P4.v.Rarm,A(3,2.7),0,.3);face(P4.v,'cemas',A(3,2.7));tl.to(P4.broom,{x:-20,y:0,duration:.4,ease:'power2.out'},A(3,3.1));
// "misalnya gagang sapu kayu."
cam(P4,A(3,3.7),430,1380,1.8,.6,'power2.inOut');pop(P4.ok,A(3,4.5),.3);
// "Jangan pakai logam atau benda basah."
hide(P4.ok,A(3,5.5),.2);cam(P4,A(3,5.5),390,1080,1.25,.6,'power2.inOut');pop(P4.bad.w,A(3,5.9),.35,'0% 100%');pop(P4.n1,A(3,6.55),.3);pop(P4.n2,A(3,7.35),.3);face(P4.b,'datar',A(3,6.0));

/* ---- P5: kaki kering ---- */
cut(T[4],P4,P5);setCam(P5,500,1560,1.4);
P5.sh.forEach((s,i)=>tl.fromTo(s,{opacity:0,scale:.3,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0],scale:[.3,1.2,.6]},duration:.5,repeat:2,ease:'none',immediateRender:false},A(4,.3)+i*.2));pop(P5.ok,A(4,.9),.3);
// "sandal karet"
cam(P5,A(4,2.4),480,1620,1.75,.6,'power2.inOut');pop(P5.ring,A(4,2.86),.3);hide(P5.ring,A(4,3.55),.2);
// "atau papan kayu"
tl.to(P5.board,{x:0,duration:.4,ease:'back.out(1.4)'},A(4,3.62));hide(P5.ok,A(4,3.5),.2);
// "jangan di genangan air."
cam(P5,A(4,4.5),900,1560,1.3,.6,'power2.inOut');tl.to(P5.rip,{scaleX:1.6,opacity:.15,svgOrigin:'1050 1700',duration:.7,repeat:3,ease:'sine.out'},A(4,4.5));
tl.fromTo(P5.sp,{opacity:0},{keyframes:{opacity:[1,0,1,0,1,0]},duration:.5,repeat:2,ease:'none',immediateRender:false},A(4,4.7));pop(P5.bolt,A(4,4.85),.25);pop(P5.no,A(4,5.1),.3);

/* ---- P6: 119, cek napas, temani ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,440,1060,1.25);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);face(P6.v,'cemas',T[5]);sway(P6.v.torso,T[5],2,1.3);sway(P6.tree,T[5],1.5,2.2);
// "telepon ambulans di 119"
rot(P6.b.Larm,A(5,2.1),168,.35);rot(P6.b.Lfore,A(5,2.1),48,.35);show(P6.ph,A(5,2.2),.15);pop(P6.bub.w,A(5,2.35),.4,'0% 100%');pop(P6.numG,A(5,3.15),.3);
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:20},opacity:.9},{attr:{r:64},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,2.6)+i*.45));
// "Cek napasnya,"
hide(P6.bub.w,A(5,4.6),.25);rot(P6.b.Larm,A(5,4.6),0,.3);rot(P6.b.Lfore,A(5,4.6),0,.3);hide(P6.ph,A(5,4.6),.1);
cam(P6,A(5,4.65),580,1280,1.7,.6,'power2.inOut');P6.breath.forEach((b,i)=>tl.fromTo(b,{opacity:0,x:0,y:0},{keyframes:{opacity:[0,.9,0]},x:70,y:-50,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,4.85)+i*.2));
face(P6.v,'datar',A(5,5.2));
// "dan jangan tinggalkan dia sendirian."
cam(P6,A(5,5.85),460,1180,1.4,.6,'power2.inOut');rot(P6.b.Rarm,A(5,6.0),-58,.4);pop(P6.heart,A(5,6.5),.35);face(P6.b,'senang',A(5,6.5));
tl.to(P6.heart,{scale:1.12,transformOrigin:'50% 50%',duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},A(5,6.9));

/* ---- P7: ponsel ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
pop(P7.doc,A(6,.1),.35);drawOn(P7.ecg,A(6,.6),1.4);
// "walaupun kelihatannya baik-baik saja."
pop(P7.fine,A(6,2.8),.3);pop(P7.hid,A(6,3.9),.3);tl.to(P7.hid,{scale:1.12,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1},A(6,4.25));
// "Ingat urutannya:"
hide([P7.doc,P7.fine,P7.hid],A(6,4.9),.22);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'PERIKSA KE DOKTER';}},A(6,5.13));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.2)+i*.09,.3));
[6.36,7.46,8.46,9.78].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke teras (sama dengan awal P1)
slide(A(6,11.55),P7,P7k,'x',96);setCam(P7k,390,1180,1.25);idle(P7k.b,A(6,11.6));face(P7k.b,'senang',A(6,11.6));face(P7k.v,'kaget',A(6,11.6));shockOn(P7k,P7k.v,A(6,11.6),1.5);
tl.to({},{duration:.01},DUR-.01);
