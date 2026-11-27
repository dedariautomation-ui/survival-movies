/* ---------- perkakas episode: tersambar petir ---------- */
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


/* ================= EPISODE: TERSAMBAR PETIR ================= */
lgrad('skyStorm','#46536A','#8794A8');
const CLOUD='#4E5B70',FIELD='#6E9E52',TUFT='#8CC46A';
/* kilat: garis zigzag dari awan ke sasaran */
function boltD(x,y0,y1,seed=1){let d=`M ${x} ${y0}`;const n=6;for(let i=1;i<=n;i++){const y=y0+(y1-y0)*i/n,cx=i===n?x:x+(i%2?1:-1)*(26+((i*seed*37)%34));d+=` L ${cx} ${y}`;}return d;}
function bolt(p,x,y0,y1,seed=1,w=14){const g=G({opacity:0},p),d=boltD(x,y0,y1,seed);LN(d,'#FFF6C2',w*2.4,g,{opacity:.35});LN(d,'#FFFFFF',w,g);LN(d,'#FFE36A',w*.4,g);return g;}
const flashOn=(f,at,op=.7)=>tl.to(f,{keyframes:{attr:[{opacity:op},{opacity:0},{opacity:op*.6},{opacity:0}]},duration:.45,ease:'none'},at);
function strike(sc,b,at,op=.7){tl.fromTo(b,{opacity:0},{keyframes:{opacity:[0,1,.25,1,0]},duration:.42,ease:'none',immediateRender:false},at);if(sc.flash)flashOn(sc.flash,at,op);}
function stormFx(sc,n=110){sc.rain=rainBox(sc.g,-1400,3000,-300,2400,n,'#D6E6F4');sc.flash=R(-1400,-900,4600,3600,'#FFFFFF',0,sc.g,{opacity:0});}
function cloudRow(p,list,col=CLOUD){const g=G({},p);list.forEach(([x,y,s])=>[[0,0,70],[60,-24,56],[120,0,64],[60,22,60]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,col,g)));return g;}
const caping=ch=>{PA('M -136 -112 Q 0 -140 136 -112 L 0 -222 Z','#E0C27A',ch.head.el,{stroke:'#B89A50','stroke-width':5,'stroke-linejoin':'round'});LN('M -60 -150 L 60 -150','#B89A50',4,ch.head.el);};
const farmer=(p,x,who,s=1.4)=>{const b=character(p,x,1660,s,{who});caping(b);return b;};
const plant=(ch,at,dur)=>{const n=Math.max(1,Math.round(dur/.8));tl.fromTo(ch.Larm,{r:0},{r:-38,duration:.4,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.Larm.apply,immediateRender:false},at);
  tl.fromTo(ch.Lfore,{r:0},{r:-30,duration:.4,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.Lfore.apply,immediateRender:false},at);};
function gubukAt(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);[-118,118].forEach(dx=>R(dx-9,-230,18,230,C.wood2,4,g));R(-140,-96,280,18,C.wood,4,g);
  PA('M -180 -206 L 0 -320 L 180 -206 Z','#C9A060',g,{stroke:'#A88040','stroke-width':6,'stroke-linejoin':'round'});for(let i=1;i<6;i++)LN(`M ${-180+i*60} -206 L ${(-180+i*60)*.5} -262`,'#A88040',4,g);return g;}
function tentAt(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);PA('M -120 0 L 0 -160 L 120 0 Z',C.coral,g,{stroke:'#B4553A','stroke-width':6,'stroke-linejoin':'round'});PA('M -30 0 L 0 -80 L 30 0 Z',C.ink,g);return g;}
function towerAt(p,x,y){const g=G({transform:`translate(${x},${y})`},p);LN('M -90 0 L -14 -700 M 90 0 L 14 -700',C.metal,12,g);
  let d='';for(let k=0;k<7;k++){const y0=-k*100,y1=-(k+1)*100,w0=90-76*k/7,w1=90-76*(k+1)/7;d+=`M ${-w0} ${y0} L ${w1} ${y1} M ${w0} ${y0} L ${-w1} ${y1} `;}LN(d,C.metal,5,g);CI(0,-716,13,C.coral,g);return g;}
