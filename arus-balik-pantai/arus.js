/* ---------- perkakas episode: arus balik pantai ---------- */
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

/* ================= EPISODE: TERSERET ARUS BALIK ================= */
const SEA='#3E9DB5',SEA2='#2A7F9C',SAND='#F0DDB0',FOAM='#F4FBFC';
const RIP='M 450 1560 C 462 1300 470 1000 440 800 C 380 700 420 610 540 600 C 660 610 700 700 640 800 C 610 1000 618 1300 630 1560 Z';

/* tampak dari laut: pantai di kejauhan (bisa mengecil), laut, tokoh setengah terendam */
function seaSide(p,shoreS=1){const o={};R(-900,-900,3200,2100,'url(#skyDay)',0,p);o.sun=CI(860,470,60,'#FFD877',p);
  [[160,520,1],[620,430,.8]].forEach(([x,y,s])=>[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,p,{opacity:.9})));
  const sh=G({},p);o.shore=G({},sh);const q=o.shore;
  PA('M -700 1100 C -300 900 100 980 400 940 C 700 900 1100 960 1800 880 L 1800 1100 Z','#86B064',q);
  PA('M -700 1100 L 1800 1100 L 1800 1046 C 1100 1020 400 1026 -700 1056 Z',SAND,q);
  [[150,1050],[980,1046]].forEach(([x,y])=>{LN(`M ${x} ${y} C ${x+8} ${y-60} ${x-6} ${y-110} ${x+10} ${y-160}`,C.wood2,12,q);[-70,-30,10,50,90].forEach(a=>EL(x+10+Math.cos(a*Math.PI/90)*40,y-164+Math.abs(a)*.25,46,13,'#4C8458',q,{transform:`rotate(${a*.6} ${x+10} ${y-160})`}));});
  [[380,C.coral],[620,C.gold]].forEach(([x,c])=>{LN(`M ${x} 1062 L ${x} 1010`,C.ink,4,q);PA(`M ${x-46} 1014 C ${x-30} 968 ${x+30} 968 ${x+46} 1014 Z`,c,q);});
  // pos penjaga pantai + bendera merah-kuning
  R(760,1000,8,62,C.wood2,2,q);R(828,1000,8,62,C.wood2,2,q);R(748,950,100,54,C.cream,6,q);PA('M 740 954 L 798 922 L 856 954 Z',C.rust,q);R(770,966,30,24,'#6F84A0',3,q);
  LN('M 852 950 L 852 880',C.ink,4,q);o.flag=G({},q);R(852,880,46,15,'#E0452A',0,o.flag);R(852,895,46,15,C.gold,0,o.flag);
  gsap.set(o.shore,{scale:shoreS,svgOrigin:'540 1100'});
  R(-900,1100,3200,1600,SEA,0,p);R(-900,1100,3200,10,'#8FD0DC',0,p);
  o.rows=[1170,1250,1340].map((y,k)=>{const g=G({},p);for(let i=0;i<8;i++)LN(`M ${-300+i*230+k*70} ${y} q 40 -14 80 0`,FOAM,5,g,{opacity:.55});return g;});
  o.streak=G({opacity:0},p);for(let i=0;i<7;i++)LN(`M ${120+i*130} ${1180+(i*53)%160} l 0 70`,FOAM,7,o.streak,{opacity:.8});
  return o;}
const seaFront=(sc)=>{sc.front=flood(sc.g,1500,{col:'#4FB0C6',op:.9,amp:14});};
const rowsOn=(o,at,dur)=>o.rows.forEach((g,k)=>tl.fromTo(g,{x:0},{x:60,duration:1.6+k*.3,yoyo:true,repeat:Math.ceil(dur/(1.6+k*.3)),ease:'sine.inOut',immediateRender:false},at));
const bob=(ch,at,dur,amp=14,per=1.1)=>tl.fromTo(ch.root,{y:0},{y:amp,duration:per,yoyo:true,repeat:Math.ceil(dur/per),ease:'sine.inOut',onUpdate:ch.root.apply,immediateRender:false},at);
function swimmer(p,x,y,gr=1950){const b=character(p,x,gr,1.4,{who:'bapak-'+x+'-'+y});b.sd.setAttribute('opacity',0);return b;}
const flail=(ch,at,dur)=>{const n=Math.round(dur/.3);tl.fromTo(ch.Larm,{r:20},{r:165,duration:.3,yoyo:true,repeat:n,ease:'sine.inOut',onUpdate:ch.Larm.apply,immediateRender:false},at);
  tl.fromTo(ch.Rarm,{r:-165},{r:-20,duration:.3,yoyo:true,repeat:n,ease:'sine.inOut',onUpdate:ch.Rarm.apply,immediateRender:false},at);};
