/* ---------- perkakas episode: gunung meletus (hujan abu) ---------- */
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


/* ================= EPISODE: GUNUNG MELETUS — HUJAN ABU ================= */
lgrad('skyAsh','#8C8983','#D3CEC4');
const ASH='#C9C4B8',ASH2='#9A958B',ASHD='#7C776E';
/* abu turun pelan: titik abu-abu di kotak ber-clip */
function ashBox(par,x0,x1,y0,y1,n=40){const clip='ac'+(MID++);const cp=N('clipPath',{id:clip},defsS);R(x0,y0,x1-x0,y1-y0,'#fff',0,cp);
  const g=G({'clip-path':`url(#${clip})`},par),mv=G({},g),H=y1-y0;
  for(let k=0;k<2;k++)for(let i=0;i<n;i++){const x=x0+((i*137)%(x1-x0)),y=y0-H+k*H+((i*71)%H);CI(x,y,3+(i%4)*1.6,i%3?ASH2:'#E2DED3',mv,{opacity:.9});}
  return {mv,H};}
const ashOn=(r,at,dur,period=9)=>tl.fromTo(r.mv,{y:0,x:0},{y:r.H,x:-90,duration:period,repeat:Math.ceil(dur/period),ease:'none',immediateRender:false},at);
const addAsh=(sc,n=70,b=[-800,1900,-400,2500])=>{sc.ash=ashBox(sc.g,b[0],b[1],b[2],b[3],n);};
/* gunung + kolom abu; titik asal = kawah */
function volcano(p,x,y,s=1){const o={},g=G({transform:`translate(${x},${y}) scale(${s})`},p);
  o.plume=G({},g);[[0,-90,95,'#6A6662'],[-80,-190,105,'#5E5B58'],[90,-260,115,'#6A6662'],[-10,-360,135,'#5E5B58'],[-150,-350,95,'#77736E'],[150,-440,105,'#77736E'],[30,-500,120,'#6A6662']].forEach(([dx,dy,r,c])=>CI(dx,dy,r,c,o.plume));
  PA('M -470 620 L -130 50 C -100 4 -64 -6 -44 4 L 44 4 C 64 -6 100 4 130 50 L 470 620 Z','#6E6A66',g);
  PA('M -130 50 C -100 4 -64 -6 -44 4 L 44 4 C 64 -6 100 4 130 50 L 80 120 L 30 80 L -20 130 L -80 86 Z',ASH2,g);
  LN('M -40 4 L 40 4','#E0714F',8,g);return o;}
function house(p,x){const o={};R(x-210,1240,420,420,'#E9DCC0',0,p);PA(`M ${x-250} 1250 L ${x} 1070 L ${x+250} 1250 Z`,'#B4553A',p);
  PA(`M ${x-250} 1250 L ${x} 1070 L ${x+250} 1250 L ${x+228} 1250 L ${x} 1092 L ${x-228} 1250 Z`,ASH,p);EL(x,1090,40,12,ASH,p);
  R(x-150,1300,110,100,'#6F84A0',6,p,{stroke:C.cream,'stroke-width':8});LN(`M ${x-95} 1300 L ${x-95} 1400`,C.cream,6,p);
  R(x+10,1410,130,250,'#4A4640',4,p);o.door=R(x+10,1410,24,250,C.wood,4,p);R(x-220,1648,440,14,ASH,4,p);return o;}
function motor(p,x,y){const g=G({},p);[[x-110],[x+110]].forEach(([cx])=>{CI(cx,y-42,42,'#2C2A2E',g);CI(cx,y-42,18,C.metal,g);CI(cx,y-58,30,'none',g,{stroke:ASH,'stroke-width':6,'stroke-dasharray':'30 200'});});
  PA(`M ${x-120} ${y-60} L ${x-60} ${y-120} L ${x+70} ${y-120} L ${x+110} ${y-60} Z`,C.coral,g);R(x-100,y-150,140,28,'#2C2A2E',12,g);R(x-102,y-162,144,16,ASH,8,g);
  LN(`M ${x+80} ${y-120} L ${x+120} ${y-200} M ${x+100} ${y-200} L ${x+150} ${y-200}`,'#3A4A5E',10,g);CI(x+130,y-170,14,C.flame,g);EL(x+125,y-212,30,8,ASH,g);return g;}