function treeAt(p,x,y){const t=J(G({},p),x,y);R(-20,-340,40,340,C.wood2,10,t.el);CI(0,-410,132,'#4E8A5C',t.el);CI(-80,-340,86,'#5C9C6A',t.el);CI(82,-332,82,'#3F7A4E',t.el);return t;}
function poleAt(p,x,y){const g=G({transform:`translate(${x},${y})`},p);R(-10,-520,20,520,'#5D6B78',4,g);R(-72,-500,144,14,'#5D6B78',4,g);[-62,62].forEach(cx=>CI(cx,-504,7,C.ink,g));return g;}
function car(p,x,y){const g=G({},p),c=G({transform:`translate(${x},${y})`},g);EL(0,2,250,18,C.deep,c,{opacity:.2});
  PA('M -140 -150 L -96 -246 L 96 -246 L 150 -150 Z','#3F8F9C',c);PA('M -116 -154 L -82 -230 L -8 -230 L -8 -154 Z','#BFE3EE',c);PA('M 8 -154 L 8 -230 L 84 -230 L 124 -154 Z','#BFE3EE',c);
  CI(50,-182,27,C.skin2,c);PA('M 24 -190 C 24 -222 76 -222 76 -190 C 60 -200 40 -200 24 -190 Z','#3A2A22',c);
  R(-236,-156,472,106,C.blue,34,c);R(-236,-90,472,16,'#4A98A6',0,c);[-136,136].forEach(cx=>{CI(cx,-48,48,C.ink,c);CI(cx,-48,20,C.metal,c);});R(-40,-124,30,10,C.metal,4,c);return g;}
function rider(p,x){const w=G({},p),a=G({transform:`translate(${x},1660)`},w);LN('M 118 -80 L 92 -262',C.ink,14,a);LN('M 60 -264 L 124 -264',C.ink,12,a);
  const ch=character(w,x-24,1652,1.2,{who:'bapak-motor'});sit(ch);helmet(ch);pose(ch,{Rarm:-52,Rfore:-40,Larm:-40,Lfore:-52});
  const b=G({transform:`translate(${x},1660)`},w);R(-160,-186,270,124,C.coral,34,b);R(-104,-210,170,40,C.ink,18,b);R(96,-150,40,90,'#C8603F',14,b);
  [-124,128].forEach(cx=>{CI(cx,-44,46,C.ink,b);CI(cx,-44,20,C.metal,b);});CI(134,-206,17,C.flame,b);R(-176,-150,30,22,'#C8603F',8,b);return {w,ch};}
function dimArrow(p,x0,x1,y,col=C.gold){const g=G({opacity:0},p);LN(`M ${x0} ${y} L ${x1} ${y}`,col,8,g);LN(`M ${x0+22} ${y-18} L ${x0} ${y} L ${x0+22} ${y+18} M ${x1-22} ${y-18} L ${x1} ${y} L ${x1-22} ${y+18}`,col,8,g);
  LN(`M ${x0} ${y-34} L ${x0} ${y+34} M ${x1} ${y-34} L ${x1} ${y+34}`,col,6,g);return g;}
function sectorD(cx,cy,r,a){if(a<=.5)return `M ${cx} ${cy} Z`;const rad=(a-90)*Math.PI/180,x=cx+r*Math.cos(rad),y=cy+r*Math.sin(rad);return `M ${cx} ${cy} L ${cx} ${cy-r} A ${r} ${r} 0 ${a>180?1:0} 1 ${x} ${y} Z`;}

