/* ---------- perkakas episode: digigit anjing ---------- */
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

/* ================= EPISODE: DIGIGIT ANJING ================= */
const FUR='#B9814F',FUR2='#8E5E36',RED='#C8402F';
function dog(p,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),b=G({},o),r={o,b};
  r.tail=J(G({},b),84,-96);R(-7,-70,14,74,FUR2,7,r.tail.el);r.tail.r=40;r.tail.apply();
  [[-58,FUR2],[52,FUR2],[-40,FUR],[70,FUR]].forEach(([lx,c])=>R(lx-11,-50,22,52,c,9,b));
  EL(8,-78,92,44,FUR,b);EL(30,-84,40,26,FUR2,b,{opacity:.5});
  r.head=J(G({},b),-88,-116);const h=r.head.el;PA('M 14 -34 L 40 -66 L 44 -22 Z',FUR2,h);CI(0,0,42,FUR,h);EL(-38,10,28,19,'#D9A877',h);CI(-60,4,8,C.ink,h);CI(-10,-10,6,C.ink,h);
  r.jaw=G({},h);PA('M -60 20 L -22 20 L -30 34 Z',C.white,r.jaw);LN('M -62 22 L -20 22',C.ink,4,r.jaw);return r;}
const wag=(d,at,dur)=>tl.fromTo(d.tail,{r:20},{r:60,duration:.18,yoyo:true,repeat:Math.ceil(dur/.18),ease:'sine.inOut',onUpdate:d.tail.apply,immediateRender:false},at);
const dots=(g,cx,cy,sc=1)=>{EL(cx,cy,62*sc,40*sc,C.coral,g,{opacity:.35});[-30,-10,10,30].forEach(dx=>{CI(cx+dx*sc,cy-13*sc,7*sc,RED,g);CI(cx+dx*sc,cy+13*sc,7*sc,RED,g);});};
function cloud(p,x,y,s,c=C.white){[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,c,p,{opacity:.85}));}

/* jalan kampung sore hari */
function street(p){const o={};R(-900,-900,3200,2600,'url(#skyDawn)',0,p);o.sun=CI(880,720,74,'#FFD877',p);cloud(p,180,520,1.1,'#FFF3DC');cloud(p,700,420,.9,'#FFF3DC');
  [[-200,1120,300,260],[160,1160,260,220],[900,1100,320,280]].forEach(([x,y,w,h])=>{R(x,y,w,h,'#E0B48F',0,p);PA(`M ${x-20} ${y} L ${x+w/2} ${y-100} L ${x+w+20} ${y} Z`,'#C8805C',p);});
  o.tree=J(G({},p),1130,1380);R(-14,-300,28,300,C.wood2,8,o.tree.el);CI(0,-350,110,'#5C9C6A',o.tree.el);CI(-60,-300,72,'#6FAE78',o.tree.el);
  R(-900,1360,3200,300,'#EAD7B4',0,p);R(-900,1340,3200,30,'#D9C29A',6,p);for(let i=0;i<14;i++)R(-860+i*230,1370,10,290,'#D9C29A',0,p);
  R(640,1300,16,360,'#5D6B78',4,p);R(600,1290,96,22,'#5D6B78',8,p);CI(648,1320,16,'#FFE9A8',p);
  [[-120,1640,70],[820,1640,60],[1180,1640,76]].forEach(([x,y,r])=>{CI(x,y,r,'#6FAE78',p);CI(x+50,y+10,r*.7,'#5C9C6A',p);});
  R(-900,1660,3200,130,'#CFC4AC',0,p);R(-900,1660,3200,12,'#B9AE92',0,p);R(-900,1790,3200,900,'#6E7780',0,p);for(let i=0;i<10;i++)R(-800+i*320,1900,170,16,'#E8E2D0',4,p);
  return o;}
