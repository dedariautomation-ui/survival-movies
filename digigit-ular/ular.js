/* ---------- perkakas episode: digigit ular ---------- */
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


/* ================= EPISODE: DIGIGIT ULAR ================= */
const RED='#C8402F',SN='#6E9B3A',SN2='#4F7A2A';
function cloud(p,x,y,s,c=C.white){[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,c,p,{opacity:.85}));}
const fang=(g,cx,cy,sc=1)=>{EL(cx,cy,34*sc,24*sc,C.coral,g,{opacity:.4});CI(cx-12*sc,cy,7*sc,RED,g);CI(cx+12*sc,cy,7*sc,RED,g);};
/* ular: titik asal = kepala; dir 1 menghadap kiri, -1 kanan. o (posisi) > m (gerak gsap) > f (skala) */
function snake(p,x,y,s=1,dir=1,body='M 30 10 C 90 40 150 -24 210 10 C 270 44 330 -16 400 18'){const o=G({transform:`translate(${x},${y})`},p),m=G({},o),f=G({transform:`scale(${dir*s},${s})`},m),r={o,m,f};
  r.body=LN(body,SN,34,f);LN(body,SN2,34,f,{'stroke-dasharray':'12 34',opacity:.85});LN(body,'#A9C96A',8,f,{opacity:.5});
  r.head=G({},f);EL(0,0,48,30,SN,r.head);EL(8,-10,30,12,'#8DB85A',r.head,{opacity:.6});CI(-16,-10,8,C.white,r.head);CI(-18,-10,4.5,C.ink,r.head);CI(-40,2,3,C.ink,r.head);
  r.tongue=LN('M -46 8 L -76 8 M -76 8 L -88 0 M -76 8 L -88 16',RED,5,r.head,{opacity:0});return r;}
const flick=(s,at,n=2)=>tl.to(s.tongue,{attr:{opacity:1},duration:.08,yoyo:true,repeat:n*2-1},at);
function bushFront(p,x,y){const g=G({},p);for(let i=0;i<9;i++){const bx=x-110+i*28;LN(`M ${bx} ${y-30} C ${bx-10} ${y-110} ${bx+14} ${y-170} ${bx+(i%2?22:-18)} ${y-230+(i%3)*30}`,i%2?'#5FA055':'#4F8F4A',12,g);}
  [[0,0,100,'#4F8F4A'],[-95,34,80,'#5FA055'],[95,34,85,'#5FA055'],[-40,-50,72,'#5FA055'],[52,-46,70,'#4F8F4A']].forEach(([dx,dy,r,c])=>CI(x+dx,y+dy,r,c,g));return g;}
/* kebun belakang rumah, siang */
function garden(p){R(-900,-900,3200,2600,'url(#skyDay)',0,p);CI(900,640,70,'#FFD877',p);cloud(p,120,560,1.1);cloud(p,700,460,.9);
  [[-300,1300,170],[0,1270,150],[300,1310,180],[650,1280,160],[980,1300,190],[1300,1290,170]].forEach(([x,y,r])=>CI(x,y,r,'#6E9E6A',p));
  R(-900,1350,3200,16,'#C9A27A',4,p);R(-900,1420,3200,16,'#C9A27A',4,p);for(let i=0;i<24;i++)R(-880+i*140,1320,22,160,'#B88D62',6,p);
  R(-900,1460,3200,1300,'#9CC47A',0,p);R(-900,1460,3200,12,'#86B064',0,p);
  for(let i=0;i<22;i++){const x=-560+i*70,y=1700+(i*53)%180;LN(`M ${x} ${y} l -6 -20 M ${x} ${y} l 6 -22`,'#6F9C50',4,p);}
  EL(40,1800,170,30,'#8E6442',p,{opacity:.7});[[-20,1780],[40,1770],[100,1785]].forEach(([x,y])=>{LN(`M ${x} ${y} l 0 -40`,'#4F8F4A',6,p);EL(x-10,y-40,14,8,'#5FA055',p);EL(x+10,y-46,14,8,'#5FA055',p);});
  return {};}
