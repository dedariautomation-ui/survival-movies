/* ---------- perkakas episode: gas bocor ---------- */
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

/* dapur pagi — dipakai banyak panggung */
function kitchen(p){const o={};room(p,'#F3E4C4',1660,'#B98A64');R(-900,-900,2900,150,'#E4D0A8',0,p);
  // jendela (dua daun bisa dibuka)
  R(60,540,320,340,C.cream,14,p);R(78,558,284,304,'#BFE3EE',4,p);o.sun=CI(300,640,40,'#FFD877',p);PA('M 78 800 C 160 760 240 790 362 760 L 362 862 L 78 862 Z','#8DB86A',p);
  o.leafL=G({},p);R(78,558,142,304,'#E3F3F8',4,o.leafL,{opacity:.6});R(78,558,142,304,'none',4,o.leafL,{stroke:C.cream,'stroke-width':8});
  o.leafR=G({},p);R(220,558,142,304,'#E3F3F8',4,o.leafR,{opacity:.6});R(220,558,142,304,'none',4,o.leafR,{stroke:C.cream,'stroke-width':8});
  o.curt=J(G({},p),40,516);R(-10,0,380,44,C.coral,14,o.curt.el);
  // saklar
  R(410,1020,52,84,C.cream,10,p,{stroke:'#C9B68E','stroke-width':4});o.sw=R(426,1040,20,40,'#C9B68E',6,p);
  o.lamp=ceilLamp(p,640,420);o.lamp.glow.setAttribute('opacity',0);o.lamp.bulb.setAttribute('fill',C.cream);
  // kipas angin dinding
  CI(860,760,76,'#C9D1D3',p);CI(860,760,62,'#22303C',p);o.fan=G({},p);[0,120,240].forEach(a=>EL(860,724,16,34,'#9AA6A8',o.fan,{transform:`rotate(${a} 860 760)`}));CI(860,760,12,C.metal,p);
  // keramik + meja dapur + kompor
  for(let r=0;r<4;r++)for(let c=0;c<11;c++)R(470+c*50,1110+r*45,48,43,(r+c)%2?'#FFF8EA':'#EADFC8',3,p);
  R(450,1290,560,30,C.wood,8,p);R(470,1320,520,340,C.wood2,8,p);R(490,1340,230,300,C.wood,8,p);R(740,1340,230,300,C.wood,8,p);CI(700,1490,8,C.gold,p);CI(760,1490,8,C.gold,p);
  R(520,1244,300,46,'#3A4A5E',10,p);EL(600,1244,56,10,C.ink,p);EL(740,1244,56,10,C.ink,p);
  o.knobs=[580,760].map(x=>CI(x,1268,12,C.cream,p));
  PA('M 548 1236 L 652 1236 L 640 1206 L 560 1206 Z','#5D6B78',p);LN('M 652 1222 L 720 1214','#3A4A5E',10,p);
  // pintu ke halaman (kanan)
  R(1080,1040,240,620,C.wood2,10,p);R(1096,1056,208,604,'#BFE3EE',4,p);R(1096,1450,208,210,'#8DB86A',0,p);
  o.door=G({},p);R(1096,1056,208,604,C.wood,6,o.door);CI(1120,1360,11,C.gold,o.door);
  // tabung + regulator + selang
  o.tab=tabungAt(p,1015,1660,1);
  o.reg=G({},p);LN('M 1015 1378 C 1015 1330 900 1300 822 1270',C.ink,8,o.reg);R(987,1372,56,30,C.metal,8,o.reg);CI(1036,1366,15,C.white,o.reg,{stroke:C.ink,'stroke-width':3});
  o.lever=G({},o.reg);R(990,1360,32,10,C.coral,4,o.lever);
  o.gas=[[620,1590,1.1],[820,1600,1],[1000,1580,1.15],[460,1610,.9],[700,1220,.8],[930,1450,.9],[300,1600,.85]].map(([x,y,s])=>gasCloud(p,x,y,s));
  return o;}
