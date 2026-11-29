/* ---------- perkakas episode: tersesat di gunung ---------- */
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


/* ================= EPISODE: TERSESAT DI GUNUNG ================= */
lgrad('skyMist','#A9BFC4','#E6EBE4');
const GR=1660,ROCK='#8E9A9C',ROCK2='#A9B5B3',TARP='#E07A3A',FOIL='#E8C35A';
const breath=(ch,at,n=4,d=.7)=>tl.to(ch.torso,{sx:1.07,duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.torso.apply},at);
const flashSeq=(arr,at,d=.6,rep=1)=>arr.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:d,repeat:rep,ease:'none',immediateRender:false},at+i*.12));
function pine(p,x,y,s=1,col='#4C7A55'){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-12,-62,24,62,C.wood2,4,g);
  [[0,-60,120,150],[0,-150,100,130],[0,-230,76,110]].forEach(([cx,by,w,h],i)=>PA(`M ${-w} ${by} L 0 ${by-h} L ${w} ${by} Z`,i%2?sh(col,1.12):col,g));return g;}
function qmark(p,x,y,s=1,col=C.coral){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));
  LN('M -22 -34 C -22 -66 30 -66 30 -34 C 30 -12 2 -8 2 16',col,13,g);CI(2,40,8,col,g);return g;}
