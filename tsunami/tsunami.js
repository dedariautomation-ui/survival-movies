/* ---------- perkakas episode: tsunami ---------- */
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

/* ================= EPISODE: TSUNAMI ================= */
const SEA='#3F9FC0',SEA2='#2F86A8',SAND='#EBD9A8';
function bang(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));PA('M 0 -70 L 68 52 L -68 52 Z',C.gold,g,{stroke:C.ink,'stroke-width':7,'stroke-linejoin':'round'});R(-7,-34,14,48,C.ink,6,g);CI(0,32,8,C.ink,g);return g;}
function cloudsDay(p,list){list.forEach(([x,y,s])=>[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,p,{opacity:.9})));}
function waveWall(p,y0=1260){const g=G({opacity:0},p),i=G({},g);PA(`M -900 ${y0} C -400 ${y0-170} 0 ${y0-90} 400 ${y0-190} C 800 ${y0-250} 1200 ${y0-120} 2300 ${y0-200} L 2300 ${y0+260} L -900 ${y0+260} Z`,SEA2,i);
  LN(`M -900 ${y0} C -400 ${y0-170} 0 ${y0-90} 400 ${y0-190} C 800 ${y0-250} 1200 ${y0-120} 2300 ${y0-200}`,C.white,16,i);return {g,i};}
function fishAt(p,x,y,s=1){const g=G({opacity:0},p),i=G({},G({transform:`translate(${x},${y}) scale(${s})`},g));EL(0,0,28,13,'#F28C38',i);PA('M 22 0 L 46 -14 L 46 14 Z','#F28C38',i);CI(-14,-3,3,C.ink,i);return {g,i};}
function palmAt(p,x,y,s=1){const j=J(G({},G({transform:`translate(${x},${y}) scale(${s})`},p)));LN('M 0 0 C 24 -200 -14 -380 40 -520',C.wood2,26,j.el);
  [[-150,-40],[-110,-120],[0,-150],[110,-110],[150,-30]].forEach(([dx,dy])=>PA(`M 40 -520 Q ${40+dx*.5} ${-520+dy*1.4} ${40+dx} ${-520+dy+70} Q ${40+dx*.4} ${-520+dy*.5} 40 -520 Z`,'#5C9C6A',j.el));CI(34,-512,16,C.wood,j.el);CI(54,-506,14,C.wood,j.el);return j;}
/* pantai siang; laut di belakang, pasir di depan */
function beach(p){const o={};R(-900,-900,3200,2200,'url(#skyDay)',0,p);o.sun=CI(860,520,70,'#FFD877',p);cloudsDay(p,[[120,470,1.1],[560,400,1.3],[-380,520,1]]);
  R(-900,1250,3200,380,'#B8A77E',0,p);[[300,1450,40],[860,1500,54],[620,1400,30],[80,1540,36],[1040,1420,26]].forEach(([x,y,r])=>EL(x,y,r,r*.4,'#8E8468',p));
  [[480,1420],[760,1440],[220,1500]].forEach(([x,y])=>PA(`M ${x-14} ${y} C ${x-14} ${y-22} ${x+14} ${y-22} ${x+14} ${y} Z`,'#F3E4C4',p));
  o.fish=[[560,1480,1],[700,1530,1.1],[400,1550,.9]].map(([x,y,s])=>fishAt(p,x,y,s));
  o.sea=R(-900,1250,3200,360,SEA,0,p);R(-900,1250,3200,36,'#6FC0DA',0,p);
  o.wv=G({},p);[[-200,1290],[300,1310],[820,1286],[1300,1304],[60,1330],[600,1326]].forEach(([x,y])=>LN(`M ${x} ${y} q 30 -14 60 0 q 30 14 60 0`,C.white,5,o.wv,{opacity:.7}));
  o.foam=G({},p);{let d='M -900 1610';for(let x=-900;x<2300;x+=120)d+=` q 30 -16 60 0 q 30 16 60 0`;LN(d,C.white,12,o.foam);}
  o.wall=waveWall(p,1262);
  R(-900,1620,3200,1300,SAND,0,p);{let d='M -900 1632';for(let x=-900;x<2300;x+=160)d+=` q 40 -22 80 0 q 40 22 80 0`;PA(d+' L 2300 1700 L -900 1700 Z',SAND,p);}
  [[200,1760],[700,1820],[1000,1740],[-200,1800]].forEach(([x,y])=>EL(x,y,60,8,'#DCC78F',p));
  o.palm2=palmAt(p,1010,1640,.8);o.palm=palmAt(p,90,1670,1);
  // menara sirene
  R(893,960,14,690,'#5D6B78',4,p);R(870,1640,60,14,'#5D6B78',4,p);[[-1,0],[1,0]].forEach(([d])=>PA(`M ${900+d*6} 950 L ${900+d*70} 920 L ${900+d*70} 1010 L ${900+d*6} 985 Z`,d<0?C.coral:C.rust,p));R(886,930,28,70,'#3A4A5E',6,p);
  // payung + tikar + bola
  R(520,1668,230,26,C.mint,8,p);R(520,1668,60,26,'#6FB8A8',8,p);
  o.umb=J(G({},p),640,1668);R(-5,-340,10,340,C.wood2,4,o.umb.el);PA('M -150 -330 C -110 -450 110 -450 150 -330 Z',C.coral,o.umb.el);PA('M -50 -330 C -40 -430 40 -430 50 -330 Z',C.cream,o.umb.el);
  o.ball=G({},p);CI(800,1640,26,C.gold,o.ball);PA('M 776 1640 C 790 1626 810 1626 824 1640 Z',C.coral,o.ball);
  return o;}
