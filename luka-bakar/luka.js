/* ---------- perkakas episode: luka bakar ---------- */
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

/* ================= EPISODE: LUKA BAKAR ================= */
const BURN='#E0604A',WATER='#9FD8EA';
function steamAt(p,x,y){return [0,1].map(i=>{const g=G({opacity:0},p);LN(`M ${x+i*26} ${y} c -14 -26 14 -46 0 -72`,C.steam,7,g);return g;});}
const steamOn=(a,at)=>a.forEach((s,i)=>drift(s,at+i*.6,{y:-70,dur:2.2,peak:.8}));
/* panci mi di atas kompor kanan */
function pot(p){const o={};R(668,1166,144,80,'#5D6B78',14,p);R(656,1158,168,18,'#7E8A88',8,p);R(824,1176,50,12,C.ink,6,p);
  [0,1,2].forEach(i=>LN(`M ${690+i*36} 1162 c 8 -10 16 10 24 0`,C.gold,6,p));o.steam=steamAt(p,712,1140).concat(steamAt(p,770,1140));
  o.drops=[0,1,2,3].map(i=>CI(740+i*8,1150,8,WATER,p,{opacity:0,stroke:C.white,'stroke-width':2}));return o;}
/* tangan besar close-up (skala 2): titik (0,0) = pangkal pergelangan; luka di (30,-6) */
function closeHand(p,x,y,s=2,{ring=false,watch=false,blister=false}={}){const o={};o.g=G({transform:`translate(${x},${y}) scale(${s})`},p);o.in=G({},o.g);bigHand(o.in,0,0,1);
  o.burn=EL(34,-6,30,20,BURN,o.in,{opacity:.85});
  if(watch){o.watch=G({},o.in);R(-6,-42,20,84,'#22303C',6,o.watch);CI(4,0,14,C.metal,o.watch,{stroke:C.ink,'stroke-width':3});}
  if(ring){o.ring=G({},o.in);R(62,-27,9,22,C.gold,3,o.ring,{stroke:'#C99632','stroke-width':2});}
  if(blister){o.bl=EL(34,-10,16,12,'#FBEBDD',o.in,{stroke:'#F3C8B0','stroke-width':2,opacity:0});EL(30,-14,5,3,C.white,o.in);}
  return o;}
function faucet(p,sx,sy){const o={};R(sx-190,sy-130,50,100,C.metal,10,p);R(sx-190,sy-110,214,36,C.metal,18,p);R(sx-16,sy-110,40,96,C.metal,12,p);R(sx-12,sy-22,32,10,'#7E8A88',4,p);
  o.handle=G({},p);R(sx-230,sy-160,130,22,'#8E9A9C',10,o.handle);CI(sx-165,sy-150,14,'#7E8A88',o.handle);return o;}
/* dinding keramik + wastafel; keran di (610,620) */
function sink(p){const o={};R(-900,-900,2900,3600,'#F3E4C4',0,p);for(let r=0;r<14;r++)for(let c=0;c<14;c++)R(60+c*76,300+r*60,74,58,(r+c)%2?'#FFF8EA':'#EADFC8',3,p);
  R(-900,1140,2900,60,C.wood,8,p);R(-900,1200,2900,800,C.wood2,0,p);PA('M 360 1142 L 860 1142 C 850 1260 370 1260 360 1142 Z','#C9D1D3',p);
  Object.assign(o,faucet(p,600,630));
  o.water=G({opacity:0},p);LN('M 604 620 L 604 1150',WATER,24,o.water,{opacity:.55});o.wl=LN('M 604 620 L 604 1150',C.white,10,o.water,{'stroke-dasharray':'50 40',opacity:.8});
  o.spl=[0,1,2].map(i=>LN(`M ${590+i*14} 1136 l ${-30+i*30} -30`,WATER,6,G({opacity:0},p)).parentNode);return o;}
const waterOn=(o,at,dur)=>{tl.to(o.water,{opacity:1,duration:.2},at);tl.fromTo(o.wl,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':-90},duration:.3,repeat:Math.ceil(dur/.3),ease:'none',immediateRender:false},at);
  o.spl.forEach((g,i)=>tl.fromTo(g,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.5,repeat:Math.ceil(dur/.5),ease:'none',immediateRender:false},at+i*.15));};