/* perlengkapan: masker N95, kacamata pelindung, lengan panjang */
function gear(ch,{mask=true,gog=true,sleeve=true,shirt=C.teal}={}){const o={},h=ch.head.el;
  if(mask){o.mask=G({opacity:0},h);LN('M -60 -66 L -74 -84 M 60 -66 L 74 -84','#EDEBE2',4,o.mask);
    PA('M -60 -70 C -30 -80 30 -80 60 -70 C 62 -38 40 -8 0 -4 C -40 -8 -62 -38 -60 -70 Z','#F7F7F2',o.mask,{stroke:'#BFC6C9','stroke-width':4});LN('M -40 -48 C -14 -40 14 -40 40 -48','#BFC6C9',4,o.mask);CI(30,-50,6,'#BFC6C9',o.mask);}
  if(gog){o.gog=G({opacity:0},h);LN('M -76 -88 L 76 -88','#2C2A2E',7,o.gog);R(-60,-108,52,40,'#BFE6F2',14,o.gog,{opacity:.75,stroke:'#2C2A2E','stroke-width':6});R(8,-108,52,40,'#BFE6F2',14,o.gog,{opacity:.75,stroke:'#2C2A2E','stroke-width':6});
    LN('M -50 -100 L -40 -92 M 18 -100 L 28 -92',C.white,4,o.gog);}
  if(sleeve){o.sl=[['Lfore',shirt],['Rfore',sh(shirt,.86)]].map(([k,c])=>{const g=G({opacity:0},ch[k].el);R(-17,-14,34,84,c,14,g);R(-18,62,36,12,sh(c,.8),6,g);return g;});}
  return o;}
const gearOn=(o,at)=>{if(o.mask)show(o.mask,at,.2);if(o.gog)show(o.gog,at,.2);if(o.sl)o.sl.forEach(g=>show(g,at,.2));};
function shards(p,cx,cy,s=1){const g=G({},p);[[0,0,1],[-70,40,.7],[60,-50,.6],[70,60,.5],[-60,-60,.55]].forEach(([dx,dy,k])=>{const q=G({transform:`translate(${cx+dx*s},${cy+dy*s}) scale(${k*s})`},g);
  PA('M -40 -50 L 10 -60 L 50 -10 L 30 50 L -20 40 L -10 0 L -55 -10 Z',ASH2,q,{stroke:ASHD,'stroke-width':4,'stroke-linejoin':'round'});LN('M -30 -40 L 6 -48 L 36 -12',C.white,5,q,{opacity:.8});});return g;}

/* luar rumah: gunung di kejauhan, abu di atap & motor */
function outside(p){const o={};R(-900,-900,3200,2600,'url(#skyAsh)',0,p);
  o.vol=volcano(p,820,1000,.95);PA('M -900 1560 C -500 1500 200 1540 700 1500 C 1100 1470 1500 1520 2300 1500 L 2300 1700 L -900 1700 Z','#9C9F8E',p);
  R(-900,1660,3200,1000,'#B5B2A5',0,p);R(-900,1660,3200,16,ASH,0,p);for(let i=0;i<22;i++){const x=-560+i*90,y=1720+(i*47)%160;EL(x,y,40,8,ASH,p);}
  Object.assign(o,house(p,0));o.motor=motor(p,540,1664);return o;}

/* ============ PANGGUNG 1 — langit kelabu, abu di atap & motor; mau keluar lihat-lihat? jangan dulu ============ */
function buildOpen(sc){const p=sc.g;Object.assign(sc,outside(p));sc.b=character(p,74,1660,1.4,{who:'bapak'});addAsh(sc);}
const P1=scene('luar');buildOpen(P1);
P1.stop=G({opacity:0},G({transform:'translate(430,1010)'},P1.g));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));

