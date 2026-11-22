/* ---------- perkakas episode: kebakaran di rumah ---------- */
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

/* ================= EPISODE: KEBAKARAN DI RUMAH ================= */
lgrad('doorFire','#FFB347','#C8401F');
const SMOKE='#7A746E';
function puff(p,x,y,r,col=SMOKE,op=.7){const g=G({opacity:0},p);CI(x,y,r,col,g,{opacity:op});CI(x+r*.7,y+r*.2,r*.7,col,g,{opacity:op});CI(x-r*.6,y+r*.25,r*.6,col,g,{opacity:op});return g;}
function nightWin(p,x,y,w,h){R(x-18,y-18,w+36,h+36,C.cream,14,p);R(x,y,w,h,'url(#skyNight)',4,p);CI(x+w*.75,y+h*.25,26,'#FFF3C8',p);
  [[.2,.2],[.45,.12],[.3,.5],[.6,.6],[.15,.75]].forEach(([a,b])=>CI(x+w*a,y+h*b,3,C.cream,p,{opacity:.8}));
  LN(`M ${x+w/2} ${y} L ${x+w/2} ${y+h}`,C.cream,8,p);LN(`M ${x} ${y+h/2} L ${x+w} ${y+h/2}`,C.cream,8,p);}
function flameAt(p,x,y,s=1,op=1){const g=G({opacity:op},p),i=G({},G({transform:`translate(${x},${y-34*s}) scale(${s})`},g));FLAME(i,1);return {g,i};}