function splashes(p,pts){return pts.map(([x,y])=>{const g=G({opacity:0},p);[[-18,-10],[0,-22],[18,-10]].forEach(([dx,dy])=>EL(x+dx,y+dy,7,12,FOAM,g));return g;});}
const splashOn=(arr,at,n=6)=>arr.forEach((g,i)=>tl.fromTo(g,{opacity:0,y:0},{keyframes:{opacity:[0,1,0]},y:-40,duration:.4,repeat:n,ease:'power1.out',immediateRender:false},at+i*.13));

/* tampak atas: pasir di bawah, laut di atas, jalur arus balik di tengah */
function topView(p){const o={};R(-900,-900,3200,2500,SEA,0,p);R(-900,1330,3200,260,'#62BBCB',0,p);
  o.rip=PA(RIP,SEA2,p,{opacity:.9});
  const cid='rp'+(MID++),cp=N('clipPath',{id:cid},defsS);PA(RIP,'#fff',cp);const cg=G({'clip-path':`url(#${cid})`},p);o.flow=G({},cg);
  for(let i=0;i<8;i++)LN(`M 505 ${1640-i*150} l 35 -40 l 35 40`,'#BFE6EE',9,o.flow,{opacity:.85});
  o.foam=[0,1,2,3,4,5].map(i=>CI(490+(i*37)%110,1500-(i%2)*40,9+i%3*3,FOAM,cg,{opacity:0}));
  o.waves=[850,1010,1170,1330].map((y,k)=>{const g=G({},p);for(let i=0;i<5;i++){LN(`M ${-420+i*170+k*20} ${y} q 40 -22 80 0 q 40 22 80 0`,FOAM,9,g);}for(let i=0;i<5;i++){LN(`M ${690+i*170-k*10} ${y} q 40 -22 80 0 q 40 22 80 0`,FOAM,9,g);}return g;});
  // pasir + payung, handuk, pos jaga
  PA('M -900 1570 C -500 1540 -100 1590 300 1560 C 700 1530 1100 1590 2300 1556 L 2300 2700 L -900 2700 Z',SAND,p);PA('M -900 1570 C -500 1540 -100 1590 300 1560 C 700 1530 1100 1590 2300 1556 L 2300 1600 C 1100 1630 700 1570 300 1600 C -100 1630 -500 1580 -900 1610 Z','#FBF3D8',p);
  [[140,1760,C.coral],[720,1800,C.gold],[-180,1880,C.mint]].forEach(([x,y,c])=>{CI(x,y,62,c,p);for(let a=0;a<4;a++)PA(`M ${x} ${y} L ${x+62*Math.cos(a*1.57)} ${y+62*Math.sin(a*1.57)} A 62 62 0 0 1 ${x+62*Math.cos(a*1.57+.785)} ${y+62*Math.sin(a*1.57+.785)} Z`,C.white,p,{opacity:.85});CI(x,y,7,C.ink,p);});
  R(400,1820,70,120,'#7FB8D6',10,p);R(900,1700,110,110,C.cream,10,p,{stroke:C.rust,'stroke-width':8});R(1010,1716,40,16,'#E0452A',0,p);R(1010,1732,40,16,C.gold,0,p);
  return o;}
const flowOn=(o,at,dur)=>tl.fromTo(o.flow,{y:0},{y:-150,duration:.7,repeat:Math.ceil(dur/.7),ease:'none',immediateRender:false},at);
const wavesOn=(o,at,dur)=>o.waves.forEach((g,k)=>tl.fromTo(g,{y:-10},{y:34,duration:1.3,yoyo:true,repeat:Math.ceil(dur/1.3),ease:'sine.inOut',immediateRender:false},at+k*.2));
function swimIcon(p,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),g=G({},o),r={g};
  r.ring=CI(0,6,58,'none',g,{stroke:FOAM,'stroke-width':5,opacity:.6});r.armL=G({},g);LN('M -34 14 L -78 -6',C.skin,16,r.armL);r.armR=G({},g);LN('M 34 14 L 78 -6',C.skin,16,r.armR);
  EL(0,22,46,24,C.teal,g);CI(0,0,30,C.skin,g);PA('M -30 -2 C -30 -40 30 -40 30 -2 C 14 -16 -14 -16 -30 -2 Z',C.ink,g);return r;}