/* ============ PANGGUNG 2 — abu itu tajam; tetap di dalam, tutup pintu & jendela, matikan kipas ============ */
const P2=scene('ruang');{const p=P2.g;room(p,C.wall,1660,C.wood);
  R(-60,1170,220,490,C.wood2,6,p);R(-46,1184,192,476,'#A7A296',0,p);P2.doorAsh=ashBox(p,-46,146,1184,1660,10);
  P2.door=G({},p);R(-46,1184,192,476,C.wood,4,P2.door);R(-26,1210,152,180,sh(C.wood,.9),6,P2.door);CI(120,1440,10,C.gold,P2.door);gsap.set(P2.door,{svgOrigin:'-46 1420',scaleX:.08});
  R(392,972,296,356,C.cream,8,p);R(408,988,264,324,'#A7A296',0,p);P2.winAsh=ashBox(p,408,672,988,1312,16);
  R(410,990,128,320,'#D6E9EE',0,p,{opacity:.35});LN('M 540 990 L 540 1310',C.cream,6,p);
  P2.paneW=G({},p);P2.pane=G({},P2.paneW);R(542,990,128,320,'#D6E9EE',0,P2.pane,{opacity:.45});R(542,990,128,320,'none',0,P2.pane,{stroke:C.cream,'stroke-width':8});LN('M 570 1020 L 600 990 M 570 1060 L 640 990',C.white,5,P2.pane,{opacity:.7});
  gsap.set(P2.pane,{x:-128});
  P2.inG=G({},p);P2.inAsh=[0,1,2,3,4,5].map(i=>{const g=G({},P2.inG);CI(610+(i%3)*20,1150+(i*37)%120,4+(i%3),ASH2,g);return g;});
  // kipas angin berdiri
  EL(740,1652,80,14,'#5D6B78',p);R(732,1330,16,322,'#8E9A9C',6,p);P2.fanBtn=CI(770,1640,9,'#5FBF7A',p);
  P2.bl=J(G({},p),740,1290);[0,120,240].forEach(a=>EL(0,-38,22,40,'#BFE3EA',P2.bl.el,{transform:`rotate(${a})`,opacity:.9}));CI(740,1290,16,'#5D6B78',p);
  CI(740,1290,82,'none',p,{stroke:'#8E9A9C','stroke-width':6});[0,45,90,135].forEach(a=>LN(`M ${740-80*Math.cos(a*Math.PI/180)} ${1290-80*Math.sin(a*Math.PI/180)} L ${740+80*Math.cos(a*Math.PI/180)} ${1290+80*Math.sin(a*Math.PI/180)}`,'#8E9A9C',2,p,{opacity:.6}));
  P2.wind=[0,1,2].map(i=>LN(`M ${620-i*0} ${1250+i*40} C 580 ${1240+i*40} 540 ${1270+i*40} 500 ${1255+i*40}`,'#FFFFFF',5,G({opacity:0},p),{opacity:.8}).parentNode);
  P2.b=character(p,330,1660,1.4,{who:'bapak-p2'});
  P2.bub=bubble(p,580,1000,150,'#E9E4D8');shards(P2.bub.inn,580,1000,1.1);
  P2.ok=okSign(p,540,930,46);}

/* ============ PANGGUNG 3 — tutup bak mandi, ember, tempat air minum ============ */
const P3=scene('air');{const p=P3.g;R(-900,-900,3200,2560,'#DCE8E6',0,p);for(let i=0;i<30;i++)LN(`M ${-900+i*110} 300 L ${-900+i*110} 1660`,'#C7D8D5',3,p);for(let j=0;j<14;j++)LN(`M -900 ${300+j*110} L 2300 ${300+j*110}`,'#C7D8D5',3,p);
  R(-900,1660,3200,1000,'#AFBDBB',0,p);R(-900,1640,3200,22,'#97A6A4',0,p);
  R(540,860,360,300,C.cream,8,p);R(556,876,328,268,'#A7A296',0,p);P3.winAsh=ashBox(p,556,884,876,1144,18);LN('M 720 876 L 720 1144',C.cream,6,p);
  // bak mandi
  R(200,1380,320,280,'#7FB8C9',10,p);for(let i=1;i<4;i++)LN(`M ${200+i*80} 1380 L ${200+i*80} 1660`,'#6AA3B4',3,p);LN('M 200 1470 L 520 1470 M 200 1560 L 520 1560','#6AA3B4',3,p);EL(360,1392,150,12,'#BFE6F2',p);
  P3.lid1=G({opacity:0},p);R(184,1350,352,34,C.wood,8,P3.lid1);R(330,1334,60,18,C.wood2,6,P3.lid1);
  // ember
  PA('M 580 1500 L 700 1500 L 686 1660 L 594 1660 Z','#3F7FA0',p);EL(640,1500,62,12,'#BFE6F2',p);LN('M 580 1500 C 590 1440 690 1440 700 1500','#2C5E78',5,p);
  P3.lid2=G({opacity:0},p);EL(640,1496,70,16,'#2C5E78',P3.lid2);R(626,1474,28,14,'#2C5E78',5,P3.lid2);
  // meja + teko air minum
  R(780,1430,330,22,C.wood2,6,p);R(800,1452,18,208,C.wood2,4,p);R(1072,1452,18,208,C.wood2,4,p);
  PA('M 880 1430 L 890 1290 C 900 1260 1000 1260 1010 1290 L 1020 1430 Z','#BFE3F2',p,{opacity:.9,stroke:'#7FB8D6','stroke-width':5});LN('M 1012 1310 C 1060 1320 1060 1390 1016 1400','#7FB8D6',8,p);
  PA('M 890 1350 L 1012 1350 L 1018 1428 L 884 1428 Z','#7FC6DD',p,{opacity:.8});
  P3.lid3=G({opacity:0},p);EL(950,1280,66,14,'#E0714F',P3.lid3);CI(950,1262,12,'#E0714F',P3.lid3);
  P3.b=character(p,120,1660,1.4,{who:'bapak-p3'});
  P3.oks=[[360,1260],[640,1380],[950,1160]].map(([x,y])=>okSign(p,x,y,44));}

