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


/* ================= EPISODE: TERJEBAK DI LIFT ================= */
const STEEL='#CBD3D6',STEEL2='#B4BEC2',DOORC='#DDE3E5',SHAFT='#27323B',GREEN='#3F9A6B',DX=470;
function helmet2(ch,col,col2){const h=ch.head.el;PA('M -86 -112 C -86 -205 86 -205 86 -112 Z',col,h);R(-100,-120,200,16,col2,8,h);R(-10,-196,20,80,col2,6,h);}
const BELL=(g,s=1,col=C.ink)=>{PA(`M ${-30*s} ${22*s} C ${-18*s} ${10*s} ${-24*s} ${-34*s} 0 ${-36*s} C ${24*s} ${-34*s} ${18*s} ${10*s} ${30*s} ${22*s} Z`,col,g);CI(0,30*s,8*s,col,g);R(-4*s,-46*s,8*s,12*s,col,3*s,g);};
const HANDSET=(g,s=1,col=C.white)=>LN(`M ${-22*s} ${-18*s} C ${-30*s} ${0} ${0} ${30*s} ${18*s} ${22*s}`,col,13*s,g);
function arrow(p,x1,y1,x2,y2,col,w=10){const g=G({},p),a=Math.atan2(y2-y1,x2-x1),h=w*2.6;LN(`M ${x1} ${y1} L ${x2} ${y2}`,col,w,g);
  LN(`M ${x2-h*Math.cos(a-.6)} ${y2-h*Math.sin(a-.6)} L ${x2} ${y2} L ${x2-h*Math.cos(a+.6)} ${y2-h*Math.sin(a+.6)}`,col,w,g);return g;}
/* kabin lift dilihat dari dalam, menghadap pintu. pintu 240..700 × 910..1660, celah di x=470 */
function cabin(p,{floor='3',out='shaft'}={}){const o={};
  R(-900,-900,3200,2600,STEEL,0,p);for(let i=-3;i<8;i++)LN(`M ${-40+i*255} 720 L ${-40+i*255} 1660`,STEEL2,5,p,{opacity:.7});
  R(-900,-900,3200,1620,'#AEB9BD',0,p);R(-900,706,3200,16,'#96A2A6',0,p);
  [[-60,470],[620,470]].forEach(([x,y])=>{R(x,y,360,70,'#FFF7D6',20,p);R(x,y,360,70,'none',20,p,{stroke:'#E6DDB6','stroke-width':5});});
  o.hatch=G({},p);R(250,540,200,130,'#BCC6CA',10,o.hatch,{stroke:'#7E8B90','stroke-width':6,'stroke-dasharray':'18 10'});R(326,596,48,16,'#7E8B90',8,o.hatch);
  R(-900,1660,3200,1000,'#7C8A8F',0,p);R(-900,1660,3200,14,'#687479',0,p);
  LN('M -300 1330 L 170 1330',C.metal,16,p);[[-60,1330],[150,1330]].forEach(([x,y])=>R(x-8,y-6,16,40,'#8E9A9C',4,p));
  R(380,790,180,84,'#1E2B33',12,p);o.ind=TX(490,852,floor,56,'#FFB14A',p,{'font-family':DIGI});o.arr=PA('M 412 848 L 428 818 L 444 848 Z','#FFB14A',p);
  R(218,888,504,772,'#8E9A9C',10,p);
  const cid='cab'+(MID++),cp=N('clipPath',{id:cid},defsS);R(240,910,460,750,'#fff',0,cp);const dg=G({'clip-path':`url(#${cid})`},p);
  o.out=G({},dg);R(240,-400,460,3600,SHAFT,0,o.out);
  if(out==='between'){R(240,300,460,950,C.wall,0,o.out);R(240,300,460,950,'none',0,o.out);R(300,980,130,270,'#B88D62',6,o.out);CI(410,1120,8,C.gold,o.out);
    R(560,1150,60,100,C.rust,8,o.out);[[570,1150,-20],[590,1140,0],[610,1150,20]].forEach(([x,y,a])=>EL(x,y-40,16,46,'#5FA055',o.out,{transform:`rotate(${a} ${x} ${y})`}));
    R(240,1250,460,74,'#9AA4A8',0,o.out);R(240,1250,460,14,'#C9D1D3',0,o.out);
    [300,640].forEach(x=>LN(`M ${x} 1324 L ${x} 2600`,'#4A5863',10,o.out));for(let k=0;k<6;k++)LN(`M 300 ${1400+k*200} L 640 ${1500+k*200}`,'#3A4650',8,o.out);}
  if(out==='hall'){R(240,300,460,1360,C.wall,0,o.out);R(240,1560,460,100,C.wall2,0,o.out);R(240,1654,460,40,'#9AA4A8',0,o.out);}
  o.dL=G({},dg);R(240,910,230,750,DOORC,0,o.dL);R(240,910,230,750,'none',0,o.dL,{stroke:'#AEB8BB','stroke-width':5});R(300,980,110,610,'none',8,o.dL,{stroke:'#C3CCCF','stroke-width':5});
  o.dR=G({},dg);R(470,910,230,750,DOORC,0,o.dR);R(470,910,230,750,'none',0,o.dR,{stroke:'#AEB8BB','stroke-width':5});R(530,980,110,610,'none',8,o.dR,{stroke:'#C3CCCF','stroke-width':5});
  o.panel=G({},p);R(770,1030,140,440,'#AEB8BB',14,o.panel);R(770,1030,140,440,'none',14,o.panel,{stroke:'#8E9A9C','stroke-width':4});
  for(let k=0;k<6;k++)CI(810+(k%2)*60,1080+(k>>1)*62,20,'#E8ECEC',o.panel,{stroke:'#8E9A9C','stroke-width':3});
  o.alarm=CI(840,1300,30,C.gold,o.panel,{stroke:'#C8962F','stroke-width':4});BELL(G({transform:'translate(840,1298)'},o.panel),.5);
  for(let k=0;k<9;k++)CI(816+(k%3)*24,1368+((k/3)|0)*20,5,'#5D6B78',o.panel);CI(840,1440,14,GREEN,o.panel);
  o.dim=R(-900,-900,3200,3600,C.night,0,p,{opacity:0});return o;}