/* close-up kaki di bawah keran */
function legScene(p){const o={};R(-900,-900,3200,2600,'#DCEBEA',0,p);for(let i=0;i<16;i++)LN(`M ${-300+i*130} -900 L ${-300+i*130} 1660`,'#C5DAD9',4,p);for(let i=0;i<12;i++)LN(`M -900 ${220+i*130} L 2300 ${220+i*130}`,'#C5DAD9',4,p);
  R(-900,1660,3200,900,'#B4C4C3',0,p);R(-900,1660,3200,14,'#9DB0AF',0,p);EL(560,1712,96,18,'#8E9A9C',p);EL(560,1712,70,10,'#5D6B78',p);
  R(440,620,240,340,'#3A4A5E',46,p);R(430,900,260,70,'#4A5C74',30,p);R(470,940,180,640,C.skin,84,p);PA('M 470 1500 L 650 1500 C 664 1566 770 1584 782 1640 L 782 1660 L 470 1660 Z',C.skin,p);R(470,1640,312,22,sh(C.skin,.86),10,p);
  o.bite=G({},p);dots(o.bite,560,1190,1.25);
  R(606,872,520,38,C.metal,16,p);R(606,872,46,116,C.metal,16,p);R(600,976,58,20,'#8E9A9C',8,p);CI(980,846,30,C.coral,p);R(972,846,16,46,'#8E9A9C',6,p);
  return o;}