/* ============ PANGGUNG 4 — terpaksa keluar: masker, kacamata, lengan panjang; hindari motor ============ */
const P4=scene('keluar');{const p=P4.g;Object.assign(P4,outside(p));P4.b=character(p,200,1660,1.4,{who:'bapak-p4'});P4.gear=gear(P4.b);
  P4.no=noSign(p,560,1500,150);addAsh(P4,90);}

/* ============ PANGGUNG 5 — abu masuk mata: jangan dikucek, bilas, puskesmas ============ */
const P5=scene('mata');{const p=P5.g;R(-900,-900,3200,3600,'url(#skyAsh)',0,p);R(-900,1500,3200,2000,'#B5B2A5',0,p);
  P5.b=character(p,470,2330,2.6,{who:'bapak-p5'});
  P5.grain=CI(220,820,15,ASH2,p,{opacity:0,stroke:ASHD,'stroke-width':2});
  P5.fistW=G({opacity:0},p);P5.fist=G({},P5.fistW);EL(372,1158,46,54,C.skin,P5.fist,{stroke:sh(C.skin,.8),'stroke-width':4});[0,1,2].forEach(i=>LN(`M ${352+i*18} 1118 L ${352+i*18} 1140`,sh(C.skin,.75),4,P5.fist));R(330,1196,70,140,C.skin,30,P5.fist);
  P5.no=noSign(p,397,1134,120);
  P5.bot=G({opacity:0},p);{const q=G({transform:'translate(720,880) rotate(-115)'},P5.bot);R(-34,-60,68,130,'#BFE6F2',20,q,{stroke:'#7FB8D6','stroke-width':5,opacity:.95});R(-16,-84,32,26,'#3F7FA0',6,q);R(-34,-10,68,34,'#5AABB8',0,q,{opacity:.7});}
  P5.stream=LN('M 628 914 C 560 930 470 1010 412 1112','#8FD0E8',16,p,{'stroke-dasharray':'34 20',opacity:0});
  P5.drops=[0,1,2].map(i=>CI(400,1160,9,'#8FD0E8',p,{opacity:0}));
  P5.bub=bubble(p,740,740,150,'#BFDDE3');{const q=P5.bub.inn;R(620,760,240,130,C.cream,6,q);PA('M 600 770 L 740 690 L 880 770 Z','#5D8B70',q);R(700,800,80,90,'#6F84A0',4,q);
    R(724,700,32,72,'#3F9A6B',4,q);R(704,720,72,32,'#3F9A6B',4,q);TX(740,788,'PUSKESMAS',20,C.ink,q,{'font-family':DIGI});}
  addAsh(P5,60);}