const seaIdle=(o,at,dur)=>{tl.fromTo(o.wv,{x:0},{x:50,duration:1.6,yoyo:true,repeat:Math.ceil(dur/1.6),ease:'sine.inOut',immediateRender:false},at);sway(o.palm,at,2.5,2.2);sway(o.palm2,at+.4,-2,2.5);};
const quake=(sc,at,dur,amp=12)=>{for(let t=0;t<dur;t+=.45)shake(sc,at+t,amp);};
function car(p,x,y,col){const g=G({},p);R(x,y-76,230,62,col,18,g);PA(`M ${x+40} ${y-76} L ${x+70} ${y-126} L ${x+170} ${y-126} L ${x+196} ${y-76} Z`,sh(col,.85),g);R(x+78,y-116,40,36,'#BFE3EE',4,g);R(x+124,y-116,40,36,'#BFE3EE',4,g);
  CI(x+54,y-14,24,C.ink,g);CI(x+176,y-14,24,C.ink,g);CI(x+54,y-14,9,C.metal,g);CI(x+176,y-14,9,C.metal,g);const br=R(x-4,y-64,12,22,'#FF4B3A',4,g,{opacity:.3});R(x+222,y-64,10,18,'#FFE9A8',4,g);return {g,br,x};}
function street(p){const o={};R(-900,-900,3200,2400,'url(#skyDay)',0,p);cloudsDay(p,[[100,420,1.1],[820,360,1.2]]);R(-900,1330,1000,240,SEA,0,p);
  PA('M 760 1520 C 940 1220 1200 1020 1800 960 L 1800 1700 L 760 1700 Z','#8DB86A',p);R(1330,890,170,130,'#F3E4C4',0,p);PA('M 1310 896 L 1415 820 L 1520 896 Z','#B4553A',p);LN('M 1415 820 L 1415 740',C.ink,5,p);PA('M 1415 740 L 1470 756 L 1415 772 Z','#3F9A6B',p);
  [[-40,'#F3E4C4',C.coral],[230,'#E4D0A8',C.teal],[500,'#F3E4C4',C.gold]].forEach(([x,w,a])=>{R(x,1210,250,300,w,0,p);R(x-10,1196,270,26,a,6,p);R(x+30,1330,80,180,C.wood,4,p);R(x+140,1320,80,90,'#BFE3EE',6,p);});
  R(-900,1500,3200,160,'#5D6B78',0,p);for(let i=0;i<26;i++)R(-860+i*120,1574,60,8,'#EDEBE2',2,p);
  o.cars=[[100,'#5AABB8'],[390,C.gold],[680,'#C8603F'],[970,'#8DD3C3'],[1260,'#9AA6A8']].map(([x,c])=>car(p,x,1650,c));
  o.honk=[505,795,1085].map(x=>{const g=G({opacity:0},p);[0,1].forEach(i=>LN(`M ${x-10-i*18} ${1500-i*6} C ${x-22-i*18} 1470 ${x-22-i*18} 1440 ${x-10-i*18} ${1414+i*6}`,C.gold,7,g));return g;});
  R(-900,1650,3200,1300,'#D9CDB4',0,p);R(-900,1650,3200,12,'#B9AE92',0,p);
  R(564,1010,12,650,'#5D6B78',4,p);o.sign=G({},p);R(420,860,300,150,'#E8742C',14,o.sign);R(430,870,280,130,'none',10,o.sign,{stroke:C.white,'stroke-width':5});TX(540,918,'JALUR',34,C.white,o.sign,{'font-weight':800});TX(540,962,'EVAKUASI',34,C.white,o.sign,{'font-weight':800});
  o.sarrow=G({},o.sign);LN('M 630 990 L 690 990 M 690 990 l -20 -16 M 690 990 l -20 16',C.white,9,o.sarrow);PA('M 446 992 q 14 -18 28 0 q 14 18 28 0',C.white,o.sign,{stroke:C.white,'stroke-width':6,fill:'none'});
  return o;}