/* close-up lengan kanan di atas rumput: bite di punggung tangan */
function armScene(p,{items=true,board=false}={}){const o={};R(-900,-900,3200,3600,'#A8CC84',0,p);
  for(let i=0;i<40;i++){const x=-200+(i*137)%1500,y=600+(i*211)%1100;LN(`M ${x} ${y} l -8 -26 M ${x} ${y} l 8 -28`,'#8DB86A',5,p);}
  if(board){o.board=G({opacity:0},p);R(110,1020,720,230,C.wood,14,o.board);R(110,1020,720,230,'none',14,o.board,{stroke:C.wood2,'stroke-width':6});[1070,1130,1190].forEach(y=>LN(`M 150 ${y} C 350 ${y-12} 550 ${y+12} 790 ${y}`,C.wood2,4,o.board,{opacity:.6}));}
  EL(420,1250,460,40,C.deep,p,{opacity:.12});
  R(-400,1065,1020,140,C.skin,60,p);
  o.hand=G({},p);const h=o.hand;
  EL(712,1030,26,58,C.skin,h,{transform:'rotate(52 712 1030)'});
  [[1080,130],[1114,150],[1148,140],[1182,112]].forEach(([y,w])=>R(690,y-16,w,32,sh(C.skin,1.02),16,h));
  EL(650,1135,100,84,C.skin,h);[1090,1125,1160].forEach(y=>LN(`M 700 ${y} L 712 ${y}`,sh(C.skin,.8),4,h));
  o.glow=EL(640,1128,150,110,C.coral,h,{opacity:0});
  o.bite=G({},h);fang(o.bite,630,1118,1.1);
  if(items){o.ring=G({},h);R(762,1094,22,40,C.gold,6,o.ring,{stroke:'#C8962F','stroke-width':3});
    o.watch=G({},p);R(440,1040,66,190,'#3A4A5E',14,o.watch);CI(473,1135,52,'#E8ECEC',o.watch,{stroke:C.ink,'stroke-width':8});LN('M 473 1135 L 473 1102 M 473 1135 L 496 1146',C.ink,5,o.watch);
    o.brace=G({},p);for(let k=0;k<6;k++)CI(340,1066+k*27,14,k%2?C.coral:C.gold,o.brace,{stroke:sh(C.gold,.8),'stroke-width':2});}
  o.sleeve=G({},p);R(-900,1046,1040,178,C.teal,44,o.sleeve);R(96,1040,54,190,sh(C.teal,.85),20,o.sleeve);
  return o;}
function sitDown(ch,at,d=.4){const up=()=>legJ(ch).forEach(j=>j.apply());tl.to([ch.Lthigh,ch.Rthigh],{sy:.35,duration:d,ease:'power2.inOut',onUpdate:up},at);
  tl.to([ch.Lshin,ch.Rshin],{sy:.3/.35,duration:d,ease:'power2.inOut',onUpdate:up},at);tl.to(ch.root,{y:131,duration:d,ease:'power2.inOut',onUpdate:up},at);}
function wheelchair(p,x){const g=G({},p);R(x+60,1300,22,200,'#5D6B78',8,g);R(x+60,1290,70,16,'#5D6B78',8,g);R(x-90,1470,170,26,'#3A4A5E',10,g);return g;}
function wheels(p,x){CI(x+20,1580,80,'none',p,{stroke:C.ink,'stroke-width':12});CI(x+20,1580,10,C.metal,p);LN(`M ${x-60} 1580 L ${x+100} 1580 M ${x+20} 1500 L ${x+20} 1660`,C.metal,4,p);CI(x-110,1640,20,C.ink,p);}
function puskesmas(p){R(-900,-900,3200,2600,'url(#skyDay)',0,p);cloud(p,60,520,1.1);cloud(p,880,460,1);R(-900,1660,3200,1000,'#9CC47A',0,p);R(-900,1660,3200,130,'#CFC4AC',0,p);
  R(180,760,800,900,C.white,0,p);PA('M 140 770 L 580 600 L 1020 770 Z','#3F9A6B',p);R(180,1620,800,40,'#DCEBEA',0,p);
  R(360,800,440,96,'#3F9A6B',14,p);TX(580,868,'PUSKESMAS',56,C.white,p,{'font-weight':800});
  CI(580,700,44,C.white,p);R(568,670,24,60,'#3F9A6B',4,p);R(550,688,60,24,'#3F9A6B',4,p);
  R(540,1250,200,410,'#3A4A5E',8,p);R(552,1262,176,398,'#BFE3EE',4,p);LN('M 640 1262 L 640 1660',C.white,6,p);
  [[230,1220],[820,1220]].forEach(([x,y])=>{R(x,y,120,140,'#BFE3EE',8,p,{stroke:'#DCEBEA','stroke-width':8});LN(`M ${x+60} ${y} L ${x+60} ${y+140}`,'#DCEBEA',6,p);});}