const waterSet=(o,at,dur)=>{tl.set(o.water,{opacity:1},at);waterOn(o,at,dur);};
const TUBE=(g,x,y)=>{PA(`M ${x-70} ${y-22} L ${x+40} ${y-26} L ${x+40} ${y+26} L ${x-70} ${y+22} Z`,C.white,g,{stroke:'#8EB7D8','stroke-width':4});R(x-70,y-20,20,40,'#4F8FC0',4,g);R(x+40,y-14,26,28,C.coral,5,g);R(x-30,y-8,50,16,'#8EB7D8',6,g);};
function kecap(g,x,y){PA(`M ${x-30} ${y} L ${x-30} ${y-110} C ${x-30} ${y-140} ${x-12} ${y-150} ${x-12} ${y-170} L ${x+12} ${y-170} C ${x+12} ${y-150} ${x+30} ${y-140} ${x+30} ${y-110} L ${x+30} ${y} Z`,'#3A2A22',g);
  R(x-14,y-190,28,22,C.coral,4,g);R(x-30,y-90,60,50,C.gold,4,g);CI(x,y-65,14,'#3A2A22',g);}
function butter(g,x,y){EL(x,y-6,86,16,C.white,g,{stroke:'#C9D1D3','stroke-width':4});PA(`M ${x-60} ${y-16} L ${x-60} ${y-70} L ${x+50} ${y-70} L ${x+60} ${y-16} Z`,'#FBE28A',g,{stroke:'#E8C25A','stroke-width':4});R(x-60,y-70,110,14,'#FFF0B0',3,g);}
function oil(g,x,y){R(x-34,y-150,68,150,'#F2C14E',18,g,{opacity:.9});R(x-34,y-150,68,150,'none',18,g,{stroke:'#C99632','stroke-width':4});R(x-14,y-184,28,36,'#F2C14E',6,g);R(x-16,y-196,32,16,'#3F9A6B',5,g);R(x-30,y-100,60,46,C.cream,4,g);}
const germ=(g,x,y,r=20)=>{const q=G({opacity:0},g);for(let a=0;a<8;a++){const t=a*Math.PI/4;LN(`M ${x+Math.cos(t)*r} ${y+Math.sin(t)*r} L ${x+Math.cos(t)*(r+10)} ${y+Math.sin(t)*(r+10)}`,'#4C9A4A',5,q);}CI(x,y,r,'#7BC67A',q,{stroke:'#4C9A4A','stroke-width':4});CI(x-6,y-4,4,C.ink,q);CI(x+7,y-4,4,C.ink,q);return q;};
const CROSS=(g,x,y,s=1,col='#3F9A6B')=>{R(x-16*s,y-48*s,32*s,96*s,col,6*s,g);R(x-48*s,y-16*s,96*s,32*s,col,6*s,g);};
const stopPalm=(p,x,y)=>{const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;};

/* ============ P1 — masak mi, kecipratan air mendidih; oles pasta gigi? jangan ============ */
const P1=scene('dapur');{const p=P1.g;Object.assign(P1,kitchen(p));Object.assign(P1,pot(p));
  P1.b=character(p,430,1660,1.4,{who:'bapak'});P1.mark=EL(0,2,15,12,BURN,P1.b.Rhand.el,{opacity:0});
  P1.bub=bubble(p,600,880,140,'#F3E4C4');{const q=P1.bub.inn;EL(560,930,110,46,C.skin,q);EL(550,926,34,20,BURN,q,{opacity:.85});P1.tube=G({},q);TUBE(P1.tube,680,830);P1.paste=EL(600,890,0,0,C.white,q,{stroke:'#8EB7D8','stroke-width':3});}
  P1.no=noSign(p,600,880,118);P1.stop=stopPalm(p,640,900);}

/* ============ P2 — aliri air keran ±20 menit; jangan es ============ */
const P2=scene('keran');{const p=P2.g;Object.assign(P2,sink(p));
  P2.h=closeHand(p,560,880);
  P2.timer=G({opacity:0},p);R(190,640,250,140,'#22303C',20,P2.timer);R(206,656,218,108,'#16243A',12,P2.timer);P2.tt=TX(315,732,'20:00',64,'#9BE38B',P2.timer,{'font-family':DIGI});
  P2.ice=G({opacity:0,transform:'translate(-20,0)'},p);EL(740,760,84,22,'#C9E6F0',P2.ice,{stroke:'#8EB7D8','stroke-width':4});PA('M 656 760 C 664 830 816 830 824 760 Z','#E3F3F8',P2.ice,{stroke:'#8EB7D8','stroke-width':4});
  [[706,740],[744,728],[780,742],[724,712],[764,710]].forEach(([x,y])=>R(x-20,y-20,40,40,'#F4FBFF',8,P2.ice,{stroke:'#9FD8EA','stroke-width':4}));
  P2.no=noSign(p,720,750,95);}