function doorsTo(o,at,w,d=.5,ease='power2.inOut'){tl.to(o.dL,{x:-w,duration:d,ease},at);tl.to(o.dR,{x:w,duration:d,ease},at);}
const STOP=(p,x,y)=>{const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;};

/* ============ P1 — naik lift, tiba-tiba berhenti, pintu tidak terbuka; congkel? jangan dulu ============ */
const P1=scene('lift');{const p=P1.g;Object.assign(P1,cabin(p,{floor:'3'}));
  P1.b=character(p,300,1660,1.3,{who:'bapak'});p.appendChild(P1.dim);P1.stop=STOP(p,610,1050);}

/* ============ P2 — tenang; mundur ke belakang, jauhi pintu, menghadap pintu ============ */
const P2=scene('mundur');{const p=P2.g;Object.assign(P2,cabin(p,{floor:'5'}));P2.arr.setAttribute('opacity',0);
  P2.b=character(p,300,1660,1.3,{who:'bapak-p2'});P2.ok=okSign(p,470,1010,50);
  P2.card=G({opacity:0},p);const c=P2.card;R(456,896,400,440,C.deep,26,c,{opacity:.2});R(450,886,400,440,C.white,26,c);
  R(500,926,300,330,'#EEF2F3',8,c,{stroke:C.ink,'stroke-width':10});
  P2.zone=R(508,1140,284,108,C.coral,6,c,{opacity:.0});
  R(560,1244,180,26,C.white,0,c);R(556,1246,90,22,DOORC,4,c,{stroke:'#7E8B90','stroke-width':5});R(654,1246,90,22,DOORC,4,c,{stroke:'#7E8B90','stroke-width':5});
  P2.back=R(508,934,284,120,GREEN,6,c,{opacity:0});
  P2.face=G({opacity:0},c);arrow(P2.face,650,1060,650,1200,C.gold,12);
  P2.me=G({},c);const m=P2.me;EL(650,1190,48,25,C.teal,m);CI(650,1190,22,C.skin,m);PA('M 628 1190 C 628 1160 672 1160 672 1190 Z',C.ink,m);CI(650,1213,5,C.skin,m);}