function hotel(p){const o={};R(-900,-900,3200,2400,'url(#skyDay)',0,p);cloudsDay(p,[[80,380,1.1],[900,300,1]]);R(-900,1420,3200,240,SEA,0,p);o.wall=waveWall(p,1440);
  R(-900,1650,3200,1300,'#D9CDB4',0,p);palmAt(p,180,1660,.8);
  R(400,620,480,1040,'#F3E4C4',0,p);R(380,596,520,30,C.rust,6,p);[400,860].forEach(x=>R(x,620,20,1040,'#D9C29A',0,p));
  o.nums=[];[1400,1140,880,620].forEach((y,i)=>{R(400,y+252,480,12,'#D9C29A',0,p);R(450,y+70,110,120,'#BFE3EE',8,p);R(720,y+70,110,120,'#BFE3EE',8,p);o.nums.push(TX(640,y+170,String(i+1),84,'#CDBB96',p,{'font-family':DIGI}));});
  R(590,1470,100,190,C.wood,6,p);CI(672,1570,7,C.gold,p);
  LN('M 900 1650 L 1010 1400 L 900 1400 L 1010 1140 L 900 1140','#8E9A9C',16,p);[[1010,1400],[1010,1140]].forEach(([x,y])=>R(x-10,y-6,30,12,'#8E9A9C',4,p));
  R(520,1136,240,14,'#C9B68E',4,p);
  return o;}
function balconyView(p){const o={};R(-900,-900,3200,2400,'url(#skyDay)',0,p);cloudsDay(p,[[60,420,1.2],[700,340,1.1]]);
  R(-900,1300,3200,900,SEA,0,p);R(-900,1300,3200,30,'#6FC0DA',0,p);
  [[80,1420,C.rust],[330,1470,'#8A4230'],[640,1410,C.rust]].forEach(([x,y,c])=>{PA(`M ${x-110} ${y} L ${x} ${y-80} L ${x+110} ${y} Z`,c,p);R(x-90,y,180,40,'#E4D0A8',0,p);});
  [[230,1380],[520,1500]].forEach(([x,y])=>{[[-60,-10],[0,-40],[60,-10]].forEach(([dx,dy])=>PA(`M ${x} ${y} Q ${x+dx*.5} ${y+dy*1.6} ${x+dx} ${y+dy+40} Z`,'#5C9C6A',p));});
  o.crest=[0,1,2].map(i=>{const g=G({},p);PA(`M -260 ${1400+i*60} C -160 ${1290+i*60} 60 ${1290+i*60} 200 ${1400+i*60} C 60 ${1370+i*60} -120 ${1370+i*60} -260 ${1400+i*60} Z`,SEA2,g);LN(`M -260 ${1400+i*60} C -160 ${1290+i*60} 60 ${1290+i*60} 200 ${1400+i*60}`,C.white,12,g);gsap.set(g,{x:-900});return g;});
  R(900,560,700,1110,'#F3E4C4',0,p);R(900,560,24,1110,'#D9C29A',0,p);R(970,1250,170,410,C.wood2,8,p);R(984,1264,142,396,C.wood,4,p);CI(1004,1470,9,C.gold,p);
  R(990,1110,130,110,'#3F9A6B',10,p);LN('M 1010 1140 l 24 0 l 0 22 l 24 0 l 0 22 l 24 0 l 0 22',C.white,8,p);
  R(-900,1660,3200,900,'#D9C29A',0,p);R(-900,1660,3200,12,'#C9B68E',0,p);
  o.rail=()=>{for(let i=0;i<14;i++)R(-380+i*100,1440,12,220,'#8E9A9C',4,p);R(-420,1430,1330,18,'#5D6B78',6,p);};
  return o;}