/* ============ P3 — lepas cincin & jam sebelum bengkak; baju menempel jangan ditarik ============ */
const P3=scene('cincin');{const p=P3.g;Object.assign(P3,sink(p));
  P3.h=closeHand(p,560,880,2,{ring:true,watch:true});
  P3.bub=bubble(p,330,600,150,'#F3E4C4');P3.bub.w.setAttribute('transform','translate(80,0)');{const q=P3.bub.inn;R(140,560,200,90,C.skin,40,q);EL(330,604,40,28,BURN,q,{opacity:.85});P3.sl=G({},q);R(240,548,180,114,C.teal,24,P3.sl);
    P3.pull=G({},q);LN('M 400 520 L 470 470 M 470 470 l -30 2 M 470 470 l -6 28',C.coral,9,P3.pull);}
  P3.no=noSign(p,410,600,120);}

/* ============ P4 — jangan oles pasta gigi, kecap, mentega, minyak; menahan panas, infeksi ============ */
const P4=scene('mitos');{const p=P4.g;R(-900,-900,2900,3600,'#F3E4C4',0,p);for(let r=0;r<12;r++)for(let c=0;c<14;c++)R(60+c*76,300+r*60,74,58,(r+c)%2?'#FFF8EA':'#EADFC8',3,p);
  R(-900,1020,2900,40,C.wood,8,p);R(-900,1060,2900,900,C.wood2,0,p);
  P4.items=[[x=>TUBE(x,250,980)],[x=>kecap(x,420,1020)],[x=>butter(x,590,1020)],[x=>oil(x,760,1020)]].map(([f],i)=>{const g=G({opacity:0},p);f(g);return g;});
  P4.nos=[[250,940],[420,920],[590,970],[760,920]].map(([x,y])=>noSign(p,x,y,86));
  P4.dia=G({opacity:0},p);{const d=P4.dia;R(190,500,700,560,C.cream,30,d,{stroke:'#C9B68E','stroke-width':6});R(230,800,620,210,C.skin2,10,d);R(230,780,620,44,BURN,8,d);
    P4.salve=R(230,700,620,80,'#FFF3C4',10,d,{stroke:'#E8C25A','stroke-width':4});
    P4.heat=[0,1,2].map(i=>{const x=330+i*200,g=G({},d);LN(`M ${x} 790 c -16 -20 16 -40 0 -60`,C.coral,9,g);LN(`M ${x} 730 l -14 18 M ${x} 730 l 14 18`,C.coral,9,g);return g;});
    P4.germs=[[310,640],[540,620],[760,650]].map(([x,y])=>germ(d,x,y,24));}}

/* ============ P5 — melepuh jangan dipecahkan; tutup longgar kain bersih / plastik wrap ============ */
const P5=scene('lepuh');{const p=P5.g;R(-900,-900,2900,3600,'#EADFC8',0,p);R(-900,1060,2900,900,C.wood,0,p);R(-900,1060,2900,16,sh(C.wood,.8),0,p);
  for(let i=0;i<6;i++)LN(`M -900 ${1110+i*60} L 2000 ${1110+i*60}`,sh(C.wood,.9),4,p);EL(560,1060,420,30,sh(C.wood,.85),p);
  P5.h=closeHand(p,420,940,2.4,{blister:true});
  P5.needle=G({opacity:0},p);LN('M 640 700 L 820 520',C.metal,8,P5.needle);CI(826,514,14,C.coral,P5.needle);
  P5.no=noSign(p,520,900,120);
  P5.sheet=G({opacity:0},p);PA('M 330 760 C 420 740 520 780 620 752 C 680 740 720 760 760 750 L 780 1000 C 700 1010 620 990 540 1004 C 460 1016 400 996 330 1004 Z','#EAF6FA',P5.sheet,{opacity:.6,stroke:'#BFE3EE','stroke-width':5});
  P5.ok=okSign(p,720,600,64);}