const gasOn=(o,at,op=1)=>o.gas.forEach((g,i)=>{tl.fromTo(g,{opacity:0},{opacity:op,duration:.8,immediateRender:false},at+i*.12);tl.fromTo(g,{x:0},{x:(i%2?-1:1)*30,duration:2.2,yoyo:true,repeat:6,ease:'sine.inOut',immediateRender:false},at);});
const gasSet=(o,at,op=1,drift=true)=>o.gas.forEach((g,i)=>{tl.set(g,{opacity:op},at);if(drift)tl.fromTo(g,{x:0},{x:(i%2?-1:1)*30,duration:2.2,yoyo:true,repeat:4,ease:'sine.inOut',immediateRender:false},at);});
const holdTab=ch=>pose(ch,{Larm:-30,Lfore:-60,Rarm:30,Rfore:60});

/* halaman rumah — terbuka, tungku tetangga di kejauhan */
function yard(p){const o={};R(-900,-900,3200,2400,'url(#skyDay)',0,p);o.sun=CI(900,640,70,'#FFD877',p);
  [[300,560,1],[1300,500,.9]].forEach(([x,y,s])=>[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,p,{opacity:.85})));
  PA('M -900 1450 C -400 1380 200 1420 700 1390 C 1100 1370 1600 1420 2300 1400 L 2300 1500 L -900 1500 Z','#86B064',p);R(-900,1460,3200,1600,'#9CC47A',0,p);
  for(let i=0;i<22;i++){const x=-300+i*90,y=1500+(i*41)%140;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#6F9C50',4,p);}
  // rumah di kiri, pintu dapur terbuka
  R(-500,780,700,880,'#F3E4C4',0,p);PA('M -540 790 L -150 560 L 240 790 Z','#B4553A',p);R(40,1060,160,600,'#5A4A3A',6,p);R(196,1060,30,600,C.wood,4,p);
  // pohon + pagar
  o.tree=G({},p);R(1488,1060,30,420,C.wood2,8,o.tree);CI(1503,1010,120,'#5C9C6A',o.tree);CI(1440,1060,80,'#6FAE78',o.tree);
  for(let i=0;i<10;i++)R(260+i*120,1380,16,110,'#C9A27A',4,p);R(250,1400,1200,12,'#C9A27A',4,p);
  // tungku tetangga menyala
  R(1290,1560,140,100,'#9E4A33',16,p);R(1310,1540,100,24,'#7A3A28',8,p);o.fire=G({},p);FLAME(G({transform:'translate(1360,1550) scale(1.1)'},o.fire));
  o.smoke=[0,1,2].map(i=>{const g=G({},p);CI(1360+i*12,1440,22-i*3,'#C9C9C9',g,{opacity:.6});return g;});
  return o;}