/* ============ P1 — kebun: cabut rumput, tangan dipatuk ular; panik lari? jangan dulu ============ */
const P1=scene('kebun');{const p=P1.g;garden(p);
  P1.b=character(p,380,1660,1.4,{who:'bapak'});
  P1.bush=bushFront(p,720,1560);
  P1.s=snake(p,800,1540,1,1,'M 30 14 C 70 50 50 110 100 150 C 150 190 220 170 260 210');gsap.set(P1.s.o,{opacity:0});
  P1.mark=G({opacity:0},P1.b.Rhand.el);fang(P1.mark,0,2,.7);
  P1.chomp=G({opacity:0},p);SPARK(G({transform:'translate(660,1390)'},P1.chomp),1.2);
  P1.stop=G({opacity:0},G({transform:'translate(620,1030)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ P2 — tenang, duduk; bagian digigit jangan digerakkan; jauhi ular ============ */
const P2=scene('tenang');{const p=P2.g;garden(p);
  P2.b=character(p,330,1660,1.4,{who:'bapak-p2'});P2.mark=G({},P2.b.Rhand.el);fang(P2.mark,0,2,.7);
  P2.s=snake(p,660,1640,.8,1);
  P2.no=noSign(p,470,1330,90);P2.ok=okSign(p,470,1180,54);
  P2.grab=G({},p);bigHand(P2.grab,800,1560,1,C.teal);gsap.set(P2.grab,{x:-900});P2.no2=noSign(p,800,1560,100);}

/* ============ P3 — lepas cincin, gelang, jam; longgarkan pakaian; bisa membengkak ============ */
const P3=scene('lepas');{const p=P3.g;Object.assign(P3,armScene(p));}

/* ============ P4 — bidai kayu/papan; ikatan jangan kencang; darah tetap mengalir ============ */
const P4=scene('bidai');{const p=P4.g;Object.assign(P4,armScene(p,{items:false,board:true}));
  gsap.set(P4.sleeve,{x:-200});gsap.set(P4.hand,{scale:1.08,svgOrigin:'640 1135'});P4.glow.setAttribute('opacity',.3);
  P4.flow=LN('M -120 1135 L 600 1135',RED,12,p,{opacity:0,'stroke-dasharray':'14 46'});
  P4.bands=[220,400,580].map(x=>{const g=G({opacity:0},p);R(x-36,1036,72,198,C.white,10,g,{stroke:'#D8DEDC','stroke-width':4});LN(`M ${x-36} 1080 L ${x+36} 1094 M ${x-36} 1150 L ${x+36} 1164`,'#D8DEDC',4,g);return g;});
  P4.tight=R(364,1036,72,198,C.coral,10,p,{opacity:0});
  P4.ok=okSign(p,480,880,56);P4.no=noSign(p,400,880,90);P4.ok2=okSign(p,480,880,56);}

/* ============ P5 — mitos: sedot, sayat, ikat kencang, air garam/ramuan ============ */
const P5=scene('mitos');{const p=P5.g;R(-900,-900,3200,2600,'#F3E4C4',0,p);[[160,500,180],[920,600,220],[120,1400,200],[980,1350,190]].forEach(([x,y,r])=>CI(x,y,r,'#EAD7B4',p,{opacity:.8}));
  R(-900,1400,3200,1200,C.wood,0,p);R(-900,1390,3200,18,C.wood2,0,p);
  P5.cards=[[330,760],[750,760],[330,1040],[750,1040]].map(([x,y])=>{const g=G({opacity:0},p);CI(x,y+8,130,C.deep,g,{opacity:.15});CI(x,y,130,C.white,g,{stroke:'#C9B68E','stroke-width':6});return {g,x,y};});
  {const {g,x,y}=P5.cards[0];R(x-60,y+10,120,40,C.skin,20,g);fang(g,x,y+30,.7);PA(`M ${x-46} ${y-30} C ${x-30} ${y-70} ${x+30} ${y-70} ${x+46} ${y-30} C ${x+30} ${y-10} ${x-30} ${y-10} ${x-46} ${y-30} Z`,'#D9645A',g);EL(x,y-32,14,10,'#7A2A22',g);
    [[-70,-40],[70,-40]].forEach(([dx,dy])=>LN(`M ${x+dx} ${y+dy+30} L ${x+dx*.75} ${y+dy}`,C.ink,5,g));}
  {const {g,x,y}=P5.cards[1];PA(`M ${x-80} ${y+30} L ${x+40} ${y-40} C ${x+70} ${y-56} ${x+86} ${y-40} ${x+60} ${y-10} Z`,'#D5DDE0',g,{stroke:'#8E9A9C','stroke-width':4});R(x-112,y+20,60,30,C.wood2,10,g,{transform:`rotate(-30 ${x-82} ${y+35})`});}
  {const {g,x,y}=P5.cards[2];R(x-90,y-34,180,68,C.skin,30,g);R(x-12,y-44,24,88,'#8E6442',6,g);CI(x,y-50,14,'#7A5236',g);LN(`M ${x-30} ${y-30} L ${x-20} ${y-14} M ${x+30} ${y-30} L ${x+20} ${y-14} M ${x-30} ${y+30} L ${x-20} ${y+14} M ${x+30} ${y+30} L ${x+20} ${y+14}`,RED,4,g);}
  {const {g,x,y}=P5.cards[3];PA(`M ${x-80} ${y-6} L ${x+40} ${y-6} C ${x+40} ${y+60} ${x-80} ${y+60} ${x-80} ${y-6} Z`,'#5AABB8',g);EL(x-20,y-6,60,10,'#8FD0DC',g);
    R(x-46,y-64,28,40,C.white,6,g,{stroke:'#C9D4D8','stroke-width':3});[0,1,2].forEach(i=>CI(x-38+i*8,y-58,2.5,C.ink,g));
    [[60,-30,-30],[80,0,20],[56,26,-10]].forEach(([dx,dy,a])=>EL(x+dx,y+dy,26,12,'#5FA055',g,{transform:`rotate(${a} ${x+dx} ${y+dy})`}));}
  P5.nos=P5.cards.map(c=>noSign(p,c.x,c.y,118));}

/* ============ P6 — ke puskesmas, korban jangan banyak bergerak; serum antibisa ============ */
const P6=scene('puskesmas');{const p=P6.g;puskesmas(p);
  P6.dg=G({opacity:0},p);P6.dok=character(P6.dg,820,1660,1.3,{who:'dokter',shirt:C.white,pants:'#5D6B78',long:true,skin:C.skin2});R(-10,-120,20,34,C.coral,4,P6.dok.torso.el);
  P6.cart=G({},p);P6.pet=character(P6.cart,170,1660,1.3,{who:'petugas',shirt:'#5AABB8',pants:'#3A4A5E'});pose(P6.pet,{Rarm:-70,Rfore:-20});
  wheelchair(P6.cart,380);P6.b=character(P6.cart,380,1660,1.3,{who:'bapak-p6'});sit(P6.b);pose(P6.b,{Rarm:-20,Rfore:-70});
  {const f=P6.b.Rfore.el;R(-24,-6,48,96,C.wood,8,f);R(-22,10,44,16,C.white,4,f);R(-22,50,44,16,C.white,4,f);}
  wheels(P6.cart,380);
  P6.ok=okSign(p,470,960,54);
  P6.bub=bubble(p,640,1070,100,'#F3E4C4');{const q=G({transform:'translate(-60,170)'},P6.bub.inn);R(660,830,80,130,'#EAF8FC',14,q,{stroke:C.ink,'stroke-width':5});R(672,808,56,28,C.coral,6,q);R(664,900,72,56,'#7FC6DD',8,q);R(662,860,76,34,C.white,4,q);TX(700,884,'ANTIBISA',15,C.ink,q,{'font-weight':800});}}

/* ============ P7 — layar ponsel: Tabanan Jun–Sep 2026; urutan; lalu kebun (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'TABANAN · JUN–SEP 2026',24,C.gold,scr,{'font-family':DIGI});
  P7.info=G({},scr);P7.snk=snake(P7.info,450,780,.7,1);
  P7.cntG=G({opacity:0},P7.info);P7.cnt=TX(540,960,'0',120,C.white,P7.cntG,{'font-family':DIGI});
  P7.lab=G({opacity:0},P7.info);TX(540,1010,'KING COBRA',34,C.mint,P7.lab,{'font-family':DIGI});
  P7.evac=G({opacity:0},P7.info);R(400,1038,280,62,C.coral,14,P7.evac);TX(540,1080,'DIEVAKUASI',30,C.white,P7.evac,{'font-family':DIGI});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.blue,C.gold,C.wood,'#9BD68B'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;PALM(G({transform:`translate(${x},${y+20}) scale(1.05)`},c.g),C.skin);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;CI(x,y+10,44,'none',c.g,{stroke:C.gold,'stroke-width':16});PA(`M ${x-18} ${y-40} L ${x} ${y-62} L ${x+18} ${y-40} L ${x} ${y-28} Z`,'#8FD0DC',c.g,{stroke:C.ink,'stroke-width':3});}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-80,y-28,160,74,C.wood,8,c.g);R(x-84,y-12,168,42,C.skin,20,c.g);[-44,0,44].forEach(dx=>R(x+dx-12,y-34,24,86,C.white,5,c.g,{stroke:'#C9D4D8','stroke-width':2}));}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-64,y-30,128,96,C.white,8,c.g,{stroke:'#3F9A6B','stroke-width':5});PA(`M ${x-76} ${y-26} L ${x} ${y-70} L ${x+76} ${y-26} Z`,'#3F9A6B',c.g);R(x-9,y-8,18,52,'#3F9A6B',3,c.g);R(x-26,y+9,52,18,'#3F9A6B',3,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('kebun-akhir');{const p=P7k.g;garden(p);P7k.b=character(p,380,1660,1.4,{who:'bapak'});bushFront(p,720,1560);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.51,16.39,23.83,31.58,39.20,48.35,60.54];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,500,1300,1.15);face(P1.b,'senang',0);sway(P1.b.head,0,-3,1.9);[2.2,5.0].forEach(s=>blink(P1.b,A(0,s)));
// "mencabut rumput di kebun"
rot(P1.b.torso,A(0,.0),20,.6);rot(P1.b.Rarm,A(0,.0),-55,.6);rot(P1.b.Rfore,A(0,.0),-15,.6);
tl.to(P1.b.Rfore,{keyframes:{r:[-15,0,-15,0,-15]},duration:1.2,ease:'sine.inOut',onUpdate:P1.b.Rfore.apply},A(0,.7));jiggle(P1.bush,A(0,.7),1.3,1.6,{origin:'50% 100%'});
// "tiba-tiba tangan dipatuk ular"
tl.set(P1.s.o,{opacity:1},A(0,2.0));flick(P1.s,A(0,1.95),1);
tl.fromTo(P1.s.m,{x:0,y:0},{x:-140,y:-150,duration:.16,ease:'power3.out',immediateRender:false},A(0,2.3));
tl.fromTo(P1.chomp,{opacity:0,scale:.3,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,1,0],scale:[.3,1.3,1,.8]},duration:.5,ease:'none',immediateRender:false},A(0,2.45));
show(P1.mark,A(0,2.5),.15);shake(P1,A(0,2.45),16);face(P1.b,'kaget',A(0,2.45));
tl.to(P1.s.m,{x:0,y:30,duration:.4,ease:'power2.in'},A(0,2.75));tl.set(P1.s.o,{opacity:0},A(0,3.2));
rot(P1.b.torso,A(0,2.55),-4,.25);rot(P1.b.Rarm,A(0,2.55),-110,.25);rot(P1.b.Rfore,A(0,2.55),-40,.25);tl.to(P1.b.root,{keyframes:{y:[0,-34,0]},duration:.35,ease:'sine.inOut',onUpdate:P1.b.root.apply},A(0,2.55));
cam(P1,A(0,2.9),520,1250,1.45,.5,'power2.inOut');face(P1.b,'cemas',A(0,3.2));
// "Langsung panik dan lari?"
cam(P1,A(0,4.0),420,1300,1.15,.6,'power2.inOut');rot(P1.b.torso,A(0,4.0),0,.2);rot(P1.b.Rarm,A(0,4.1),-150,.25);rot(P1.b.Rfore,A(0,4.1),0,.25);rot(P1.b.Larm,A(0,4.1),150,.25);face(P1.b,'kaget',A(0,4.1));
walk(P1.b,A(0,4.35),1.56,-150);
// "Jangan dulu."
pop(P1.stop,A(0,5.95),.36);['Larm','Rarm','Rfore'].forEach(k=>rot(P1.b[k],A(0,6.0),0,.3));face(P1.b,'cemas',A(0,6.1));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,540,1330,1.15);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);flick(P2.s,A(1,.5),3);
// "Tetap tenang, lalu duduk atau berbaring"
face(P2.b,'datar',A(1,.4));sitDown(P2.b,A(1,1.3),.5);
// "Usahakan bagian yang digigit tidak digerakkan"
rot(P2.b.Rarm,A(1,3.2),-60,.3);rot(P2.b.Rfore,A(1,3.2),-50,.3);pop(P2.no,A(1,3.55),.3);
rot(P2.b.Rarm,A(1,4.3),0,.35);rot(P2.b.Rfore,A(1,4.3),0,.35);hide(P2.no,A(1,4.4),.2);pop(P2.ok,A(1,4.75),.3);face(P2.b,'senang',A(1,4.75));
// "Jauhi ularnya"
hide(P2.ok,A(1,5.8),.2);tl.to(P2.s.m,{scaleX:-1,svgOrigin:'0 0',duration:.2},A(1,6.0));
tl.to(P2.s.m,{x:620,duration:2.4,ease:'power1.in'},A(1,6.2));tl.to(P2.s.body,{attr:{d:'M 30 -6 C 90 -30 150 30 210 -6 C 270 -40 330 20 400 -12'},duration:.3,yoyo:true,repeat:7,ease:'sine.inOut'},A(1,6.2));
// "jangan coba ditangkap"
tl.fromTo(P2.grab,{x:-900},{x:-60,duration:.4,ease:'power2.out',immediateRender:false},A(1,7.25));pop(P2.no2,A(1,7.6),.3);
tl.to(P2.grab,{x:-900,duration:.35,ease:'power2.in'},A(1,8.5));hide(P2.no2,A(1,8.5),.2);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,500,1130,1.2);
// "Lepas cincin" "gelang" "atau jam"
tl.to(P3.ring,{x:200,opacity:0,duration:.5,ease:'power2.in'},A(2,.35));
tl.to(P3.brace,{y:-560,rotation:-20,svgOrigin:'340 1140',opacity:0,duration:.5,ease:'power2.in'},A(2,1.35));
tl.to(P3.watch,{y:-560,rotation:15,svgOrigin:'473 1135',opacity:0,duration:.5,ease:'power2.in'},A(2,2.05));
// "dan longgarkan pakaian"
tl.to(P3.sleeve,{x:-200,duration:.6,ease:'power2.inOut'},A(2,3.2));
// "bisa membengkak"
tl.to(P3.hand,{scale:1.08,svgOrigin:'640 1135',duration:.9,ease:'power1.out'},A(2,5.5));tl.to(P3.glow,{attr:{opacity:.3},duration:.9},A(2,5.5));

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,500,1130,1.2);
// "Pasang bidai dari kayu atau papan"
tl.set(P4.board,{opacity:1},A(3,.3));tl.fromTo(P4.board,{y:500},{y:0,duration:.5,ease:'power3.out',immediateRender:false},A(3,.3));
P4.bands.forEach((b,i)=>pop(b,A(3,1.1)+i*.3,.3));
// "supaya tangannya tidak bergerak"
pop(P4.ok,A(3,2.8),.3);hide(P4.ok,A(3,4.0),.2);
// "Ikatannya jangan kencang"
tl.to(P4.bands[1],{scaleX:.7,svgOrigin:'400 1135',duration:.25},A(3,4.35));tl.to(P4.tight,{attr:{opacity:.55},duration:.25},A(3,4.35));pop(P4.no,A(3,4.6),.3);
tl.to(P4.bands[1],{scaleX:1,svgOrigin:'400 1135',duration:.25},A(3,5.6));tl.to(P4.tight,{attr:{opacity:0},duration:.25},A(3,5.6));hide(P4.no,A(3,5.6),.2);
// "darah harus tetap mengalir"
tl.to(P4.flow,{attr:{opacity:.75},duration:.3},A(3,5.9));tl.fromTo(P4.flow,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':-120},duration:.6,repeat:4,ease:'none',immediateRender:false},A(3,5.9));pop(P4.ok2,A(3,6.5),.3);

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,540,1000,1);
[[0,.0,.55],[1,1.26,1.7],[2,2.39,3.1],[3,4.29,6.2]].forEach(([i,a,b])=>{pop(P5.cards[i].g,A(4,a),.35);pop(P5.nos[i],A(4,b),.3);});

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,560,1260,1.1);idle(P6.dok,T[5]);face(P6.b,'cemas',T[5]);blink(P6.b,A(5,3.6));
// "Segera bawa ke puskesmas atau rumah sakit"
tl.fromTo(P6.cart,{x:-700},{x:60,duration:2.5,ease:'power1.out',immediateRender:false},A(5,.0));walk(P6.pet,A(5,.0),2.34,0);
// "dan korban jangan banyak bergerak"
pop(P6.ok,A(5,3.0),.3);face(P6.b,'datar',A(5,3.0));hide(P6.ok,A(5,4.7),.2);
// "serum antibisa dari petugas kesehatan"
show(P6.dg,A(5,4.9),.3);rot(P6.dok.Larm,A(5,5.2),70,.3);pop(P6.bub.w,A(5,5.7),.4,'0% 100%');face(P6.b,'senang',A(5,6.6));

/* ---- P7 ---- */
slide(T[6]-.28,P6,P7,'x',96);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
flick(P7.snk,A(6,.6),3);
// "delapan belas king cobra dievakuasi di Tabanan"
show(P7.cntG,A(6,2.1),.2);count(P7.cnt,A(6,2.15),0,18,1.1,v=>String(Math.round(v)),'power1.out');pop(P7.lab,A(6,3.1),.3);pop(P7.evac,A(6,3.9),.35);
// "Ingat urutannya"
hide(P7.info,A(6,5.1),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'TABANAN · JUN–SEP 2026';}},A(6,5.3));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.4)+i*.09,.3));
[6.54,7.66,8.77,9.73].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke kebun (sama dengan awal P1)
slide(A(6,11.25),P7,P7k,'x',96);setCam(P7k,500,1300,1.15);face(P7k.b,'senang',A(6,11.25));
tl.to({},{duration:.01},DUR-.01);