/* ============ P3 — tombol alarm (lonceng) / interkom → petugas gedung ============ */
const P3=scene('panel');{const p=P3.g;R(-900,-900,3200,3600,STEEL,0,p);for(let i=0;i<6;i++)LN(`M ${-100+i*300} -900 L ${-100+i*300} 2700`,STEEL2,5,p,{opacity:.6});
  R(222,432,660,1130,C.deep,34,p,{opacity:.18});R(210,420,660,1130,'#AEB8BB',34,p);R(210,420,660,1130,'none',34,p,{stroke:'#8E9A9C','stroke-width':6});
  [0,1,2,3,4,5,6,7].forEach(k=>{const x=330+(k%4)*140,y=530+(k>>2)*110;CI(x,y,40,'#E8ECEC',p,{stroke:'#8E9A9C','stroke-width':5});TX(x,y+14,String(8-k),38,C.ink,p,{'font-family':DIGI});});
  R(250,700,580,6,'#8E9A9C',3,p);
  P3.ring=[0,1,2].map(i=>CI(390,890,100,'none',p,{stroke:C.gold,'stroke-width':10,opacity:0}));
  P3.alarm=G({},p);CI(390,896,96,'#C8962F',P3.alarm);P3.aBtn=CI(390,890,92,C.gold,P3.alarm);P3.bell=G({},G({transform:'translate(390,886)'},P3.alarm));BELL(P3.bell,1.5);
  R(580,770,220,160,'#96A2A6',16,p);P3.grille=G({},p);for(let k=0;k<24;k++)CI(610+(k%6)*32,800+((k/6)|0)*34,9,'#3A4650',P3.grille);
  P3.wave=[0,1,2].map(i=>PA(`M ${830+i*26} ${800-i*14} C ${856+i*30} ${830} ${856+i*30} ${870} ${830+i*26} ${900+i*14}`,'none',p,{stroke:GREEN,'stroke-width':9,'stroke-linecap':'round',opacity:0}));
  P3.call=G({},p);CI(690,1046,66,'#2E7A53',P3.call);P3.cBtn=CI(690,1040,62,GREEN,P3.call);HANDSET(G({transform:'translate(690,1040)'},P3.call),1.6);
  P3.bub=bubble(p,330,610,120,'#F3E4C4');P3.pet=character(P3.bub.inn,330,1010,.95,{who:'petugas',shirt:'#3A5E8C',pants:'#3A4A5E',skin:C.skin2});
  {const h=P3.pet.head.el;PA('M -84 -84 C -84 -200 84 -200 84 -84','none',h,{stroke:C.ink,'stroke-width':10});R(-98,-100,24,50,C.ink,10,h);LN('M -86 -56 C -80 -30 -50 -28 -34 -34',C.ink,6,h);CI(-30,-36,8,C.ink,h);}
  P3.hand=G({},p);const hg=G({transform:'rotate(-24)'},P3.hand);R(-40,70,80,900,C.teal,36,hg);R(-44,70,88,26,sh(C.teal,.85),10,hg);EL(0,36,52,46,C.skin,hg);R(-14,-76,28,100,C.skin,14,hg);R(18,-10,26,50,sh(C.skin,.94),12,hg);R(-48,0,26,46,sh(C.skin,.94),12,hg);}