/* ============ P6 — ke dokter: luas/dalam, wajah/tangan, listrik/kimia ============ */
const P6=scene('dokter');{const p=P6.g;Object.assign(P6,kitchen(p));Object.assign(P6,pot(p));
  P6.b=character(p,300,1660,1.4,{who:'bapak-p6'});EL(0,2,15,12,BURN,P6.b.Rhand.el,{opacity:.9});
  P6.sign=G({opacity:0},G({transform:'translate(660,860)'},p));CI(0,0,130,C.white,P6.sign,{stroke:'#3F9A6B','stroke-width':10});CROSS(P6.sign,0,0,1.4);
  P6.bub=bubble(p,660,860,175,'#F3E4C4');P6.tiles=[[592,790],[728,790],[592,926],[728,926]].map(([x,y],i)=>{const g=G({opacity:0},P6.bub.inn);R(x-62,y-62,124,124,C.cream,16,g,{stroke:'#C9B68E','stroke-width':4});return {g,x,y};});
  {const {g,x,y}=P6.tiles[0];R(x-50,y-14,100,34,C.skin,16,g);EL(x,y+2,40,16,BURN,g);EL(x+4,y+2,22,8,'#A8392B',g);}
  {const {g,x,y}=P6.tiles[1];CI(x-16,y-6,32,C.skin,g);CI(x-26,y-12,4,C.ink,g);CI(x-6,y-12,4,C.ink,g);EL(x-4,y+6,10,7,BURN,g);P6.hand=G({opacity:0},g);EL(x+30,y+22,20,15,C.skin,P6.hand);R(x+40,y+12,22,8,C.skin,4,P6.hand);R(x+40,y+24,22,8,C.skin,4,P6.hand);EL(x+30,y+22,8,6,BURN,P6.hand);}
  {const {g,x,y}=P6.tiles[2];BOLT(G({transform:`translate(${x},${y}) scale(.8)`},g),1);}
  {const {g,x,y}=P6.tiles[3];PA(`M ${x-12} ${y-48} L ${x+12} ${y-48} L ${x+12} ${y-14} L ${x+38} ${y+38} C ${x+42} ${y+48} ${x+36} ${y+52} ${x+28} ${y+52} L ${x-28} ${y+52} C ${x-36} ${y+52} ${x-42} ${y+48} ${x-38} ${y+38} L ${x-12} ${y-14} Z`,'#DDEFF4',g,{stroke:C.ink,'stroke-width':4});
    PA(`M ${x-30} ${y+30} L ${x+30} ${y+30} L ${x+36} ${y+46} L ${x-36} ${y+46} Z`,'#8DC86A',g);CI(x+6,y+14,5,'#8DC86A',g);}}