/* sawah saat badai: rumah + mobil di jalan (kiri), bapak di sawah, pohon, gubuk, tenda, tiang, menara (kanan) */
function paddy(p,{props=true}={}){const o={};R(-1400,-900,4600,2600,'url(#skyStorm)',0,p);
  o.clouds=cloudRow(p,[[-1000,420,1.4],[-450,380,1.5],[100,440,1.3],[640,370,1.6],[1200,430,1.4],[1760,380,1.5],[2300,430,1.3]]);
  PA('M -1400 1500 C -900 1410 -400 1470 100 1430 C 600 1390 1100 1460 1600 1420 C 2100 1390 2500 1440 3000 1430 L 3000 1600 L -1400 1600 Z','#5F7F6A',p);
  R(-1400,1560,4600,1300,FIELD,0,p);R(-1400,1560,4600,10,'#5C8A44',0,p);
  for(let r=0;r<6;r++)for(let i=0;i<46;i++){const x=-1380+i*96+(r%2)*48,y=1596+r*58;LN(`M ${x} ${y} l -9 -22 M ${x} ${y} l 0 -27 M ${x} ${y} l 9 -22`,TUFT,4,p);}
  if(props){R(-1400,1636,1580,52,'#A8987C',0,p);R(-1400,1636,1580,8,'#8E8068',0,p);
    R(-780,1180,340,480,'#F3E4C4',0,p);PA('M -820 1190 L -610 1010 L -400 1190 Z','#B4553A',p);o.door=R(-730,1380,120,280,C.wood2,6,p);R(-716,1394,92,266,C.wood,4,p);CI(-638,1530,8,C.gold,p);
    R(-570,1290,100,100,'#FFE9A8',6,p,{stroke:C.cream,'stroke-width':8});LN('M -520 1290 L -520 1390 M -570 1340 L -470 1340',C.cream,6,p);
    o.car=car(p,-160,1664);
    o.tree=treeAt(p,900,1600);o.gubuk=gubukAt(p,1250,1620);o.tent=tentAt(p,1520,1630);o.pole=poleAt(p,1760,1610);o.tower=towerAt(p,2020,1600);}
  return o;}