/* ============ P1 — santai di pantai, gempa kuat dan lama; nunggu sirene? jangan ============ */
const P1=scene('pantai');{const p=P1.g;Object.assign(P1,beach(p));P1.b=character(p,300,1660,1.4,{who:'bapak'});
  P1.q=G({opacity:0},G({transform:'translate(790,900)'},p));CI(0,0,62,C.white,P1.q);CI(0,0,62,'none',P1.q,{stroke:C.gold,'stroke-width':8});TX(0,30,'?',86,C.ink,P1.q,{'font-weight':800});
  P1.stop=G({opacity:0},G({transform:'translate(560,1000)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}
/* ============ P2 — gempa > 20 detik = peringatan alam; langsung bergerak ============ */
const P2=scene('peringatan');{const p=P2.g;Object.assign(P2,beach(p));P2.b=character(p,300,1660,1.4,{who:'bapak-p2'});
  P2.bub=bubble(p,630,960,150,'#16243A');{const q=G({transform:'translate(-20,60)'},P2.bub.inn);CI(650,900,118,'none',q,{stroke:'#3B4C6B','stroke-width':10});P2.arc=CI(650,900,118,'none',q,{stroke:C.gold,'stroke-width':10,'stroke-dasharray':'742 742','stroke-dashoffset':742,transform:'rotate(-90 650 900)'});
    P2.cnt=TX(650,930,'0',120,C.white,q,{'font-family':DIGI});TX(650,980,'DETIK',26,C.mint,q,{'font-family':DIGI});}
  P2.bang=bang(p,330,790,1);
  P2.go=G({opacity:0},p);PA('M 330 760 L 170 760 L 170 720 L 90 795 L 170 870 L 170 830 L 330 830 Z','#3F9A6B',P2.go,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});}
/* ============ P3 — air laut surut; jangan mendekat / pungut ikan; gelombang datang ============ */
const P3=scene('surut');{const p=P3.g;Object.assign(P3,beach(p));P3.b=character(p,300,1660,1.4,{who:'bapak-p3'});
  P3.no=noSign(p,660,1470,160);P3.hand=bigHand(p,800,1528,-1,C.gold);gsap.set(P3.hand,{x:720});P3.no2=noSign(p,720,1528,120);P3.bang=bang(p,560,1010,1.4);}
/* ============ P4 — jalan kaki ke tempat tinggi, ikuti rambu; jangan naik mobil ============ */
const P4=scene('evakuasi');{const p=P4.g;Object.assign(P4,street(p));P4.no=noSign(p,1085,1575,130);P4.b=character(p,150,1730,1.4,{who:'bapak-p4'});}
/* ============ P5 — tak sempat? naik gedung kokoh, lantai tiga ke atas ============ */
const P5=scene('gedung');{const p=P5.g;Object.assign(P5,hotel(p));
  P5.topG=G({opacity:0},p);P5.top=character(P5.topG,640,1138,.8,{who:'bapak-top'});
  P5.dot=G({opacity:0},p);P5.dotIn=G({},P5.dot);CI(900,1630,22,C.skin,P5.dotIn);PA('M 880 1622 C 880 1600 920 1600 920 1622 Z',C.ink,P5.dotIn);R(886,1650,28,34,C.teal,8,P5.dotIn);
  P5.b=character(p,300,1660,1.4,{who:'bapak-p5'});
  P5.water=R(-900,1660,3200,0,SEA,0,p,{opacity:.82});
  P5.hi=R(390,606,500,540,'none',14,p,{stroke:'#3F9A6B','stroke-width':12,opacity:0});P5.ok=okSign(p,640,560,60);}
/* ============ P6 — tetap di atas; gelombang berkali-kali; tunggu info BMKG ============ */
const P6=scene('bertahan');{const p=P6.g;Object.assign(P6,balconyView(p));
  P6.b=character(p,380,1660,1.4,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);P6.rail();
  P6.ok=okSign(p,610,1010,60);
  P6.bub=bubble(p,670,900,150,'#16243A');{const q=G({transform:'translate(10,100)'},P6.bub.inn);TX(660,740,'INFO RESMI',24,C.mint,q,{'font-family':DIGI});TX(660,828,'BMKG',78,C.white,q,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(660,884,18,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(660,884,20,'#3F9A6B',q);LN('M 651 884 l 6 7 l 12 -14',C.white,5,q);}
  P6.no=noSign(p,1055,1440,130);}
/* ============ P7 — layar ponsel: panduan 20-20-20; lalu pantai (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  TX(540,640,'PANDUAN POPULER',26,C.gold,scr,{'font-family':DIGI});
  P7.col=[0,1,2].map(i=>{const x=400+i*140,o={x};o.n=G({opacity:0},scr);o.nIn=G({},o.n);R(x-60,720,120,120,'#22344F',20,o.nIn);TX(x,806,'20',72,C.white,o.nIn,{'font-family':DIGI});
    o.d=G({opacity:0},scr);o.dIn=G({},o.d);R(x-60,860,120,230,C.cream,16,o.dIn);R(x-60,1046,120,44,[C.gold,C.mint,C.coral][i],0,o.dIn);TX(x,1078,['DETIK','MENIT','METER'][i],22,C.ink,o.dIn,{'font-family':DIGI});return o;});
  {const o=P7.col[0],x=o.x;LN(`M ${x-44} 950 l 14 0 l 10 -40 l 16 80 l 14 -60 l 10 20 l 24 0`,C.coral,8,o.dIn);}
  {const o=P7.col[1],x=o.x;CI(x+6,912,15,C.skin,o.dIn);LN(`M ${x} 932 L ${x-12} 976 L ${x-34} 1010 M ${x-12} 976 L ${x+16} 1004 M ${x-2} 944 L ${x+26} 958 M ${x-2} 944 L ${x-30} 950`,C.teal,10,o.dIn);}
  {const o=P7.col[2],x=o.x;PA(`M ${x-50} 1030 L ${x+20} 900 L ${x+50} 1030 Z`,'#8DB86A',o.dIn);LN(`M ${x-34} 1000 L ${x-34} 900 M ${x-34} 900 l -14 18 M ${x-34} 900 l 14 18`,'#3F9A6B',9,o.dIn);PA(`M ${x-56} 1030 q 14 -14 28 0 q 14 14 28 0 q 14 -14 28 0 q 14 14 28 0 L ${x+56} 1040 L ${x-56} 1040 Z`,SEA,o.dIn);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('pantai-akhir');{const p=P7k.g;Object.assign(P7k,beach(p));P7k.b=character(p,300,1660,1.4,{who:'bapak'});}

/* ================= KOREOGRAFI ================= */
const T=[0,7.04,13.12,20.55,27.78,32.91,39.97,51.95];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,430,1260,1.2);idle(P1.b,0);face(P1.b,'senang',0);seaIdle(P1,0,T[1]);
// "tiba-tiba gempa kuat dan lama"
quake(P1,A(0,1.77),2.0);face(P1.b,'kaget',A(0,1.85));rot(P1.b.Larm,A(0,1.9),40,.25);rot(P1.b.Rarm,A(0,1.9),-40,.25);
tl.to(P1.umb,{keyframes:{r:[0,7,-6,7,-5,6,-3,0]},duration:2.0,ease:'none',onUpdate:P1.umb.apply},A(0,1.8));tl.to(P1.ball,{x:150,duration:1.8,ease:'power1.out'},A(0,1.9));
// "Mau nunggu sirene dulu?"
rot(P1.b.Larm,A(0,3.8),0,.3);rot(P1.b.Rarm,A(0,3.9),-118,.35);cam(P1,A(0,3.75),570,1170,1.15,.6,'power2.inOut');pop(P1.q,A(0,4.1),.3);face(P1.b,'cemas',A(0,4.0));
// "Jangan."
pop(P1.stop,A(0,5.71),.36);face(P1.b,'kaget',A(0,5.75));rot(P1.b.Rarm,A(0,5.8),0,.25);hide(P1.q,A(0,5.6),.2);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,470,1200,1.2);idle(P2.b,T[1]);face(P2.b,'kaget',T[1]);seaIdle(P2,T[1],T[2]-T[1]);quake(P2,T[1],2.9,9);
pop(P2.bub.w,A(1,.25),.4,'0% 100%');count(P2.cnt,A(1,.8),0,20,1.8,v=>String(Math.round(v)),'none');tl.to(P2.arc,{attr:{'stroke-dashoffset':0},duration:1.8,ease:'none'},A(1,.8));
tl.set(P2.cnt,{attr:{fill:C.coral}},A(1,2.6));tl.fromTo(P2.cnt,{scale:1},{scale:1.18,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1,immediateRender:false},A(1,2.6));
// "peringatan dari alam"
pop(P2.bang,A(1,2.92),.35);tl.to(P2.bang,{scale:1.12,transformOrigin:'50% 50%',duration:.22,yoyo:true,repeat:3},A(1,3.3));
// "Langsung bergerak."
hide([P2.bub.w,P2.bang],A(1,4.4),.25);pop(P2.go,A(1,4.66),.3,'100% 50%');face(P2.b,'datar',A(1,4.66));walk(P2.b,A(1,4.75),1.17,-170/1.4);cam(P2,A(1,4.75),380,1200,1.2,1.1,'sine.inOut');

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,560,1330,1.2);idle(P3.b,T[2]);face(P3.b,'kaget',T[2]);seaIdle(P3,T[2],T[3]-T[2]);
tl.to(P3.sea,{attr:{height:96},duration:1.6,ease:'power2.inOut'},A(2,.2));tl.to(P3.foam,{y:-262,duration:1.6,ease:'power2.inOut'},A(2,.2));
P3.fish.forEach((f,i)=>{tl.to(f.g,{opacity:1,duration:.2},A(2,1.2)+i*.2);tl.fromTo(f.i,{rotation:-14},{rotation:14,transformOrigin:'50% 50%',duration:.16,yoyo:true,repeat:36,ease:'sine.inOut',immediateRender:false},A(2,1.2)+i*.2);});
// "Jangan mendekat"
pop(P3.no,A(2,2.35),.3);
// "jangan pungut ikan"
hide(P3.no,A(2,3.25),.2);cam(P3,A(2,3.3),650,1500,1.7,.5,'power2.inOut');tl.fromTo(P3.hand,{x:720},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(2,3.55));
pop(P3.no2,A(2,4.0),.3);tl.to(P3.hand,{x:760,duration:.35,ease:'power2.in'},A(2,4.55));
// "Itu tanda gelombang akan datang"
hide(P3.no2,A(2,4.9),.2);cam(P3,A(2,4.95),560,1250,1.1,.7,'power2.inOut');tl.set(P3.wall.g,{opacity:1},A(2,5.3));tl.fromTo(P3.wall.i,{y:230},{y:0,duration:1.6,ease:'power1.out',immediateRender:false},A(2,5.3));
pop(P3.bang,A(2,5.7),.35);shake(P3,A(2,6.3),10);

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,330,1330,1.2);face(P4.b,'datar',T[3]);
walk(P4.b,A(3,.0),6.63,760/1.4);cam(P4,A(3,.0),1090,1330,1.2,6.63,'none');
// "ikuti rambu jalur evakuasi"
tl.fromTo(P4.sign,{scale:1},{scale:1.12,svgOrigin:'570 935',duration:.25,yoyo:true,repeat:3,ease:'sine.inOut',immediateRender:false},A(3,2.0));
tl.fromTo(P4.sarrow,{x:0},{x:14,duration:.3,yoyo:true,repeat:9,ease:'sine.inOut',immediateRender:false},A(3,2.0));
// "Jangan naik mobil"
pop(P4.no,A(3,4.28),.3);
// "jalanan pasti macet"
P4.cars.forEach((c,i)=>{tl.to(c.br,{attr:{opacity:1},duration:.2,yoyo:true,repeat:5},A(3,5.4)+i*.07);tl.fromTo(c.g,{x:0},{x:5,duration:.12,yoyo:true,repeat:7,immediateRender:false},A(3,5.5)+i*.1);});
P4.honk.forEach((h,i)=>tl.fromTo(h,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.5,repeat:1,ease:'none',immediateRender:false},A(3,5.55)+i*.2));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,520,1330,1.15);idle(P5.b,T[4]);face(P5.b,'kaget',T[4]);
tl.set(P5.wall.g,{opacity:1},T[4]);tl.fromTo(P5.wall.i,{y:160},{y:0,duration:1.4,ease:'power1.out',immediateRender:false},A(4,.0));shake(P5,A(4,.6),9);
// "Naik ke gedung yang kokoh"
walk(P5.b,A(4,1.7),.78,300/1.4);cam(P5,A(4,1.8),650,1150,1.05,.8,'power2.inOut');hide([P5.b.place,P5.b.sd],A(4,2.48),.15);
tl.set(P5.dot,{opacity:1},A(4,2.6));tl.to(P5.dotIn,{keyframes:[{x:110,y:-250},{x:0,y:-250},{x:110,y:-510},{x:0,y:-510}],duration:1.5,ease:'none'},A(4,2.6));
// "lantai tiga ke atas"
tl.to(P5.hi,{attr:{opacity:1},duration:.3},A(4,3.35));[2,3].forEach(i=>tl.set(P5.nums[i],{attr:{fill:'#3F9A6B'}},A(4,3.4)));
tl.to(P5.water,{attr:{y:1190,height:1500},duration:1.2,ease:'power1.inOut'},A(4,3.5));
hide(P5.dot,A(4,4.1),.15);show(P5.topG,A(4,4.15),.2);pop(P5.ok,A(4,4.2),.3);cam(P5,A(4,3.4),650,1020,1.05,.9,'power2.inOut');

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,520,1250,1.2);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);pop(P6.ok,A(5,.25),.3);
// "Gelombang tsunami datang berkali-kali"
hide(P6.ok,A(5,1.4),.2);P6.crest.forEach((c,i)=>{tl.fromTo(c,{x:-900},{x:1900,duration:1.5,ease:'none',immediateRender:false},A(5,1.55)+i*.6);shake(P6,A(5,2.1)+i*.6,6);});
// "jadi tunggu info resmi dari BMKG"
rot(P6.b.Rarm,A(5,3.6),-168,.35);rot(P6.b.Rfore,A(5,3.6),-48,.35);show(P6.ph,A(5,3.7),.15);pop(P6.bub.w,A(5,3.85),.4,'0% 100%');
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:18},opacity:.9},{attr:{r:60},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,4.3)+i*.45));
// "sebelum turun"
hide(P6.bub.w,A(5,5.45),.25);rot(P6.b.Rarm,A(5,5.5),0,.3);rot(P6.b.Rfore,A(5,5.5),0,.3);hide(P6.ph,A(5,5.5),.1);cam(P6,A(5,5.45),800,1250,1.15,.5,'power2.inOut');pop(P6.no,A(5,5.8),.3);

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
[2.49,3.41,4.27].forEach((s,i)=>{tl.set(P7.col[i].n,{opacity:1},A(6,s));pop(P7.col[i].nIn,A(6,s),.35);});
[5.33,6.82,8.69].forEach((s,i)=>{tl.set(P7.col[i].d,{opacity:1},A(6,s));pop(P7.col[i].dIn,A(6,s),.38,'50% 0%');tl.fromTo(P7.col[i].nIn,{scale:1},{scale:1.15,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1,immediateRender:false},A(6,s)+.1);});
slide(A(6,10.95),P7,P7k,'x',96);setCam(P7k,430,1260,1.2);idle(P7k.b,A(6,10.95));face(P7k.b,'senang',A(6,10.95));seaIdle(P7k,A(6,10.9),1.2);
tl.to({},{duration:.01},DUR-.01);