/* ============ PANGGUNG 1 — dapur: bau gas, mau nyalakan lampu → tunggu ============ */
const P1=scene('bau');{const p=P1.g;Object.assign(P1,kitchen(p));
  P1.b=character(p,140,1660,1.4,{who:'bapak'});
  P1.smell=[0,1,2].map(i=>{const g=G({opacity:0},p);LN(`M ${560+i*40} 1240 C ${540+i*40} 1180 ${590+i*40} 1140 ${560+i*40} 1080 C ${540+i*40} 1040 ${570+i*40} 1010 ${555+i*40} 980`,'#8DC86A',7,g);return g;});
  P1.stop=G({opacity:0},G({transform:'translate(560,930)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2 — percikan saklar & korek; lampu, kipas, kompor tetap mati ============ */
const P2=scene('percikan');{const p=P2.g;Object.assign(P2,kitchen(p));
  P2.b=character(p,300,1660,1.4,{who:'bapak-p2'});
  P2.bub1=bubble(p,420,860,140,'#F3E4C4');{const q=G({transform:'translate(90,0)'},P2.bub1.inn);R(240,740,180,240,C.cream,18,q,{stroke:'#C9B68E','stroke-width':6});R(266,770,128,180,'#3A4A5E',10,q);
    R(290,800,26,110,C.metal,6,q);R(344,800,26,110,C.metal,6,q);P2.sp1=G({opacity:0},q);SPARK(G({transform:'translate(330,850)'},P2.sp1),1.1);
    P2.fl1=G({opacity:0},q);FLAME(G({transform:'translate(330,900) scale(1.6)'},P2.fl1));}
  P2.bub2=bubble(p,740,860,140,'#F3E4C4');{const q=G({transform:'translate(-20,0)'},P2.bub2.inn);R(706,830,90,170,C.coral,16,q);R(712,780,78,56,C.metal,8,q);CI(752,792,18,'#5D6B78',q);
    P2.sp2=G({opacity:0},q);SPARK(G({transform:'translate(770,760)'},P2.sp2),.9);P2.fl2=G({opacity:0},q);FLAME(G({transform:'translate(770,780) scale(1.4)'},P2.fl2));}
  P2.noL=noSign(p,640,490,80);P2.noF=noSign(p,860,760,96);P2.noK=noSign(p,670,1250,96);}

/* ============ PANGGUNG 3 — buka pintu & jendela; kibaskan kain ============ */
const P3=scene('jendela');{const p=P3.g;Object.assign(P3,kitchen(p));
  P3.rays=G({opacity:0},p);for(let i=0;i<4;i++)PA(`M ${100+i*70} 860 L ${60+i*130} 1660 L ${130+i*130} 1660 L ${150+i*70} 860 Z`,'#FFF3C8',P3.rays,{opacity:.3});
  P3.b=character(p,900,1660,1.4,{who:'bapak-p3'});P3.cloth=G({opacity:0},P3.b.Rhand.el);R(-40,10,80,120,C.mint,10,P3.cloth);LN('M -30 60 L 30 60 M -30 90 L 30 90','#6FB8A8',4,P3.cloth);
  P3.wind=[0,1,2].map(i=>LN(`M ${1130} ${1200+i*90} C 1200 ${1180+i*90} 1260 ${1220+i*90} 1330 ${1200+i*90}`,C.white,6,G({opacity:0},p)).parentNode);}

/* ============ PANGGUNG 4a — close-up tabung: lepas regulator ============ */
const P4=scene('regulator');{const p=P4.g;Object.assign(P4,kitchen(p));
  P4.hand=bigHand(p,980,1372,1);}

/* ============ PANGGUNG 4b — halaman: tabung ke tempat terbuka, jauh dari api ============ */
const P4y=scene('halaman');{const p=P4y.g;Object.assign(P4y,yard(p));
  P4y.b=character(p,130,1660,1.4,{who:'bapak-y'});holdTab(P4y.b);
  P4y.tw=G({},p);tabungAt(P4y.tw,130,1450,.9);
  P4y.zone=G({opacity:0},p);EL(700,1652,190,44,'none',P4y.zone,{stroke:'#3F9A6B','stroke-width':9,'stroke-dasharray':'26 16'});
  P4y.far=G({opacity:0},p);LN('M 820 1580 L 1240 1580',C.coral,8,P4y.far);PA('M 1250 1580 L 1220 1562 L 1220 1598 Z',C.coral,P4y.far);PA('M 810 1580 L 840 1562 L 840 1598 Z',C.coral,P4y.far);
  P4y.ring=G({opacity:0},p);CI(1360,1520,130,'none',P4y.ring,{stroke:C.coral,'stroke-width':8,'stroke-dasharray':'22 14'});}

/* ============ PANGGUNG 5 — air sabun: gelembung = titik bocor; jangan korek ============ */
const P5=scene('sabun');{const p=P5.g;Object.assign(P5,yard(p));
  P5.tab=tabungAt(p,560,1660,1.7);
  R(760,1590,170,70,'#5AABB8',30,p);[0,1,2,3,4].forEach(i=>CI(780+i*32,1592,18,C.white,p));
  P5.foam=[[-10,-6],[8,-14],[18,0],[-4,8],[10,10]].map(([dx,dy])=>CI(560+dx,1205+dy,9,C.white,p,{opacity:0}));
  P5.bubs=[[586,1186],[600,1200],[578,1212]].map(([x,y])=>CI(x,y,3,'#EAF8FC',p,{opacity:0,stroke:'#7FC6DD','stroke-width':3}));
  P5.mark=G({opacity:0},p);CI(590,1195,70,'none',P5.mark,{stroke:C.coral,'stroke-width':8,'stroke-dasharray':'20 12'});LN('M 720 1080 L 650 1150',C.coral,8,P5.mark);PA('M 640 1160 L 668 1158 L 648 1136 Z',C.coral,P5.mark);
  P5.hand=G({},p);{const h=bigHand(P5.hand,640,1210,-1,C.teal);R(560,1196,90,20,C.wood,6,h);R(540,1186,26,40,'#F4E7C8',6,h);}
  P5.lit=G({},p);{const L=G({},P5.lit);bigHand(L,380,1180,1,C.teal);R(388,1120,50,110,C.coral,10,L);R(392,1090,42,34,C.metal,6,L);P5.litF=G({},L);FLAME(G({transform:'translate(413,1080) scale(.7)'},P5.litF));}
  P5.no=noSign(p,413,1140,110);gsap.set(P5.lit,{x:-700});gsap.set(P5.hand,{x:600});gsap.set(P4.hand,{x:-560});}

/* ============ PANGGUNG 6 — halaman: telepon 135; tabung jangan dipakai ============ */
const P6=scene('telepon');{const p=P6.g;Object.assign(P6,yard(p));
  P6.tab=tabungAt(p,680,1660,1);
  P6.b=character(p,360,1660,1.4,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);
  P6.bub=bubble(p,640,830,180,'#16243A');{const q=P6.bub.inn;R(500,690,280,280,'#16243A',0,q);TX(640,760,'MEMANGGIL',24,C.mint,q,{'font-family':DIGI});
    P6.num=TX(640,850,'135',84,C.white,q,{'font-family':DIGI});P6.rings=[0,1].map(i=>CI(640,940,22,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(640,940,24,'#3F9A6B',q);
    PA('M 630 932 C 634 946 646 952 652 948 L 650 942 L 644 942 C 640 938 636 934 636 930 L 636 924 L 630 922 Z',C.white,q);}
  P6.tag=G({opacity:0},p);LN('M 690 1392 L 740 1450',C.ink,3,P6.tag);P6.tagC=G({},P6.tag);R(700,1450,150,84,C.coral,10,P6.tagC);TX(775,1484,'JANGAN',22,C.white,P6.tagC,{'font-weight':800});TX(775,1514,'DIPAKAI',22,C.white,P6.tagC,{'font-weight':800});}

/* ============ PANGGUNG 7 — layar ponsel: peta Bali, titik Ubud, urutan; lalu dapur (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,640,'GAS BOCOR · UBUD · DES 2025',22,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,880) scale(.95)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  P7.pin=G({opacity:0},P7.mapIn);P7.pulse=[0,1].map(i=>CI(30,10,14,'none',P7.pin,{stroke:C.coral,'stroke-width':4}));CI(30,10,12,C.coral,P7.pin);
  P7.fire=G({opacity:0},P7.mapIn);FLAME(G({transform:'translate(30,-6) scale(.55)'},P7.fire));
  P7.hotel=G({opacity:0},scr);R(600,980,110,90,C.cream,8,P7.hotel);PA('M 592 984 L 655 950 L 718 984 Z',C.rust,P7.hotel);[0,1,2].forEach(i=>R(614+i*30,1000,20,20,'#6F84A0',3,P7.hotel));R(640,1036,30,34,C.wood2,3,P7.hotel);
  P7.hfire=G({opacity:0},scr);FLAME(G({transform:'translate(700,975) scale(.55)'},P7.hfire));
  P7.cards=[0,1,2].map(i=>{const x=405+i*135,g=G({opacity:0},scr),c=G({},g);R(x-58,760,116,170,C.cream,16,c);R(x-58,900,116,30,[C.gold,C.mint,C.coral][i],0,c);TX(x,923,String(i+1),24,C.ink,c,{'font-family':DIGI});return {g:c,x};});
  {const c=P7.cards[0];R(c.x-22,790,44,70,C.white,8,c.g,{stroke:'#C9B68E','stroke-width':4});R(c.x-8,804,16,30,'#C9B68E',4,c.g);const n=G({},c.g);CI(c.x,826,40,'none',n,{stroke:C.coral,'stroke-width':7});LN(`M ${c.x-28} 798 L ${c.x+28} 854`,C.coral,7,n);}
  {const c=P7.cards[1];R(c.x-40,786,80,90,C.cream,6,c.g,{stroke:C.wood2,'stroke-width':6});R(c.x-34,792,30,78,'#BFE3EE',3,c.g);PA(`M ${c.x+2} 792 L ${c.x+30} 782 L ${c.x+30} 880 L ${c.x+2} 870 Z`,'#E3F3F8',c.g,{stroke:C.wood2,'stroke-width':4});}
  {const c=P7.cards[2];tabungAt(c.g,c.x,890,.36);R(c.x-12,770,24,14,C.metal,4,c.g);PA(`M ${c.x+26} 800 L ${c.x+40} 776 L ${c.x+54} 800 Z`,C.teal,c.g);R(c.x+35,798,10,22,C.teal,0,c.g);}
  P7.thumb=G({},p);EL(330,1260,70,120,C.skin,P7.thumb);R(150,1240,200,300,C.skin,80,P7.thumb);EL(760,1150,40,90,C.skin,P7.thumb);}
const P7k=scene('dapur-akhir');{const p=P7k.g;Object.assign(P7k,kitchen(p));P7k.b=character(p,140,1660,1.4,{who:'bapak'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.38,15.26,22.84,29.40,37.15,44.64,55.45];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const fanIdle=(o,at,dur)=>tl.fromTo(o.fan,{rotation:0,svgOrigin:'860 760'},{rotation:8,svgOrigin:'860 760',duration:1.2,yoyo:true,repeat:Math.ceil(dur/1.2),ease:'sine.inOut',immediateRender:false},at);

/* ---- P1: masuk dapur, bau gas; tangan ke saklar → tunggu ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,360,1150,1.3);
idle(P1.b,0);face(P1.b,'senang',0);sway(P1.curt,0,2,1.6);fanIdle(P1,0,T[1]);
walk(P1.b,A(0,.0),1.0,(300-140)/1.4);
// "dapur tiba-tiba bau gas menyengat"
gasOn(P1,A(0,1.4),1);cam(P1,A(0,1.4),640,1300,1.3,1.0,'power2.inOut');
P1.smell.forEach((s,i)=>drift(s,A(0,2.2)+i*.3,{x:-180,y:-90,dur:1.6,peak:.9}));
cam(P1,A(0,2.6),380,1120,1.4,.9,'power2.inOut');face(P1.b,'kaget',A(0,2.7));rot(P1.b.Larm,A(0,2.8),-160,.3);rot(P1.b.Lfore,A(0,2.8),-25,.3);
// "Mau nyalakan lampu buat cek?"
face(P1.b,'cemas',A(0,3.8));cam(P1,A(0,3.9),420,1080,1.7,.9,'power2.inOut');rot(P1.b.Rarm,A(0,4.1),-152,.45);rot(P1.b.Rfore,A(0,4.1),20,.45);
// "Jangan dulu."
pop(P1.stop,A(0,5.79),.36);face(P1.b,'kaget',A(0,5.85));rot(P1.b.Rarm,A(0,5.95),-40,.22);rot(P1.b.Rfore,A(0,5.95),0,.22);
tl.to(P1.stop,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},A(0,6.3));rot(P1.b.Rarm,A(0,6.4),0,.3);

/* ---- P2: percikan saklar & korek; lampu, kipas, kompor tetap mati ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,580,1060,1.3);
idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);gasSet(P2,T[1],1);sway(P2.curt,T[1],2,1.6);
pop(P2.bub1.w,A(2-1,.05),.4,'50% 100%');
[0,.18,.36,.5].forEach(d=>tl.fromTo(P2.sp1,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0],scale:[.4,1.2,.6]},duration:.16,ease:'none',immediateRender:false},A(1,1.2)+d));
pop(P2.bub2.w,A(1,1.6),.4,'50% 100%');
[0,.2,.36].forEach(d=>tl.fromTo(P2.sp2,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0],scale:[.4,1.2,.6]},duration:.16,ease:'none',immediateRender:false},A(1,2.0)+d));
// "bisa menyulut gas"
[P2.fl1,P2.fl2].forEach((f,i)=>{tl.fromTo(f,{opacity:0,scale:.2,transformOrigin:'50% 100%'},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},A(1,2.7)+i*.1);flicker(f,A(1,2.7));});
hide([P2.bub1.w,P2.bub2.w],A(1,3.6),.3);
// "Jadi biarkan lampu, kipas, dan kompor tetap mati"
cam(P2,A(1,3.8),720,780,1.35,.8,'power2.inOut');pop(P2.noL,A(1,4.76),.3);pop(P2.noF,A(1,5.4),.3);
cam(P2,A(1,5.8),640,1180,1.4,.6,'power2.inOut');pop(P2.noK,A(1,6.35),.3);face(P2.b,'datar',A(1,6.8));
tl.to(P2.b.head,{keyframes:{r:[0,8,-2,8,0]},duration:.7,ease:'none',onUpdate:P2.b.head.apply},A(1,6.8));

/* ---- P3: buka pintu & jendela, gas keluar, kibaskan kain ---- */
cut(T[2],P2,P3);setCam(P3,860,1200,1.35);
idle(P3.b,T[2]);face(P3.b,'datar',T[2]);gasSet(P3,T[2],1,false);
// "buka semua pintu dan jendela"
rot(P3.b.Rarm,A(2,.5),-80,.3);tl.to(P3.door,{scaleX:.1,transformOrigin:'100% 50%',duration:.45,ease:'power2.out'},A(2,.75));rot(P3.b.Rarm,A(2,1.1),0,.3);
cam(P3,A(2,1.15),330,1000,1.45,.6,'power2.inOut');tl.to(P3.leafL,{scaleX:.12,transformOrigin:'0% 50%',duration:.4,ease:'power2.out'},A(2,1.57));tl.to(P3.leafR,{scaleX:.12,transformOrigin:'100% 50%',duration:.4,ease:'power2.out'},A(2,1.65));
sway(P3.curt,A(2,1.6),7,.5);show(P3.rays,A(2,1.9),.6);
// "biar gasnya keluar"
cam(P3,A(2,2.7),660,1200,1.12,.9,'power2.inOut');
P3.gas.forEach((g,i)=>{const toR=i!==3&&i!==6;tl.to(g,{x:toR?520:-420,y:toR?-60:-500,opacity:i%2?.35:.5,duration:1.6,ease:'sine.in'},A(2,2.96)+i*.07);});
// "Kibaskan kain ke arah pintu"
cam(P3,A(2,4.3),900,1220,1.35,.8,'power2.inOut');show(P3.cloth,A(2,4.5),.2);
tl.to(P3.b.Rarm,{keyframes:{r:[0,-110,-30,-110,-30,-110,-30,-110,0]},duration:2.4,ease:'sine.inOut',onUpdate:P3.b.Rarm.apply},A(2,4.56));
P3.wind.forEach((w,i)=>tl.fromTo(w,{opacity:0,x:0},{keyframes:{opacity:[0,1,0]},x:140,duration:.6,repeat:2,ease:'none',immediateRender:false},A(2,4.8)+i*.15));
P3.gas.forEach((g,i)=>tl.to(g,{opacity:0,x:'+=200',duration:1.4},A(2,5.0)+i*.1));face(P3.b,'senang',A(2,6.2));

/* ---- P4a: lepas regulator; angkat tabung ---- */
cut(T[3],P3,P4);setCam(P4,1010,1440,1.9);
tl.fromTo(P4.hand,{x:-560},{x:0,duration:.45,ease:'power2.out',immediateRender:false},A(3,.0));
tl.to(P4.lever,{rotation:-80,svgOrigin:'992 1365',duration:.25,ease:'back.out(2)'},A(3,.55));
tl.to([P4.hand,P4.reg],{x:-150,y:-150,duration:.5,ease:'power2.inOut'},A(3,.95));
tl.to(P4.hand,{x:-700,duration:.4,ease:'power2.in'},A(3,1.6));
tl.to(P4.tab,{y:-40,duration:.2,ease:'power2.out'},A(3,1.95));tl.to(P4.tab,{y:-700,duration:.35,ease:'power2.in'},A(3,2.15));

/* ---- P4b: halaman — taruh di tempat terbuka, jauh dari api ---- */
slide(A(3,2.25),P4,P4y,'y',72);setCam(P4y,420,1250,1.3);
idle(P4y.b,A(3,2.5));face(P4y.b,'datar',A(3,2.5));flicker(P4y.fire,T[3]);P4y.smoke.forEach((s,i)=>drift(s,T[3]+i*.5,{y:-260,dur:2,peak:.6}));
walk(P4y.b,A(3,2.6),1.25,(560-130)/1.4);tl.to(P4y.tw,{x:430,duration:1.25,ease:'none'},A(3,2.6));
tl.to(P4y.tw,{keyframes:{y:[0,-6,0,-6,0,-6,0]},duration:1.25,ease:'none'},A(3,2.6));cam(P4y,A(3,2.7),640,1260,1.3,1.2,'power2.inOut');
// letakkan tabung
tl.to(P4y.tw,{x:570,y:206,duration:.4,ease:'power2.inOut'},A(3,3.95));['Larm','Lfore','Rarm','Rfore'].forEach(k=>rot(P4y.b[k],A(3,4.3),0,.3));face(P4y.b,'senang',A(3,4.4));
// "ke tempat terbuka"
pop(P4y.zone,A(3,4.35),.35);tl.to(P4y.sun,{attr:{r:84},duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},A(3,4.4));
// "yang jauh dari api"
cam(P4y,A(3,5.0),1000,1360,1.18,.8,'power2.inOut');pop(P4y.far,A(3,5.5),.3);pop(P4y.ring,A(3,5.9),.3);

/* ---- P5: air sabun → gelembung; jangan pakai korek ---- */
cut(T[4],P4y,P5);setCam(P5,600,1240,1.7);flicker(P5.fire,T[4]);
tl.fromTo(P5.hand,{x:600},{x:0,duration:.45,ease:'power2.out',immediateRender:false},A(4,.3));
tl.to(P5.hand,{keyframes:{x:[0,-14,10,-14,10,-14,0],y:[0,6,-6,6,-6,6,0]},duration:1.4,ease:'none'},A(4,.8));
P5.foam.forEach((f,i)=>show(f,A(4,.9)+i*.22,.2));tl.to(P5.hand,{x:700,duration:.45,ease:'power2.in'},A(4,2.35));
// "Kalau muncul gelembung"
P5.bubs.forEach((b,i)=>{tl.set(b,{opacity:1},A(4,2.8)+i*.25);tl.fromTo(b,{attr:{r:3}},{attr:{r:30-i*6},duration:1.1,repeat:3,ease:'power1.out',immediateRender:false},A(4,2.8)+i*.25);});
cam(P5,A(4,3.0),590,1210,2.0,.8,'power2.inOut');
// "itu titik bocornya"
pop(P5.mark,A(4,4.17),.35);tl.to(P5.mark,{scale:1.06,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:3},A(4,4.6));
// "Jangan pakai korek api!"
P5.bubs.forEach(b=>hide(b,A(4,5.5),.2));hide(P5.mark,A(4,5.5),.2);cam(P5,A(4,5.5),520,1170,1.6,.4,'power2.inOut');
tl.fromTo(P5.lit,{x:-700},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(4,5.75));flicker(P5.litF,A(4,5.75));
pop(P5.no,A(4,6.25),.3);tl.to(P5.lit,{x:-700,duration:.4,ease:'power2.in'},A(4,6.9));hide(P5.no,A(4,7.2),.2);

/* ---- P6: telepon 135; tabung diberi tanda ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,470,1170,1.3);
idle(P6.b,T[5]);face(P6.b,'datar',T[5]);flicker(P6.fire,T[5]);P6.smoke.forEach((s,i)=>drift(s,T[5]+i*.5,{y:-260,dur:2,peak:.6}));
// "telepon agen resmi atau layanan ... 135"
rot(P6.b.Rarm,A(5,1.0),-168,.35);rot(P6.b.Rfore,A(5,1.0),-48,.35);show(P6.ph,A(5,1.1),.15);
pop(P6.bub.w,A(5,1.28),.4,'0% 100%');cam(P6,A(5,1.2),560,1010,1.4,.8,'power2.inOut');
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:22},opacity:.9},{attr:{r:70},opacity:0,duration:.9,repeat:4,ease:'sine.out',immediateRender:false},A(5,1.5)+i*.45));
tl.fromTo(P6.num,{scale:1},{scale:1.2,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1,immediateRender:false},A(5,3.66));face(P6.b,'senang',A(5,4.2));
// "Jangan pakai tabung itu dulu"
hide(P6.bub.w,A(5,5.0),.3);cam(P6,A(5,5.1),680,1380,1.55,.7,'power2.inOut');
pop(P6.tag,A(5,5.41),.3,'0% 0%');tl.fromTo(P6.tagC,{rotation:0},{keyframes:{rotation:[0,10,-7,5,0]},svgOrigin:'740 1450',duration:1.2,ease:'none',immediateRender:false},A(5,5.6));
rot(P6.b.Rarm,A(5,5.4),0,.3);rot(P6.b.Rfore,A(5,5.4),0,.3);hide(P6.ph,A(5,5.4),.1);

/* ---- P7: layar ponsel — Ubud, urutan 3 langkah → dapur (loop ke P1) ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);
tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:5,ease:'sine.inOut'},T[6]);
// "gas bocor memicu kebakaran di sebuah hotel di Ubud"
tl.fromTo(P7.pin,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},A(6,1.27));
P7.pulse.forEach((c,i)=>tl.fromTo(c,{attr:{r:14},opacity:.9},{attr:{r:60},opacity:0,duration:1,repeat:3,ease:'sine.out',immediateRender:false},A(6,1.6)+i*.5));
tl.fromTo(P7.fire,{opacity:0,scale:.2,transformOrigin:'50% 100%'},{opacity:1,scale:1,duration:.35,ease:'back.out(2)',immediateRender:false},A(6,2.21));flicker(P7.fire,A(6,2.21));
pop(P7.hotel,A(6,3.31),.35);pop(P7.hfire,A(6,3.6),.3);flicker(P7.hfire,A(6,3.6));
// "Ingat urutannya"
hide([P7.map,P7.hotel,P7.hfire],A(6,4.4),.3);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'GAS BOCOR · UBUD · DES 2025';}},A(6,4.53));}
[5.79,7.3,8.34].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke dapur pagi (sama dengan awal P1)
slide(A(6,9.7),P7,P7k,'x',96);setCam(P7k,360,1150,1.3);idle(P7k.b,A(6,9.7));face(P7k.b,'senang',A(6,9.7));sway(P7k.curt,A(6,9.7),2,1.6);
tl.to({},{duration:.01},DUR-.01);