const stroke=(ic,at,dur)=>{const n=Math.round(dur/.35);tl.fromTo(ic.armL,{rotation:-25,svgOrigin:'-34 14'},{rotation:40,svgOrigin:'-34 14',duration:.35,yoyo:true,repeat:n,ease:'sine.inOut',immediateRender:false},at);
  tl.fromTo(ic.armR,{rotation:25,svgOrigin:'34 14'},{rotation:-40,svgOrigin:'34 14',duration:.35,yoyo:true,repeat:n,ease:'sine.inOut',immediateRender:false},at);};
const arrowUp=(p,x,y,col=C.coral)=>{const g=G({opacity:0},p);PA(`M ${x-30} ${y+90} L ${x-30} ${y} L ${x-66} ${y} L ${x} ${y-80} L ${x+66} ${y} L ${x+30} ${y} L ${x+30} ${y+90} Z`,col,g,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});return g;};

/* ============ P1 — berenang, terseret ke tengah; melawan arus? jangan ============ */
const P1=scene('terseret');{const p=P1.g;Object.assign(P1,seaSide(p,1.5));P1.b=swimmer(p,440,1);
  P1.sp=splashes(p,[[300,1500],[580,1500]]);seaFront(P1);
  P1.arr=arrowUp(p,800,1290);
  P1.stop=G({opacity:0},G({transform:'translate(800,1010)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ P2a — tampak atas: itu arus balik; melawan = tenaga habis ============ */
const P2=scene('arus');{const p=P2.g;Object.assign(P2,topView(p));
  P2.hl=PA(RIP,'none',p,{stroke:C.gold,'stroke-width':9,'stroke-dasharray':'26 16',opacity:0});
  P2.arr=G({opacity:0},p);PA('M 700 930 L 700 1040 L 664 1040 L 730 1120 L 796 1040 L 760 1040 L 760 930 Z',C.coral,P2.arr,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});
  P2.bat=G({opacity:0},p);R(250,860,150,70,'#16243A',12,P2.bat,{stroke:C.white,'stroke-width':6});R(400,880,14,30,C.white,4,P2.bat);P2.batFill=R(262,872,126,46,'#5FBF7A',6,P2.bat);
  P2.ic=swimIcon(p,540,1000,1.1);}

/* ============ P2b — tenang, biarkan badan mengapung ============ */
const P2b=scene('apung');{const p=P2b.g;Object.assign(P2b,seaSide(p,.6));P2b.b=swimmer(p,480,2);seaFront(P2b);
  P2b.z=[0,1,2].map(i=>{const g=G({opacity:0},p);CI(700+i*40,1180-i*50,10+i*5,'none',g,{stroke:C.white,'stroke-width':5});return g;});}

/* ============ P3 — berenang menyamping, sejajar garis pantai ============ */
const P3=scene('menyamping');{const p=P3.g;Object.assign(P3,topView(p));
  P3.par=G({opacity:0},p);LN('M 200 1530 L 960 1530',C.gold,10,P3.par,{'stroke-dasharray':'28 18'});LN('M 200 1090 L 960 1090',C.gold,10,P3.par,{'stroke-dasharray':'28 18'});
  [[260,1310],[900,1310]].forEach(([x,y])=>LN(`M ${x} ${y-190} L ${x} ${y+190} M ${x-18} ${y-160} L ${x} ${y-190} L ${x+18} ${y-160} M ${x-18} ${y+160} L ${x} ${y+190} L ${x+18} ${y+160}`,C.gold,7,P3.par));
  P3.path=LN('M 540 940 L 900 900','#5FE07A',12,p);P3.head=G({opacity:0},p);PA('M 936 896 L 890 868 L 894 926 Z','#5FE07A',P3.head);
  P3.ic=swimIcon(p,540,940,1.1);P3.ok=okSign(p,900,760,60);}

/* ============ P4 — arus tak terasa: ke pantai; pola huruf L ============ */
const P4=scene('ke-pantai');{const p=P4.g;Object.assign(P4,topView(p));
  LN('M 540 940 L 900 900','#5FE07A',12,p,{opacity:.55});
  P4.path=LN('M 900 900 L 900 1500','#5FE07A',12,p);
  P4.L=LN('M 540 940 L 900 900 L 900 1500',C.gold,22,p,{opacity:0});
  P4.ic=swimIcon(p,900,900,1.1);P4.ok=okSign(p,760,1640,64);}

/* ============ P5 — tenaga habis: mengapung, angkat tangan, teriak ke penjaga pantai ============ */
const P5=scene('tolong');{const p=P5.g;Object.assign(P5,seaSide(p,1.0));P5.b=swimmer(p,430,5);
  P5.buoyG=G({opacity:0},p);P5.buoy=G({},G({transform:'translate(770,1470)'},P5.buoyG));CI(0,0,62,C.white,P5.buoy);[0,90,180,270].forEach(a=>PA('M 0 -62 A 62 62 0 0 1 43.8 -43.8 L 21.2 -21.2 A 30 30 0 0 0 0 -30 Z',C.coral,P5.buoy,{transform:`rotate(${a})`}));CI(0,0,30,'#4FB0C6',P5.buoy);
  P5.rope=LN('M 770 1410 C 800 1300 830 1180 850 1080',C.cream,5,p,{opacity:0});
  seaFront(P5);
  P5.shout=[0,1,2].map(i=>LN(`M ${590+i*36} ${1270-i*14} C ${612+i*36} ${1300} ${612+i*36} ${1340} ${590+i*36} ${1370+i*14}`,C.gold,9,G({opacity:0},p)).parentNode);
  P5.bat=G({opacity:0},p);R(180,1010,150,70,'#16243A',12,P5.bat,{stroke:C.white,'stroke-width':6});R(330,1030,14,30,C.white,4,P5.bat);R(192,1022,22,46,C.coral,6,P5.bat);}

/* ============ P6 — sebelum nyebur: kenali ciri arus balik ============ */
const P6=scene('ciri');{const p=P6.g;Object.assign(P6,topView(p));
  P6.ic=swimIcon(p,310,1690,1.1);P6.ic.ring.setAttribute('opacity',0);
  P6.look=G({opacity:0},p);LN('M 350 1640 L 480 1420',C.gold,7,P6.look,{'stroke-dasharray':'18 14'});
  P6.ring=G({opacity:0},p);CI(540,1200,190,'none',P6.ring,{stroke:C.gold,'stroke-width':10,'stroke-dasharray':'30 16'});
  P6.br=[[420,1170,1],[660,1170,-1]].map(([x,y,d])=>{const g=G({opacity:0},p);PA(`M ${x-d*150} ${y-26} L ${x-d*40} ${y-26} L ${x-d*40} ${y-56} L ${x+d*14} ${y} L ${x-d*40} ${y+56} L ${x-d*40} ${y+26} L ${x-d*150} ${y+26} Z`,C.gold,g,{stroke:C.ink,'stroke-width':5,'stroke-linejoin':'round'});return g;});
  P6.no=noSign(p,540,1130,180);P6.ok=okSign(p,290,1290,64);}

/* ============ P7 — layar ponsel: pantai wisata Bali; urutan; lalu laut (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'ARUS BALIK',26,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,800) scale(1.0)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  [[-150,130],[-40,170],[110,150]].forEach(([x,y])=>LN(`M ${x} ${y} q 20 -14 40 0 q 20 14 40 0`,'#62BBCB',6,P7.mapIn));
  P7.pins=[[-6,78],[62,74],[-90,30],[120,46]].map(([x,y])=>{const g=G({opacity:0},P7.mapIn);const pu=CI(x,y,12,'none',g,{stroke:C.coral,'stroke-width':4});CI(x,y,10,C.coral,g);return {g,pu};});
  P7.lab=G({opacity:0},scr);TX(540,1040,'BALI',64,C.white,P7.lab,{'font-family':DIGI});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,'#BFE3EE',16,c);R(cx-96,top+172,192,38,[C.coral,C.mint,C.gold,'#9BD68B'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  const mini=(g,x,y)=>{EL(x,y+14,26,13,C.teal,g);CI(x,y,17,C.skin,g);PA(`M ${x-17} ${y-2} C ${x-17} ${y-24} ${x+17} ${y-24} ${x+17} ${y-2} C ${x+8} ${y-10} ${x-8} ${y-10} ${x-17} ${y-2} Z`,C.ink,g);};
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-80,y+40,160,26,SAND,6,c.g);mini(c.g,x,y-34);LN(`M ${x} ${y-6} L ${x} ${y+30} M ${x} ${y+30} l -14 -16 M ${x} ${y+30} l 14 -16`,C.ink,7,c.g);CI(x,y+4,52,'none',c.g,{stroke:C.coral,'stroke-width':9});LN(`M ${x-36} ${y-32} L ${x+36} ${y+40}`,C.coral,9,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;mini(c.g,x,y-10);LN(`M ${x-46} ${y+8} L ${x-76} ${y-4} M ${x+46} ${y+8} L ${x+76} ${y-4}`,C.skin,12,c.g);[0,1].forEach(k=>LN(`M ${x-70} ${y+38+k*20} q 18 -12 36 0 q 18 12 36 0 q 18 -12 36 0 q 18 12 36 0`,FOAM,6,c.g));}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-80,y+40,160,26,SAND,6,c.g);mini(c.g,x-46,y-20);LN(`M ${x-10} ${y-14} L ${x+70} ${y-14} M ${x+70} ${y-14} l -20 -16 M ${x+70} ${y-14} l -20 16`,'#3F9A6B',11,c.g);LN(`M ${x-70} ${y+24} L ${x+70} ${y+24}`,C.gold,6,c.g,{'stroke-dasharray':'14 10'});}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-80,y+34,160,32,SAND,6,c.g);PA(`M ${x+20} ${y+34} C ${x+30} ${y+4} ${x+70} ${y+4} ${x+80} ${y+34} Z`,C.coral,c.g);mini(c.g,x-36,y-44);LN(`M ${x-36} ${y-18} L ${x-36} ${y+26} M ${x-36} ${y+26} l -16 -18 M ${x-36} ${y+26} l 16 -18`,'#3F9A6B',11,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('laut-akhir');{const p=P7k.g;Object.assign(P7k,seaSide(p,1.5));P7k.b=swimmer(p,440,7);seaFront(P7k);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.23,15.25,20.64,26.43,33.06,41.85,52.5];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const seaLive=(sc,at,dur)=>{rowsOn(sc,at,dur);waveOn(sc.front,at,dur,1.2);tl.fromTo(sc.flag,{scaleX:1,svgOrigin:'852 895'},{scaleX:.8,svgOrigin:'852 895',duration:.4,yoyo:true,repeat:Math.ceil(dur/.4),ease:'sine.inOut',immediateRender:false},at);};

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,480,1230,1.3);
idle(P1.b,0);face(P1.b,'senang',0);seaLive(P1,0,T[1]+.6);bob(P1.b,0,T[1]);
pose(P1.b,{Larm:60,Rarm:-60});tl.fromTo(P1.b.Larm,{r:60},{r:95,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut',onUpdate:P1.b.Larm.apply,immediateRender:false},0);tl.fromTo(P1.b.Rarm,{r:-60},{r:-95,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut',onUpdate:P1.b.Rarm.apply,immediateRender:false},0);
// "tiba-tiba kamu terseret ke tengah laut"
tl.to(P1.shore,{scale:.5,svgOrigin:'540 1100',duration:2.0,ease:'power2.in'},A(0,1.9));show(P1.streak,A(0,2.0),.3);
tl.fromTo(P1.streak,{y:0},{y:160,duration:.5,repeat:11,ease:'none',immediateRender:false},A(0,2.0));hide(P1.streak,A(0,7.4),.3);
face(P1.b,'kaget',A(0,2.3));cam(P1,A(0,2.0),500,1180,1.15,1.6,'sine.inOut');shake(P1,A(0,2.4),8);
// "Refleks berenang sekuat tenaga ke pantai?"
face(P1.b,'cemas',A(0,4.3));flail(P1.b,A(0,4.35),2.3);splashOn(P1.sp,A(0,4.4),5);pop(P1.arr,A(0,4.6),.3,'50% 100%');tl.to(P1.arr,{y:-22,duration:.3,yoyo:true,repeat:5,ease:'sine.inOut'},A(0,4.9));
// "Jangan."
pop(P1.stop,A(0,6.88),.36);face(P1.b,'kaget',A(0,6.9));rot(P1.b.Larm,A(0,7.0),60,.3);rot(P1.b.Rarm,A(0,7.0),-60,.3);

/* ---- P2a ---- */
slide(T[1]-.28,P1,P2,'y',96);setCam(P2,540,1060,1.05);flowOn(P2,T[1]-.3,5);wavesOn(P2,T[1]-.3,5);stroke(P2.ic,T[1],4.2);
tl.fromTo(P2.hl,{opacity:0},{keyframes:{opacity:[0,1,.3,1,.3,1]},duration:1.2,ease:'none',immediateRender:false},A(1,.05));
// "Melawannya cuma bikin tenaga habis"
pop(P2.arr,A(1,1.6),.3,'50% 0%');pop(P2.bat,A(1,1.7),.3);
tl.to(P2.ic.g,{keyframes:{y:[0,40,-20,30,-50,10,-100]},duration:2.2,ease:'sine.inOut'},A(1,1.65));
tl.to(P2.batFill,{attr:{width:22,fill:C.coral},duration:1.9,ease:'none'},A(1,1.8));tl.to(P2.bat,{x:-8,duration:.07,yoyo:true,repeat:7},A(1,3.3));

/* ---- P2b ---- */
slide(A(1,3.95),P2,P2b,'y',96);setCam(P2b,520,1230,1.3);face(P2b.b,'cemas',A(1,3.95));seaLive(P2b,A(1,3.9),3.2);bob(P2b.b,A(1,3.9),3.2,16,1.3);
tl.to(P2b.b.eyes,{keyframes:[{sy:.06,duration:.1},{sy:.06,duration:.5},{sy:1,duration:.1}],onUpdate:P2b.b.eyes.apply},A(1,4.2));face(P2b.b,'datar',A(1,4.3));
// "dan biarkan badan mengapung"
rot(P2b.b.Larm,A(1,5.0),82,.5);rot(P2b.b.Rarm,A(1,5.0),-82,.5);rot(P2b.b.head,A(1,5.1),-8,.5);face(P2b.b,'senang',A(1,5.7));
P2b.z.forEach((g,i)=>tl.fromTo(g,{opacity:0,y:0},{keyframes:{opacity:[0,.9,0]},y:-50,duration:1.0,ease:'sine.out',immediateRender:false},A(1,5.2)+i*.25));

/* ---- P3 ---- */
cut(T[2],P2b,P3);setCam(P3,640,1080,1.05);flowOn(P3,T[2],5.6);wavesOn(P3,T[2],5.6);stroke(P3.ic,T[2],4.4);
drawOn(P3.path,A(2,.35),3.4);tl.to(P3.ic.g,{x:360/1.1,y:-40/1.1,duration:3.5,ease:'sine.inOut'},A(2,.4));
// "sejajar garis pantai"
show(P3.par,A(2,1.72),.3);tl.to(P3.par,{opacity:.35,duration:.25,yoyo:true,repeat:3},A(2,2.1));
// "sampai tarikan arusnya hilang"
hide(P3.par,A(2,3.2),.3);show(P3.head,A(2,3.75),.15);pop(P3.ok,A(2,4.0),.3);

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,700,1140,1.05);flowOn(P4,T[3],6);wavesOn(P4,T[3],6);
// "baru berenang ke pantai"
drawOn(P4.path,A(3,1.9),2.3);stroke(P4.ic,A(3,1.9),2.6);tl.to(P4.ic.g,{y:600/1.1,duration:2.6,ease:'sine.inOut'},A(3,1.95));cam(P4,A(3,2.0),700,1240,1.05,2.2,'sine.inOut');
// "Polanya seperti huruf L"
tl.fromTo(P4.L,{opacity:0},{keyframes:{opacity:[0,.9,.4,.9,.4,.9]},duration:1.4,ease:'none',immediateRender:false},A(3,3.9));pop(P4.ok,A(3,4.7),.3);

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,520,1230,1.3);face(P5.b,'cemas',T[4]);seaLive(P5,T[4],T[5]-T[4]+.4);bob(P5.b,T[4],T[5]-T[4],20,.9);
pop(P5.bat,A(4,.1),.3);tl.to(P5.bat,{opacity:.3,duration:.2,yoyo:true,repeat:3},A(4,.5));hide(P5.bat,A(4,1.4),.2);
// "Mengapung telentang"
rot(P5.b.Larm,A(4,1.5),82,.4);rot(P5.b.Rarm,A(4,1.5),-82,.4);rot(P5.b.head,A(4,1.55),-10,.4);face(P5.b,'datar',A(4,1.6));
// "angkat satu tangan"
rot(P5.b.Rarm,A(4,2.83),-172,.35);tl.to(P5.b.Rfore,{keyframes:{r:[0,-28,22,-28,22,-28,22,0]},duration:3.2,ease:'sine.inOut',onUpdate:P5.b.Rfore.apply},A(4,3.2));
// "dan teriak minta tolong ke penjaga pantai"
face(P5.b,'kaget',A(4,4.12));P5.shout.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.6,repeat:2,ease:'none',immediateRender:false},A(4,4.15)+i*.12));
cam(P5,A(4,4.6),620,1200,1.15,.8,'sine.inOut');tl.set(P5.buoyG,{opacity:1},A(4,5.1));tl.fromTo(P5.buoy,{x:80,y:-400,scale:.25,rotation:-200},{x:0,y:0,scale:1,rotation:0,duration:.8,ease:'power1.in',immediateRender:false},A(4,5.1));
tl.to(P5.buoy,{y:12,duration:.6,yoyo:true,repeat:1,ease:'sine.inOut'},A(4,5.9));face(P5.b,'senang',A(4,6.0));

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'y',96);setCam(P6,470,1330,1.05);flowOn(P6,T[5]-.3,9.4);wavesOn(P6,T[5]-.3,9.4);
// "kenali cirinya"
show(P6.look,A(5,1.0),.3);cam(P6,A(5,1.2),540,1180,1.15,.8,'power2.inOut');pop(P6.ring,A(5,1.3),.35);
// "air terlihat tenang dan lebih gelap di antara ombak"
hide([P6.ring,P6.look],A(5,2.25),.2);tl.to(P6.rip,{attr:{fill:'#1F6C88',opacity:1},duration:.6},A(5,2.4));P6.br.forEach((g,i)=>{pop(g,A(5,3.3)+i*.12,.3);tl.to(g,{x:i?-18:18,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},A(5,3.7));});
// "dengan buih yang hanyut ke tengah"
hide(P6.br,A(5,4.9),.2);P6.foam.forEach((c,i)=>{tl.set(c,{attr:{opacity:.95}},A(5,5.0)+i*.12);tl.to(c,{y:-620,duration:1.9,ease:'power1.in'},A(5,5.0)+i*.12);});cam(P6,A(5,5.1),540,1120,1.1,1.2,'sine.inOut');
// "Jangan berenang di situ."
pop(P6.no,A(5,7.0),.3);pop(P6.ok,A(5,7.6),.3);

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
P7.pins.forEach((q,i)=>{tl.fromTo(q.g,{opacity:0,y:-30},{opacity:1,y:0,duration:.3,ease:'bounce.out',immediateRender:false},A(6,.9)+i*.35);tl.fromTo(q.pu,{attr:{r:12},opacity:.9},{attr:{r:44},opacity:0,duration:.9,repeat:2,ease:'sine.out',immediateRender:false},A(6,1.1)+i*.35);});
pop(P7.lab,A(6,3.1),.3);
// "Ingat urutannya"
hide([P7.map,P7.lab],A(6,3.9),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'ARUS BALIK';}},A(6,4.11));}
P7.slots.forEach((g,i)=>pop(g,A(6,4.2)+i*.09,.3));
[5.34,6.51,7.35,8.52].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke laut (sama dengan awal P1)
slide(A(6,9.75),P7,P7k,'y',96);setCam(P7k,480,1230,1.3);idle(P7k.b,A(6,9.75));face(P7k.b,'senang',A(6,9.75));pose(P7k.b,{Larm:60,Rarm:-60});seaLive(P7k,A(6,9.7),1.2);
tl.to({},{duration:.01},DUR-.01);