/* ============ P4 — jangan congkel pintu, jangan panjat atap, jangan menerobos celah ============ */
const P4=scene('jangan');{const p=P4.g;Object.assign(P4,cabin(p,{floor:'5',out:'between'}));P4.arr.setAttribute('opacity',0);
  P4.b=character(p,300,1660,1.3,{who:'bapak-p4'});
  P4.no1=noSign(p,470,1200,120);P4.no2=noSign(p,350,605,100);P4.no3=noSign(p,470,1230,150);
  P4.up=G({opacity:0},p);arrow(P4.up,790,1010,790,900,C.coral,14);P4.dn=G({opacity:0},p);arrow(P4.dn,150,1010,150,1120,C.coral,14);}

/* ============ P5 — tidak dijawab → telepon pengelola gedung / nomor darurat dari ponsel ============ */
const P5=scene('telepon');{const p=P5.g;Object.assign(P5,cabin(p,{floor:'5'}));P5.arr.setAttribute('opacity',0);
  P5.b=character(p,400,1660,1.3,{who:'bapak-p5'});P5.ph=G({transform:'translate(0,6) scale(.8)',opacity:0},P5.b.Lhand.el);PHONE(P5.ph);
  P5.q=G({opacity:0},p);R(690,880,200,110,C.white,26,P5.q);PA('M 800 986 L 830 1024 L 840 986 Z',C.white,P5.q);P5.dots=[0,1,2].map(i=>CI(740+i*50,935,13,'#9AA4A8',P5.q));
  P5.x=G({opacity:0},p);LN('M 750 895 L 830 975 M 830 895 L 750 975',C.coral,16,P5.x);
  P5.w=[0,1].map(i=>PA(`M ${262-i*26} ${1150-i*12} C ${240-i*30} 1175 ${240-i*30} 1205 ${262-i*26} ${1230+i*12}`,'none',p,{stroke:C.gold,'stroke-width':8,'stroke-linecap':'round',opacity:0}));
  P5.b1=bubble(p,640,930,96,'#DCEBEA');{const q=P5.b1.inn;R(590,880,100,150,'#5D6B78',6,q);for(let k=0;k<8;k++)R(604+(k%2)*42,894+(k>>1)*30,30,18,C.flame,3,q);R(626,1000,28,30,C.deep,3,q);R(560,1026,160,12,'#9AA4A8',0,q);}
  P5.b2=bubble(p,800,1130,86,'#F6DED5');{const q=P5.b2.inn;PA('M 764 1150 C 764 1080 836 1080 836 1150 Z',C.coral,q);R(750,1150,100,24,'#3A4A5E',6,q);EL(790,1118,8,16,C.white,q,{opacity:.6});
    [[-62,-30,-38,-20],[0,-78,0,-58],[62,-30,38,-20]].forEach(([a,b,c2,d])=>LN(`M ${800+a} ${1130+b} L ${800+c2} ${1130+d}`,C.gold,7,q));}}

/* ============ P6 — tunggu di dalam sampai teknisi / pemadam datang ============ */
const P6=scene('tunggu');{const p=P6.g;Object.assign(P6,cabin(p,{floor:'5',out:'hall'}));P6.arr.setAttribute('opacity',0);
  P6.tek=character(P6.out,390,1654,1.12,{who:'teknisi',shirt:'#E08A3A',pants:'#3A4A5E',skin:C.skin2});helmet(P6.tek);vest(P6.tek);
  P6.dam=character(P6.out,575,1654,1.12,{who:'pemadam',shirt:'#2F4A7A',pants:'#22303C'});helmet2(P6.dam,'#C8402F','#A33324');vest(P6.dam);
  P6.b=character(p,130,1660,1.3,{who:'bapak-p6'});P6.ok=okSign(p,300,1010,52);P6.ok2=okSign(p,470,960,60);}

