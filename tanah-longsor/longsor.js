/* ---------- perkakas episode: tanah longsor ---------- */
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

/* ================= EPISODE: TANAH LONGSOR ================= */
const SOIL='#7A5236',SOIL2='#8E6442',CRACK='M 520 1760 C 500 1850 600 1900 680 1880 C 760 1860 800 1800 770 1750';
const SLIDE='M 640 1670 C 760 1500 860 1380 960 1180 C 1040 1100 1180 1130 1200 1300 C 1220 1480 1120 1630 1000 1690 Z';
function bang(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));PA('M 0 -70 L 68 52 L -68 52 Z',C.gold,g,{stroke:C.ink,'stroke-width':7,'stroke-linejoin':'round'});R(-7,-34,14,48,C.ink,6,g);CI(0,32,8,C.ink,g);return g;}
function slideMass(p,d=SLIDE){const g=G({},p);PA(d,SOIL,g);PA('M 700 1620 C 800 1500 880 1400 960 1240 C 900 1420 840 1540 760 1640 Z',SOIL2,g);
  [[760,1600,26],[880,1470,20],[1010,1560,30],[940,1330,18],[1090,1400,24],[840,1650,22]].forEach(([x,y,r])=>CI(x,y,r,'#9AA6A8',g,{stroke:'#6E7A7C','stroke-width':4}));return g;}

/* rumah di kaki lereng, hujan; lereng naik ke kanan */
function hillside(p,{crack=true,after=false}={}){const o={};R(-900,-900,3200,2600,'url(#skyRain)',0,p);
  [[100,420,1.2],[640,360,1.5],[1150,470,1.1],[-420,500,1.3]].forEach(([x,y,s])=>[[0,0,70],[60,-24,56],[120,0,64],[60,22,60]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,'#74839A',p)));
  PA('M -900 1520 C -500 1320 -100 1400 300 1320 C 500 1290 700 1340 900 1300 L 900 1700 L -900 1700 Z','#7FA58A',p);
  R(-900,1660,3200,1000,'#9CC47A',0,p);R(-900,1660,3200,14,'#86B064',0,p);
  PA('M 660 1662 C 800 1560 900 1300 1050 1100 C 1150 980 1300 900 1700 860 L 1700 1664 Z','#8DB86A',p);
  LN('M 660 1662 C 800 1560 900 1300 1050 1100 C 1150 980 1300 900 1700 860','#6F9C50',10,p);
  for(let i=0;i<20;i++){const x=-560+i*64,y=1700+(i*47)%160;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#6F9C50',4,p);}
  // rumah tetangga (kiri jauh) + papan titik kumpul
  R(-720,1330,250,330,'#E4D0A8',0,p);PA('M -750 1340 L -595 1220 L -440 1340 Z','#8A4230',p);R(-680,1500,80,160,C.wood2,4,p);o.nwin=R(-570,1420,70,70,'#6F84A0',6,p,{stroke:C.cream,'stroke-width':6});
  // rumah sendiri
  R(180,1180,340,480,'#F3E4C4',0,p);PA('M 140 1190 L 350 1010 L 560 1190 Z','#B4553A',p);R(230,1380,120,280,C.wood2,6,p);R(244,1394,92,266,C.wood,4,p);CI(322,1530,8,C.gold,p);
  R(390,1290,100,100,'#FFE9A8',6,p,{stroke:C.cream,'stroke-width':8});LN('M 440 1290 L 440 1390 M 390 1340 L 490 1340',C.cream,6,p);R(170,1640,360,20,'#C9B68E',4,p);
  // pohon & tiang di lereng (poros di pangkal)
  o.tree2=J(G({},p),1190,1010);R(-10,-180,20,180,C.wood2,6,o.tree2.el);CI(0,-220,72,'#5C9C6A',o.tree2.el);CI(-40,-186,48,'#6FAE78',o.tree2.el);
  o.tree=J(G({},p),930,1335);R(-14,-260,28,260,C.wood2,8,o.tree.el);CI(0,-310,100,'#5C9C6A',o.tree.el);CI(-56,-262,68,'#6FAE78',o.tree.el);CI(50,-250,60,'#4C8458',o.tree.el);
  o.wire=LN('M 750 1150 C 640 1240 520 1200 420 1120',C.ink,4,p);
  o.pole=J(G({},p),800,1562);R(-9,-430,18,430,'#5D6B78',4,o.pole.el);R(-60,-412,120,12,'#5D6B78',4,o.pole.el);[-50,50].forEach(x=>CI(x,-416,7,C.ink,o.pole.el));
  // mata air: pancuran bambu + kolam kecil
  R(640,1590,110,16,'#C9A27A',8,p,{transform:'rotate(-8 695 1598)'});o.water=LN('M 644 1606 C 632 1626 630 1644 630 1662','#7FC6DD',12,p);o.pool=EL(620,1672,74,16,'#7FC6DD',p,{stroke:'#5AABB8','stroke-width':4});
  // retakan tapal kuda di halaman
  o.crackG=G({opacity:crack?1:0},p);o.blockG=G({},o.crackG);PA(CRACK+' Z','#8FB56C',o.blockG);
  [[560,1850,-20,24],[660,1886,6,26],[760,1840,24,18]].forEach(([x,y,dx,dy])=>LN(`M ${x} ${y} l ${dx} ${dy}`,'#4A3628',6,o.blockG));o.crack=LN(CRACK,'#4A3628',10,o.crackG);
  if(after){o.tree.r=-78;o.tree.apply();o.pole.r=-82;o.pole.apply();o.wire.setAttribute('opacity',0);o.slide=slideMass(p);EL(800,1668,260,60,SOIL,p);[[640,1650,22],[930,1660,26]].forEach(([x,y,r])=>CI(x,y,r,'#9AA6A8',p,{stroke:'#6E7A7C','stroke-width':4}));o.crackG.setAttribute('opacity',0);}
  return o;}