/* ============ PANGGUNG 1 — guntur, masih di sawah; lanjut kerja? jangan dulu ============ */
const P1=scene('sawah');{const p=P1.g;Object.assign(P1,paddy(p));P1.bolt=bolt(p,640,430,1420,3,12);P1.bolt2=bolt(p,160,430,1440,5,12);
  P1.b=farmer(p,300,'bapak');
  P1.stop=G({opacity:0},G({transform:'translate(570,1000)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));
  stormFx(P1);}

/* ============ PANGGUNG 2 — dengar guntur = petir dekat; masuk bangunan / mobil beratap keras ============ */
const P2=scene('masuk');{const p=P2.g;Object.assign(P2,paddy(p));P2.bolt=bolt(p,720,380,1590,5,18);
  P2.b=farmer(p,300,'bapak-p2');
  P2.arcs=[0,1,2].map(i=>{const g=G({opacity:0},p);LN(`M ${430+i*30} ${980-i*14} C ${458+i*30} ${1010} ${458+i*30} ${1060} ${430+i*30} ${1092+i*14}`,C.gold,8,g);return g;});
  P2.ok1=okSign(p,-610,930,70);P2.ok2=okSign(p,-160,1300,56);stormFx(P2);}

/* ============ PANGGUNG 3 — jangan berteduh di bawah pohon; gubuk & tenda; tiang & menara ============ */
const P3=scene('pohon');{const p=P3.g;Object.assign(P3,paddy(p));P3.bolt=bolt(p,905,300,1110,7,18);
  P3.b=farmer(p,560,'bapak-p3');
  P3.no=[[900,1290,200],[1250,1440,170],[1520,1540,110],[1760,1330,150],[2020,1230,190]].map(([x,y,r])=>noSign(p,x,y,r));stormFx(P3);}

/* ============ PANGGUNG 4a — naik motor: berhenti, cari tempat berlindung ============ */
const P4=scene('motor');{const p=P4.g;R(-1400,-900,4600,2600,'url(#skyStorm)',0,p);cloudRow(p,[[-700,420,1.4],[-150,380,1.5],[420,440,1.3],[960,370,1.6],[1500,430,1.4]]);
  PA('M -1400 1500 C -900 1410 -400 1470 100 1430 C 600 1390 1100 1460 1600 1420 L 1600 1600 L -1400 1600 Z','#5F7F6A',p);R(-1400,1560,4600,110,FIELD,0,p);
  R(-1400,1660,4600,64,'#C9C2B4',0,p);R(-1400,1660,4600,10,'#B4AC9C',0,p);R(-1400,1724,4600,1600,'#5D6570',0,p);for(let i=0;i<16;i++)R(-1300+i*260,1900,130,16,'#E8E2D0',4,p);
  P4.bolt=bolt(p,560,380,1500,9,14);
  R(620,1120,440,540,'#E4D0A8',0,p);R(620,1120,40,540,'#C9B68E',0,p);R(1020,1120,40,540,'#C9B68E',0,p);R(596,1080,488,60,'#B4553A',8,p);TX(840,1124,'TOKO',40,C.white,p,{'font-weight':800});
  R(700,1374,152,286,C.wood2,6,p);R(712,1386,128,274,'#2B3A52',4,p);R(880,1340,130,150,'#BFE3EE',6,p,{stroke:C.cream,'stroke-width':8});
  P4.r=rider(p,250);gsap.set(P4.r.w,{x:-760});
  P4.to=G({opacity:0},p);LN('M 420 1420 C 500 1320 620 1320 690 1420',C.mint,10,P4.to,{'stroke-dasharray':'24 16'});PA('M 706 1446 L 664 1420 L 700 1398 Z',C.mint,P4.to);
  P4.ok=okSign(p,800,990,64);stormFx(P4);}

/* ============ PANGGUNG 4b — ramai-ramai: beri jarak 3–5 meter ============ */
const P4b=scene('rombongan');{const p=P4b.g;Object.assign(P4b,paddy(p,{props:false}));
  P4b.a=farmer(p,430,'teman-a',1.3);P4b.m=character(p,555,1660,1.3,{who:'teman-m',shirt:C.coral,pants:'#5D6B78',hair:'#3A2A22',skin:C.skin2});
  P4b.c=character(p,680,1660,1.3,{who:'teman-c',shirt:C.gold,pants:'#3A4A5E',hair:'#3A2A22',skin:C.skin,long:true});
  P4b.d1=dimArrow(p,320,460,1440);P4b.d2=dimArrow(p,650,790,1440);stormFx(P4b,90);}

/* ============ PANGGUNG 5 — di dalam rumah: tunda mandi & cuci piring; jauhi jendela ============ */
const P5=scene('dalam');{const p=P5.g;room(p,'#E8D9BC',1660,'#B98A64');
  R(-140,980,400,680,'#CFE3E8',0,p);for(let i=0;i<7;i++)LN(`M -140 ${1060+i*90} L 260 ${1060+i*90}`,'#B5CDD4',3,p);for(let i=0;i<5;i++)LN(`M ${-80+i*80} 980 L ${-80+i*80} 1660`,'#B5CDD4',3,p);
  R(256,960,24,700,'#C9B68E',0,p);LN('M 40 960 L 40 1080 L 120 1080',C.metal,14,p);EL(134,1094,46,14,C.metal,p);
  P5.shw=rainBox(p,96,176,1110,1640,10,'#7FC6DD');
  R(320,1420,320,240,C.wood,8,p);R(310,1400,340,30,'#D9D2C4',6,p);EL(500,1414,90,16,'#8E9A9C',p);LN('M 560 1412 L 560 1330 L 500 1330 L 500 1350',C.metal,12,p);
  P5.tap=LN('M 500 1356 L 500 1404','#7FC6DD',10,p);[0,1,2].forEach(i=>EL(390,1394-i*12,50,10,C.white,p,{stroke:'#C9B68E','stroke-width':3}));
  R(740,1000,250,300,'#3E4B62',8,p);P5.wbolt=bolt(p,860,1010,1290,4,7);P5.wflash=R(740,1000,250,300,'#FFFFFF',8,p,{opacity:0});
  R(740,1000,250,300,'none',8,p,{stroke:C.cream,'stroke-width':12});LN('M 865 1000 L 865 1300 M 740 1150 L 990 1150',C.cream,8,p);rainBox(p,746,984,1006,1294,10,'#AFC6DA');
  P5.b=character(p,905,1660,1.3,{who:'bapak-p5'});
  P5.no1=noSign(p,136,1330,150);P5.no2=noSign(p,470,1380,120);P5.ok=okSign(p,520,1000,56);}

/* ============ PANGGUNG 6a — tunggu 30 menit setelah guntur terakhir ============ */
const P6a=scene('jam');{const p=P6a.g;room(p,'#E8D9BC',1660,'#B98A64');R(-900,1500,2900,10,'#D9C29A',0,p);
  P6a.cl=G({},p);cloudRow(P6a.cl,[[200,690,.75]],'#74839A');P6a.cb=bolt(P6a.cl,250,740,880,3,9);
  CI(540,960,214,'#C9B68E',p);CI(540,960,196,C.white,p);P6a.sec=PA(sectorD(540,960,180,0),C.mint,p,{opacity:.75});
  for(let i=0;i<12;i++){const a=i*30*Math.PI/180;LN(`M ${540+Math.sin(a)*166} ${960-Math.cos(a)*166} L ${540+Math.sin(a)*184} ${960-Math.cos(a)*184}`,C.ink,i%3?4:8,p);}
  [['12',0],['3',90],['6',180],['9',270]].forEach(([t,d])=>{const a=d*Math.PI/180;TX(540+Math.sin(a)*136,960-Math.cos(a)*136+14,t,40,C.ink,p,{'font-family':DIGI});});
  P6a.hr=J(G({},p),540,960);LN('M 0 14 L 0 -96',C.ink,14,P6a.hr.el);P6a.mn=J(G({},p),540,960);LN('M 0 20 L 0 -156',C.coral,9,P6a.mn.el);CI(540,960,16,C.ink,p);
  P6a.hr.r=60;P6a.hr.apply();}

/* ============ PANGGUNG 6b — korban tersambar: aman disentuh; 119; pijat jantung ============ */
const P6=scene('korban');{const p=P6.g;Object.assign(P6,paddy(p,{props:false}));
  P6.lay=G({transform:'translate(300,1612) rotate(90)'},p);P6.t=character(P6.lay,0,0,1.15,{who:'korban',shirt:C.coral,pants:'#5D6B78',hair:'#3A2A22',skin:C.skin2});P6.t.sd.setAttribute('opacity',0);
  P6.t.eyes.sy=.08;P6.t.eyes.apply();EL(620,1700,360,22,C.deep,p,{opacity:.14});
  P6.b=farmer(p,640,'bapak-p6');sit(P6.b);[P6.b.Lshin,P6.b.Rshin].forEach(j=>{j.sy=.3/.35;j.apply();});P6.b.root.y=131;P6.b.root.apply();
  P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.ok=okSign(p,450,1380,52);
  P6.bub=bubble(p,820,860,150,'#16243A');{const q=G({transform:'translate(490,40)'},P6.bub.inn);TX(330,756,'AMBULANS',22,C.mint,q,{'font-family':DIGI});P6.numG=G({opacity:0},q);TX(330,852,'119',88,C.white,P6.numG,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(330,910,20,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(330,910,22,'#3F9A6B',q);}
  P6.rjp=bubble(p,820,860,150,'#F3E4C4');{const q=G({transform:'translate(470,0)'},P6.rjp.inn);R(250,850,200,150,C.coral,40,q);P6.heart=G({},q);PA('M 350 950 C 300 910 310 870 350 892 C 390 870 400 910 350 950 Z','#C8401F',P6.heart);
    P6.hands=G({},q);EL(350,800,46,26,C.skin,P6.hands,{stroke:sh(C.skin,.8),'stroke-width':4});EL(350,782,40,22,sh(C.skin,1.06),P6.hands,{stroke:sh(C.skin,.8),'stroke-width':4});R(332,700,36,84,C.teal,12,P6.hands);}
  stormFx(P6,50);}

/* ============ PANGGUNG 7 — layar ponsel: Jembrana 2024; urutan; lalu sawah (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'JEMBRANA · BALI',26,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,730) scale(.72)'},P7.map);
  PA('M -210 -30 C -150 -62 -60 -52 20 -62 C 90 -82 160 -92 200 -52 C 216 -20 190 10 150 20 C 100 40 60 60 30 92 C 10 112 -20 102 -10 80 C 0 60 -40 40 -90 30 C -140 20 -190 10 -210 -30 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  P7.pin=G({opacity:0},P7.mapIn);P7.pulse=[0,1].map(i=>CI(-150,-22,14,'none',P7.pin,{stroke:C.coral,'stroke-width':4}));CI(-150,-22,13,C.coral,P7.pin);
  P7.ill=G({},scr);R(340,1040,400,44,FIELD,6,P7.ill);for(let i=0;i<9;i++)LN(`M ${362+i*44} 1060 l -5 -14 M ${362+i*44} 1060 l 5 -14`,TUFT,3,P7.ill);
  P7.g1=gubukAt(P7.ill,540,1050,.5);P7.ppl=G({opacity:0},P7.ill);[[505,C.teal],[540,C.coral],[575,C.gold]].forEach(([x,c])=>{R(x-11,1010,22,36,c,8,P7.ppl);CI(x,1000,11,C.skin,P7.ppl);});
  P7.bolt=bolt(P7.ill,548,806,890,2,7);P7.fl=R(320,800,440,290,'#FFFFFF',0,P7.ill,{opacity:0});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#C9A27A',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;cloudRow(c.g,[[x-70,y-34,.42]],'#74839A');PA(`M ${x-20} ${y-14} L ${x-40} ${y+24} L ${x-24} ${y+24} L ${x-34} ${y+58} L ${x} ${y+10} L ${x-16} ${y+10} Z`,C.gold,c.g,{stroke:C.ink,'stroke-width':3});
    [0,1,2].forEach(i=>LN(`M ${x+24+i*20} ${y-10-i*6} C ${x+36+i*20} ${y+4} ${x+36+i*20} ${y+24} ${x+24+i*20} ${y+38+i*6}`,'#8E9A9C',6,c.g));}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x-56,y-14,112,80,'#F3E4C4',0,c.g,{stroke:'#C9B68E','stroke-width':3});PA(`M ${x-72} ${y-10} L ${x} ${y-66} L ${x+72} ${y-10} Z`,'#B4553A',c.g);R(x-16,y+20,32,46,C.wood2,3,c.g);
    CI(x+52,y-46,24,'#3F9A6B',c.g);LN(`M ${x+40} ${y-46} L ${x+49} ${y-36} L ${x+64} ${y-56}`,C.white,6,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-8,y-10,16,76,C.wood2,4,c.g);CI(x,y-30,44,'#4E8A5C',c.g);CI(x-30,y-8,28,'#5C9C6A',c.g);LN(`M ${x-60} ${y-60} L ${x+60} ${y+60} M ${x+60} ${y-60} L ${x-60} ${y+60}`,C.coral,12,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;CI(x,y,66,C.white,c.g,{stroke:C.ink,'stroke-width':6});PA(sectorD(x,y,56,180),C.mint,c.g,{opacity:.8});LN(`M ${x} ${y} L ${x} ${y-50} M ${x} ${y} L ${x} ${y+50}`,C.ink,6,c.g);CI(x,y,7,C.ink,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('sawah-akhir');{const p=P7k.g;Object.assign(P7k,paddy(p));P7k.b=farmer(p,300,'bapak');stormFx(P7k);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.94,15.01,21.78,29.88,34.78,45.91,58.95];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const goneCh=(ch,at,d=.25)=>tl.to([ch.place,ch.sd],{opacity:0,duration:d},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,380,1260,1.2);
idle(P1.b,0);face(P1.b,'datar',0);rainOn(P1.rain,0,T[1]+.6);plant(P1.b,0,3.2);
// "guntur mulai terdengar"
strike(P1,P1.bolt,A(0,1.2),.5);face(P1.b,'cemas',A(0,1.5));
// "tapi kamu masih di sawah"
cam(P1,A(0,2.64),360,1230,1.05,1.3,'power2.inOut');
// "Lanjut kerja sebentar?"
face(P1.b,'senang',A(0,4.5));plant(P1.b,A(0,4.5),1.6);
// "Jangan dulu."
strike(P1,P1.bolt2,A(0,6.15),.6);pop(P1.stop,A(0,6.33),.36);face(P1.b,'kaget',A(0,6.35));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,330,1200,1.15);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);rainOn(P2.rain,T[1]-.3,T[2]-T[1]+.6);
// "Dengar guntur"
rot(P2.b.Rarm,A(1,.1),-168,.3);rot(P2.b.Rfore,A(1,.1),-48,.3);
P2.arcs.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.6,repeat:1,ease:'none',immediateRender:false},A(1,.2)+i*.12));
// "artinya petir sudah dekat"
strike(P2,P2.bolt,A(1,1.4),.8);shake(P2,A(1,1.45),14);face(P2.b,'kaget',A(1,1.45));rot(P2.b.Rarm,A(1,2.6),0,.3);rot(P2.b.Rfore,A(1,2.6),0,.3);
// "Segera masuk ke bangunan tertutup"
cam(P2,A(1,3.15),-430,1240,1.1,1.5,'power2.inOut');walk(P2.b,A(1,3.26),1.56,(-670-300)/1.4);pop(P2.ok1,A(1,4.35),.3);goneCh(P2.b,A(1,4.85));
// "atau mobil beratap keras"
cam(P2,A(1,5.0),-160,1420,1.45,.6,'power2.inOut');pop(P2.ok2,A(1,5.35),.3);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,760,1260,1.15);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);rainOn(P3.rain,T[2],T[3]-T[2]+.3);
walk(P3.b,A(2,0),.78,(760-560)/1.4);pop(P3.no[0],A(2,.75),.32);
strike(P3,P3.bolt,A(2,1.2),.8);shake(P3,A(2,1.25),14);face(P3.b,'kaget',A(2,1.25));walk(P3.b,A(2,1.5),.78,-300/1.4);
// "Gubuk dan tenda juga tidak melindungi"
hide(P3.no[0],A(2,2.2),.2);cam(P3,A(2,2.2),1390,1300,1.1,.7,'power2.inOut');pop(P3.no[1],A(2,2.55),.32);pop(P3.no[2],A(2,3.35),.32);
// "Jauhi tiang dan menara"
hide([P3.no[1],P3.no[2]],A(2,4.55),.2);cam(P3,A(2,4.65),1890,1180,.95,.7,'power2.inOut');pop(P3.no[3],A(2,5.0),.32);pop(P3.no[4],A(2,5.65),.32);

/* ---- P4a ---- */
cut(T[3],P3,P4);setCam(P4,480,1200,1.0);rainOn(P4.rain,T[3],4.8);idle(P4.r.ch,T[3]);face(P4.r.ch,'cemas',T[3]);
tl.to(P4.r.w,{x:0,duration:1.8,ease:'power2.out'},A(3,0));
// "Berhenti" … "cari tempat berlindung"
strike(P4,P4.bolt,A(3,1.9),.6);pop(P4.to,A(3,2.5),.35,'0% 100%');pop(P4.ok,A(3,3.1),.3);
/* ---- P4b: rombongan ---- */
slide(A(3,4.15),P4,P4b,'x',96);setCam(P4b,550,1200,.95);rainOn(P4b.rain,A(3,4.1),T[4]-A(3,4.1)+.3);
[P4b.a,P4b.m,P4b.c].forEach(c=>{idle(c,A(3,4.1));face(c,'senang',A(3,4.1));});
walk(P4b.a,A(3,5.5),.78,(220-430)/1.3);walk(P4b.c,A(3,5.5),.78,(880-680)/1.3);[P4b.a,P4b.m,P4b.c].forEach(c=>face(c,'datar',A(3,5.6)));
pop(P4b.d1,A(3,6.35),.3);pop(P4b.d2,A(3,6.5),.3);

/* ---- P5 ---- */
cut(T[4],P4b,P5);setCam(P5,520,1220,.95);idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);rainOn(P5.shw,T[4],2);
strike(P5,P5.wbolt,A(4,.25));flashOn(P5.wflash,A(4,.25),.8);
// "tunda dulu mandi"
cam(P5,A(4,.95),200,1290,1.3,.55,'power2.inOut');pop(P5.no1,A(4,1.25),.32);hide(P5.shw.mv,A(4,1.7),.25);
// "dan cuci piring"
hide(P5.no1,A(4,2.0),.2);cam(P5,A(4,2.0),430,1320,1.4,.5,'power2.inOut');pop(P5.no2,A(4,2.25),.32);hide(P5.tap,A(4,2.6),.2);
// "lalu jauhi jendela"
hide(P5.no2,A(4,3.05),.2);cam(P5,A(4,3.05),560,1220,.95,.55,'power2.inOut');walk(P5.b,A(4,3.2),1.17,(520-905)/1.3);
strike(P5,P5.wbolt,A(4,3.35));flashOn(P5.wflash,A(4,3.35),.8);pop(P5.ok,A(4,4.2),.3);face(P5.b,'senang',A(4,4.3));

/* ---- P6a: jam ---- */
slide(T[5]-.28,P5,P6a,'x',96);setCam(P6a,540,980,1.25);
strike(P6a,P6a.cb,A(5,.1));hide(P6a.cl,A(5,.75),.4);
{const o={a:0};tl.to(o,{a:180,duration:2.0,ease:'power1.inOut',onUpdate(){P6a.sec.setAttribute('d',sectorD(540,960,180,o.a));}},A(5,.45));}
rot(P6a.mn,A(5,.45),180,2.0,'power1.inOut');rot(P6a.hr,A(5,.45),75,2.0,'power1.inOut');
/* ---- P6b: korban ---- */
slide(A(5,2.6),P6a,P6,'x',96);setCam(P6,620,1270,1.12);face(P6.b,'kaget',A(5,2.6));face(P6.t,'datar',A(5,2.6));rainOn(P6.rain,A(5,2.6),T[6]-A(5,2.6)+.3);
// "Ia aman disentuh"
rot(P6.b.Larm,A(5,4.45),30,.3);rot(P6.b.Lfore,A(5,4.45),-25,.3);pop(P6.ok,A(5,4.7),.3);face(P6.b,'cemas',A(5,4.6));
// "Telepon 119"
rot(P6.b.Larm,A(5,5.8),0,.3);rot(P6.b.Lfore,A(5,5.8),0,.3);hide(P6.ok,A(5,5.8),.2);
cam(P6,A(5,5.8),640,1150,1.2,.6,'power2.inOut');rot(P6.b.Rarm,A(5,6.0),-168,.35);rot(P6.b.Rfore,A(5,6.0),-48,.35);show(P6.ph,A(5,6.1),.15);
pop(P6.bub.w,A(5,6.1),.35,'0% 100%');pop(P6.numG,A(5,6.75),.3);
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:20},opacity:.9},{attr:{r:60},opacity:0,duration:.8,repeat:1,ease:'sine.out',immediateRender:false},A(5,6.4)+i*.4));
// "Kalau tidak bernapas, pijat jantung"
hide(P6.bub.w,A(5,8.0),.2);rot(P6.b.Rarm,A(5,8.0),0,.3);rot(P6.b.Rfore,A(5,8.0),0,.3);hide(P6.ph,A(5,8.0),.1);
pop(P6.rjp.w,A(5,8.25),.35,'0% 100%');tl.fromTo(P6.hands,{y:0},{y:26,duration:.27,yoyo:true,repeat:7,ease:'power2.inOut',immediateRender:false},A(5,9.0));
tl.fromTo(P6.heart,{scale:1},{scale:1.2,transformOrigin:'50% 50%',duration:.27,yoyo:true,repeat:7,immediateRender:false},A(5,9.0));
tl.fromTo(P6.b.root,{y:131},{y:149,duration:.27,yoyo:true,repeat:7,ease:'power2.inOut',onUpdate:P6.b.root.apply,immediateRender:false},A(5,9.0));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
// "dua belas petani di Jembrana … berteduh di gubuk sawah"
pop(P7.ppl,A(6,2.1),.3,'50% 100%');
tl.fromTo(P7.pin,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},A(6,2.95));
P7.pulse.forEach((c,i)=>tl.fromTo(c,{attr:{r:14},opacity:.9},{attr:{r:60},opacity:0,duration:1,repeat:1,ease:'sine.out',immediateRender:false},A(6,3.1)+i*.5));
strike(P7,P7.bolt,A(6,3.7));flashOn(P7.fl,A(6,3.7),.6);tl.fromTo(P7.g1,{scale:1},{scale:1.08,transformOrigin:'50% 100%',duration:.25,yoyo:true,repeat:3,immediateRender:false},A(6,4.6));
// "Ingat urutannya"
hide([P7.map,P7.ill],A(6,5.95),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'JEMBRANA · BALI';}},A(6,6.19));}
P7.slots.forEach((g,i)=>pop(g,A(6,6.25)+i*.09,.3));
[7.44,8.48,9.64,10.69].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke sawah (sama dengan awal P1)
slide(A(6,11.95),P7,P7k,'x',96);setCam(P7k,380,1260,1.2);idle(P7k.b,A(6,11.95));face(P7k.b,'datar',A(6,11.95));rainOn(P7k.rain,A(6,11.9),1.5);
tl.to({},{duration:.01},DUR-.01);