/* ============ P7 — layar ponsel: sirkulasi udara (kata produsen lift); urutan; lalu lift (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#D5DDE0',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#E4EAEC',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'KATA PRODUSEN LIFT',25,C.gold,scr,{'font-family':DIGI});
  P7.info=G({},scr);const f=P7.info;R(440,690,200,250,DOORC,10,f,{stroke:'#8E9A9C','stroke-width':6});LN('M 540 720 L 540 940',STEEL2,5,f);
  [462,522,582].forEach(x=>R(x,700,36,10,'#22303C',4,f));[462,522,582].forEach(x=>R(x,922,36,10,'#22303C',4,f));
  CI(540,800,22,C.skin,f);PA('M 518 800 C 518 770 562 770 562 800 Z',C.ink,f);R(512,826,56,84,C.teal,18,f);
  P7.air=[['M 350 720 C 380 660 450 650 500 694',1],['M 730 720 C 700 660 630 650 580 694',1],['M 500 936 C 460 990 390 980 352 930',1],['M 580 936 C 620 990 690 980 728 930',1]].map(([d])=>LN(d,C.mint,9,f,{opacity:0,'stroke-dasharray':'18 16'}));
  P7.lab=G({opacity:0},f);TX(540,1004,'LUBANG SIRKULASI',30,C.mint,P7.lab,{'font-family':DIGI});
  P7.pill=G({opacity:0},f);R(372,1030,336,64,GREEN,14,P7.pill);TX(540,1073,'UDARA TETAP MASUK',27,C.white,P7.pill,{'font-family':DIGI});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.blue,C.gold,C.coral,'#9BD68B'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-70,y-56,140,120,'#EEF2F3',6,c.g,{stroke:C.ink,'stroke-width':6});R(x-40,y+58,80,12,DOORC,3,c.g,{stroke:'#7E8B90','stroke-width':3});EL(x,y-22,26,14,C.teal,c.g);CI(x,y-22,12,C.ink,c.g);arrow(c.g,x,y+44,x,y+6,GREEN,7);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;CI(x,y+6,58,C.gold,c.g,{stroke:'#C8962F','stroke-width':6});BELL(G({transform:`translate(${x},${y+4})`},c.g),.95);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-50,y-56,100,130,DOORC,4,c.g,{stroke:'#8E9A9C','stroke-width':5});LN(`M ${x} ${y-56} L ${x} ${y+74}`,'#7E8B90',5,c.g);CI(x,y+8,60,'none',c.g,{stroke:C.coral,'stroke-width':11});LN(`M ${x-41} ${y-33} L ${x+41} ${y+49}`,C.coral,11,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;CI(x,y+34,34,C.skin2,c.g);PA(`M ${x-46} ${y+22} C ${x-46} ${y-52} ${x+46} ${y-52} ${x+46} ${y+22} Z`,C.gold,c.g);R(x-56,y+16,112,12,'#E0A23A',6,c.g);R(x-6,y-46,12,50,'#E0A23A',4,c.g);CI(x-12,y+40,4,C.ink,c.g);CI(x+12,y+40,4,C.ink,c.g);LN(`M ${x-10} ${y+54} C ${x-4} ${y+60} ${x+4} ${y+60} ${x+10} ${y+54}`,C.ink,3,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('lift-akhir');{const p=P7k.g;Object.assign(P7k,cabin(p,{floor:'3'}));P7k.b=character(p,300,1660,1.3,{who:'bapak'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.21,14.51,21.08,30.87,36.28,43.22,55.66];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const CW=[500,1270,1.1];

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,...CW);face(P1.b,'senang',0);sway(P1.b.head,0,-3,1.9);blink(P1.b,A(0,.6));blink(P1.b,A(0,3.6));
// "Lagi naik lift" — angka lantai naik
count(P1.ind,0,3,5,1.55,v=>String(Math.min(5,Math.floor(v+.02))),'none');tl.to(P1.arr,{opacity:.25,duration:.25,yoyo:true,repeat:5,ease:'none'},0);
// "tiba-tiba liftnya berhenti"
shake(P1,A(0,1.35),20);face(P1.b,'kaget',A(0,1.4));tl.to(P1.arr,{opacity:0,duration:.1},A(0,1.4));
tl.to(P1.dim,{keyframes:{opacity:[0,.45,.05,.35,0,.2,0]},duration:.9,ease:'none'},A(0,1.4));tl.to(P1.ind,{keyframes:{opacity:[1,.2,1,.2,1]},duration:.8,ease:'none'},A(0,1.5));
tl.to(P1.b.root,{keyframes:{y:[0,14,0]},duration:.3,ease:'sine.inOut',onUpdate:P1.b.root.apply},A(0,1.38));rot(P1.b.Larm,A(0,1.4),40,.2);rot(P1.b.Rarm,A(0,1.4),-40,.2);
// "dan pintunya tidak mau terbuka"
rot(P1.b.Larm,A(0,2.4),0,.3);rot(P1.b.Rarm,A(0,2.4),0,.3);face(P1.b,'cemas',A(0,2.5));
jiggle(P1.dL,A(0,2.9),1.1,-4,{prop:'x',period:.14});jiggle(P1.dR,A(0,2.9),1.1,4,{prop:'x',period:.14});
// "Langsung congkel pintunya?"
cam(P1,A(0,4.5),440,1250,1.35,.6,'power2.inOut');rot(P1.b.torso,A(0,4.6),6,.3);rot(P1.b.Rarm,A(0,4.6),-96,.3);face(P1.b,'kaget',A(0,4.7));
doorsTo(P1,A(0,5.0),9,.25);jiggle(P1.b.Rfore,A(0,5.0),1.4,6,{prop:'r',period:.16});
tl.to(P1.b.Rfore,{keyframes:{r:[0,-8,4,-8,4,-8,0]},duration:1.3,ease:'sine.inOut',onUpdate:P1.b.Rfore.apply},A(0,5.0));
// "Jangan dulu."
pop(P1.stop,A(0,6.61),.36);doorsTo(P1,A(0,6.7),0,.2);rot(P1.b.Rarm,A(0,6.75),0,.3);rot(P1.b.torso,A(0,6.75),0,.3);face(P1.b,'cemas',A(0,6.8));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,...CW);face(P2.b,'cemas',T[1]);sway(P2.b.head,T[1],-3,1.9);
// "Tetap tenang."
face(P2.b,'datar',A(1,.3));tl.to(P2.b.torso,{keyframes:{sy:[1,1.04,1]},duration:.9,ease:'sine.inOut',onUpdate:P2.b.torso.apply},A(1,.15));pop(P2.ok,A(1,.45),.3);hide(P2.ok,A(1,1.25),.2);
// "Mundur ke bagian belakang lift"
pop(P2.card,A(1,1.3),.35);walk(P2.b,A(1,1.45),1.17,-70);
tl.to(P2.me,{y:-190,duration:1.2,ease:'power2.inOut'},A(1,1.6));tl.to(P2.back,{attr:{opacity:.3},duration:.3},A(1,2.5));
// "jauhi pintunya"
tl.to(P2.zone,{keyframes:{attr:[{opacity:.6},{opacity:.25},{opacity:.6},{opacity:.4}]},duration:1,ease:'none'},A(1,3.19));
// "lalu menghadap ke arah pintu"
show(P2.face,A(1,4.5),.25);tl.fromTo(P2.face,{y:-30},{y:0,duration:.35,ease:'back.out(2)',immediateRender:false},A(1,4.5));face(P2.b,'senang',A(1,4.9));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,540,940,1);gsap.set(P3.hand,{x:560,y:1500});
// "Tekan tombol alarm yang bergambar lonceng"
tl.to(P3.hand,{x:400,y:985,duration:.45,ease:'power2.out'},A(2,.05));
tl.to(P3.hand,{keyframes:{y:[985,968,985]},duration:.3,ease:'sine.inOut'},A(2,.6));tl.to(P3.aBtn,{attr:{cy:896,fill:'#FFD877'},duration:.1},A(2,.7));tl.to(P3.bell,{y:6,duration:.1},A(2,.7));
P3.ring.forEach((r,i)=>tl.fromTo(r,{attr:{r:96,opacity:.9}},{attr:{r:210,opacity:0},duration:.9,repeat:1,ease:'power1.out',immediateRender:false},A(2,.75)+i*.3));
jiggle(P3.bell,A(2,.8),1.4,12,{origin:'50% 0%',period:.12});
tl.to(P3.aBtn,{attr:{cy:890,fill:C.gold},duration:.2},A(2,2.2));tl.to(P3.bell,{y:0,duration:.2},A(2,2.2));
// "atau pakai interkom di dalam lift"
tl.to(P3.hand,{x:700,y:1135,duration:.45,ease:'power2.inOut'},A(2,2.4));
tl.to(P3.hand,{keyframes:{y:[1135,1118,1135]},duration:.3,ease:'sine.inOut'},A(2,2.9));tl.to(P3.cBtn,{attr:{cy:1046,fill:'#6FD39A'},duration:.1},A(2,3.0));
P3.wave.forEach((w,i)=>tl.to(w,{keyframes:{attr:[{opacity:1},{opacity:.3},{opacity:1},{opacity:.3},{opacity:1}]},duration:2.8,ease:'none'},A(2,3.15)+i*.12));
tl.to(P3.grille,{keyframes:{opacity:[1,.5,1,.5,1,.5,1]},duration:1.5,ease:'none'},A(2,3.2));
tl.to(P3.hand,{x:760,y:1600,duration:.5,ease:'power2.in'},A(2,4.0));
// "untuk memanggil petugas gedung"
pop(P3.bub.w,A(2,4.55),.4,'100% 100%');face(P3.pet,'senang',A(2,4.6));tl.to(P3.pet.head,{keyframes:{r:[0,5,0,5,0]},duration:1.2,ease:'sine.inOut',onUpdate:P3.pet.head.apply},A(2,4.9));

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,450,1240,1.4);face(P4.b,'cemas',T[3]);
// "Jangan mencongkel pintu"
pose(P4.b,{torso:6,Rarm:-96});doorsTo(P4,T[3],9,.01);tl.to(P4.b.Rfore,{keyframes:{r:[0,-8,4,-8,4,0]},duration:1.2,ease:'sine.inOut',onUpdate:P4.b.Rfore.apply},A(3,.0));
pop(P4.no1,A(3,.45),.3);
// "dan jangan memanjat lewat atap lift"
hide(P4.no1,A(3,1.55),.2);doorsTo(P4,A(3,1.6),0,.2);cam(P4,A(3,1.6),400,950,1.08,.55,'power2.inOut');
rot(P4.b.torso,A(3,1.7),0,.3);rot(P4.b.Rarm,A(3,1.7),-172,.35);rot(P4.b.Larm,A(3,1.7),172,.35);face(P4.b,'kaget',A(3,1.8));
tl.to(P4.b.root,{keyframes:{y:[0,-70,0,-70,0]},duration:1.1,ease:'sine.inOut',onUpdate:P4.b.root.apply},A(3,2.05));
tl.to(P4.hatch,{keyframes:{y:[0,-8,0,-8,0]},duration:1.1,ease:'sine.inOut'},A(3,2.1));pop(P4.no2,A(3,2.55),.3);
// "Kalau pintunya terbuka sedikit"
hide(P4.no2,A(3,3.85),.2);rot(P4.b.Rarm,A(3,3.8),0,.35);rot(P4.b.Larm,A(3,3.8),0,.35);face(P4.b,'cemas',A(3,3.9));cam(P4,A(3,3.85),470,1270,1.12,.55,'power2.inOut');
doorsTo(P4,A(3,4.5),72,.7,'power1.inOut');face(P4.b,'senang',A(3,5.2));
// "jangan menerobos keluar"
walk(P4.b,A(3,5.85),.78,70);pop(P4.no3,A(3,6.45),.3);face(P4.b,'kaget',A(3,6.6));
// "karena lift bisa bergerak lagi"
tl.to(P4.out,{keyframes:{y:[0,-40,-30,-230,-215]},duration:1.3,ease:'none'},A(3,7.75));shake(P4,A(3,7.75),14);shake(P4,A(3,8.35),18);
show(P4.dn,A(3,7.8),.15);tl.fromTo(P4.dn,{y:-20},{y:20,duration:.45,repeat:2,ease:'none',immediateRender:false},A(3,7.8));
walk(P4.b,A(3,7.9),.78,-80);rot(P4.b.Larm,A(3,7.9),40,.2);rot(P4.b.Rarm,A(3,7.9),-40,.2);

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,560,1240,1.2);face(P5.b,'cemas',T[4]);sway(P5.b.head,T[4],-3,1.9);
// "Kalau tidak ada yang menjawab"
pop(P5.q,T[4]+.05,.25,'100% 100%');P5.dots.forEach((d,i)=>tl.to(d,{keyframes:{attr:[{r:13},{r:18},{r:13}]},duration:.4,repeat:1,ease:'sine.inOut'},A(4,.1)+i*.13));
pop(P5.x,A(4,.85),.3);hide(P5.q,A(4,1.5),.2);hide(P5.x,A(4,1.5),.2);
// "telepon pengelola gedung atau nomor darurat dari ponselmu"
show(P5.ph,A(4,1.6),.15);rot(P5.b.Larm,A(4,1.65),12,.4);rot(P5.b.Lfore,A(4,1.65),166,.4);face(P5.b,'datar',A(4,1.8));
P5.w.forEach((w,i)=>tl.to(w,{keyframes:{attr:[{opacity:1},{opacity:.2},{opacity:1},{opacity:.2},{opacity:1},{opacity:.2},{opacity:1}]},duration:2.8,ease:'none'},A(4,2.1)+i*.12));
pop(P5.b1.w,A(4,2.0),.4,'0% 100%');pop(P5.b2.w,A(4,3.3),.4,'0% 100%');face(P5.b,'senang',A(4,4.3));

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,420,1270,1.1);idle(P6.b,T[5]);face(P6.b,'datar',T[5]);
// "Lalu tunggu di dalam"
pop(P6.ok,A(5,.35),.3);face(P6.b,'senang',A(5,.4));hide(P6.ok,A(5,1.4),.2);
// "sampai teknisi atau petugas pemadam datang"
tl.to(P6.ind,{keyframes:{opacity:[1,.3,1]},duration:.4,ease:'none'},A(5,1.5));doorsTo(P6,A(5,1.6),232,.9,'power2.inOut');
idle(P6.tek,T[5]);idle(P6.dam,T[5]+.4);rot(P6.tek.Rarm,A(5,2.3),-150,.3);tl.to(P6.tek.Rfore,{keyframes:{r:[0,-25,10,-25,0]},duration:.9,ease:'sine.inOut',onUpdate:P6.tek.Rfore.apply},A(5,2.5));rot(P6.tek.Rarm,A(5,3.5),0,.35);
// "Hanya mereka yang boleh mengeluarkanmu"
rot(P6.tek.Larm,A(5,4.4),70,.3);rot(P6.dam.Larm,A(5,4.5),60,.3);pop(P6.ok2,A(5,4.7),.35);
tl.to(P6.b.root,{keyframes:{y:[0,-20,0]},duration:.35,ease:'sine.inOut',onUpdate:P6.b.root.apply},A(5,4.9));

/* ---- P7 ---- */
slide(T[6]-.28,P6,P7,'x',96);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "kabin punya lubang sirkulasi udara" · "jadi udara tetap masuk"
P7.air.forEach((a,i)=>{tl.to(a,{attr:{opacity:1},duration:.25},A(6,1.5)+i*.1);tl.fromTo(a,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':i<2?-68:68},duration:.7,repeat:5,ease:'none',immediateRender:false},A(6,1.5));});
pop(P7.lab,A(6,2.2),.3);pop(P7.pill,A(6,3.75),.35);
// "Ingat urutannya"
hide(P7.info,A(6,5.2),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'KATA PRODUSEN LIFT';}},A(6,5.4));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.5)+i*.09,.3));
[6.75,7.98,8.98,10.34].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke lift (sama dengan awal P1)
slide(A(6,11.5),P7,P7k,'x',96);setCam(P7k,...CW);face(P7k.b,'senang',A(6,11.5));
tl.to({},{duration:.01},DUR-.01);