const addRain=(sc,n=64)=>{sc.rain=rainBox(sc.g,-800,1800,-300,2400,n,'#D6E6F4');};
const tilt=(o,at)=>{rot(o.tree,at,-15,.6,'back.out(2)');};

/* ============ PANGGUNG 1 — hujan berhari-hari; retakan di halaman; dianggap biasa? jangan ============ */
const P1=scene('halaman');{const p=P1.g;Object.assign(P1,hillside(p));
  P1.b=character(p,240,1660,1.4,{who:'bapak'});
  P1.stop=G({opacity:0},G({transform:'translate(640,1010)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));
  addRain(P1);}

/* ============ PANGGUNG 2 — retakan tapal kuda = tanah bergerak; jangan didekati ============ */
const P2=scene('retakan');{const p=P2.g;Object.assign(P2,hillside(p));
  P2.hl=LN('M 498 1752 C 470 1870 596 1928 686 1904 C 786 1880 826 1806 792 1740',C.coral,7,p,{'stroke-dasharray':'20 14'});P2.hlG=P2.hl;
  P2.arrows=[[600,1790],[700,1780]].map(([x,y])=>{const g=G({opacity:0},p);LN(`M ${x} ${y} l 26 50 M ${x+26} ${y+50} l -22 -10 M ${x+26} ${y+50} l 4 -24`,C.coral,9,g);return g;});
  P2.b=character(p,300,1660,1.4,{who:'bapak-p2'});
  P2.bub=bubble(p,700,1500,110,'#F3E4C4');{const q=G({transform:'translate(280,120)'},P2.bub.inn);LN('M 380 1330 C 350 1440 490 1440 460 1330','#8E9A9C',26,q);[[372,1352],[376,1394],[420,1426],[464,1394],[468,1352]].forEach(([x,y])=>CI(x,y,4,C.ink,q));}
  P2.no=noSign(p,650,1810,150);addRain(P2);}

/* ============ PANGGUNG 3 — pohon & tiang miring; mata air keruh ============ */
const P3=scene('tanda');{const p=P3.g;Object.assign(P3,hillside(p));
  P3.arc=[[840,1000,1],[700,1180,.8]].map(([x,y,s])=>{const g=G({opacity:0},p);LN(`M ${x+90*s} ${y} C ${x+50*s} ${y-50*s} ${x} ${y-40*s} ${x-30*s} ${y+10*s} M ${x-30*s} ${y+10*s} l ${4*s} ${-30*s} M ${x-30*s} ${y+10*s} l ${28*s} ${-6*s}`,C.coral,10,g);return g;});
  P3.drops=[0,1,2].map(i=>CI(630,1640,6,'#8E6442',p,{opacity:0}));addRain(P3);}

/* ============ PANGGUNG 4 — hujan belum reda: mengungsi lebih awal, tas siaga, kabari tetangga ============ */
const P4=scene('mengungsi');{const p=P4.g;Object.assign(P4,hillside(p));
  P4.pud=[[420,1760,120],[80,1800,150],[-240,1750,110]].map(([x,y,r])=>EL(x,y,r,r*.2,'#7FC6DD',p,{opacity:0}));
  P4.knock=[0,1,2].map(i=>CI(-535,1455,30+i*26,'none',p,{stroke:C.gold,'stroke-width':6,opacity:0}));
  P4.anak=character(p,690,1660,.95,{who:'anak',shirt:C.gold,pants:'#5D6B78'});
  P4.ibu=character(p,590,1660,1.3,{who:'ibu',shirt:C.coral,long:true,skin:C.skin2});
  P4.b=character(p,460,1660,1.4,{who:'bapak-p4'});
  P4.bag=G({opacity:0},P4.b.Rhand.el);bagTSB(P4.bag,6,74,.32);
  P4.flash=R(-900,-900,3200,3200,'#FFFFFF',0,p,{opacity:0});addRain(P4,64);P4.rain2=rainBox(p,-760,1800,-300,2400,64,'#EAF3FA');}

/* ============ PANGGUNG 5 — gemuruh dari atas lereng: lari menjauh ke tempat datar ============ */
const P5=scene('gemuruh');{const p=P5.g;Object.assign(P5,hillside(p));
  P5.sign=G({},p);R(-330,1360,14,300,C.wood2,4,P5.sign);R(-420,1250,190,120,'#3F9A6B',12,P5.sign);TX(-325,1300,'TITIK',30,C.white,P5.sign,{'font-weight':800});TX(-325,1340,'KUMPUL',30,C.white,P5.sign,{'font-weight':800});
  P5.slideG=G({opacity:0},p);P5.slide=slideMass(P5.slideG);
  P5.dust=[0,1,2,3].map(i=>{const g=G({opacity:0},p);CI(700+i*70,1600-i*30,46,'#C9B9A0',g,{opacity:.8});CI(740+i*70,1620-i*30,34,'#C9B9A0',g,{opacity:.8});return g;});
  P5.peb=[0,1,2,3,4].map(i=>CI(1050,1100,10+i*2,'#9AA6A8',p,{opacity:0,stroke:'#6E7A7C','stroke-width':3}));
  P5.arcs=[0,1,2].map(i=>LN(`M ${1010-i*36} ${930-i*10} C ${980-i*36} ${980-i*6} ${984-i*36} ${1040} ${1020-i*36} ${1090+i*8}`,C.coral,9,G({opacity:0},p)).parentNode);
  P5.bang=bang(p,1090,820,1.5);
  P5.go=G({opacity:0},p);PA('M 330 760 L 170 760 L 170 720 L 90 795 L 170 870 L 170 830 L 330 830 Z','#3F9A6B',P5.go,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});
  P5.b=character(p,430,1660,1.4,{who:'bapak-p5'});
  P5.ok=okSign(p,-325,1160,64);addRain(P5);}

/* ============ PANGGUNG 6 — setelah longsor: jangan kembali; longsor susulan; lapor BPBD / 112 ============ */
const P6=scene('setelah');{const p=P6.g;Object.assign(P6,hillside(p,{after:true}));
  P6.s2G=G({opacity:0},p);P6.s2=G({},P6.s2G);PA('M 600 1668 C 660 1560 760 1500 860 1520 C 960 1540 1000 1620 980 1690 Z',SOIL2,P6.s2);[[700,1600,24],[820,1570,18],[900,1640,26]].forEach(([x,y,r])=>CI(x,y,r,'#9AA6A8',P6.s2,{stroke:'#6E7A7C','stroke-width':4}));
  P6.back=G({opacity:0},p);LN('M 110 1590 C 150 1540 200 1540 232 1580',C.coral,10,P6.back,{'stroke-dasharray':'24 16'});PA('M 250 1600 L 208 1590 L 236 1558 Z',C.coral,P6.back);
  P6.b=character(p,30,1660,1.4,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.no=noSign(p,290,1500,140);
  P6.bub=bubble(p,310,760,150,'#16243A');{const q=P6.bub.inn;P6.lab=TX(310,696,'LAPOR',22,C.mint,q,{'font-family':DIGI});
    P6.numG=G({opacity:0},q);P6.num=TX(310,790,'BPBD',76,C.white,P6.numG,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(310,850,20,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(310,850,22,'#3F9A6B',q);
    PA('M 300 842 C 304 856 316 862 322 858 L 320 852 L 314 852 C 310 848 306 844 306 840 L 306 834 L 300 832 Z',C.white,q);}
  addRain(P6,40);}

/* ============ PANGGUNG 7 — layar ponsel: Pelaga, Badung; empat tanda; lalu halaman (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'PELAGA · BADUNG',26,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,760) scale(.8)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  P7.pin=G({opacity:0},P7.mapIn);P7.pulse=[0,1].map(i=>CI(22,-22,14,'none',P7.pin,{stroke:C.coral,'stroke-width':4}));CI(22,-22,12,C.coral,P7.pin);
  // ilustrasi: bukit + dua tenda tertimbun
  P7.ill=G({},scr);PA('M 360 1080 C 480 1040 560 940 700 900 L 720 1080 Z','#5C9C6A',P7.ill);R(360,1076,360,10,'#4C8458',4,P7.ill);
  P7.tents=[[430,1076,C.gold],[520,1076,C.coral]].map(([x,y,c])=>{const g=G({opacity:0},P7.ill),i=G({},g);PA(`M ${x-40} ${y} L ${x} ${y-56} L ${x+40} ${y} Z`,c,i);PA(`M ${x-10} ${y} L ${x} ${y-30} L ${x+10} ${y} Z`,C.ink,i);return i;});
  P7.mudG=G({opacity:0},P7.ill);P7.mud=G({},P7.mudG);PA('M 380 1080 C 420 1010 520 990 600 1000 C 650 1010 660 1060 640 1080 Z',SOIL,P7.mud);[[440,1050,12],[540,1030,10],[600,1056,13]].forEach(([x,y,r])=>CI(x,y,r,'#9AA6A8',P7.mud));
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#C9A27A',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-76,y-66,152,132,'#9CC47A',10,c.g);LN(`M ${x-46} ${y-30} C ${x-60} ${y+50} ${x+60} ${y+50} ${x+46} ${y-30}`,'#4A3628',10,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;PA(`M ${x-80} ${y+66} L ${x+80} ${y+10} L ${x+80} ${y+66} Z`,'#8DB86A',c.g);const t=G({transform:`rotate(-24 ${x} ${y+40})`},c.g);R(x-8,y-40,16,80,C.wood2,5,t);CI(x,y-56,36,'#5C9C6A',t);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;PA(`M ${x} ${y-66} C ${x+50} ${y-6} ${x+56} ${y+60} ${x} ${y+62} C ${x-56} ${y+60} ${x-50} ${y-6} ${x} ${y-66} Z`,'#9C6B3C',c.g);EL(x-18,y+14,10,22,'#B98A5C',c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;PA(`M ${x-84} ${y+66} L ${x+30} ${y-50} L ${x+84} ${y+66} Z`,'#8DB86A',c.g);[0,1,2].forEach(i=>LN(`M ${x-30-i*22} ${y-56+i*4} C ${x-52-i*22} ${y-36} ${x-52-i*22} ${y-10} ${x-30-i*22} ${y+8-i*4}`,C.coral,8,c.g));}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('halaman-akhir');{const p=P7k.g;Object.assign(P7k,hillside(p,{crack:false}));P7k.b=character(p,240,1660,1.4,{who:'bapak'});addRain(P7k);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.31,13.25,18.48,25.29,33.69,43.32,54.25];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const drip=(o,at,dur)=>tl.fromTo(o.water,{attr:{'stroke-width':12}},{attr:{'stroke-width':8},duration:.4,yoyo:true,repeat:Math.ceil(dur/.4),ease:'sine.inOut',immediateRender:false},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,420,1260,1.2);P1.crackG.setAttribute('opacity',1);
idle(P1.b,0);face(P1.b,'datar',0);rainOn(P1.rain,0,T[1]+.6);drip(P1,0,T[1]);
walk(P1.b,A(0,.0),1.0,(400-240)/1.4);
// "lalu muncul retakan di halaman belakang"
gsap.set(P1.blockG,{opacity:0});drawOn(P1.crack,A(0,1.9),.9);tl.to(P1.blockG,{opacity:1,duration:.3},A(0,2.6));
cam(P1,A(0,1.75),610,1700,1.6,.8,'power2.inOut');face(P1.b,'kaget',A(0,2.5));
// "Dianggap biasa?"
cam(P1,A(0,4.3),500,1250,1.2,.7,'power2.inOut');face(P1.b,'senang',A(0,4.6));
rot(P1.b.Larm,A(0,4.6),30,.3);rot(P1.b.Lfore,A(0,4.6),-110,.3);rot(P1.b.Rarm,A(0,4.6),-30,.3);rot(P1.b.Rfore,A(0,4.6),110,.3);
// "Jangan."
pop(P1.stop,A(0,5.98),.36);face(P1.b,'kaget',A(0,6.0));['Larm','Lfore','Rarm','Rfore'].forEach(k=>rot(P1.b[k],A(0,6.1),0,.25));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,630,1720,1.6);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);rainOn(P2.rain,T[1]-.3,T[2]-T[1]+.6);
drawOn(P2.hl,A(1,.3),1.3);pop(P2.bub.w,A(1,1.55),.35,'0% 100%');
// "tanda tanah mulai bergerak"
hide(P2.bub.w,A(1,2.45),.2);tl.to(P2.blockG,{x:12,y:18,duration:.9,ease:'power1.inOut'},A(1,2.6));tl.to(P2.crack,{attr:{'stroke-width':22},duration:.9},A(1,2.6));
P2.arrows.forEach((a,i)=>pop(a,A(1,2.8)+i*.2,.3));shake(P2,A(1,2.9),8);shake(P2,A(1,3.4),6);
// "Jangan didekati."
hide(P2.hl,A(1,4.2),.2);cam(P2,A(1,4.2),480,1470,1.1,.6,'power2.inOut');pop(P2.no,A(1,4.4),.3);face(P2.b,'kaget',A(1,4.4));walk(P2.b,A(1,4.6),.78,-70/1.4);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,860,1260,1.15);rainOn(P3.rain,T[2],T[3]-T[2]+.3);drip(P3,T[2],3.4);
// "pohon dan tiang listrik mendadak miring"
rot(P3.tree,A(2,1.3),-15,.6,'back.out(2)');rot(P3.tree2,A(2,1.45),-10,.6,'back.out(2)');pop(P3.arc[0],A(2,1.4),.3);
rot(P3.pole,A(2,2.0),-11,.6,'back.out(2)');tl.to(P3.wire,{attr:{d:'M 672 1158 C 600 1260 520 1220 420 1120'},duration:.6},A(2,2.0));pop(P3.arc[1],A(2,2.1),.3);
// "dan mata air berubah keruh"
hide(P3.arc,A(2,3.1),.2);cam(P3,A(2,3.1),650,1620,2.0,.6,'power2.inOut');
tl.to(P3.water,{attr:{stroke:'#8E6442'},duration:.6},A(2,3.8));tl.to(P3.pool,{attr:{fill:'#9C6B3C',stroke:'#7A5236'},duration:.8},A(2,3.9));
P3.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cy:1640,opacity:1}},{attr:{cy:1668,opacity:0},duration:.35,repeat:3,ease:'power1.in',immediateRender:false},A(2,3.8)+i*.12));

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,500,1260,1.2);[P4.b,P4.ibu,P4.anak].forEach(c=>{idle(c,T[3]);face(c,'cemas',T[3]);});
rainOn(P4.rain,T[3],T[4]-T[3]+.3);tl.fromTo(P4.rain2.mv,{y:0},{y:P4.rain2.H,duration:.33,repeat:Math.ceil((T[4]-T[3])/.33),ease:'none',immediateRender:false},T[3]);
tl.to(P4.flash,{keyframes:{attr:[{opacity:.7},{opacity:0},{opacity:.5},{opacity:0}]},duration:.4,ease:'none'},A(3,.25));
P4.pud.forEach((e,i)=>tl.to(e,{attr:{opacity:.7},duration:.8},A(3,.5)+i*.3));
// "ajak keluarga mengungsi lebih awal"
rot(P4.b.Larm,A(3,2.1),120,.3);rot(P4.b.Larm,A(3,2.55),0,.3);
[[P4.b,0],[P4.ibu,.12],[P4.anak,.22]].forEach(([c,d])=>walk(c,A(3,2.7)+d,3.5,-640/c.scale));cam(P4,A(3,2.7),-170,1260,1.2,3.6,'sine.inOut');
// "Bawa tas siaga"
pop(P4.bag,A(3,4.46),.3);
// "kabari tetangga"
P4.knock.forEach((c,i)=>tl.fromTo(c,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.6,repeat:1,ease:'none',immediateRender:false},A(3,5.4)+i*.1));tl.set(P4.nwin,{attr:{fill:'#FFE9A8'}},A(3,5.75));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,760,1160,1.05);idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);rainOn(P5.rain,T[4],T[5]-T[4]+.3);
[.2,.8,1.4,2.0].forEach(s=>shake(P5,A(4,s),9));P5.arcs.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.7,repeat:2,ease:'none',immediateRender:false},A(4,.3)+i*.15));
P5.peb.forEach((c,i)=>{tl.set(c,{opacity:1},A(4,.6)+i*.3);tl.to(c,{keyframes:{attr:[{cx:900,cy:1310},{cx:780+i*14,cy:1560},{cx:690-i*30,cy:1650}]},duration:1.1,ease:'power1.in'},A(4,.6)+i*.3);});
// "Itu tanda paling gawat."
pop(P5.bang,A(4,2.75),.35);face(P5.b,'kaget',A(4,2.75));tl.to(P5.bang,{scale:1.12,transformOrigin:'50% 50%',duration:.22,yoyo:true,repeat:3},A(4,3.15));
// "Langsung lari menjauh dari lereng"
hide(P5.bang,A(4,4.4),.2);cam(P5,A(4,4.4),470,1250,1.1,.5,'power2.inOut');pop(P5.go,A(4,4.55),.3,'100% 50%');
walk(P5.b,A(4,4.7),1.56,-440/1.4);cam(P5,A(4,5.0),200,1250,1.1,1.4,'sine.inOut');
tl.set(P5.slideG,{opacity:1},A(4,5.0));tl.fromTo(P5.slide,{x:330,y:-430},{x:0,y:0,duration:1.4,ease:'power2.in',immediateRender:false},A(4,5.0));
rot(P5.tree,A(4,5.7),-78,.6,'power2.in');rot(P5.pole,A(4,6.0),-82,.5,'power2.in');tl.set(P5.wire,{opacity:0},A(4,6.0));
shake(P5,A(4,6.35),16);P5.dust.forEach((d,i)=>tl.fromTo(d,{opacity:0,y:0,scale:.6,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,.9,0]},y:-120,scale:1.6,duration:1.3,ease:'sine.out',immediateRender:false},A(4,6.3)+i*.1));
// "ke tempat yang lebih datar"
hide(P5.go,A(4,6.3),.2);walk(P5.b,A(4,6.4),.78,-100/1.4);cam(P5,A(4,6.4),-190,1220,1.2,1.1,'sine.inOut');pop(P5.ok,A(4,7.4),.3);face(P5.b,'datar',A(4,7.6));

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,330,1230,1.1);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);rainOn(P6.rain,T[5]-.3,T[6]-T[5]+.6);
// "jangan buru-buru kembali"
pop(P6.back,A(5,1.38),.3);pop(P6.no,A(5,1.9),.3);
// "Longsor susulan bisa datang lagi"
hide([P6.back,P6.no],A(5,3.0),.25);cam(P6,A(5,3.1),640,1230,1.1,.6,'power2.inOut');
tl.set(P6.s2G,{opacity:1},A(5,3.5));tl.fromTo(P6.s2,{x:300,y:-420},{x:0,y:0,duration:1.0,ease:'power2.in',immediateRender:false},A(5,3.5));shake(P6,A(5,4.5),14);face(P6.b,'kaget',A(5,4.5));
// "Laporkan ke BPBD, atau telepon 112"
cam(P6,A(5,5.3),230,1050,1.3,.7,'power2.inOut');rot(P6.b.Rarm,A(5,5.5),-168,.35);rot(P6.b.Rfore,A(5,5.5),-48,.35);show(P6.ph,A(5,5.6),.15);
pop(P6.bub.w,A(5,5.75),.4,'0% 100%');pop(P6.numG,A(5,6.3),.3);
{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){const b=o.v>.5;P6.num.textContent=b?'112':'BPBD';P6.lab.textContent=b?'MEMANGGIL':'LAPOR';}},A(5,8.0));}
tl.fromTo(P6.numG,{scale:.6},{scale:1,transformOrigin:'50% 50%',duration:.3,ease:'back.out(3)',immediateRender:false},A(5,8.04));
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:20},opacity:.9},{attr:{r:64},opacity:0,duration:.9,repeat:2,ease:'sine.out',immediateRender:false},A(5,6.4)+i*.45));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "longsor menimbun dua pengunjung perkemahan di Pelaga, Badung"
P7.tents.forEach((t,i)=>{tl.set(t.parentNode,{opacity:1},A(6,.5)+i*.25);pop(t,A(6,.5)+i*.25,.3,'50% 100%');});
tl.set(P7.mudG,{opacity:1},A(6,1.6));tl.fromTo(P7.mud,{x:110,y:-80},{x:0,y:0,duration:.9,ease:'power2.in',immediateRender:false},A(6,1.6));
tl.fromTo(P7.pin,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},A(6,3.5));
P7.pulse.forEach((c,i)=>tl.fromTo(c,{attr:{r:14},opacity:.9},{attr:{r:60},opacity:0,duration:1,repeat:1,ease:'sine.out',immediateRender:false},A(6,3.7)+i*.5));
// "Ingat tandanya"
hide([P7.map,P7.ill],A(6,5.05),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT TANDANYA':'PELAGA · BADUNG';}},A(6,5.31));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.4)+i*.09,.3));
[6.46,7.40,8.36,9.21].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke halaman (sama dengan awal P1)
slide(A(6,9.95),P7,P7k,'x',96);setCam(P7k,420,1260,1.2);idle(P7k.b,A(6,9.95));face(P7k.b,'datar',A(6,9.95));rainOn(P7k.rain,A(6,9.9),1.5);
tl.to({},{duration:.01},DUR-.01);