function pinIcon(p,x,y,s=1,col=C.coral){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);PA('M 0 0 C -10 -22 -34 -40 -34 -64 C -34 -84 -18 -98 0 -98 C 18 -98 34 -84 34 -64 C 34 -40 10 -22 0 0 Z',col,g,{stroke:C.white,'stroke-width':5});CI(0,-64,13,C.white,g);return g;}
function ringHL(p,x,y,r){return CI(x,y,r,'none',G({opacity:0},p),{stroke:C.gold,'stroke-width':9,'stroke-dasharray':'26 16'}).parentNode;}
function whistleIc(g,x,y,s=1){const w=G({transform:`translate(${x},${y}) scale(${s})`},g);R(-40,-18,62,36,'#F28C38',14,w);CI(16,4,26,'#F28C38',w);CI(16,4,10,'#B4553A',w);R(-52,-12,18,16,'#B4553A',4,w);return w;}
function waves(p,x,y,n=3,col=C.gold,s=1){return [0,1,2].slice(0,n).map(i=>LN(`M ${x+(30+i*34)*s} ${y-(34+i*22)*s} C ${x+(48+i*40)*s} ${y-(12+i*8)*s} ${x+(48+i*40)*s} ${y+(12+i*8)*s} ${x+(30+i*34)*s} ${y+(34+i*22)*s}`,col,9*s,G({opacity:0},p)).parentNode);}
/* gunung berkabut: hutan cemara, sungai, batu besar, jalur setapak */
function mountain(p,{fog=0}={}){const o={};R(-900,-900,3200,2600,'url(#skyMist)',0,p);
  PA('M -900 1300 L -300 720 L 200 1150 L 700 600 L 1300 1150 L 1900 760 L 2300 1300 Z','#A3B6B2',p);
  PA('M -900 1450 L -400 1080 L 100 1360 L 600 1040 L 1100 1400 L 1600 1120 L 2300 1450 L 2300 1700 L -900 1700 Z','#88A291',p);
  R(-900,1180,3200,260,'#E6EBE4',0,p,{opacity:.35});
  o.river=PA('M -900 1556 C -400 1516 200 1596 700 1536 C 1000 1500 1400 1556 2300 1526 L 2300 1576 C 1400 1606 1000 1552 700 1588 C 200 1648 -400 1568 -900 1606 Z','#7FC6DD',p);
  o.glint=[[560,1566],[760,1550],[930,1538]].map(([x,y])=>LN(`M ${x} ${y} l 46 -4`,C.white,6,p,{opacity:.0}));
  [-760,-520,-260,1180,1420,1680,1900].forEach((x,i)=>pine(p,x,1536,.55+(i%3)*.08,'#5E8A66'));
  R(-900,1660,3200,1000,'#7E9B5E',0,p);R(-900,1660,3200,12,'#6C8A4E',0,p);
  o.trail=R(-900,1672,3200,46,'#C9A97A',20,p);
  for(let i=0;i<26;i++){const x=-700+i*110,y=1760+(i*47)%140;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#5F7E45',4,p);}
  o.treeL=pine(p,-60,GR,1.25,'#4C7A55');
  o.ribbon=G({},p);R(-78,1600,36,16,'#E8503A',3,o.ribbon);LN('M -44 1608 l 22 18 M -44 1610 l 14 26','#E8503A',6,o.ribbon);
  o.rock=G({},p);PA('M 880 1664 C 860 1580 900 1500 990 1480 C 1080 1462 1140 1530 1140 1664 Z',ROCK,o.rock);PA('M 920 1560 C 930 1520 970 1500 1010 1500','none',o.rock,{stroke:ROCK2,'stroke-width':12,'stroke-linecap':'round'});
  pine(p,1300,GR,1.1,'#4C7A55');
  o.fog=G({opacity:fog},p);[[-500,1300,420],[100,1420,380],[700,1330,440],[1300,1440,400],[-200,1560,360],[900,1600,380]].forEach(([x,y,r])=>EL(x,y,r,r*.28,'#F4F6F2',o.fog,{opacity:.8}));
  return o;}
const fogDrift=(g,at,dur)=>tl.fromTo(g,{x:-50},{x:50,duration:3.2,yoyo:true,repeat:Math.ceil(dur/3.2),ease:'sine.inOut',immediateRender:false},at);
function hiker(p,x,s=1.4,who='bapak'){const ch=character(p,x,GR,s,{who});const t=ch.torso.el,bag=G({},t);t.insertBefore(bag,t.firstChild);
  R(-84,-196,168,192,'#C86545',36,bag);R(-84,-196,168,44,'#B4553A',22,bag);
  LN('M -28 -148 L -30 -6','#5A2A1F',10,t);LN('M 28 -148 L 30 -6','#5A2A1F',10,t);
  const h=ch.head.el;PA('M -78 -116 C -82 -192 82 -192 78 -116 Z',C.coral,h);EL(0,-120,92,11,'#B4553A',h);
  ch.ph=G({opacity:0},h);R(66,-118,40,72,'#22303C',8,ch.ph);R(71,-111,30,52,'#7FB8D6',4,ch.ph);
  ch.wh=G({opacity:0},ch.head.el);whistleIc(ch.wh,34,-42,.7);return ch;}
const SITP={Lthigh:65,Rthigh:-65,Lshin:-65,Rshin:65};
function sitPose(ch){pose(ch,SITP);ch.root.y=68;ch.root.apply();}
function sitDown(ch,at,d=.4){for(const k in SITP)rot(ch[k],at,SITP[k],d);tl.to(ch.root,{y:68,duration:d,ease:'power2.inOut',onUpdate:ch.root.apply},at);}
const phoneUp=(ch,at)=>{rot(ch.Rarm,at,-168,.35);rot(ch.Rfore,at,-48,.35);show(ch.ph,at+.1,.15);};
const phoneDown=(ch,at)=>{rot(ch.Rarm,at,0,.35);rot(ch.Rfore,at,0,.35);hide(ch.ph,at,.15);};
const toMouth=(ch,at)=>{rot(ch.Larm,at,160,.35);rot(ch.Lfore,at,105,.35);show(ch.wh,at+.15,.15);};
const seat=(p,x)=>{PA(`M ${x-170} ${GR+4} C ${x-180} ${GR-120} ${x-110} ${GR-200} ${x} ${GR-200} C ${x+110} ${GR-200} ${x+180} ${GR-120} ${x+170} ${GR+4} Z`,ROCK,p);LN(`M ${x-120} ${GR-150} C ${x-90} ${GR-180} ${x-40} ${GR-188} ${x} ${GR-188}`,ROCK2,12,p);};
function stopSign(p,x,y){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;}

/* ============ PANGGUNG 1 — turun gunung, kabut tebal, jalur hilang; terus jalan? jangan dulu ============ */
const P1=scene('kabut');{const p=P1.g;Object.assign(P1,mountain(p,{fog:.3}));
  P1.b=hiker(p,160);
  P1.fogF=G({opacity:0},p);[[640,1640,300],[900,1500,320],[760,1300,300],[1000,1700,280]].forEach(([x,y,r])=>EL(x,y,r,r*.5,'#F4F6F2',P1.fogF,{opacity:.92}));
  P1.q=qmark(p,250,880,1.3);P1.arrow=G({opacity:0},p);LN('M 380 1560 L 600 1560',C.coral,10,P1.arrow,{'stroke-dasharray':'22 14'});PA('M 640 1560 L 596 1534 L 596 1586 Z',C.coral,P1.arrow);
  P1.stop=stopSign(p,600,1010);}

/* ============ PANGGUNG 2 — rumus STOP: berhenti, tarik napas, berpikir tenang ============ */
const P2=scene('stop');{const p=P2.g;Object.assign(P2,mountain(p,{fog:.45}));
  P2.post=G({opacity:0},p);R(672,1250,22,410,C.wood2,4,P2.post);R(520,1130,330,140,'#6B4A2E',16,P2.post);R(520,1130,330,140,'none',16,P2.post,{stroke:'#4F361F','stroke-width':6});
  P2.L=['S','T','O','P'].map((c,i)=>TX(568+i*78,1236,c,92,'#8E6A48',P2.post,{'font-family':DIGI}));
  P2.b=hiker(p,330,1.4,'bapak-p2');
  P2.pause=G({opacity:0},p);CI(520,980,48,C.teal,P2.pause);R(500,956,14,48,C.white,4,P2.pause);R(526,956,14,48,C.white,4,P2.pause);
  P2.puffs=[0,1,2].map(i=>EL(440+i*36,1084-i*14,26-i*4,16-i*2,C.white,p,{opacity:0}));
  P2.bub=bubble(p,640,1000,100,'#F3E4C4');{const q=P2.bub.inn;CI(640,980,40,C.gold,q);R(622,1018,36,26,C.metal,6,q);[0,1,2,3,4].forEach(i=>{const a=-Math.PI*(.15+i*.175);LN(`M ${640+Math.cos(a)*52} ${980+Math.sin(a)*52} L ${640+Math.cos(a)*70} ${980+Math.sin(a)*70}`,C.coral,7,q);});}
}

/* ============ PANGGUNG 3 — Observe: tanda jalur, sungai, patokan; Plan ============ */
const P3=scene('amati');{const p=P3.g;Object.assign(P3,mountain(p,{fog:.25}));
  P3.hl=[ringHL(p,-60,1612,70),ringHL(p,760,1556,120),ringHL(p,1000,1570,150)];
  P3.b=hiker(p,360,1.4,'bapak-p3');
  P3.bub=bubble(p,640,1000,120,'#F3E4C4');{const q=G({transform:'translate(0,160)'},P3.bub.inn);R(540,740,200,200,'#E9DDB8',12,q);LN('M 570 900 C 600 840 640 860 660 810 C 680 770 700 780 712 760','#7A5236',6,q,{'stroke-dasharray':'12 10'});
    LN('M 556 886 l 28 28 M 584 886 l -28 28',C.coral,8,q);pine(q,660,812,.18);LN('M 640 790 C 670 780 700 800 730 786','#5AABB8',8,q);CI(712,760,12,ROCK,q);
    P3.ticks=[[690,880],[700,838]].map(([x,y])=>LN(`M ${x} ${y} l 12 12 l 22 -26`,'#3F9A6B',8,G({opacity:0},q)).parentNode);}
}

/* ============ PANGGUNG 4 — yakin? telusuri jejak. ragu? tetap di tempat; berpindah = sulit ditemukan ============ */
const P4=scene('diam');{const p=P4.g;Object.assign(P4,mountain(p,{fog:.3}));
  P4.steps=[80,160,240,320,400].map((x,i)=>{const g=G({opacity:0},p);EL(x,1694+(i%2?10:-6),16,8,'#7A5236',g);EL(x+14,1694+(i%2?10:-6),7,6,'#7A5236',g);return g;});
  P4.back=G({opacity:0},p);LN('M 440 1600 L 120 1600',C.mint,10,P4.back,{'stroke-dasharray':'22 14'});PA('M 80 1600 L 124 1574 L 124 1626 Z',C.mint,P4.back);
  P4.ok=okSign(p,280,1500,56);
  seat(p,420);P4.b=hiker(p,520,1.4,'bapak-p4');
  P4.fogF=G({opacity:0},p);[[100,1680,260],[380,1720,220],[-120,1600,240]].forEach(([x,y,r])=>EL(x,y,r,r*.4,'#F4F6F2',P4.fogF,{opacity:.95}));
  P4.pin=G({opacity:0},p);pinIcon(P4.pin,420,930,1);
  P4.zig=LN('M 500 1560 L 600 1480 L 540 1420 L 680 1360 L 620 1300 L 740 1240',C.coral,8,p,{'stroke-dasharray':'18 12',opacity:0});
  P4.qs=[[640,1440],[700,1180]].map(([x,y])=>qmark(p,x,y,.8));P4.no=noSign(p,600,1430,80);}

/* ============ PANGGUNG 5 — ada sinyal: telepon Basarnas 115; lokasi, patokan, warna baju ============ */
const P5=scene('telepon');{const p=P5.g;Object.assign(P5,mountain(p,{fog:.25}));
  seat(p,300);P5.b=hiker(p,300,1.4,'bapak-p5');sitPose(P5.b);
  P5.bub=bubble(p,630,1060,140,'#16243A');{const q=P5.bub.inn;
    P5.bars=[0,1,2,3].map(i=>R(586+i*24,990-i*12,16,20+i*12,'#5FE07A',3,G({opacity:0},q)).parentNode);
    P5.numG=G({opacity:0},q);P5.num=TX(630,1080,'115',84,C.white,P5.numG,{'font-family':DIGI});
    P5.ic=[G({opacity:0},q),G({opacity:0},q),G({opacity:0},q)];pinIcon(P5.ic[0],570,1160,.42);pine(P5.ic[1],630,1158,.17,'#6FAE78');
    {const g=P5.ic[2];PA('M 668 1112 L 682 1104 L 696 1112 L 710 1104 L 724 1112 L 732 1126 L 720 1132 L 716 1158 L 676 1158 L 672 1132 L 660 1126 Z',C.teal,g,{stroke:C.white,'stroke-width':3});}
    P5.rings=[0,1].map(i=>CI(630,1060,60,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));}
}

/* ============ PANGGUNG 6 — tak ada sinyal: peluit 3x, ulangi; berlindung; tetap hangat ============ */
const P6=scene('peluit');{const p=P6.g;Object.assign(P6,mountain(p,{fog:.4}));
  P6.tarpG=G({opacity:0},p);P6.tarp=G({},P6.tarpG);LN('M 30 1236 L -20 1660 M 610 1250 L 660 1660','#5A4A3A',5,P6.tarp);
  PA('M 30 1240 L 320 930 L 610 1252 Z',TARP,P6.tarp,{stroke:'#B4553A','stroke-width':6,'stroke-linejoin':'round'});LN('M 320 930 L 320 1240','#B4553A',5,P6.tarp);
  seat(p,300);P6.b=hiker(p,300,1.4,'bapak-p6');sitPose(P6.b);
  P6.bub=bubble(p,640,1040,110,'#16243A');{const q=P6.bub.inn;[0,1,2,3].forEach(i=>R(586+i*28,1030-i*14,18,22+i*14,'#3B4C6B',3,q));LN('M 590 970 L 690 1070 M 690 970 L 590 1070',C.coral,12,q);}
  P6.w=waves(p,400,1165,3,C.gold,1.1);
  P6.foil=G({opacity:0},p);P6.foilIn=G({},P6.foil);PA('M 196 1236 C 220 1196 380 1196 404 1236 L 450 1720 L 150 1720 Z',FOIL,P6.foilIn,{stroke:'#C99A2E','stroke-width':6});
  [[230,1300,260,1640],[300,1260,300,1680],[370,1300,340,1640]].forEach(([a,b,c,d])=>LN(`M ${a} ${b} L ${c} ${d}`,'#FFF0B8',6,P6.foilIn,{opacity:.8}));
  P6.glow=CI(300,1400,300,'url(#warmG)',p,{opacity:0});}

/* ============ PANGGUNG 7 — layar ponsel: Batukaru, Bali; empat urutan; lalu kabut (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#DCE5DF',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#EEF2EC',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'BATUKARU · BALI',26,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,760) scale(.8)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -70 -6 L -40 -50 L -10 -6 Z','#4C8458',P7.mapIn);
  P7.pin=G({opacity:0},P7.mapIn);P7.pulse=[0,1].map(i=>CI(-40,-40,14,'none',P7.pin,{stroke:C.coral,'stroke-width':4}));CI(-40,-40,12,C.coral,P7.pin);
  P7.ill=G({},scr);PA('M 340 1080 C 440 1040 520 930 620 900 C 680 890 720 930 740 1000 L 740 1080 Z','#5C9C6A',P7.ill);R(340,1076,400,10,'#4C8458',4,P7.ill);
  [[430,1020],[470,1000],[640,950]].forEach(([x,y])=>pine(P7.ill,x,y+20,.16,'#3F6E4A'));
  P7.kids=[[520,1000,C.gold],[556,988,C.coral],[592,976,C.mint]].map(([x,y,c])=>{const g=G({opacity:0},P7.ill),i=G({},g);R(x-11,y-40,22,40,c,8,i);CI(x,y-52,12,C.skin2,i);return i;});
  P7.call=[0,1].map(i=>LN(`M ${600+i*18} ${926-i*12} C ${612+i*22} ${940} ${612+i*22} ${960} ${600+i*18} ${974+i*12}`,C.gold,5,G({opacity:0},P7.ill)).parentNode);
  P7.sar=G({opacity:0},P7.ill);P7.sarIn=G({},P7.sar);R(389,1032,26,44,'#F28C38',8,P7.sarIn);CI(402,1018,13,C.skin,P7.sarIn);PA('M 388 1014 C 388 996 416 996 416 1014 Z','#F4F6F2',P7.sarIn);
  P7.ok=okSign(scr,680,900,34);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.coral,C.mint,C.gold,'#F28C38'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;let d='';for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4;d+=(k?' L ':'M ')+(x+Math.cos(a)*70)+' '+(y+Math.sin(a)*70);}PA(d+' Z',C.coral,c.g,{stroke:C.white,'stroke-width':6});TX(x,y+14,'STOP',38,C.white,c.g,{'font-weight':800});}
  {const c=P7.cards[1],x=c.cx,y=c.cy;EL(x,y+60,60,12,'#C9B68E',c.g);pinIcon(c.g,x,y+56,1.05);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-42,y-70,84,140,'#22303C',14,c.g);R(x-34,y-58,68,110,'#7FB8D6',6,c.g);TX(x,y+12,'115',32,C.ink,c.g,{'font-family':DIGI});}
  {const c=P7.cards[3],x=c.cx,y=c.cy;whistleIc(c.g,x-30,y+10,1);[0,1,2].forEach(i=>LN(`M ${x+30+i*18} ${y-24-i*10} C ${x+40+i*20} ${y-8} ${x+40+i*20} ${y+8} ${x+30+i*18} ${y+24+i*10}`,C.gold,6,c.g));}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('kabut-akhir');{const p=P7k.g;Object.assign(P7k,mountain(p,{fog:.3}));P7k.b=hiker(p,160);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.62,15.29,23.61,33.20,41.96,49.47,65.30];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,420,1260,1.2);
idle(P1.b,0);face(P1.b,'senang',0);fogDrift(P1.fog,0,T[1]);
// "Lagi turun gunung"
walk(P1.b,A(0,.0),2.0,(360-160)/1.4);
// "kabut makin tebal"
tl.to(P1.fog,{opacity:.85,duration:1.2},A(0,1.4));tl.to(P1.fogF,{opacity:1,duration:1.2},A(0,1.5));
// "dan jalurnya mendadak hilang"
tl.to(P1.trail,{attr:{opacity:.15},duration:.8},A(0,2.8));face(P1.b,'cemas',A(0,3.0));pop(P1.q,A(0,3.2),.35);
rot(P1.b.head,A(0,3.4),8,.3);rot(P1.b.head,A(0,3.9),-8,.3);
// "Mau terus jalan cari jalan sendiri?"
hide(P1.q,A(0,4.6),.2);pop(P1.arrow,A(0,4.7),.3,'0% 50%');face(P1.b,'datar',A(0,4.8));walk(P1.b,A(0,5.2),1.17,90/1.4);
// "Jangan dulu."
hide(P1.arrow,A(0,6.8),.2);pop(P1.stop,A(0,7.0),.36);face(P1.b,'kaget',A(0,7.0));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,520,1276,1.25);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);fogDrift(P2.fog,T[1],T[2]-T[1]);
// "Pakai rumus STOP"
pop(P2.post,A(1,.15),.4,'50% 100%');P2.L.forEach((l,i)=>tl.to(l,{keyframes:{attr:[{fill:C.flame},{fill:'#8E6A48'}]},duration:.3},A(1,.55)+i*.1));
// "Stop, berhenti dulu"
tl.to(P2.L[0],{attr:{fill:C.flame},duration:.15},A(1,1.6));pop(P2.pause,A(1,1.65),.32);face(P2.b,'datar',A(1,1.7));
// "Think, tarik napas"
hide(P2.pause,A(1,2.9),.2);tl.to(P2.L[1],{attr:{fill:C.flame},duration:.15},A(1,3.1));breath(P2.b,A(1,3.6),1,.6);
P2.puffs.forEach((c,i)=>tl.fromTo(c,{opacity:0,x:0},{keyframes:{opacity:[0,.9,0]},x:40,duration:.9,ease:'sine.out',immediateRender:false},A(1,4.3)+i*.12));
// "lalu berpikir dengan tenang"
pop(P2.bub.w,A(1,4.7),.38,'0% 100%');face(P2.b,'senang',A(1,5.2));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,420,1260,1.2);idle(P3.b,T[2]);face(P3.b,'datar',T[2]);fogDrift(P3.fog,T[2],T[3]-T[2]);
// "Observe, amati sekitarmu"
tl.to(P3.trail,{attr:{opacity:1},duration:.1},T[2]);rot(P3.b.head,A(2,.4),9,.4);rot(P3.b.head,A(2,1.2),-9,.5);
// "tanda jalur"
cam(P3,A(2,2.2),-30,1520,1.7,.6,'power2.inOut');pop(P3.hl[0],A(2,2.5),.3);
// "sungai"
hide(P3.hl[0],A(2,3.05),.2);cam(P3,A(2,3.1),720,1520,1.5,.55,'power2.inOut');pop(P3.hl[1],A(2,3.4),.3);
P3.glint.forEach((g,i)=>tl.fromTo(g,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.5,repeat:1,ease:'none',immediateRender:false},A(2,3.4)+i*.15));
// "atau patokan yang kamu ingat"
hide(P3.hl[1],A(2,3.95),.2);cam(P3,A(2,4.0),980,1520,1.5,.55,'power2.inOut');pop(P3.hl[2],A(2,4.3),.3);
// "Plan, baru susun rencana"
hide(P3.hl[2],A(2,5.6),.2);cam(P3,A(2,5.7),420,1260,1.2,.6,'power2.inOut');rot(P3.b.head,A(2,5.8),0,.3);
pop(P3.bub.w,A(2,6.4),.38,'0% 100%');P3.ticks.forEach((t,i)=>pop(t,A(2,7.0)+i*.35,.3));face(P3.b,'senang',A(2,7.0));

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,420,1260,1.2);idle(P4.b,T[3]);face(P4.b,'datar',T[3]);fogDrift(P4.fog,T[3],T[4]-T[3]);
// "Kalau yakin jalan baliknya aman"
P4.steps.slice().reverse().forEach((s,i)=>show(s,A(3,.2)+i*.22,.2));pop(P4.back,A(3,1.3),.3,'100% 50%');
// "telusuri lagi langkahmu"
pop(P4.ok,A(3,2.1),.3);walk(P4.b,A(3,2.4),1.17,-100/1.4);
// "Kalau ragu"
hide([P4.ok,P4.back],A(3,3.8),.25);tl.to(P4.fogF,{opacity:1,duration:.8},A(3,3.8));face(P4.b,'cemas',A(3,3.9));
// "tetap di tempat"
sitDown(P4.b,A(3,4.85),.4);tl.fromTo(P4.pin,{opacity:0,y:-60},{opacity:1,y:0,duration:.4,ease:'bounce.out',immediateRender:false},A(3,5.2));face(P4.b,'datar',A(3,5.3));
// "Makin sering berpindah"
hide(P4.pin,A(3,5.95),.2);tl.set(P4.zig,{opacity:1},A(3,6.1));drawOn(P4.zig,A(3,6.1),1.1);
// "makin sulit kamu ditemukan"
P4.qs.forEach((q,i)=>pop(q,A(3,7.5)+i*.3,.3));pop(P4.no,A(3,8.3),.3);face(P4.b,'kaget',A(3,8.3));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,460,1290,1.3);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);fogDrift(P5.fog,T[4],T[5]-T[4]);
// "Ada sinyal?"
phoneUp(P5.b,A(4,.05));pop(P5.bub.w,A(4,.3),.38,'0% 100%');P5.bars.forEach((b,i)=>show(b,A(4,.45)+i*.1,.12));
// "Telepon Basarnas di 115"
hide(P5.bars,A(4,1.2),.15);pop(P5.numG,A(4,1.35),.3);face(P5.b,'senang',A(4,1.5));
P5.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:60},opacity:.9},{attr:{r:126},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(4,2.2)+i*.45));
// "lokasi terakhirmu, patokan di dekatmu, dan warna bajumu"
tl.to(P5.numG,{y:-30,duration:.3},A(4,3.9));[4.0,5.85,7.15].forEach((s,i)=>pop(P5.ic[i],A(4,s),.3));

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,460,1290,1.3);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);fogDrift(P6.fog,T[5],T[6]-T[5]);
pose(P6.b,{Rarm:-168,Rfore:-48});P6.b.ph.setAttribute('opacity',1);
// "Tidak ada sinyal?"
pop(P6.bub.w,A(5,.2),.38,'0% 100%');
// "Tiup peluit tiga kali, lalu ulangi"
hide(P6.bub.w,A(5,1.2),.2);phoneDown(P6.b,A(5,1.1));toMouth(P6.b,A(5,1.3));face(P6.b,'datar',A(5,1.3));
[1.6,1.95,2.3,3.0,3.35,3.7].forEach(s=>P6.w.forEach((w,i)=>tl.fromTo(w,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.3,ease:'none',immediateRender:false},A(5,s)+i*.04)));
// "Cari tempat berlindung"
rot(P6.b.Larm,A(5,4.0),0,.35);rot(P6.b.Lfore,A(5,4.0),0,.35);hide(P6.b.wh,A(5,4.0),.15);
tl.set(P6.tarpG,{opacity:1},A(5,4.25));tl.fromTo(P6.tarp,{y:-500},{y:0,duration:.5,ease:'back.out(1.4)',immediateRender:false},A(5,4.25));
// "dan jaga badan tetap hangat"
tl.set(P6.foil,{opacity:1},A(5,5.65));pop(P6.foilIn,A(5,5.65),.4,'50% 0%');tl.to(P6.glow,{opacity:.8,duration:.6},A(5,5.9));face(P6.b,'senang',A(5,6.2));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:9,ease:'sine.inOut'},T[6]);
// "tiga pelajar tersesat di Gunung Batukaru, Bali"
P7.kids.forEach((k,i)=>{tl.set(k.parentNode,{opacity:1},A(6,1.1)+i*.2);pop(k,A(6,1.1)+i*.2,.3,'50% 100%');});
tl.fromTo(P7.pin,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},A(6,2.6));
P7.pulse.forEach((c,i)=>tl.fromTo(c,{attr:{r:14},opacity:.9},{attr:{r:60},opacity:0,duration:1,repeat:1,ease:'sine.out',immediateRender:false},A(6,2.8)+i*.5));
// "Salah satunya menelepon keluarga"
flashSeq(P7.call,A(6,4.4),.5,2);
// "lalu tim SAR menemukan mereka selamat"
tl.set(P7.sar,{opacity:1},A(6,6.4));tl.fromTo(P7.sarIn,{x:-80},{x:80,duration:1.2,ease:'power2.out',immediateRender:false},A(6,6.4));pop(P7.ok,A(6,7.8),.3);
// "Ingat urutannya"
hide([P7.map,P7.ill,P7.ok],A(6,8.75),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'BATUKARU · BALI';}},A(6,9.0));}
P7.slots.forEach((g,i)=>pop(g,A(6,9.1)+i*.09,.3));
[10.12,10.77,11.78,13.42].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke kabut (sama dengan awal P1)
slide(A(6,14.95),P7,P7k,'x',96);setCam(P7k,420,1260,1.2);idle(P7k.b,A(6,14.95));face(P7k.b,'senang',A(6,14.95));fogDrift(P7k.fog,A(6,14.95),1);
tl.to({},{duration:.01},DUR-.01);