/* ============ P7 — ponsel: panduan WHO; 4 kartu urutan; lalu dapur (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'PANDUAN WHO',28,C.gold,scr,{'font-family':DIGI});
  P7.ill=G({},scr);P7.fau=G({opacity:0},P7.ill);{const g=G({},P7.fau);faucet(G({transform:'translate(500,780) scale(.7)'},g),0,0);LN('M 503 772 L 503 960',WATER,20,g,{opacity:.8});EL(503,968,60,14,WATER,g,{opacity:.6});P7.fauIn=g;}
  P7.clk=G({opacity:0},P7.ill);{const g=G({},P7.clk);CI(650,860,72,C.cream,g,{stroke:C.gold,'stroke-width':8});R(636,770,28,20,C.gold,4,g);P7.hand=LN('M 650 860 L 650 806',C.ink,7,g);LN('M 650 860 L 690 860',C.ink,7,g);CI(650,860,8,C.ink,g);
    [0,1,2].forEach(i=>LN(`M ${560-i*4} ${830+i*30} L ${520-i*10} ${830+i*30}`,C.mint,7,g));P7.clkIn=g;}
  P7.fast=G({opacity:0},P7.ill);TX(480,1016,'SECEPATNYA',38,C.mint,P7.fast,{'font-family':DIGI});
  P7.ok=okSign(scr,690,1004,40);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.mint,C.gold,'#BFE3EE','#8DC86A'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;faucet(G({transform:`translate(${x+30},${y-20}) scale(.45)`},c.g),0,0);LN(`M ${x+32} ${y-26} L ${x+32} ${y+50}`,WATER,12,c.g);EL(x+10,y+54,50,14,C.skin,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;CI(x,y,40,'none',c.g,{stroke:C.gold,'stroke-width':14});CI(x,y-44,12,'#8EB7D8',c.g);LN(`M ${x+40} ${y-50} l 26 -20 M ${x+66} ${y-70} l -16 0 M ${x+66} ${y-70} l 0 16`,C.coral,6,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;EL(x,y+20,66,30,C.skin,c.g);EL(x-6,y+16,24,14,BURN,c.g);PA(`M ${x-80} ${y-10} C ${x-40} ${y-24} ${x+20} ${y} ${x+80} ${y-14} L ${x+80} ${y+44} C ${x+20} ${y+56} ${x-40} ${y+40} ${x-80} ${y+50} Z`,'#EAF6FA',c.g,{opacity:.65,stroke:'#BFE3EE','stroke-width':4});}
  {const c=P7.cards[3],x=c.cx,y=c.cy;CI(x,y,66,C.white,c.g,{stroke:'#3F9A6B','stroke-width':6});CROSS(c.g,x,y,.9);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('dapur-akhir');{const p=P7k.g;Object.assign(P7k,kitchen(p));Object.assign(P7k,pot(p));P7k.b=character(p,430,1660,1.4,{who:'bapak'});}

/* ================= KOREOGRAFI ================= */
const T=[0,7.19,14.61,21.85,29.50,35.71,42.47,52.41];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const stir=(ch,at,dur)=>tl.to(ch.Rfore,{keyframes:{r:Array.from({length:Math.round(dur/.3)+1},(_,i)=>i%2?-34:-14)},duration:dur,ease:'sine.inOut',onUpdate:ch.Rfore.apply},at);
const cookPose=ch=>pose(ch,{Rarm:-72,Rfore:-20});

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1150,1.3);
idle(P1.b,0);face(P1.b,'senang',0);steamOn(P1.steam,0);cookPose(P1.b);stir(P1.b,0,1.4);
// "tangan kamu kecipratan air mendidih"
cam(P1,A(0,1.2),700,1150,1.65,.6,'power2.inOut');
P1.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cx:740+i*8,cy:1150},opacity:1},{keyframes:{attr:[{cx:770+i*14,cy:1080-i*10},{cx:790+i*10,cy:1170}]},opacity:0,duration:.45,ease:'none',immediateRender:false},A(0,1.7)+i*.05));
show(P1.mark,A(0,1.95),.15);face(P1.b,'kaget',A(0,1.95));shake(P1,A(0,1.95),10);rot(P1.b.Rarm,A(0,2.0),-120,.2);rot(P1.b.Rfore,A(0,2.0),-60,.2);
tl.to(P1.b.Rhand,{keyframes:{r:[0,20,-20,20,0]},duration:.6,ease:'none',onUpdate:P1.b.Rhand.apply},A(0,2.2));
// "Mau langsung oles pasta gigi?"
cam(P1,A(0,3.5),560,1080,1.3,.6,'power2.inOut');face(P1.b,'cemas',A(0,3.6));pop(P1.bub.w,A(0,3.7),.35,'0% 100%');
tl.fromTo(P1.tube,{x:60,y:-30},{x:0,y:0,duration:.4,ease:'power2.out',immediateRender:false},A(0,3.9));tl.to(P1.paste,{attr:{rx:40,ry:12},duration:.5},A(0,4.3));
pop(P1.no,A(0,5.0),.3);
// "Jangan."
hide([P1.bub.w,P1.no],A(0,5.75),.15);pop(P1.stop,A(0,5.85),.36);face(P1.b,'kaget',A(0,5.9));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,560,900,1.3);
tl.fromTo(P2.h.g,{x:-700},{x:0,duration:.45,ease:'power2.out',immediateRender:false},A(1,.1));
tl.to(P2.handle,{rotation:-28,svgOrigin:'435 480',duration:.3,ease:'back.out(2)'},A(1,.6));waterOn(P2,A(1,.8),T[2]-T[1]);
cam(P2,A(1,1.2),600,880,1.55,.8,'power2.inOut');
// "sekitar dua puluh menit"
cam(P2,A(1,3.1),500,880,1.2,.5,'power2.inOut');pop(P2.timer,A(1,3.3),.35);
count(P2.tt,A(1,4.0),1200,1197,3,v=>{const s=Math.ceil(v);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');},'none');
// "Jangan pakai es atau air es"
pop(P2.ice,A(1,5.1),.35);pop(P2.no,A(1,5.9),.3);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,600,880,1.5);waterSet(P3,T[2],T[3]-T[2]);gsap.set(P3.handle,{rotation:-28,svgOrigin:'435 480'});
// "lepas cincin"
tl.to(P3.h.ring,{x:40,y:-40,opacity:0,duration:.5,ease:'power2.in'},A(2,1.8));
// "dan jam tangan"
tl.to(P3.h.watch,{x:-40,y:-70,opacity:0,duration:.5,ease:'power2.in'},A(2,2.5));
// "sebelum tangannya bengkak"
tl.to(P3.h.in,{scale:1.07,transformOrigin:'30px 0px',duration:.35,yoyo:true,repeat:1,ease:'sine.inOut'},A(2,3.3));
// "Baju yang menempel di luka jangan ditarik"
cam(P3,A(2,4.3),540,840,1.3,.5,'power2.inOut');pop(P3.bub.w,A(2,4.5),.35,'100% 100%');
tl.to(P3.sl,{x:30,y:-16,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut'},A(2,5.2));pop(P3.no,A(2,5.9),.3);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,515,900,1.15);
P4.items.forEach((g,i)=>pop(g,A(3,.1)+i*.08,.35,'50% 100%'));
[.75,1.84,2.6,3.5].forEach((s,i)=>pop(P4.nos[i],A(3,s),.3));
// "Bahan itu menahan panas"
hide(P4.items.concat(P4.nos),A(3,4.2),.25);pop(P4.dia,A(3,4.45),.4);
P4.heat.forEach((h,i)=>tl.fromTo(h,{y:0},{y:-26,duration:.35,yoyo:true,repeat:5,ease:'sine.inOut',immediateRender:false},A(3,4.8)+i*.1));
// "dan bisa bikin infeksi"
P4.germs.forEach((g,i)=>pop(g,A(3,5.9)+i*.2,.3));

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,600,860,1.3);
tl.fromTo(P5.h.bl,{attr:{rx:4,ry:3},opacity:1},{attr:{rx:16,ry:12},duration:.8,ease:'back.out(2)',immediateRender:false},A(4,.4));
cam(P5,A(4,.3),580,860,1.6,.6,'power2.inOut');
// "jangan dipecahkan"
tl.fromTo(P5.needle,{opacity:1,x:160,y:-160},{x:0,y:0,duration:.4,ease:'power2.out',immediateRender:false},A(4,1.55));pop(P5.no,A(4,2.0),.3);
tl.to(P5.needle,{x:200,y:-200,opacity:0,duration:.35,ease:'power2.in'},A(4,2.7));hide(P5.no,A(4,2.9),.2);
// "Tutup longgar dengan kain bersih atau plastik wrap"
cam(P5,A(4,3.0),600,860,1.3,.5,'power2.inOut');tl.fromTo(P5.sheet,{opacity:0,y:-260},{opacity:1,y:0,duration:.7,ease:'power2.out',immediateRender:false},A(4,3.3));
tl.to(P5.sheet,{y:-10,duration:.6,yoyo:true,repeat:2,ease:'sine.inOut'},A(4,4.0));pop(P5.ok,A(4,5.0),.3);

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,560,1000,1.25);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);steamOn(P6.steam,T[5]);
pop(P6.sign,A(5,.2),.35);tl.to(P6.sign,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1},A(5,.6));
// "kalau lukanya luas atau dalam"
hide(P6.sign,A(5,1.1),.2);pop(P6.bub.w,A(5,1.2),.35,'0% 100%');pop(P6.tiles[0].g,A(5,1.5),.3);
// "kena wajah atau tangan"
pop(P6.tiles[1].g,A(5,2.9),.3);pop(P6.hand,A(5,3.6),.3);
// "atau karena listrik dan bahan kimia"
pop(P6.tiles[2].g,A(5,4.75),.3);pop(P6.tiles[3].g,A(5,5.5),.3);face(P6.b,'datar',A(5,5.5));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "makin cepat didinginkan"
tl.set(P7.fau,{opacity:1},A(6,.95));pop(P7.fauIn,A(6,.95),.35);tl.set(P7.clk,{opacity:1},A(6,1.4));pop(P7.clkIn,A(6,1.4),.35);
tl.to(P7.hand,{rotation:360,svgOrigin:'650 860',duration:1.2,ease:'none'},A(6,1.6));pop(P7.fast,A(6,1.9),.3);
// "makin baik"
pop(P7.ok,A(6,2.6),.3);
// "Ingat urutannya"
hide([P7.ill,P7.ok],A(6,3.4),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'PANDUAN WHO';}},A(6,3.66));}
P7.slots.forEach((g,i)=>pop(g,A(6,3.75)+i*.09,.3));
[4.93,5.97,7.24,8.21].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
slide(A(6,9.0),P7,P7k,'x',96);setCam(P7k,560,1150,1.3);idle(P7k.b,A(6,9.0));face(P7k.b,'senang',A(6,9.0));cookPose(P7k.b);steamOn(P7k.steam,A(6,9.0));
tl.to({},{duration:.01},DUR-.01);