/* ============ PANGGUNG 6 — jangan sapu kering; semprot tipis, kumpulkan, pel basah ============ */
const P6=scene('bersih');{const p=P6.g;R(-900,-900,3200,2560,'#E4D6BA',0,p);R(-900,1180,3200,20,C.wood2,0,p);
  R(620,980,260,300,C.cream,8,p);R(636,996,228,268,'#A7A296',0,p);P6.winAsh=ashBox(p,636,864,996,1264,14);LN('M 750 996 L 750 1264',C.cream,6,p);
  R(-900,1660,3200,1000,'#BFB6A6',0,p);for(let i=0;i<30;i++)LN(`M ${-900+i*120} 1660 L ${-960+i*120} 2400`,'#ADA393',3,p);
  P6.wet=R(360,1668,420,40,'#9FD3E6',10,p,{opacity:0});gsap.set(P6.wet,{svgOrigin:'360 1688',scaleX:0});
  P6.pileW=G({},p);P6.pile=G({},P6.pileW);[[440,1690,70],[540,1696,90],[650,1690,70],[500,1676,50],[600,1678,54]].forEach(([x,y,r])=>EL(x,y,r,r*.24,ASH2,P6.pile));
  P6.pileT=[[470,1682],[560,1688],[630,1680]].map(([x,y])=>EL(x,y,40,6,'#E2DED3',P6.pile,{opacity:.8}));
  gsap.set(P6.pile,{svgOrigin:'800 1690'});
  P6.bin=G({},p);R(780,1580,120,96,'#5D6B78',10,P6.bin);R(770,1572,140,14,'#3A4A5E',6,P6.bin);P6.binLid=G({opacity:0},p);R(770,1556,140,20,'#3A4A5E',8,P6.binLid);R(822,1540,36,18,'#3A4A5E',6,P6.binLid);
  P6.b=character(p,300,1660,1.25,{who:'bapak-p6'});P6.gear=gear(P6.b);['mask','gog'].forEach(k=>P6.gear[k].setAttribute('opacity',1));P6.gear.sl.forEach(g=>g.setAttribute('opacity',1));
  const hand=P6.b.Rhand.el;
  P6.broom=G({},hand);LN('M 0 -6 L 110 190',C.wood,9,P6.broom);PA('M 92 176 L 70 222 L 150 222 L 128 176 Z','#D9B45A',P6.broom);
  P6.spray=G({opacity:0},hand);R(-18,-30,36,70,'#7FC6DD',10,P6.spray);R(-10,-50,24,22,C.coral,4,P6.spray);R(12,-48,26,10,C.coral,3,P6.spray);
  P6.mop=G({opacity:0},hand);LN('M 0 -6 L 110 190',C.metal,8,P6.mop);R(70,186,100,22,'#3F7FA0',8,P6.mop);[0,1,2,3,4].forEach(i=>LN(`M ${78+i*20} 206 L ${74+i*20} 232`,C.cream,8,P6.mop));
  P6.dust=[0,1,2,3].map(i=>{const g=G({opacity:0},p);EL(460+i*60,1620-i*20,60,36,ASH,g,{opacity:.85});EL(500+i*60,1600-i*20,44,28,'#E2DED3',g,{opacity:.85});return g;});
  P6.mist=G({opacity:0},p);for(let i=0;i<16;i++)CI(440+(i*53)%300,1520+(i*37)%150,4+(i%3)*2,'#9FD3E6',P6.mist,{opacity:.8});
  P6.no=noSign(p,560,1480,120);P6.ok=okSign(p,560,1470,56);
  P6.shine=[0,1,2].map(i=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${430+i*140},${1680}) scale(.5)`},g));return g;});}

/* ============ PANGGUNG 7 — layar ponsel: Anak Krakatau Sep 2026; empat kartu urutan; lalu kembali ke luar (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#E2DDD2',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#EEEAE0',p,{opacity:.8}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'ANAK KRAKATAU',28,C.gold,scr,{'font-family':DIGI});P7.sub=TX(540,672,'SEPTEMBER 2026',20,C.mint,scr,{'font-family':DIGI});
  P7.map=G({},scr);
  PA('M 320 650 C 370 690 430 750 474 806 C 500 846 486 884 456 902 C 416 922 362 904 320 882 Z','#5C9C6A',P7.map,{stroke:C.mint,'stroke-width':3});
  PA('M 560 880 C 590 850 640 850 690 860 C 720 866 740 870 760 872 L 760 1000 C 720 1010 660 1000 620 990 C 590 980 566 950 560 920 Z','#5C9C6A',P7.map,{stroke:C.mint,'stroke-width':3});
  PA('M 500 948 L 522 914 L 544 948 Z','#8E8A84',P7.map,{stroke:C.cream,'stroke-width':2});
  P7.plume=[0,1,2].map(i=>CI(522+i*16,900-i*26,14+i*6,ASH2,P7.map,{opacity:0}));
  P7.arr=[['M 540 890 C 580 870 600 880 612 900',C.cream],['M 548 880 C 600 830 650 820 690 826',C.cream],['M 548 896 C 610 900 660 930 700 950',C.cream]].map(([d,c])=>LN(d,c,5,P7.map,{'stroke-dasharray':'10 8',opacity:0}));
  P7.labs=[[612,912,612,950,'BANTEN'],[690,858,672,838,'JAKARTA'],[704,958,700,994,'JABAR']].map(([x,y,tx,ty,t])=>{const g=G({opacity:0},P7.map);CI(x,y,8,C.coral,g);TX(tx,ty,t,22,C.white,g,{'font-family':DIGI});return g;});
  P7.ashS=ashBox(P7.map,520,760,700,1060,14);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.teal,'#5AABB8',C.gold,C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;PA(`M ${x-70} ${y-6} L ${x} ${y-66} L ${x+70} ${y-6} Z`,'#B4553A',c.g);R(x-56,y-6,112,72,'#E9DCC0',0,c.g);R(x-14,y+16,28,50,C.wood,3,c.g);[[x-50,y-60],[x+40,y-74],[x+62,y-40]].forEach(([a,b])=>CI(a,b,6,ASH2,c.g));}
  {const c=P7.cards[1],x=c.cx,y=c.cy;PA(`M ${x-50} ${y-20} L ${x+50} ${y-20} L ${x+40} ${y+64} L ${x-40} ${y+64} Z`,'#3F7FA0',c.g);EL(x,y-24,60,14,'#2C5E78',c.g);R(x-12,y-44,24,14,'#2C5E78',5,c.g);LN(`M ${x} ${y-86} L ${x} ${y-56} M ${x-12} ${y-68} L ${x} ${y-56} L ${x+12} ${y-68}`,C.coral,7,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;CI(x,y,62,C.skin,c.g);R(x-50,y-32,42,30,'#BFE6F2',10,c.g,{stroke:'#2C2A2E','stroke-width':5});R(x+8,y-32,42,30,'#BFE6F2',10,c.g,{stroke:'#2C2A2E','stroke-width':5});
    PA(`M ${x-44} ${y+6} C ${x-20} ${y} ${x+20} ${y} ${x+44} ${y+6} C ${x+44} ${y+34} ${x+24} ${y+54} ${x} ${y+56} C ${x-24} ${y+54} ${x-44} ${y+34} ${x-44} ${y+6} Z`,'#F7F7F2',c.g,{stroke:'#BFC6C9','stroke-width':4});}
  {const c=P7.cards[3],x=c.cx,y=c.cy;EL(x+10,y+50,64,14,ASH2,c.g);[[x-40,y-50],[x-10,y-66],[x+20,y-48]].forEach(([a,b])=>PA(`M ${a} ${b-16} C ${a+10} ${b} ${a+10} ${b+12} ${a} ${b+12} C ${a-10} ${b+12} ${a-10} ${b} ${a} ${b-16} Z`,'#7FC6DD',c.g));
    LN(`M ${x+60} ${y-50} L ${x+10} ${y+30}`,C.wood,7,c.g);PA(`M ${x+2} ${y+20} L ${x-20} ${y+54} L ${x+30} ${y+54} L ${x+24} ${y+28} Z`,'#D9B45A',c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('luar-akhir');buildOpen(P7k);

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.69,16.30,22.13,30.55,37.86,47.11,60.48];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const plumeOn=(o,at,dur)=>tl.fromTo(o.plume,{scale:1,y:0},{scale:1.06,y:-14,svgOrigin:'0 -200',duration:1.6,yoyo:true,repeat:Math.ceil(dur/1.6),ease:'sine.inOut',immediateRender:false},at);
function openStart(sc,at,dur){idle(sc.b,at);face(sc.b,'datar',at);ashOn(sc.ash,at,dur);plumeOn(sc.vol,at,dur);}

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,700,960,1.0);openStart(P1,0,T[1]+.6);
// "atap dan motor tertutup debu halus dari gunung yang meletus"
cam(P1,A(0,1.5),330,1280,1.2,1.6,'power2.inOut');
// "Mau keluar lihat-lihat?"
face(P1.b,'senang',A(0,5.2));walk(P1.b,A(0,5.3),1.17,(240-74)/1.4);rot(P1.b.Rarm,A(0,6.2),-110,.3);rot(P1.b.Rfore,A(0,6.2),-30,.3);
// "Jangan dulu."
pop(P1.stop,A(0,7.1),.36);face(P1.b,'kaget',A(0,7.12));rot(P1.b.Rarm,A(0,7.3),0,.25);rot(P1.b.Rfore,A(0,7.3),0,.25);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,420,1250,1.2);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);
ashOn(P2.doorAsh,T[1]-.3,T[2]-T[1]);ashOn(P2.winAsh,T[1]-.3,T[2]-T[1]);P2.inAsh.forEach((g,i)=>drift(g,T[1]+i*.3,{x:-90,y:260,dur:2.2,peak:.9}));
spin(P2.bl,T[1]-.3,.3);P2.wind.forEach((w,i)=>tl.fromTo(w,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.8,repeat:7,ease:'none',immediateRender:false},T[1]+i*.25));
// "Partikel abu vulkanik itu tajam."
pop(P2.bub.w,A(1,.3),.35,'0% 100%');jiggle(P2.bub.inn.lastChild,A(1,.8),1.2,4,{origin:'50% 50%'});
// "Tetap di dalam rumah, tutup pintu"
hide(P2.bub.w,A(1,2.5),.2);cam(P2,A(1,2.55),280,1260,1.2,.7,'power2.inOut');walk(P2.b,A(1,2.65),.78,-110/1.4);
rot(P2.b.Larm,A(1,3.5),50,.25);tl.to(P2.door,{scaleX:1,duration:.35,ease:'power2.in'},A(1,3.9));hide(P2.doorAsh.mv.parentNode,A(1,4.2),.1);rot(P2.b.Larm,A(1,4.1),0,.25);shake(P2,A(1,4.25),5);
// "dan jendela"
walk(P2.b,A(1,4.3),.78,200/1.4);cam(P2,A(1,4.3),500,1260,1.2,.8,'power2.inOut');tl.to(P2.pane,{x:0,duration:.35,ease:'power2.out'},A(1,5.0));hide(P2.inG,A(1,5.0),.3);
// "lalu matikan kipas angin"
rot(P2.b.Rarm,A(1,5.8),-62,.3);tl.to(P2.fanBtn,{attr:{fill:C.coral},duration:.1},A(1,6.1));tl.set(P2.wind.map(w=>w.firstChild),{opacity:0},A(1,6.1));
tl.set(P2.bl.el,{display:'none'},A(1,6.1));P2.bl2=J(G({},P2.g),740,1290);[0,120,240].forEach(a=>EL(0,-38,22,40,'#BFE3EA',P2.bl2.el,{transform:`rotate(${a})`,opacity:.9}));P2.bl2.el.style.display='none';
tl.set(P2.bl2.el,{display:'block'},A(1,6.1));rot(P2.bl2,A(1,6.1),300,1.4,'power3.out');rot(P2.b.Rarm,A(1,6.4),0,.3);pop(P2.ok,A(1,6.5),.3);face(P2.b,'senang',A(1,6.5));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,420,1260,1.2);idle(P3.b,T[2]);face(P3.b,'datar',T[2]);ashOn(P3.winAsh,T[2],T[3]-T[2]);
// "Tutup juga bak mandi"
rot(P3.b.Rarm,A(2,.4),-60,.3);tl.fromTo(P3.lid1,{opacity:0,y:-70},{opacity:1,y:0,duration:.3,ease:'bounce.out',immediateRender:false},A(2,.7));
// "ember"
cam(P3,A(2,1.35),620,1300,1.3,.5,'power2.inOut');tl.fromTo(P3.lid2,{opacity:0,y:-60},{opacity:1,y:0,duration:.3,ease:'bounce.out',immediateRender:false},A(2,1.65));
// "dan tempat air minum"
cam(P3,A(2,2.1),860,1250,1.25,.5,'power2.inOut');tl.fromTo(P3.lid3,{opacity:0,y:-60},{opacity:1,y:0,duration:.3,ease:'bounce.out',immediateRender:false},A(2,2.75));
// "supaya tidak tercampur abu"
rot(P3.b.Rarm,A(2,3.0),0,.3);cam(P3,A(2,3.5),580,1220,.9,.7,'power2.inOut');P3.oks.forEach((o,i)=>pop(o,A(2,4.0)+i*.2,.3));face(P3.b,'senang',A(2,4.0));

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,330,1250,1.2);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);ashOn(P4.ash,T[3],T[4]-T[3]);plumeOn(P4.vol,T[3],T[4]-T[3]);
// "pakai masker N95"
cam(P4,A(3,1.3),200,1040,1.9,.5,'power2.inOut');pop(P4.gear.mask,A(3,1.9),.3);
// "kacamata"
pop(P4.gear.gog,A(3,3.45),.3);
// "dan baju lengan panjang"
cam(P4,A(3,4.2),300,1250,1.2,.5,'power2.inOut');P4.gear.sl.forEach(g=>show(g,A(3,4.6),.25));rot(P4.b.Larm,A(3,4.7),40,.3);rot(P4.b.Rarm,A(3,4.7),-40,.3);rot(P4.b.Larm,A(3,5.4),0,.3);rot(P4.b.Rarm,A(3,5.4),0,.3);
// "Sebisa mungkin hindari naik motor."
cam(P4,A(3,6.0),420,1280,1.2,.6,'power2.inOut');pop(P4.no,A(3,6.6),.3);face(P4.b,'datar',A(3,6.6));
tl.to(P4.b.head,{keyframes:{r:[0,-7,7,-5,0]},duration:.8,onUpdate:P4.b.head.apply},A(3,6.8));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,470,1150,1.0);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);ashOn(P5.ash,T[4],T[5]-T[4]);
// "Abu masuk ke mata?"
tl.fromTo(P5.grain,{opacity:1,attr:{cx:220,cy:820}},{attr:{cx:397,cy:1132},duration:.8,ease:'power1.in',immediateRender:false},A(4,.1));face(P5.b,'kaget',A(4,.9));
tl.to(P5.b.eyes,{keyframes:[{sy:.1,duration:.08},{sy:1,duration:.1},{sy:.1,duration:.08},{sy:1,duration:.1}],onUpdate:P5.b.eyes.apply},A(4,1.0));
rot(P5.b.Larm,A(4,1.0),-160,.35);rot(P5.b.Lfore,A(4,1.0),-15,.35);tl.set(P5.fistW,{opacity:1},A(4,1.2));tl.fromTo(P5.fist,{x:0,y:30},{keyframes:{x:[0,-14,10,-14,10,0],y:[0,-6,6,-6,6,0]},duration:.5,ease:'none',immediateRender:false},A(4,1.2));tl.set(P5.fistW,{opacity:0},A(4,1.9));
// "Jangan dikucek."
pop(P5.no,A(4,1.65),.3);rot(P5.b.Larm,A(4,1.9),0,.35);rot(P5.b.Lfore,A(4,1.9),0,.35);face(P5.b,'cemas',A(4,2.0));
// "Bilas dengan air bersih"
hide(P5.no,A(4,2.9),.2);show(P5.bot,A(4,3.0),.25);tl.set(P5.stream,{opacity:1},A(4,3.3));tl.fromTo(P5.stream,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':-108},duration:.4,repeat:3,ease:'none',immediateRender:false},A(4,3.3));
P5.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cx:396,cy:1150},opacity:1},{attr:{cx:390,cy:1300},opacity:0,duration:.5,repeat:2,ease:'power1.in',immediateRender:false},A(4,3.4)+i*.16));
tl.to(P5.grain,{opacity:0,duration:.2},A(4,3.6));face(P5.b,'datar',A(4,4.1));
// "dan ke puskesmas kalau masih ada keluhan"
hide([P5.bot,P5.stream],A(4,4.6),.2);cam(P5,A(4,4.6),470,1100,.85,.6,'power2.inOut');pop(P5.bub.w,A(4,4.9),.4,'0% 100%');

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,470,1330,1.2);idle(P6.b,T[5]);face(P6.b,'datar',T[5]);ashOn(P6.winAsh,T[5]-.3,T[6]-T[5]);
// "Jangan sapu abu yang kering."
{const sw=()=>P6.b.Rarm.apply();tl.to(P6.b.Rarm,{keyframes:{r:[0,-16,10,-16,10,0]},duration:1.1,onUpdate:sw},A(5,1.6));}
P6.dust.forEach((d,i)=>tl.fromTo(d,{opacity:0,y:0,scale:.6,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,.95,.6]},y:-150,scale:1.5,duration:1.2,ease:'sine.out',immediateRender:false},A(5,1.8)+i*.1));
pop(P6.no,A(5,2.3),.3);face(P6.b,'kaget',A(5,2.3));
// "Semprot tipis dengan air dulu"
hide(P6.dust,A(5,3.4),.3);hide(P6.no,A(5,3.4),.2);tl.set(P6.broom,{opacity:0},A(5,3.6));tl.set(P6.spray,{opacity:1},A(5,3.6));rot(P6.b.Rarm,A(5,3.7),-35,.3);face(P6.b,'datar',A(5,3.7));
tl.fromTo(P6.mist,{opacity:0},{keyframes:{opacity:[0,1,.6,1,0]},duration:1.6,ease:'none',immediateRender:false},A(5,4.0));tl.fromTo(P6.mist,{y:-20},{y:30,duration:1.6,ease:'none',immediateRender:false},A(5,4.0));
P6.pile.querySelectorAll('ellipse').forEach(e=>{if(e.getAttribute('fill')===ASH2)tl.to(e,{attr:{fill:ASHD},duration:.8},A(5,4.5));});hide(P6.pileT,A(5,4.5),.6);
// "baru dikumpulkan"
rot(P6.b.Rarm,A(5,5.6),0,.3);tl.to(P6.pile,{scaleX:.05,scaleY:.5,opacity:0,duration:1.0,ease:'power2.in'},A(5,5.8));tl.fromTo(P6.binLid,{opacity:0,y:-60},{opacity:1,y:0,duration:.3,ease:'bounce.out',immediateRender:false},A(5,6.9));
// "Lantai cukup dipel basah."
tl.set(P6.spray,{opacity:0},A(5,7.1));tl.set(P6.mop,{opacity:1},A(5,7.1));{const sw=()=>P6.b.Rarm.apply();tl.to(P6.b.Rarm,{keyframes:{r:[0,-14,8,-14,8,0]},duration:1.2,onUpdate:sw},A(5,7.3));}
tl.to(P6.wet,{scaleX:1,opacity:.55,duration:1.2,ease:'power1.inOut'},A(5,7.3));P6.shine.forEach((s,i)=>pop(s,A(5,8.2)+i*.15,.3));pop(P6.ok,A(5,8.5),.3);face(P6.b,'senang',A(5,8.4));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:8,ease:'sine.inOut'},T[6]);ashOn(P7.ashS,T[6],6,6);
// "September lalu, abu Anak Krakatau terbawa angin"
P7.plume.forEach((c,i)=>pop(c,A(6,.3)+i*.2,.35));P7.arr.forEach((a,i)=>{tl.set(a,{opacity:1},A(6,2.0)+i*.15);drawOn(a,A(6,2.0)+i*.15,.7);});
// "sampai Banten, Jakarta, dan Jawa Barat"
[3.1,3.94,4.9].forEach((s,i)=>pop(P7.labs[i],A(6,s),.3));
// "Ingat urutannya"
hide([P7.map,P7.sub],A(6,5.8),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'ANAK KRAKATAU';}},A(6,6.07));}
P7.slots.forEach((g,i)=>pop(g,A(6,6.15)+i*.09,.3));
[7.31,8.33,9.25,10.90].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke luar (sama dengan awal P1)
slide(A(6,12.3),P7,P7k,'x',96);setCam(P7k,700,960,1.0);openStart(P7k,A(6,12.3),1.5);
tl.to({},{duration:.01},DUR-.01);