/* kamar tidur malam — stopkontak bertumpuk di atas nakas */
function bedroom(p,{lit=true}={}){const o={};room(p,'#E9D6B4',1660,'#A87C5A');R(-900,-900,2900,150,'#D9C4A0',0,p);
  nightWin(p,78,558,284,304);
  o.curt=J(G({},p),40,516);R(-10,0,380,40,C.coral,14,o.curt.el);R(-4,36,74,370,'#D98A6C',12,o.curt.el);R(310,36,74,370,'#D98A6C',12,o.curt.el);
  R(690,800,190,150,C.wood,8,p);R(704,814,162,122,'#BFE3EE',4,p);PA('M 704 936 L 760 860 L 800 900 L 830 870 L 866 936 Z','#5C9C6A',p);CI(836,842,12,'#FFD877',p);
  o.lamp=ceilLamp(p,640,420);
  // ranjang
  R(1036,1230,40,430,C.wood2,10,p);R(590,1440,470,56,C.wood,12,p);R(604,1496,26,164,C.wood2,6,p);R(1010,1496,26,164,C.wood2,6,p);
  R(600,1372,450,84,C.white,26,p);R(600,1362,300,100,'#5C8FA8',26,p);R(600,1362,300,26,'#7FB0C6',13,p);EL(970,1366,64,30,C.cream,p);
  // nakas + jam + HP dicas
  R(420,1470,150,190,C.wood,10,p);R(436,1500,118,60,C.wood2,6,p);CI(495,1530,7,C.gold,p);R(436,1574,118,60,C.wood2,6,p);CI(495,1604,7,C.gold,p);
  R(432,1418,84,52,'#22303C',8,p);o.clock=TX(474,1455,'23:40',26,'#9BE38B',p,{'font-family':DIGI});R(526,1456,34,14,'#22303C',4,p);
  // stopkontak bertumpuk
  R(468,1206,74,92,C.cream,10,p,{stroke:'#C9B68E','stroke-width':4});o.scorch=EL(505,1226,48,58,'#3A2A22',p,{opacity:0});
  R(480,1222,50,62,'#E8E2D0',8,p,{stroke:'#B9AE92','stroke-width':3});R(474,1232,22,30,'#3A4A5E',5,p);R(514,1232,22,30,'#5D6B78',5,p);R(494,1262,22,30,'#22303C',5,p);
  LN('M 485 1262 C 470 1330 440 1380 452 1418',C.ink,5,p);LN('M 525 1262 C 560 1320 548 1400 543 1456',C.ink,5,p);LN('M 505 1292 C 505 1400 380 1560 330 1660',C.ink,5,p);
  // pintu kamar (kanan)
  R(1130,1040,230,620,C.wood2,10,p);R(1146,1056,198,604,'#2B3A52',4,p);o.door=G({},p);R(1146,1056,198,604,C.wood,6,o.door);R(1166,1080,158,240,sh(C.wood,.9),6,o.door);R(1166,1350,158,280,sh(C.wood,.9),6,o.door);CI(1172,1340,11,C.gold,o.door);
  EL(480,1704,330,34,'#C8603F',p,{opacity:.45});
  o.smoke=[0,1,2,3].map(i=>puff(p,505+(i%2?18:-14),1190,22+i*4));
  o.sp=[0,1].map(i=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${488+i*36},${1228+i*34})`},g),.7);return g;});
  o.fl=G({opacity:0},p);o.flGrow=G({},G({transform:'translate(505,1236)'},o.fl));o.flIn=G({},o.flGrow);FLAME(o.flIn,1);
  if(!lit){o.lamp.glow.setAttribute('opacity',0);o.lamp.bulb.setAttribute('fill','#B9B4A6');o.clock.setAttribute('opacity',.08);}
  return o;}
const smokeOn=(o,at)=>o.smoke.forEach((s,i)=>drift(s,at+i*.55,{x:i%2?40:-30,y:-260,scale:1.8,dur:2.3,peak:.7}));
const burning=(o,at,s=.55)=>{o.scorch.setAttribute('opacity',.35);gsap.set(o.flGrow,{scale:s,svgOrigin:'0 30'});tl.set(o.fl,{opacity:1},at);flicker(o.flIn,at);smokeOn(o,at);};

/* lorong rumah, pintu keluar di kanan */
function hall(p){const o={};room(p,'#DCCAA6',1660,'#9C7654');R(-900,-900,2900,150,'#CDB993',0,p);
  R(130,1170,170,210,C.wood,8,p);R(144,1184,142,182,'#F3E4C4',4,p);CI(215,1262,36,'#E0A97E',p);PA('M 160 1366 C 170 1312 260 1312 270 1366 Z',C.teal,p);
  R(600,1180,200,150,C.wood,8,p);R(614,1194,172,122,'#BFE3EE',4,p);PA('M 614 1316 L 680 1240 L 730 1282 L 760 1256 L 786 1316 Z','#5C9C6A',p);
  R(350,1470,220,20,C.wood,6,p);R(366,1490,16,170,C.wood2,4,p);R(538,1490,16,170,C.wood2,4,p);
  o.plant=J(G({},p),460,1392);[-30,0,28].forEach(a=>EL(0,-46,12,46,'#5C9C6A',o.plant.el,{transform:`rotate(${a})`}));
  PA('M 440 1470 C 420 1430 430 1400 450 1390 L 470 1390 C 490 1400 500 1430 480 1470 Z',C.blue,p);
  R(940,1020,250,640,C.wood2,10,p);R(956,1036,218,624,'url(#skyNight)',4,p);R(956,1520,218,140,'#3E6B4A',0,p);CI(1110,1120,22,'#FFF3C8',p);R(1174,1036,34,624,C.wood,4,p);
  EL(520,1704,360,30,'#5C8FA8',p,{opacity:.4});
  return o;}
function smokeLayer(p,yb){const g=G({opacity:.9},p);R(-900,-900,2900,yb+900-60,'#6B6660',0,g);const mv=G({},g);
  for(let i=0;i<18;i++){const x=-600+i*150;EL(x,yb-56+(i%3)*14,120,70+(i%2)*20,'#6B6660',mv);}
  const sw=G({},p);for(let i=0;i<9;i++)EL(-400+i*260,yb-260-(i%3)*150,170,46,'#8A847C',sw,{opacity:.5});return {g,mv,sw};}
function crouch(ch,at,d=.4,lean=62){const up=()=>legJ(ch).forEach(j=>j.apply());
  tl.to([ch.Lthigh,ch.Rthigh],{sy:.35,duration:d,onUpdate:up},at);tl.to([ch.Lshin,ch.Rshin],{sy:1/.35,duration:d,onUpdate:up},at);tl.to(ch.root,{y:56,duration:d,onUpdate:up},at);
  rot(ch.torso,at,lean,d);rot(ch.head,at,-lean*.8,d);}
function scuttle(ch,at,dur,dx){tl.to(ch.root,{x:'+='+dx,duration:dur,ease:'none',onUpdate:ch.root.apply},at);tl.to(ch.sd,{x:'+='+dx*ch.scale,duration:dur,ease:'none'},at);
  const n=Math.round(dur/.3);[[ch.Lthigh,-10,10],[ch.Rthigh,10,-10]].forEach(([j,a,b])=>tl.fromTo(j,{r:a},{r:b,duration:.3,ease:'sine.inOut',yoyo:true,repeat:n-1,onUpdate:j.apply,immediateRender:false},at));
  tl.fromTo(ch.root,{y:56},{y:49,duration:.15,ease:'sine.inOut',yoyo:true,repeat:n*2-1,onUpdate:ch.root.apply,immediateRender:false},at);}

/* halaman malam: rumah sendiri di kiri, jendela kamar menyala api */
function yardNight(p){const o={};R(-900,-900,3200,2400,'url(#skyNight)',0,p);CI(900,560,56,'#FFF3C8',p);
  stars(p,[[200,420,4],[420,520,3],[640,380,4],[1050,700,3],[1200,460,4],[520,700,3],[760,640,3]]);
  [[800,1180,260,280],[1110,1220,300,240]].forEach(([x,y,w,h])=>{R(x,y,w,h,'#1E2E4A',0,p);PA(`M ${x-20} ${y} L ${x+w/2} ${y-110} L ${x+w+20} ${y} Z`,'#182640',p);R(x+40,y+70,50,60,C.gold,4,p,{opacity:.8});});
  PA('M -900 1450 C -400 1380 200 1420 700 1390 C 1100 1370 1600 1420 2300 1400 L 2300 1500 L -900 1500 Z','#2F5A44',p);R(-900,1460,3200,1600,'#3A6B50',0,p);
  for(let i=0;i<22;i++){const x=-300+i*90,y=1500+(i*41)%140;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#2B5540',4,p);}
  for(let i=0;i<8;i++)R(470+i*120,1380,16,110,'#6E5A48',4,p);R(460,1400,1000,12,'#6E5A48',4,p);
  R(-500,780,900,880,'#B9A888',0,p);PA('M -540 790 L -50 560 L 440 790 Z','#8A4230',p);
  R(-10,970,220,220,'#2A1A14',8,p);o.winGlow=R(0,980,200,200,'url(#doorFire)',4,p);o.wfl=[[50,1178,1.3],[140,1178,1.6]].map(([x,y,s])=>flameAt(p,x,y,s).i);
  LN('M 100 980 L 100 1180 M 0 1080 L 200 1080','#2A1A14',8,p);
  R(232,1060,150,600,C.wood2,6,p);R(244,1072,126,588,C.wood,4,p);CI(352,1370,9,C.gold,p);R(232,1648,150,12,'#FF9A3C',0,p);
  o.smoke=[0,1,2,3].map(i=>puff(p,90+i*20,940,40,'#5E5A58',.8));
  o.tree=J(G({},p),1010,1480);R(-15,-380,30,380,'#4A3628',8,o.tree.el);CI(0,-430,110,'#2F5A44',o.tree.el);CI(-60,-380,74,'#3A6B50',o.tree.el);
  return o;}

/* ============ PANGGUNG 1 — kamar: bau gosong, stopkontak berasap, mau siram air → jangan ============ */
const P1=scene('kamar');{const p=P1.g;Object.assign(P1,bedroom(p));
  P1.b=character(p,140,1660,1.4,{who:'bapak'});
  P1.bucket=G({opacity:0},P1.b.Rhand.el);PA('M -44 14 L 44 14 L 34 92 L -34 92 Z','#5AABB8',P1.bucket);EL(0,14,44,10,'#BFE3EE',P1.bucket);LN('M -40 14 C -40 -30 40 -30 40 14',C.metal,5,P1.bucket);
  P1.smell=[0,1,2].map(i=>{const g=G({opacity:0},p);LN(`M ${470-i*34} 1180 c -20 -40 20 -70 0 -110 c -16 -30 10 -50 0 -80`,'#8A847C',7,g);return g;});
  P1.stop=G({opacity:0},G({transform:'translate(600,930)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2a — air + listrik = kesetrum ============ */
const P2=scene('setrum');{const p=P2.g;Object.assign(P2,bedroom(p));
  P2.b=character(p,300,1660,1.4,{who:'bapak-p2'});
  P2.bub=bubble(p,580,850,170,'#F3E4C4');{const q=P2.bub.inn;
    R(650,800,84,112,C.cream,12,q,{stroke:'#C9B68E','stroke-width':5});R(668,828,14,34,'#3A4A5E',4,q);R(700,828,14,34,'#3A4A5E',4,q);
    const bk=G({transform:'translate(462,884) rotate(52)'},q);PA('M -44 -40 L 44 -40 L 34 40 L -34 40 Z','#5AABB8',bk);EL(0,-40,44,10,'#BFE3EE',bk);
    P2.water=LN('M 500 856 C 560 790 620 800 668 852','#7FC6DD',22,q);
    P2.zig=LN('M 668 852 L 628 815 L 606 842 L 566 802 L 540 832 L 500 856','#FFE36A',9,q,{opacity:0});
    P2.bolts=[[706,760,.5],[600,748,.42],[470,790,.5]].map(([x,y,s])=>{const g=G({opacity:0},q);BOLT(G({transform:`translate(${x},${y})`},g),s);return g;});}
  P2.warn=warnTri(p,270,790);}

/* ============ PANGGUNG 2b — meteran: MCB dimatikan, rumah gelap ============ */
const P2m=scene('meteran');{const p=P2m.g;room(p,'#E9D6B4',1660,'#A87C5A');R(-900,-900,2900,150,'#D9C4A0',0,p);
  P2m.lamp=ceilLamp(p,800,470);
  R(170,760,160,210,C.wood,8,p);R(184,774,132,182,'#FFF8EA',4,p);R(184,774,132,46,C.coral,4,p);TX(250,808,'NOV',26,C.white,p);TX(250,916,'21',76,C.ink,p,{'font-family':DIGI});
  P2m.m=mcb(p,450,640);
  R(690,1290,220,20,C.wood,6,p);R(706,1310,16,350,C.wood2,4,p);R(878,1310,16,350,C.wood2,4,p);R(740,1230,60,60,C.coral,10,p);R(820,1250,50,40,C.teal,8,p);
  P2m.hand=bigHand(p,650,930,-1,C.teal);gsap.set(P2m.hand,{x:620});
  P2m.dk=darkness(p,0,[]);}

/* ============ PANGGUNG 3 — api kecil: kain basah / APAR; api membesar: keluar ============ */
const P3=scene('padam');{const p=P3.g;Object.assign(P3,bedroom(p,{lit:false}));
  P3.fl2=[[452,1418,.9],[560,1456,.8],[505,1130,1.2],[240,560,1.4]].map(([x,y,s])=>flameAt(p,x,y,s,0));
  P3.b=character(p,800,1660,1.4,{who:'bapak-p3'});
  P3.kain=G({opacity:0},p);P3.kainIn=G({},G({transform:'translate(505,1236)'},P3.kain));R(-62,-56,124,112,'#7FB8D6',16,P3.kainIn);LN('M -40 -20 L 40 -20 M -40 14 L 40 14','#5AA0C4',5,P3.kainIn);[-34,6,38].forEach(x=>CI(x,70,7,'#7FB8D6',P3.kainIn));
  P3.steam=[0,1,2].map(i=>puff(p,480+i*26,1170,20,'#F7F4EA',.85));
  P3.bub=bubble(p,870,730,150,'#F3E4C4');{const q=G({transform:'translate(540,-150)'},P3.bub.inn);
    R(290,820,80,170,C.coral,22,q);R(300,880,60,44,C.white,6,q);TX(330,911,'APAR',20,C.ink,q,{'font-weight':800});R(312,790,36,34,C.metal,6,q);R(296,776,70,14,C.ink,6,q);CI(376,812,13,C.white,q,{stroke:C.ink,'stroke-width':3});
    LN('M 312 800 C 250 800 240 860 232 900',C.ink,8,q);PA('M 216 900 L 248 900 L 240 930 L 224 930 Z',C.ink,q);
    P3.spray=[0,1,2].map(i=>CI(230+i*4,950+i*20,16+i*9,C.white,q,{opacity:0}));}
  P3.no=noSign(p,505,1130,170);
  P3.exit=G({opacity:0},p);R(1160,760,170,84,'#3F9A6B',12,P3.exit);LN('M 1186 802 L 1262 802 M 1262 802 l -22 -20 M 1262 802 l -22 20',C.white,9,P3.exit);R(1284,778,26,48,C.white,3,P3.exit);
  P3.dk=darkness(p,.5,[[505,1230,340],[1245,1300,1]]);}

/* ============ PANGGUNG 4 — lorong: merunduk di bawah asap, tutup hidung ============ */
const P4=scene('lorong');{const p=P4.g;Object.assign(P4,hall(p));
  P4.b=character(p,180,1660,1.4,{who:'bapak-p4'});
  P4.mask=G({opacity:0},P4.b.head.el);R(-48,-70,96,58,C.mint,14,P4.mask);LN('M -30 -52 L 30 -52 M -30 -36 L 30 -36','#6FB8A8',4,P4.mask);CI(-22,-6,5,'#7FC6DD',P4.mask);CI(16,-2,5,'#7FC6DD',P4.mask);
  P4.dk=darkness(p,.3,[[1065,1340,420]]);
  P4.sm=smokeLayer(p,1060);
  P4.line=G({opacity:0},p);LN('M -300 1096 L 1400 1096',C.cream,5,P4.line,{'stroke-dasharray':'22 16'});
  P4.hot=[330,560,790].map(x=>{const g=G({opacity:0},p);LN(`M ${x} 930 L ${x} 790 M ${x} 790 l -28 32 M ${x} 790 l 28 32`,'#FF8A5C',13,g);return g;});
  P4.ok=okSign(p,820,1560,56);}

/* ============ PANGGUNG 5a — pintu: raba pakai punggung tangan; panas → jalan lain ============ */
const P5=scene('pintu');{const p=P5.g;room(p,'#DCCAA6',1660,'#9C7654');R(-900,-900,2900,150,'#CDB993',0,p);
  nightWin(p,-150,660,260,330);
  R(306,536,468,1124,C.wood2,12,p);P5.door=G({},p);R(330,560,420,1100,C.wood,8,P5.door);R(366,610,348,440,sh(C.wood,.9),8,P5.door);R(366,1100,348,500,sh(C.wood,.9),8,P5.door);
  P5.hot=R(330,560,420,1100,'#E0452A',8,p,{opacity:0});P5.under=R(330,1640,420,20,'#FFB347',0,p,{opacity:0});
  CI(700,1090,22,C.gold,p);CI(700,1090,10,'#C99A3A',p);P5.ring=G({opacity:0},p);CI(700,1090,44,'none',P5.ring,{stroke:C.gold,'stroke-width':6});
  P5.smk=[0,1,2].map(i=>puff(p,380+i*150,540,26));
  P5.waves=[0,1,2].map(i=>{const g=G({opacity:0},p);LN(`M ${450+i*90} 960 c -24 -40 24 -70 0 -110 c -24 -40 24 -70 0 -110`,'#FFD877',10,g);return g;});
  P5.hand=bigHand(p,410,1000,1,C.teal);gsap.set(P5.hand,{x:-620});
  P5.no=noSign(p,540,1000,170);
  P5.arrow=G({opacity:0},p);PA('M 270 790 L 110 790 L 110 750 L 30 825 L 110 900 L 110 860 L 270 860 Z','#3F9A6B',P5.arrow,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});
  P5.dk=darkness(p,.32,[[-20,825,330]]);}

/* ============ PANGGUNG 5b — setelah lewat, tutup pintu: api tertahan ============ */
const P5b=scene('tutup');{const p=P5b.g;room(p,'#DCCAA6',1660,'#9C7654');R(-900,-900,2900,150,'#CDB993',0,p);
  R(760,900,190,150,C.wood,8,p);R(774,914,162,122,'#F3E4C4',4,p);CI(855,960,26,C.coral,p);R(930,1500,150,20,C.wood,6,p);R(944,1520,14,140,C.wood2,4,p);R(1052,1520,14,140,C.wood2,4,p);
  R(156,736,348,924,C.wood2,12,p);R(180,760,300,900,'url(#doorFire)',0,p);
  P5b.fl=[[240,1650,2.2],[335,1654,3],[425,1650,2]].map(([x,y,s])=>flameAt(p,x,y,s));
  P5b.smk=[0,1,2].map(i=>puff(p,430,900+i*80,36));
  R(180,1646,300,14,'#FFB347',0,p,{opacity:.9});
  P5b.door=G({},p);R(180,760,300,900,C.wood,6,P5b.door);R(206,800,248,360,sh(C.wood,.9),8,P5b.door);R(206,1200,248,400,sh(C.wood,.9),8,P5b.door);CI(446,1210,14,C.gold,P5b.door);
  gsap.set(P5b.door,{scaleX:.12,svgOrigin:'180 1210'});
  P5b.b=character(p,700,1660,1.4,{who:'bapak-p5'});
  P5b.ok=okSign(p,330,1180,90);
  P5b.dk=darkness(p,.3,[[330,1250,560]]);}

/* ============ PANGGUNG 6 — di luar: telepon 113 / 112; jangan masuk lagi ============ */
const P6=scene('luar');{const p=P6.g;Object.assign(P6,yardNight(p));
  P6.back=G({opacity:0},p);LN('M 560 1590 C 500 1540 440 1540 400 1580',C.coral,10,P6.back,{'stroke-dasharray':'24 16'});PA('M 380 1598 L 424 1590 L 398 1556 Z',C.coral,P6.back);
  P6.b=character(p,470,1660,1.4,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.bub=bubble(p,730,740,150,'#16243A');{const q=G({transform:'translate(-30,0)'},P6.bub.inn);TX(760,676,'MEMANGGIL',22,C.mint,q,{'font-family':DIGI});
    P6.numG=G({opacity:0},q);P6.num=TX(760,772,'113',88,C.white,P6.numG,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(760,834,20,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(760,834,22,'#3F9A6B',q);
    PA('M 750 826 C 754 840 766 846 772 842 L 770 836 L 764 836 C 760 832 756 828 756 824 L 756 818 L 750 816 Z',C.white,q);}
  P6.no=noSign(p,307,1360,150);
  P6.th=bubble(p,770,750,140,'#F3E4C4');DOC(G({transform:'translate(770,752) scale(1.12)'},P6.th.inn),'SERTIFIKAT',C.gold);}

/* ============ PANGGUNG 7 — layar ponsel: Denpasar 190 kebakaran, urutan; lalu kamar (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'DENPASAR · 2025',26,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,770) scale(.85)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  P7.pin=G({opacity:0},P7.mapIn);P7.pulse=[0,1].map(i=>CI(36,66,14,'none',P7.pin,{stroke:C.coral,'stroke-width':4}));CI(36,66,12,C.coral,P7.pin);
  P7.fires=[[36,40,.5],[-6,60,.36],[76,52,.36],[30,96,.3]].map(([x,y,s])=>flameAt(P7.mapIn,x,y+34*s,s,0));
  P7.cntG=G({opacity:0},scr);P7.cnt=TX(540,1010,'0',150,C.white,P7.cntG,{'font-family':DIGI});
  P7.lab=G({opacity:0},scr);TX(540,1066,'KEBAKARAN',32,C.coral,P7.lab,{'font-family':DIGI});
  P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#9BD68B',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  P7.slots=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,g=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,g,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',g,{'font-family':DIGI});return g;});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-44,y-62,88,124,'#3A4A5E',10,c.g);R(x-14,y-44,28,88,'#22303C',6,c.g);R(x-11,y+4,22,36,C.coral,5,c.g);BOLT(G({transform:`translate(${x+62},${y-30})`},c.g),.36);LN(`M ${x+42} ${y-58} L ${x+82} ${y-2}`,C.coral,7,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x-84,y-76,168,50,'#8A847C',14,c.g);CI(x+34,y+10,17,C.skin,c.g);LN(`M ${x+18} ${y+24} L ${x-26} ${y+40} L ${x-30} ${y+70}`,C.teal,16,c.g);LN(`M ${x-26} ${y+40} L ${x-56} ${y+70}`,'#3A4A5E',14,c.g);LN(`M ${x+8} ${y+34} L ${x+26} ${y+66}`,C.skin,10,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x+8,y-62,64,128,C.wood,6,c.g);CI(x+22,y+6,6,C.gold,c.g);LN(`M ${x-76} ${y+4} L ${x-14} ${y+4} M ${x-14} ${y+4} l -22 -20 M ${x-14} ${y+4} l -22 20`,'#3F9A6B',12,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-70,y-64,62,124,'#22303C',12,c.g);R(x-63,y-52,48,90,'#7FB8D6',6,c.g);TX(x+38,y+18,'113',44,C.coral,c.g,{'font-family':DIGI});}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('kamar-akhir');{const p=P7k.g;Object.assign(P7k,bedroom(p));P7k.b=character(p,140,1660,1.4,{who:'bapak'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.07,14.20,22.80,29.61,39.64,48.16,59.9];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const sparkAt=(g,at)=>tl.fromTo(g,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0],scale:[.4,1.2,.6]},duration:.18,ease:'none',immediateRender:false},at);

/* ---- P1: masuk kamar, bau gosong; stopkontak berasap; ember air → jangan ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,360,1150,1.3);
idle(P1.b,0);face(P1.b,'senang',0);sway(P1.curt,0,1.5,2);
walk(P1.b,A(0,.0),1.0,(300-140)/1.4);
P1.smell.forEach((s,i)=>drift(s,A(0,.5)+i*.3,{x:-150,y:-80,dur:1.6,peak:.9}));
face(P1.b,'cemas',A(0,1.1));rot(P1.b.Larm,A(0,1.15),-160,.3);rot(P1.b.Lfore,A(0,1.15),-25,.3);
// "ternyata stopkontak di kamar sudah berasap"
rot(P1.b.Larm,A(0,2.05),0,.3);rot(P1.b.Lfore,A(0,2.05),0,.3);P1.smell.forEach(s=>tl.set(s,{display:'none'},A(0,2.0)));cam(P1,A(0,2.0),590,1240,1.75,.8,'power2.inOut');smokeOn(P1,A(0,2.2));face(P1.b,'kaget',A(0,2.5));
[2.9,3.2,3.5].forEach((s,i)=>sparkAt(P1.sp[i%2],A(0,s)));tl.to(P1.scorch,{attr:{opacity:.35},duration:.9},A(0,2.9));
tl.set(P1.fl,{opacity:1},A(0,3.7));tl.fromTo(P1.flGrow,{scale:.05,svgOrigin:'0 30'},{scale:.55,svgOrigin:'0 30',duration:.4,ease:'back.out(2)',immediateRender:false},A(0,3.7));flicker(P1.flIn,A(0,3.7));
// "Mau siram pakai air?"
cam(P1,A(0,4.45),420,1140,1.5,.8,'power2.inOut');face(P1.b,'cemas',A(0,4.7));show(P1.bucket,A(0,4.7),.2);rot(P1.b.Rarm,A(0,4.9),-58,.45);rot(P1.b.Rfore,A(0,4.9),-30,.45);
// "Jangan dulu."
pop(P1.stop,A(0,6.46),.36);face(P1.b,'kaget',A(0,6.5));rot(P1.b.Rarm,A(0,6.62),0,.25);rot(P1.b.Rfore,A(0,6.62),0,.25);
tl.to(P1.stop,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},A(0,6.95));

/* ---- P2a: air menghantarkan listrik → kesetrum ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,470,1040,1.35);
idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);burning(P2,T[1]);sway(P2.curt,T[1],1.5,2);
pop(P2.bub.w,A(1,.1),.4,'0% 100%');drawOn(P2.water,A(1,.6),.5);
// "kamu bisa kesetrum"
tl.fromTo(P2.zig,{opacity:0},{keyframes:{opacity:[0,1,.2,1,.2,1,0]},duration:1.0,ease:'none',immediateRender:false},A(1,2.04));
P2.bolts.forEach((b,i)=>pop(b,A(1,2.1)+i*.15,.25));shake(P2,A(1,2.12),10);face(P2.b,'kaget',A(1,2.1));pop(P2.warn,A(1,2.45),.3);
tl.to(P2.b.root,{keyframes:{x:[0,6,-6,5,-5,0]},duration:.5,ease:'none',onUpdate:P2.b.root.apply},A(1,2.15));

/* ---- P2b: matikan listrik dari meteran ---- */
slide(A(1,3.2),P2,P2m,'x',96);setCam(P2m,540,900,1.5);
tl.fromTo(P2m.m.disk,{rotation:0,svgOrigin:'540 794'},{rotation:360,svgOrigin:'540 794',duration:.55,repeat:2,ease:'none',immediateRender:false},A(1,3.3));
tl.fromTo(P2m.hand,{x:620},{x:0,duration:.45,ease:'power2.out',immediateRender:false},A(1,3.9));
knobOff(P2m.m,A(1,4.95));tl.to(P2m.hand,{y:58,duration:.2,ease:'back.out(2)'},A(1,4.95));
tl.set(P2m.lamp.bulb,{attr:{fill:'#B9B4A6'}},A(1,5.02));tl.to(P2m.lamp.glow,{opacity:0,duration:.12},A(1,5.0));tl.to(P2m.dk.rect,{opacity:.5,duration:.3},A(1,5.0));
tl.to(P2m.hand,{x:720,duration:.4,ease:'power2.in'},A(1,5.5));

/* ---- P3: api kecil → kain basah / APAR; api membesar → keluar ---- */
cut(T[2],P2m,P3);setCam(P3,600,1200,1.3);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);burning(P3,T[2]);
cam(P3,A(2,.1),520,1230,1.9,.8,'power2.inOut');
// "tutup pakai kain basah"
cam(P3,A(2,1.45),620,1200,1.4,.6,'power2.inOut');show(P3.kain,A(2,1.8),.1);rot(P3.b.Larm,A(2,1.72),95,.3);
tl.fromTo(P3.kainIn,{x:230,y:60,rotation:-25},{x:0,y:0,rotation:0,duration:.45,ease:'power2.in',immediateRender:false},A(2,1.85));rot(P3.b.Larm,A(2,2.3),0,.4);
tl.to(P3.flGrow,{scale:.2,svgOrigin:'0 30',duration:.3},A(2,2.3));
P3.steam.forEach((s,i)=>tl.fromTo(s,{opacity:0,y:0},{keyframes:{opacity:[0,.9,0]},y:-170,duration:1.1,ease:'sine.out',immediateRender:false},A(2,2.32)+i*.12));face(P3.b,'datar',A(2,2.6));
// "atau semprot pakai APAR"
cam(P3,A(2,2.9),700,1060,1.3,.6,'power2.inOut');pop(P3.bub.w,A(2,3.05),.35,'0% 100%');
P3.spray.forEach((c,i)=>tl.to(c,{attr:{opacity:.85},duration:.3},A(2,3.5)+i*.12));
// "Kalau api membesar"
hide(P3.bub.w,A(2,4.42),.25);cam(P3,A(2,4.5),600,1180,1.3,.6,'power2.inOut');hide(P3.kain,A(2,4.6),.3);
tl.to(P3.flGrow,{scale:3.2,svgOrigin:'0 30',duration:1.0,ease:'power2.in'},A(2,4.68));
P3.fl2.forEach((f,i)=>{tl.to(f.g,{opacity:1,duration:.3},A(2,5.0)+i*.22);flicker(f.i,A(2,5.0)+i*.22);});
tl.to(P3.dk.hs[0],{attr:{r:640},duration:1},A(2,4.7));face(P3.b,'kaget',A(2,4.9));shake(P3,A(2,5.4),10);
// "jangan dilawan"
pop(P3.no,A(2,6.11),.3);
// "langsung keluar"
hide(P3.no,A(2,7.0),.2);cam(P3,A(2,7.1),1000,1160,1.2,.9,'power2.inOut');
tl.to(P3.door,{scaleX:.1,svgOrigin:'1344 1358',duration:.35,ease:'power2.out'},A(2,7.15));tl.to(P3.dk.hs[1],{attr:{r:400},duration:.4},A(2,7.15));
pop(P3.exit,A(2,7.28),.3);walk(P3.b,A(2,7.3),1.15,(1230-800)/1.4);

/* ---- P4: merunduk di bawah asap; tutup hidung dan mulut ---- */
cut(T[3],P3,P4);setCam(P4,360,1120,1.3);face(P4.b,'cemas',T[3]);sway(P4.plant,T[3],4,1.6);
tl.fromTo(P4.sm.mv,{x:0},{x:-150,duration:2.4,repeat:3,ease:'none',immediateRender:false},T[3]);
tl.fromTo(P4.sm.sw,{x:0},{x:-260,duration:4,repeat:2,ease:'none',immediateRender:false},T[3]);
tl.to(P4.b.head,{keyframes:{r:[0,10,0,10,0]},duration:.5,ease:'none',onUpdate:P4.b.head.apply},A(3,.05));
crouch(P4.b,A(3,.55),.4);rot(P4.b.Larm,A(3,.55),-70,.4);rot(P4.b.Rarm,A(3,.55),-50,.4);
scuttle(P4.b,A(3,1.0),5.4,(700-180)/1.4);
// "karena asap panas berkumpul di atas"
cam(P4,A(3,1.6),540,1040,1.12,.8,'power2.inOut');show(P4.line,A(3,1.95),.3);
P4.hot.forEach((h,i)=>{pop(h,A(3,2.3)+i*.15,.3,'50% 100%');tl.to(h,{y:-30,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},A(3,2.6)+i*.15);});
pop(P4.ok,A(3,3.3),.3);
// "Tutup hidung dan mulut pakai kain basah"
hide([...P4.hot,P4.ok,P4.line],A(3,3.9),.3);cam(P4,A(3,4.0),650,1250,1.5,.7,'power2.inOut');cam(P4,A(3,4.7),860,1250,1.5,1.75,'none');
pop(P4.mask,A(3,4.5),.3);

/* ---- P5a: raba pintu; panas → cari jalan lain ---- */
cut(T[4],P4,P5);setCam(P5,540,1060,1.2);
P5.smk.forEach((s,i)=>drift(s,T[4]+i*.4,{y:-150,x:30,scale:1.6,dur:2.2,peak:.6}));
tl.fromTo(P5.ring,{opacity:0,scale:.6,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0]},scale:1.5,duration:.6,repeat:1,ease:'none',immediateRender:false},A(4,.2));
// "raba dulu pakai punggung tangan"
cam(P5,A(4,1.3),500,1010,1.5,.7,'power2.inOut');
tl.fromTo(P5.hand,{x:-620},{x:0,duration:.5,ease:'power2.out',immediateRender:false},A(4,1.5));
tl.to(P5.hand,{keyframes:{x:[0,-18,0,-18,0]},duration:.9,ease:'sine.inOut'},A(4,2.1));
// "Kalau panas"
tl.to(P5.hot,{attr:{opacity:.4},duration:.4},A(4,3.6));tl.to(P5.under,{attr:{opacity:1},duration:.3},A(4,3.6));
P5.waves.forEach((w,i)=>{show(w,A(4,3.7)+i*.1,.2);tl.to(w,{y:-40,duration:.5,yoyo:true,repeat:5,ease:'sine.inOut'},A(4,3.7)+i*.1);});
tl.to(P5.hand,{x:-140,duration:.15,ease:'power2.out'},A(4,3.85));tl.to(P5.hand,{keyframes:{y:[0,-14,10,-14,10,0]},duration:.6,ease:'none'},A(4,3.95));
// "cari jalan lain"
tl.to(P5.hand,{x:-720,duration:.35,ease:'power2.in'},A(4,4.55));pop(P5.no,A(4,4.5),.3);
cam(P5,A(4,4.7),210,1000,1.2,.7,'power2.inOut');pop(P5.arrow,A(4,5.0),.3,'100% 50%');tl.to(P5.arrow,{x:-30,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut'},A(4,5.35));

/* ---- P5b: setelah lewat, tutup lagi pintunya ---- */
slide(A(4,5.8),P5,P5b,'x',96);setCam(P5b,480,1180,1.3);idle(P5b.b,A(4,6.0));face(P5b.b,'cemas',A(4,6.0));
P5b.fl.forEach(f=>flicker(f.i,A(4,5.9)));P5b.smk.forEach((s,i)=>drift(s,A(4,6.0)+i*.35,{x:260,y:-200,scale:1.7,dur:1.8,peak:.7}));
// "tutup lagi pintunya"
rot(P5b.b.Larm,A(4,7.1),80,.3);rot(P5b.b.Lfore,A(4,7.1),20,.3);
tl.to(P5b.door,{scaleX:1,svgOrigin:'180 1210',duration:.4,ease:'power2.in'},A(4,7.3));shake(P5b,A(4,7.7),8);
P5b.smk.forEach(s=>tl.set(s,{display:'none'},A(4,7.7)));tl.to(P5b.dk.hs[0],{attr:{r:230},duration:.4},A(4,7.5));
rot(P5b.b.Larm,A(4,7.9),0,.3);rot(P5b.b.Lfore,A(4,7.9),0,.3);face(P5b.b,'datar',A(4,7.9));
// "biar api nggak cepat menyebar"
pop(P5b.ok,A(4,8.5),.35);face(P5b.b,'senang',A(4,8.8));

/* ---- P6: di luar — telepon damkar; jangan masuk lagi ---- */
slide(T[5]-.28,P5b,P6,'x',96);setCam(P6,390,1150,1.15);
idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);P6.wfl.forEach(f=>flicker(f,T[5]));P6.smoke.forEach((s,i)=>drift(s,T[5]+i*.6,{x:120,y:-380,scale:2,dur:2.6,peak:.7}));sway(P6.tree,T[5],1.5,2.2);
tl.to(P6.winGlow,{opacity:.7,duration:.3,yoyo:true,repeat:27,ease:'sine.inOut'},T[5]);
walk(P6.b,A(5,.0),1.0,(640-470)/1.4);
// "telepon damkar di 113 atau 112"
cam(P6,A(5,.95),600,1040,1.3,.8,'power2.inOut');rot(P6.b.Rarm,A(5,1.2),-168,.35);rot(P6.b.Rfore,A(5,1.2),-48,.35);show(P6.ph,A(5,1.3),.15);
pop(P6.bub.w,A(5,1.5),.4,'0% 100%');pop(P6.numG,A(5,2.25),.3);
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:20},opacity:.9},{attr:{r:64},opacity:0,duration:.9,repeat:2,ease:'sine.out',immediateRender:false},A(5,1.8)+i*.45));
{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P6.num.textContent=o.v>.5?'112':'113';}},A(5,3.52));}
tl.fromTo(P6.numG,{scale:.6},{scale:1,transformOrigin:'50% 50%',duration:.3,ease:'back.out(3)',immediateRender:false},A(5,3.56));
// "Jangan masuk lagi"
hide(P6.bub.w,A(5,4.78),.25);rot(P6.b.Rarm,A(5,4.8),0,.3);rot(P6.b.Rfore,A(5,4.8),0,.3);hide(P6.ph,A(5,4.8),.1);
cam(P6,A(5,4.85),420,1240,1.25,.6,'power2.inOut');pop(P6.back,A(5,5.08),.3);pop(P6.no,A(5,5.5),.3);
// "biarpun mau ambil sertifikat"
hide([P6.back,P6.no],A(5,6.25),.25);cam(P6,A(5,6.3),620,1040,1.3,.6,'power2.inOut');pop(P6.th.w,A(5,6.6),.4,'0% 100%');
tl.to(P6.b.head,{keyframes:{r:[0,-9,9,-9,9,0]},duration:1.0,ease:'none',onUpdate:P6.b.head.apply},A(5,7.2));face(P6.b,'datar',A(5,7.2));

/* ---- P7: layar ponsel — Denpasar 190 kebakaran; urutan 4 langkah → kamar (loop ke P1) ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);
tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "Denpasar mencatat seratus sembilan puluh kebakaran"
tl.fromTo(P7.pin,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},A(6,2.29));
P7.pulse.forEach((c,i)=>tl.fromTo(c,{attr:{r:14},opacity:.9},{attr:{r:60},opacity:0,duration:1,repeat:2,ease:'sine.out',immediateRender:false},A(6,2.6)+i*.5));
show(P7.cntG,A(6,2.95),.2);count(P7.cnt,A(6,3.0),0,190,1.3,v=>String(Math.round(v)),'power1.out');
P7.fires.forEach((f,i)=>{tl.to(f.g,{opacity:1,duration:.25},A(6,3.1)+i*.3);flicker(f.i,A(6,3.1)+i*.3);});
pop(P7.lab,A(6,4.35),.3);
// "Ingat urutannya"
hide([P7.map,P7.cntG,P7.lab],A(6,5.15),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'DENPASAR · 2025';}},A(6,5.41));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.5)+i*.09,.3));
[6.68,7.92,8.64,9.37].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke kamar (sama dengan awal P1)
slide(A(6,10.78),P7,P7k,'x',96);setCam(P7k,360,1150,1.3);idle(P7k.b,A(6,10.8));face(P7k.b,'senang',A(6,10.8));sway(P7k.curt,A(6,10.8),1.5,2);
tl.to({},{duration:.01},DUR-.01);