/* ============ P1 — jalan sore, digigit anjing; luka kecil dibiarkan? jangan ============ */
const P1=scene('jalan');{const p=P1.g;Object.assign(P1,street(p));
  P1.d=dog(p,1250,1660,1);P1.b=character(p,200,1660,1.4,{who:'bapak'});
  P1.chomp=G({opacity:0},p);SPARK(G({transform:'translate(478,1560)'},P1.chomp),1.2);
  P1.mark=G({opacity:0},p);dots(P1.mark,462,1568,.42);
  P1.stop=G({opacity:0},G({transform:'translate(690,1000)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ P2 — cuci luka: sabun + air mengalir 15 menit; jangan disikat ============ */
const P2=scene('cuci');{const p=P2.g;Object.assign(P2,legScene(p));
  P2.water=LN('M 629 996 L 629 1150 C 629 1180 600 1180 590 1200','#7FC6DD',26,p);P2.run=LN('M 590 1210 C 570 1320 590 1440 580 1640','#BFE3EE',20,p,{opacity:0});
  P2.pud=EL(590,1668,170,20,'#BFE3EE',p,{opacity:0});
  P2.foam=[[500,1150,22],[540,1230,26],[600,1240,22],[620,1160,18],[560,1120,20],[510,1210,18]].map(([x,y,r])=>CI(x,y,r,C.white,p,{opacity:0,stroke:'#DCEBEA','stroke-width':3}));
  P2.soap=G({},p);bigHand(P2.soap,400,1190,1,C.teal);R(446,1160,96,60,'#F4B6C2',18,P2.soap);gsap.set(P2.soap,{x:-640});
  P2.brush=G({},p);bigHand(P2.brush,360,1190,1,C.teal);R(400,1166,150,34,C.wood,12,P2.brush);for(let i=0;i<8;i++)R(430+i*14,1198,8,26,'#5D6B78',3,P2.brush);gsap.set(P2.brush,{x:-640});
  P2.no=noSign(p,470,1190,130);
  P2.tm=G({opacity:0},p);CI(370,830,96,C.white,P2.tm,{stroke:C.ink,'stroke-width':8});R(358,716,24,26,C.ink,6,P2.tm);P2.tmN=TX(370,850,'00',78,C.coral,P2.tm,{'font-family':DIGI});TX(370,892,'MENIT',22,C.ink,P2.tm,{'font-family':DIGI});}

/* ============ P3 — antiseptik: povidon iodin / alkohol 70% ============ */
const P3=scene('antiseptik');{const p=P3.g;Object.assign(P3,legScene(p));
  P3.stain=G({opacity:0},p);P3.stainIn=G({},G({transform:'translate(560,1190)'},P3.stain));EL(0,0,92,60,'#9C5A2A',P3.stainIn,{opacity:.75});
  P3.btl=G({opacity:0},p);P3.btlIn=G({},G({transform:'translate(780,1010)'},P3.btl));{const g=G({transform:'rotate(-118)'},P3.btlIn);R(-44,-120,88,190,'#6B3A1E',18,g);R(-22,-160,44,46,'#3A2A22',8,g);R(-38,-70,76,90,C.cream,6,g);TX(0,-34,'POVIDON',15,C.ink,g,{'font-weight':800});TX(0,-12,'IODIN',15,C.ink,g,{'font-weight':800});}
  P3.drops=[0,1,2].map(i=>CI(650,1090,9,'#9C5A2A',p,{opacity:0}));
  P3.alk=G({opacity:0},p);R(770,1440,120,220,'#BFE3EE',18,P3.alk);R(796,1396,68,52,'#5AABB8',10,P3.alk);R(782,1500,96,110,C.white,6,P3.alk);TX(830,1540,'ALKOHOL',16,C.ink,P3.alk,{'font-weight':800});TX(830,1588,'70%',34,C.coral,P3.alk,{'font-family':DIGI});
  P3.ok=okSign(p,400,1100,56);}

/* ============ P4 — segera ke puskesmas; dokter menentukan vaksin; jangan tunggu gejala ============ */
const P4=scene('puskesmas');{const p=P4.g;R(-900,-900,3200,2600,'url(#skyDay)',0,p);cloud(p,60,520,1.1);cloud(p,880,460,1);R(-900,1660,3200,1000,'#9CC47A',0,p);R(-900,1660,3200,130,'#CFC4AC',0,p);
  R(180,760,800,900,C.white,0,p);PA('M 140 770 L 580 600 L 1020 770 Z','#3F9A6B',p);R(180,1620,800,40,'#DCEBEA',0,p);
  R(360,800,440,96,'#3F9A6B',14,p);TX(580,868,'PUSKESMAS',56,C.white,p,{'font-weight':800});
  CI(580,700,44,C.white,p);R(568,670,24,60,'#3F9A6B',4,p);R(550,688,60,24,'#3F9A6B',4,p);
  R(540,1250,200,410,'#3A4A5E',8,p);R(552,1262,176,398,'#BFE3EE',4,p);LN('M 640 1262 L 640 1660',C.white,6,p);
  [[230,1220],[820,1220]].forEach(([x,y])=>{R(x,y,120,140,'#BFE3EE',8,p,{stroke:'#DCEBEA','stroke-width':8});LN(`M ${x+60} ${y} L ${x+60} ${y+140}`,'#DCEBEA',6,p);});
  R(220,1560,160,16,C.wood,6,p);R(232,1576,12,84,C.wood2,3,p);R(356,1576,12,84,C.wood2,3,p);
  P4.dg=G({opacity:0},p);P4.dok=character(P4.dg,700,1660,1.3,{who:'dokter',shirt:C.white,pants:'#5D6B78',long:true,skin:C.skin2});R(-10,-120,20,34,C.coral,4,P4.dok.torso.el);
  P4.b=character(p,-80,1660,1.4,{who:'bapak-p4'});
  P4.bub=bubble(p,900,1060,120,'#F3E4C4');{const q=G({transform:'translate(40,-10)'},P4.bub.inn);const s=G({transform:'rotate(-35 840 1060)'},q);R(790,1046,110,28,'#EAF8FC',6,s,{stroke:C.ink,'stroke-width':4});R(900,1054,34,12,C.metal,4,s);R(766,1040,24,40,C.ink,4,s);R(742,1054,26,12,C.ink,4,s);P4.liq=R(794,1050,70,20,'#7FC6DD',4,s);
    R(880,1090,60,84,'#BFE3EE',10,q,{stroke:C.ink,'stroke-width':4});R(890,1074,40,20,C.coral,4,q);TX(910,1146,'VAR',20,C.ink,q,{'font-weight':800});}
  P4.clk=G({opacity:0},p);CI(230,1040,74,C.white,P4.clk,{stroke:C.ink,'stroke-width':8});P4.hand=G({},P4.clk);R(226,986,8,58,C.ink,4,P4.hand);R(226,1036,40,8,C.coral,4,P4.clk);CI(230,1040,8,C.ink,P4.clk);
  P4.no=noSign(p,230,1040,100);}

/* ============ P5 — anjing jangan dibunuh; lapor petugas; dikandangkan, diamati 14 hari ============ */
const P5=scene('anjing');{const p=P5.g;Object.assign(P5,street(p));
  P5.d=dog(p,640,1660,1);
  P5.cage=G({opacity:0},p);P5.cageIn=G({},P5.cage);R(486,1430,300,14,C.ink,6,P5.cageIn);R(486,1652,300,12,C.ink,6,P5.cageIn);for(let i=0;i<9;i++)R(488+i*36,1436,8,224,'#3A4A5E',3,P5.cageIn);R(616,1408,40,26,C.ink,8,P5.cageIn);
  P5.pg=G({},p);P5.pet=character(P5.pg,1250,1660,1.35,{who:'petugas',shirt:'#C9A27A',pants:'#5A4A3A'});{const h=P5.pet.head.el;PA('M -80 -118 C -80 -196 80 -196 80 -118 Z','#5A4A3A',h);R(-92,-126,150,16,'#4A3A2C',8,h);}
  P5.b=character(p,300,1660,1.4,{who:'bapak-p5'});P5.stick=G({opacity:0},P5.b.Rhand.el);R(-7,-170,14,200,C.wood,6,P5.stick);
  P5.no=noSign(p,560,1090,120);
  P5.cal=G({opacity:0},p);R(560,1130,170,190,C.cream,12,P5.cal,{stroke:C.ink,'stroke-width':5});R(560,1130,170,50,C.coral,12,P5.cal);TX(645,1166,'HARI KE',22,C.white,P5.cal,{'font-weight':800});P5.calN=TX(645,1290,'1',96,C.ink,P5.cal,{'font-family':DIGI});}

/* ============ P6 — jadwal vaksin sampai suntikan terakhir ============ */
const P6=scene('jadwal');{const p=P6.g;R(-900,-900,3200,2600,'#DFF0EA',0,p);R(-900,1500,3200,1200,'#B9D6CC',0,p);R(-900,1490,3200,16,'#9DC2B6',0,p);
  R(120,1400,860,26,C.wood,8,p);R(160,1426,24,300,C.wood2,4,p);R(916,1426,24,300,C.wood2,4,p);
  R(330,860,500,460,C.cream,16,p,{stroke:'#C9B68E','stroke-width':6});R(330,860,500,84,C.coral,16,p);TX(580,918,'JADWAL VAKSIN',38,C.white,p,{'font-weight':800});
  P6.box=[0,1,2,3].map(i=>{const x=400+i*120;R(x-44,1010,88,88,C.white,10,p,{stroke:C.ink,'stroke-width':5});TX(x,1140,String(i+1),30,C.ink,p,{'font-family':DIGI});const g=G({opacity:0},p);LN(`M ${x-26} 1054 L ${x-6} 1076 L ${x+28} 1030`,'#3F9A6B',13,g);return g;});
  for(let k=0;k<3;k++)R(380,1190+k*34,400-k*70,12,'#C9D4D8',5,p);
  P6.syr=G({},p);{const s=G({transform:'rotate(-20 760 1360)'},P6.syr);R(700,1344,150,34,'#EAF8FC',6,s,{stroke:C.ink,'stroke-width':4});R(850,1354,50,14,C.metal,4,s);R(672,1336,28,50,C.ink,4,s);R(640,1354,34,14,C.ink,4,s);R(706,1350,90,22,'#7FC6DD',4,s);}
  R(250,1320,70,84,'#BFE3EE',10,p,{stroke:C.ink,'stroke-width':4});R(262,1302,46,22,C.coral,4,p);TX(285,1376,'VAR',20,C.ink,p,{'font-weight':800});
  P6.ok=okSign(p,850,870,54);
  P6.bub=bubble(p,400,700,130,'#F3E4C4');{const q=G({transform:'translate(-6,-312) scale(1.4)'},P6.bub.inn);R(206,668,168,104,C.cream,8,q,{stroke:'#C9B68E','stroke-width':4});R(206,668,168,24,C.coral,6,q);[0,1,2,3].forEach(i=>{R(218+i*38,708,30,30,C.white,5,q,{stroke:C.ink,'stroke-width':3});if(i<2)LN(`M ${224+i*38} 724 L ${232+i*38} 732 L ${244+i*38} 714`,'#3F9A6B',6,q);});}
  P6.no=noSign(p,400,700,110);}

/* ============ P7 — layar ponsel: Bali Jan–Agu 2026; urutan; lalu jalan (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'BALI · JAN–AGU 2026',24,C.gold,scr,{'font-family':DIGI});
  P7.info=G({},scr);P7.mapIn=G({transform:'translate(540,750) scale(.78)'},P7.info);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  P7.pins=[[-120,-30],[-40,-40],[40,-20],[120,-30],[30,60],[90,10],[-70,0]].map(([x,y])=>CI(x,y,9,C.coral,P7.mapIn,{opacity:0}));
  P7.cntG=G({opacity:0},P7.info);P7.cnt=TX(540,950,'0',104,C.white,P7.cntG,{'font-family':DIGI});
  P7.lab=G({opacity:0},P7.info);TX(540,994,'KASUS GIGITAN',26,C.mint,P7.lab,{'font-family':DIGI});
  P7.dead=G({opacity:0},P7.info);R(400,1024,280,70,C.coral,14,P7.dead);TX(540,1072,'7 MENINGGAL',32,C.white,P7.dead,{'font-family':DIGI});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.blue,'#C9A27A','#9BD68B',C.gold][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-70,y-62,90,18,C.metal,8,c.g);R(x+4,y-62,18,44,C.metal,8,c.g);LN(`M ${x+13} ${y-14} L ${x+13} ${y+50}`,'#7FC6DD',14,c.g);TX(x-34,y+44,'15',54,C.coral,c.g,{'font-family':DIGI});TX(x+52,y+66,"'",40,C.coral,c.g,{'font-family':DIGI});}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x-30,y-30,60,96,'#6B3A1E',12,c.g);R(x-14,y-58,28,30,'#3A2A22',6,c.g);R(x-24,y,48,40,C.cream,4,c.g);CI(x+54,y+40,10,'#9C5A2A',c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-64,y-30,128,96,C.white,8,c.g,{stroke:'#3F9A6B','stroke-width':5});PA(`M ${x-76} ${y-26} L ${x} ${y-70} L ${x+76} ${y-26} Z`,'#3F9A6B',c.g);R(x-9,y-8,18,52,'#3F9A6B',3,c.g);R(x-26,y+9,52,18,'#3F9A6B',3,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;dog(c.g,x+6,y+62,.52);for(let i=0;i<6;i++)R(x-74+i*29,y-56,6,122,'#3A4A5E',2,c.g);R(x-78,y-60,156,8,C.ink,4,c.g);R(x-78,y+62,156,8,C.ink,4,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('jalan-akhir');{const p=P7k.g;Object.assign(P7k,street(p));P7k.d=dog(p,1250,1660,1);P7k.b=character(p,200,1660,1.4,{who:'bapak'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.82,15.12,20.70,30.76,37.87,44.72,59.68];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const run=(d,at,dur,dx)=>{tl.to(d.b,{x:'+='+dx,duration:dur,ease:'power1.inOut'},at);tl.fromTo(d.b,{y:0},{y:-14,duration:.12,yoyo:true,repeat:Math.max(1,Math.round(dur/.12/2)*2-1),ease:'sine.inOut',immediateRender:false},at);};

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,430,1260,1.2);idle(P1.b,0);face(P1.b,'senang',0);sway(P1.tree,0,1.2,2.2);
walk(P1.b,A(0,.0),1.17,(420-200)/1.4);
// "tiba-tiba digigit anjing"
run(P1.d,A(0,1.2),.9,-650);tl.to(P1.d.jaw,{rotation:-28,svgOrigin:'-22 20',duration:.1,yoyo:true,repeat:3},A(0,2.05));
tl.fromTo(P1.chomp,{opacity:0,scale:.3,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,1,0],scale:[.3,1.3,1,.8]},duration:.5,ease:'none',immediateRender:false},A(0,2.15));
shake(P1,A(0,2.15),14);face(P1.b,'kaget',A(0,2.15));tl.to(P1.b.root,{keyframes:{y:[0,-34,0]},duration:.35,ease:'sine.inOut',onUpdate:P1.b.root.apply},A(0,2.2));
run(P1.d,A(0,2.6),.6,190);wag(P1.d,A(0,3.2),4.6);
// "Lukanya kecil"
show(P1.mark,A(0,2.5),.2);cam(P1,A(0,3.3),480,1540,2.1,.7,'power2.inOut');face(P1.b,'cemas',A(0,3.5));
// "jadi dibiarkan saja?"
cam(P1,A(0,4.6),480,1260,1.2,.7,'power2.inOut');face(P1.b,'senang',A(0,4.8));
rot(P1.b.Larm,A(0,4.8),30,.3);rot(P1.b.Lfore,A(0,4.8),-110,.3);rot(P1.b.Rarm,A(0,4.8),-30,.3);rot(P1.b.Rfore,A(0,4.8),110,.3);
// "Jangan."
pop(P1.stop,A(0,6.48),.36);face(P1.b,'kaget',A(0,6.5));['Larm','Lfore','Rarm','Rfore'].forEach(k=>rot(P1.b[k],A(0,6.6),0,.25));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,600,1150,1.25);
drawOn(P2.water,A(1,.15),.3);tl.to(P2.run,{attr:{opacity:.85},duration:.3},A(1,.45));tl.to(P2.pud,{attr:{opacity:.8},duration:.6},A(1,.6));
tl.fromTo(P2.run,{attr:{'stroke-width':20}},{attr:{'stroke-width':14},duration:.3,yoyo:true,repeat:22,ease:'sine.inOut',immediateRender:false},A(1,.5));
tl.fromTo(P2.soap,{x:-640},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(1,1.0));
tl.to(P2.soap,{keyframes:{x:[0,40,0,40,0,40,0],y:[0,-30,20,-30,20,-30,0]},duration:1.6,ease:'sine.inOut'},A(1,1.4));
P2.foam.forEach((f,i)=>tl.to(f,{attr:{opacity:.95},duration:.2},A(1,1.5)+i*.22));
tl.to(P2.soap,{x:-640,duration:.35,ease:'power2.in'},A(1,3.05));
// "selama lima belas menit"
pop(P2.tm,A(1,2.9),.3);count(P2.tmN,A(1,3.05),0,15,1.0,v=>String(Math.round(v)).padStart(2,'0'),'none');tl.to(P2.tm,{scale:1.1,transformOrigin:'50% 50%',duration:.15,yoyo:true,repeat:1},A(1,4.05));
// "Jangan disikat"
tl.fromTo(P2.brush,{x:-640},{x:0,duration:.35,ease:'power2.out',immediateRender:false},A(1,4.45));pop(P2.no,A(1,4.85),.3);
tl.to(P2.brush,{x:-640,duration:.35,ease:'power2.in'},A(1,6.2));hide(P2.no,A(1,6.2),.2);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,600,1150,1.25);
// "beri antiseptik seperti povidon iodin"
tl.set(P3.btl,{opacity:1},A(2,1.1));tl.fromTo(P3.btlIn,{x:420,y:-200},{x:0,y:0,duration:.45,ease:'power2.out',immediateRender:false},A(2,1.1));
P3.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cx:650,cy:1090,opacity:1}},{attr:{cx:590,cy:1180,opacity:0},duration:.35,repeat:2,ease:'power1.in',immediateRender:false},A(2,1.7)+i*.14));
tl.set(P3.stain,{opacity:1},A(2,1.95));tl.fromTo(P3.stainIn,{scale:.1},{scale:1,duration:.9,ease:'power1.out',immediateRender:false},A(2,1.95));
tl.to(P3.btlIn,{x:300,y:-120,duration:.4,ease:'power2.in'},A(2,3.2));
// "atau alkohol tujuh puluh persen"
pop(P3.alk,A(2,3.6),.35,'50% 100%');pop(P3.ok,A(2,4.6),.3);

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,360,1240,1.1);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);idle(P4.dok,T[3]);
walk(P4.b,A(3,.0),2.73,(400+80)/1.4);cam(P4,A(3,.2),640,1200,1.1,2.4,'sine.inOut');
// "Dokter yang menentukan … vaksin anti rabies"
show(P4.dg,A(3,3.3),.3);rot(P4.dok.Larm,A(3,3.7),70,.3);rot(P4.dok.Larm,A(3,4.3),0,.3);face(P4.b,'datar',A(3,3.6));
cam(P4,A(3,3.5),670,1190,1.15,.6,'power2.inOut');pop(P4.bub.w,A(3,4.9),.4,'0% 100%');tl.fromTo(P4.liq,{attr:{width:70}},{attr:{width:20},duration:.8,ease:'power1.inOut',immediateRender:false},A(3,5.6));
// "Jangan tunggu sampai muncul gejala"
hide(P4.bub.w,A(3,7.2),.25);cam(P4,A(3,7.3),520,1180,1.15,.6,'power2.inOut');pop(P4.clk,A(3,7.45),.3);
tl.fromTo(P4.hand,{rotation:0,svgOrigin:'230 1040'},{rotation:720,svgOrigin:'230 1040',duration:1.8,ease:'none',immediateRender:false},A(3,7.6));pop(P4.no,A(3,8.3),.3);face(P4.b,'kaget',A(3,8.3));

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,500,1240,1.15);idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);idle(P5.pet,T[4]);wag(P5.d,T[4],7);sway(P5.tree,T[4],1.2,2.2);
// "Anjingnya jangan dibunuh"
show(P5.stick,T[4]+.05,.15);rot(P5.b.Rarm,T[4]+.1,-112,.3);pop(P5.no,A(4,.55),.3);
rot(P5.b.Rarm,A(4,1.4),0,.3);hide(P5.stick,A(4,1.5),.15);hide(P5.no,A(4,1.6),.2);
// "Laporkan ke petugas"
walk(P5.pet,A(4,1.9),1.17,(880-1250)/1.35);cam(P5,A(4,1.9),620,1240,1.1,.9,'power2.inOut');rot(P5.b.Larm,A(4,2.2),-150,.3);rot(P5.b.Larm,A(4,3.0),0,.3);face(P5.b,'datar',A(4,2.2));
// "supaya dikandangkan"
tl.set(P5.cage,{opacity:1},A(4,3.5));tl.fromTo(P5.cageIn,{y:-900},{y:0,duration:.5,ease:'bounce.out',immediateRender:false},A(4,3.5));
// "diamati selama empat belas hari"
pop(P5.cal,A(4,4.6),.3);count(P5.calN,A(4,5.0),1,14,1.3,v=>String(Math.round(v)),'none');tl.to(P5.cal,{scale:1.1,transformOrigin:'50% 50%',duration:.15,yoyo:true,repeat:1},A(4,6.3));

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,560,1030,1.15);
tl.fromTo(P6.syr,{y:0},{y:-8,duration:.8,yoyo:true,repeat:8,ease:'sine.inOut',immediateRender:false},T[5]);
// "datang sampai suntikan terakhir"
[2.33,2.85,3.35,3.85].forEach((s,i)=>pop(P6.box[i],A(5,s),.28));pop(P6.ok,A(5,4.15),.3);
// "Jangan berhenti di tengah jalan"
pop(P6.bub.w,A(5,4.57),.35,'100% 100%');pop(P6.no,A(5,5.1),.3);

/* ---- P7 ---- */
slide(T[6]-.28,P6,P7,'x',96);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:8,ease:'sine.inOut'},T[6]);
// "Bali mencatat lebih dari 45 ribu kasus gigitan"
P7.pins.forEach((c,i)=>tl.to(c,{attr:{opacity:1},duration:.15},A(6,2.3)+i*.18));
show(P7.cntG,A(6,2.9),.2);count(P7.cnt,A(6,2.95),0,45365,1.5,v=>Math.round(v).toLocaleString('id-ID'),'power1.out');pop(P7.lab,A(6,4.4),.3);
// "tujuh orang meninggal"
pop(P7.dead,A(6,5.6),.35);
// "Ingat urutannya"
hide(P7.info,A(6,7.8),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'BALI · JAN–AGU 2026';}},A(6,8.04));}
P7.slots.forEach((g,i)=>pop(g,A(6,8.15)+i*.09,.3));
[9.27,10.60,11.51,12.60].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke jalan (sama dengan awal P1)
slide(A(6,13.95),P7,P7k,'x',96);setCam(P7k,430,1260,1.2);idle(P7k.b,A(6,13.95));face(P7k.b,'senang',A(6,13.95));
tl.to({},{duration:.01},DUR-.01);
