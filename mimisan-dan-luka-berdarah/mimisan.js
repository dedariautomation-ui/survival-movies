/* ---------- perkakas episode: mimisan dan luka berdarah ---------- */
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


/* ================= EPISODE: MIMISAN & LUKA BERDARAH ================= */
const RED='#C8402F',SK=C.skin,PANTS='#3A4A5E';
function cloud(p,x,y,s,c=C.white){[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,c,p,{opacity:.85}));}
const DROP=(g,x,y,s=1)=>PA(`M ${x} ${y-16*s} C ${x+12*s} ${y-2*s} ${x+11*s} ${y+12*s} ${x} ${y+12*s} C ${x-11*s} ${y+12*s} ${x-12*s} ${y-2*s} ${x} ${y-16*s} Z`,RED,g);
const HEART=(g,x,y,s=1)=>PA(`M ${x} ${y+30*s} C ${x-62*s} ${y-8*s} ${x-40*s} ${y-62*s} ${x} ${y-30*s} C ${x+40*s} ${y-62*s} ${x+62*s} ${y-8*s} ${x} ${y+30*s} Z`,C.coral,g);
const UPARROW=(g,x,y,s=1,col=C.gold)=>PA(`M ${x} ${y-70*s} L ${x+52*s} ${y-10*s} L ${x+20*s} ${y-10*s} L ${x+20*s} ${y+70*s} L ${x-20*s} ${y+70*s} L ${x-20*s} ${y-10*s} L ${x-52*s} ${y-10*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s,'stroke-linejoin':'round'});
/* halaman rumah, siang */
function garden(p){R(-900,-900,3200,2600,'url(#skyDay)',0,p);CI(900,640,70,'#FFD877',p);cloud(p,120,560,1.1);cloud(p,700,460,.9);
  [[-300,1300,170],[0,1270,150],[300,1310,180],[650,1280,160],[980,1300,190],[1300,1290,170]].forEach(([x,y,r])=>CI(x,y,r,'#6E9E6A',p));
  R(-900,1350,3200,16,'#C9A27A',4,p);R(-900,1420,3200,16,'#C9A27A',4,p);for(let i=0;i<24;i++)R(-880+i*140,1320,22,160,'#B88D62',6,p);
  R(-900,1460,3200,1300,'#9CC47A',0,p);R(-900,1460,3200,12,'#86B064',0,p);
  for(let i=0;i<22;i++){const x=-560+i*70,y=1700+(i*53)%180;LN(`M ${x} ${y} l -6 -20 M ${x} ${y} l 6 -22`,'#6F9C50',4,p);}
  [[700,1640,'#C98A3A'],[760,1652,'#B5722E'],[640,1660,'#D9A24A'],[820,1668,'#C98A3A']].forEach(([x,y,c],i)=>EL(x,y,22,10,c,p,{transform:`rotate(${i*40-30} ${x} ${y})`}));}
/* dinding dalam rumah (close-up) */
function wallBg(p,c='#EADBBE',c2='#F3E4C4'){R(-900,-900,3200,3600,c,0,p);[[160,500,180],[920,600,220],[120,1400,200],[980,1350,190]].forEach(([x,y,r])=>CI(x,y,r,c2,p,{opacity:.7}));}
/* bapak + sapu + hidung (tampak depan) */
function bapakSapu(p,who){const b=character(p,380,1660,1.4,{who});const h=b.Rhand.el;LN('M 0 -130 L 0 150',C.wood2,10,h);PA('M -28 146 L 28 146 L 46 204 L -46 204 Z','#D9A24A',h);LN('M -22 160 L -30 200 M 0 160 L 0 202 M 22 160 L 30 200','#B5822E',4,h);
  b.nose=G({},b.head.el);EL(0,-64,9,7,sh(SK,.84),b.nose);b.bl=LN('M -5 -58 L -5 -49',RED,7,b.nose,{opacity:0});return b;}
/* kepala tampak samping (menghadap kanan); titik asal = pangkal leher; hj = sendi kepala */
function profile(p,x,y,s=1,{body=false}={}){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),r={o};
  if(body)PA('M -200 700 L -200 130 C -200 50 -120 16 -44 10 L 44 10 C 110 18 150 64 150 140 L 150 700 Z',C.teal,o);
  const h=G({},o);r.h=h;r.hj=J(h,0,0);
  R(-36,-70,72,104,sh(SK,.9),22,h);EL(0,-150,94,100,SK,h);
  PA('M 80 -184 C 100 -172 134 -146 130 -132 C 126 -118 100 -116 84 -114 Z',SK,h);
  EL(-18,-140,17,26,sh(SK,.86),h);
  PA('M -96 -140 C -108 -262 60 -290 92 -204 C 50 -224 0 -214 -34 -168 C -44 -130 -70 -100 -92 -112 Z',C.ink,h);
  r.eye=CI(48,-166,8,C.ink,h);LN('M 30 -192 C 42 -200 58 -198 66 -190',C.ink,5,h);
  r.mouth=LN('M 56 -88 C 66 -80 78 -82 86 -90',C.ink,5,h);r.open=EL(74,-84,13,11,'#7A2A22',h,{opacity:0});
  r.blood=LN('M 104 -112 L 104 -98',RED,9,h);return r;}
/* tangan memencet hidung — digambar di koordinat lokal kepala */
function pinchHand(h){const g=G({},h),ol=sh(SK,.78);
  LN('M 350 170 L 600 640',C.teal,84,g);LN('M 215 -85 L 400 260',SK,62,g);
  LN('M 172 -84 L 112 -104',ol,30,g);LN('M 172 -84 L 112 -104',sh(SK,.96),24,g);
  EL(205,-100,50,56,SK,g);
  [[-100,160],[-76,166],[-54,170]].forEach(([y,x])=>{LN(`M 200 ${y} L ${x} ${y+2}`,ol,26,g);LN(`M 200 ${y} L ${x} ${y+2}`,sh(SK,1.04),20,g);});
  LN('M 196 -128 L 112 -134',ol,32,g);LN('M 196 -128 L 112 -134',sh(SK,1.06),26,g);return g;}
function stopwatch(p,x,y,r,txt,col=C.white){const g=G({},p);R(x-12,y-r-26,24,30,C.ink,6,g);R(x-26,y-r-36,52,16,C.ink,8,g);CI(x,y,r,col,g,{stroke:C.ink,'stroke-width':r*.1});
  const t=TX(x,y+r*.2,txt,r*.56,C.ink,g,{'font-family':DIGI});return {g,t};}
function igd(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-170,-150,340,250,C.white,10,g,{stroke:'#C9D4D8','stroke-width':5});R(-190,-170,380,34,'#3F9A6B',8,g);
  R(-120,-118,240,84,RED,14,g);TX(0,-54,'IGD',70,C.white,g,{'font-weight':800});R(-46,-10,92,110,'#3A4A5E',6,g);R(-38,-2,76,102,'#BFE3EE',4,g);LN('M 0 -2 L 0 100',C.white,5,g);
  [[-130,10],[80,10]].forEach(([a,b])=>R(a,b,50,56,'#BFE3EE',6,g));return g;}
/* lengan bawah mendatar + luka */
function armFlat(p){const o={};EL(420,1250,460,40,C.deep,p,{opacity:.12});R(-400,1065,1020,140,SK,60,p);
  const h=G({},p);EL(712,1030,26,58,SK,h,{transform:'rotate(52 712 1030)'});[[1080,130],[1114,150],[1148,140],[1182,112]].forEach(([y,w])=>R(690,y-16,w,32,sh(SK,1.02),16,h));EL(650,1135,100,84,SK,h);
  o.glow=EL(385,1125,120,70,C.coral,p,{opacity:0});o.wound=G({},p);LN('M 356 1112 L 414 1134',RED,11,o.wound);DROP(o.wound,404,1158,.8);
  R(-900,1046,960,178,C.teal,44,p);R(16,1040,54,190,sh(C.teal,.85),20,p);return o;}
const cloth=(p,x,y,w,h,col=C.white,rotd=0)=>{const g=G({},p),c=G({transform:`rotate(${rotd} ${x+w/2} ${y+h/2})`},g);R(x,y,w,h,col,14,c,{stroke:'#CFD6D2','stroke-width':4});LN(`M ${x+w*.5} ${y+8} L ${x+w*.5} ${y+h-8}`,'#D8DEDC',4,c);LN(`M ${x+10} ${y+h*.5} L ${x+w-10} ${y+h*.5}`,'#D8DEDC',3,c,{opacity:.6});return g;};

/* ============ P1 — halaman: menyapu, tiba-tiba mimisan; mendongak? jangan dulu ============ */
const P1=scene('halaman');{const p=P1.g;garden(p);P1.b=bapakSapu(p,'bapak');
  P1.sp=G({opacity:0},p);SPARK(G({transform:'translate(470,960)'},P1.sp),1);
  P1.stop=G({opacity:0},G({transform:'translate(640,985)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ P2 — duduk tegak, kepala condong ke depan; darah tidak tertelan; jangan berbaring ============ */
const P2=scene('duduk');{const p=P2.g;garden(p);
  shadow(480,1664,230,p);R(250,1446,330,26,C.wood,8,p);R(270,1472,24,190,C.wood2,6,p);R(530,1472,24,190,C.wood2,6,p);
  const tg=G({},p);P2.tj=J(tg,430,1440);R(-56,-300,116,320,C.teal,52,tg);P2.h=profile(tg,4,-296,.8);
  R(400,1392,250,66,PANTS,32,p);R(592,1400,62,250,sh(PANTS,.92),28,p);PA('M 590 1626 L 650 1626 C 662 1638 690 1638 696 1650 L 696 1662 L 588 1662 Z','#2C2A2E',p);
  LN('M 440 1196 L 468 1384',sh(C.teal,.86),44,p);LN('M 470 1386 L 590 1386',SK,32,p);R(552,1352,88,32,C.white,8,p,{stroke:'#D8DEDC','stroke-width':3});
  P2.spot=EL(594,1358,14,6,RED,p,{opacity:0});P2.drops=[0,1,2].map(()=>{const g=G({opacity:0},p);DROP(g,594,1112,.6);return g;});
  P2.arr=G({opacity:0},p);LN('M 520 800 C 600 790 650 830 660 900',C.gold,14,P2.arr);PA('M 632 892 L 690 892 L 662 944 Z',C.gold,P2.arr);
  P2.bub=bubble(p,800,930,112,'#F3E4C4');{const q=P2.bub.inn,m=profile(q,770,1040,.7);m.hj.r=-35;m.hj.apply();m.blood.setAttribute('opacity',0);
    LN('M 786 912 C 752 930 752 980 768 1024',RED,9,q,{'stroke-dasharray':'4 18'});PA('M 752 1014 L 786 1016 L 770 1046 Z',RED,q);}
  P2.no=noSign(p,800,930,104);
  P2.bed=G({opacity:0},p);{const g=P2.bed,x=800,y=1215;CI(x,y+8,100,C.deep,g,{opacity:.2});CI(x,y,100,C.white,g);R(x-74,y+14,148,20,C.wood,6,g);R(x-74,y+30,14,34,C.wood2,4,g);R(x+60,y+30,14,34,C.wood2,4,g);
    R(x-70,y-8,44,24,'#DCEBEA',10,g);R(x-30,y-28,98,42,C.teal,16,g);CI(x-46,y-24,20,SK,g);PA(`M ${x-66} ${y-26} C ${x-66} ${y-52} ${x-30} ${y-52} ${x-28} ${y-30} Z`,C.ink,g);}
  P2.no2=noSign(p,800,1215,94);}

/* ============ P3 — pencet bagian lunak hidung; napas lewat mulut; 10 menit ============ */
const P3=scene('pencet');{const p=P3.g;wallBg(p,'#DCEBEA','#E9F4F2');
  const lean=G({transform:'rotate(6 360 1800)'},p);P3.h=profile(lean,360,1300,2,{body:true});P3.h.hj.r=10;P3.h.hj.apply();
  P3.ring=CI(112,-128,30,'none',P3.h.h,{stroke:C.gold,'stroke-width':7,opacity:0});
  P3.air=[0,1,2].map(i=>LN(`M ${96+i*4} ${-64+i*16} C ${118+i*6} ${-52+i*16} ${128+i*6} ${-34+i*16} ${126+i*6} ${-14+i*16}`,'#7FC6DD',6,P3.h.h,{opacity:0}));
  P3.hand=pinchHand(P3.h.h);gsap.set(P3.hand,{x:330,y:330});
  P3.tm=stopwatch(p,235,640,92,'10:00');gsap.set(P3.tm.g,{opacity:0});P3.tmL=TX(235,690,'MENIT',22,C.ink,P3.tm.g,{'font-family':DIGI});P3.tm.t.setAttribute('y',646);}

/* ============ P4 — >20 menit / setelah kepala terbentur → IGD ============ */
const P4=scene('igd');{const p=P4.g;wallBg(p);R(-900,1400,3200,1200,C.wood,0,p);R(-900,1390,3200,18,C.wood2,0,p);
  P4.c=[[330,740],[750,740]].map(([x,y])=>{const g=G({opacity:0},p);CI(x,y+8,134,C.deep,g,{opacity:.15});CI(x,y,134,C.white,g,{stroke:'#C9B68E','stroke-width':6});return {g,x,y};});
  {const {g,x,y}=P4.c[0];const s=stopwatch(g,x-14,y+14,74,'20+','#FFF3DC');P4.sw=s.g;DROP(g,x+84,y-56,1.5);}
  {const {g,x,y}=P4.c[1];CI(x,y+16,70,SK,g);PA(`M ${x-72} ${y+6} C ${x-76} ${y-74} ${x+76} ${y-74} ${x+72} ${y+6} C ${x+30} ${y-30} ${x-30} ${y-30} ${x-72} ${y+6} Z`,C.ink,g);
    CI(x-24,y+22,6,C.ink,g);CI(x+24,y+22,6,C.ink,g);LN(`M ${x-12} ${y+58} C ${x-4} ${y+52} ${x+4} ${y+52} ${x+12} ${y+58}`,C.ink,4,g);EL(x,y+40,8,6,sh(SK,.84),g);LN(`M ${x-4} ${y+45} L ${x-4} ${y+52}`,RED,6,g);
    CI(x+50,y-50,26,C.coral,g,{opacity:.85});P4.star=G({},g);SPARK(G({transform:`translate(${x+62},${y-78})`},P4.star),.8);}
  P4.arr=G({opacity:0},p);LN('M 540 880 L 540 930',C.ink,12,P4.arr);PA('M 508 926 L 572 926 L 540 968 Z',C.ink,P4.arr);
  P4.igd=G({opacity:0},p);igd(P4.igd,540,1150,1);}

/* ============ P5 — luka: tekan langsung dengan kain bersih; merembes → tumpuk; jangan dilepas ============ */
const P5=scene('tekan');{const p=P5.g;wallBg(p,'#F3E4C4','#EAD7B4');Object.assign(P5,armFlat(p));
  P5.k1=cloth(p,262,1038,246,174);gsap.set(P5.k1,{opacity:0});P5.seep=CI(292,1126,6,RED,p,{opacity:0});
  P5.k2=cloth(p,268,1032,246,174,'#F6F3E8',5);gsap.set(P5.k2,{x:760});
  P5.ph=G({},p);{const g=G({transform:'translate(385,1108)'},P5.ph);R(-70,-1300,140,620,C.teal,40,g);R(-76,-720,152,50,sh(C.teal,.85),18,g);R(-50,-700,100,640,sh(SK,1.05),40,g);PALM(G({transform:'rotate(180) scale(1.45)'},g),sh(SK,1.05));}
  gsap.set(P5.ph,{y:-1050});
  P5.ic=G({opacity:0},p);{const g=P5.ic,x=735,y=850;CI(x,y+8,86,C.deep,g,{opacity:.2});CI(x,y,86,C.white,g);R(x-50,y+2,76,50,'#EDEBE2',8,g,{stroke:'#CFD6D2','stroke-width':3,transform:`rotate(-14 ${x-12} ${y+27})`});CI(x-14,y+30,9,RED,g);UPARROW(g,x+36,y-14,.5,C.ink);}
  P5.no=noSign(p,735,850,80);}

/* ============ P6 — tinggikan di atas jantung; menyembur/tak berhenti → IGD sambil ditekan ============ */
const P6=scene('tinggi');{const p=P6.g;wallBg(p,'#DCEBEA','#E9F4F2');
  P6.line=G({},p);LN('M 70 1160 L 880 1160',C.coral,8,P6.line,{'stroke-dasharray':'6 26'});P6.heart=G({},p);CI(170,1160,70,C.white,P6.heart);HEART(P6.heart,170,1166,1.3);
  P6.ar=G({},p);{const g=P6.ar;R(430,700,150,1500,SK,60,g);[[440,520,34],[476,496,36],[514,500,36],[550,530,32]].forEach(([x,y,w])=>R(x,y,w,170,sh(SK,1.03),16,g));EL(505,680,84,96,SK,g);EL(416,700,26,60,SK,g,{transform:'rotate(-24 416 700)'});
    cloth(g,410,900,190,190);P6.seep=CI(450,960,8,RED,g,{opacity:0});
    P6.grip=G({},g);bigHand(G({transform:'translate(660,995) scale(1.8)'},P6.grip),0,0,-1,sh(SK,.96));
    P6.sp=[[400,930,-60,-50],[396,985,-80,10]].map(([x,y,dx,dy])=>{const d=G({opacity:0},g);DROP(d,x,y,.8);return {d,dx,dy};});}
  gsap.set(P6.ar,{y:340});
  P6.up=G({opacity:0},p);UPARROW(P6.up,290,960,1.1);
  P6.bub=bubble(p,745,700,104,'#F3E4C4');igd(P6.bub.inn,745,722,.5);
  P6.ok=okSign(p,300,1010,50);}

/* ============ P7 — layar ponsel: jangan mendongak; urutan; lalu halaman (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'JANGAN MENDONGAK',26,C.gold,scr,{'font-family':DIGI});
  P7.info=G({},scr);R(430,960,200,90,C.teal,40,P7.info);P7.m=profile(P7.info,525,965,.9);
  P7.arrow=G({opacity:0},P7.info);LN('M 548 800 C 500 826 500 890 522 944',RED,10,P7.arrow,{'stroke-dasharray':'4 20'});PA('M 502 934 L 544 938 L 524 974 Z',RED,P7.arrow);
  P7.no=noSign(P7.info,540,850,150);
  P7.lab=G({opacity:0},P7.info);R(385,1044,310,62,C.coral,14,P7.lab);TX(540,1086,'BISA MUNTAH',30,C.white,P7.lab,{'font-family':DIGI});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.blue,C.gold,C.coral,'#9BD68B'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;const m=profile(c.g,x-34,y+76,.44);m.hj.r=22;m.hj.apply();m.blood.setAttribute('opacity',0);LN(`M ${x+30} ${y-56} C ${x+62} ${y-50} ${x+74} ${y-24} ${x+70} ${y+2}`,C.ink,7,c.g);PA(`M ${x+54} ${y-2} L ${x+86} ${y-2} L ${x+70} ${y+24} Z`,C.ink,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;stopwatch(c.g,x,y+12,52,'10',C.white);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-62,y+14,124,54,C.white,10,c.g,{stroke:'#CFD6D2','stroke-width':4});CI(x-40,y+44,8,RED,c.g);PALM(G({transform:`translate(${x+6},${y+8}) rotate(180) scale(.85)`},c.g),SK);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-50,y-60,44,140,SK,20,c.g);R(x-56,y-10,56,44,C.white,8,c.g,{stroke:'#CFD6D2','stroke-width':3});UPARROW(c.g,x+40,y+10,.75);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('halaman-akhir');{const p=P7k.g;garden(p);P7k.b=bapakSapu(p,'bapak');}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.92,14.62,22.07,28.85,37.73,46.23,56.03];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const lookUp=(b,at,dy,d=.35)=>{tl.to(b.eyes,{y:dy,duration:d,ease:'power2.inOut',onUpdate:b.eyes.apply},at);tl.to([b.mouth,b.nose],{y:dy,duration:d,ease:'power2.inOut'},at);tl.to(b.brows,{y:dy-8,duration:d,ease:'power2.inOut'},at+.16);};

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,500,1300,1.15);face(P1.b,'senang',0);sway(P1.b.head,0,-3,1.9);[2.9,5.3].forEach(s=>blink(P1.b,A(0,s)));
// "Lagi menyapu halaman"
rot(P1.b.Rarm,A(0,.0),-32,.4);rot(P1.b.Rfore,A(0,.0),-10,.4);
tl.to(P1.b.Rarm,{keyframes:{r:[-32,-14,-32,-14,-32]},duration:1.3,ease:'sine.inOut',onUpdate:P1.b.Rarm.apply},A(0,.4));
// "tiba-tiba hidung mimisan"
show(P1.b.bl,A(0,2.0),.15);face(P1.b,'kaget',A(0,2.05));shake(P1,A(0,2.05),10);
tl.fromTo(P1.sp,{opacity:0,scale:.3,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,1,0],scale:[.3,1.2,1,.8]},duration:.5,ease:'none',immediateRender:false},A(0,2.05));
tl.to(P1.b.bl,{attr:{d:'M -5 -58 L -5 -44'},duration:.5},A(0,2.3));
cam(P1,A(0,2.2),450,1090,1.4,.6,'power2.inOut');face(P1.b,'cemas',A(0,3.0));
// "Langsung mendongak supaya darahnya berhenti?"
lookUp(P1.b,A(0,3.8),-24);rot(P1.b.torso,A(0,3.8),-4,.35);
// "Jangan dulu."
pop(P1.stop,A(0,6.3),.36);lookUp(P1.b,A(0,6.45),0,.3);rot(P1.b.torso,A(0,6.45),0,.3);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,560,1300,1);
// "Duduk tegak, lalu condongkan kepala ke depan"
rot(P2.tj,A(1,1.15),6,.6);rot(P2.h.hj,A(1,1.15),20,.6);pop(P2.arr,A(1,1.3),.3);hide(P2.arr,A(1,2.8),.2);
[1.95,2.45,2.95].forEach((s,i)=>{tl.fromTo(P2.drops[i],{y:0,opacity:1},{y:236,opacity:1,duration:.42,ease:'power1.in',immediateRender:false},A(1,s));tl.set(P2.drops[i],{opacity:0},A(1,s)+.42);});
tl.to(P2.spot,{attr:{opacity:1},duration:.1},A(1,2.37));
// "supaya darahnya tidak tertelan"
pop(P2.bub.w,A(1,3.0),.35,'0% 100%');pop(P2.no,A(1,3.75),.3);
// "Jangan berbaring"
pop(P2.bed,A(1,5.2),.3);pop(P2.no2,A(1,5.6),.3);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,540,1020,1);
// "Pencet bagian lunak hidung dengan ibu jari dan telunjuk"
tl.to(P3.ring,{attr:{opacity:1},duration:.15},A(2,.15));tl.fromTo(P3.ring,{attr:{r:30}},{attr:{r:42},duration:.3,yoyo:true,repeat:3,ease:'sine.inOut',immediateRender:false},A(2,.15));
tl.to(P3.hand,{x:0,y:0,duration:.5,ease:'power3.out'},A(2,1.0));tl.to(P3.ring,{attr:{opacity:0},duration:.15},A(2,1.4));
tl.to(P3.hand,{keyframes:{x:[0,-5,0,-5,0],y:[0,2,0,2,0]},duration:1,ease:'sine.inOut'},A(2,1.7));
// "lalu bernapas lewat mulut"
tl.set(P3.h.open,{attr:{opacity:1}},A(2,3.4));tl.set(P3.h.mouth,{opacity:0},A(2,3.4));
P3.air.forEach((a,i)=>tl.fromTo(a,{attr:{opacity:0}},{keyframes:{attr:[{opacity:0},{opacity:.9},{opacity:0}]},duration:.7,repeat:2,ease:'none',immediateRender:false},A(2,3.5)+i*.15));
// "Tahan terus selama sepuluh menit"
pop(P3.tm.g,A(2,5.3),.35);count(P3.tm.t,A(2,5.6),600,598,1.9,v=>{const s=Math.ceil(v);return (s>=600?'10:00':'09:'+String(s-540).padStart(2,'0'));},'none');

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1010,1);
// "Kalau lebih dari dua puluh menit belum berhenti"
pop(P4.c[0].g,A(3,.1),.35);jiggle(P4.sw,A(3,.9),1.2,5,{origin:'50% 50%'});
// "atau mimisan muncul setelah kepala terbentur"
pop(P4.c[1].g,A(3,2.6),.35);tl.fromTo(P4.star,{scale:.4,transformOrigin:'50% 50%'},{keyframes:{scale:[.4,1.3,1,1.2,1]},duration:.9,ease:'none',immediateRender:false},A(3,3.6));
// "segera ke IGD"
pop(P4.arr,A(3,5.1),.25);pop(P4.igd,A(3,5.25),.4,'50% 100%');

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,500,1100,1.15);
// "Kalau yang berdarah itu luka"
tl.fromTo(P5.glow,{attr:{opacity:0}},{keyframes:{attr:[{opacity:0},{opacity:.45},{opacity:.15},{opacity:.45},{opacity:.2}]},duration:1.3,ease:'none',immediateRender:false},A(4,.25));
// "tekan langsung lukanya dengan kain bersih"
tl.set(P5.k1,{opacity:1},A(4,1.85));tl.fromTo(P5.k1,{y:-520},{y:0,duration:.35,ease:'power2.in',immediateRender:false},A(4,1.85));tl.set(P5.wound,{opacity:0},A(4,2.2));tl.to(P5.glow,{attr:{opacity:0},duration:.2},A(4,2.2));
tl.to(P5.ph,{y:0,duration:.4,ease:'power3.out'},A(4,2.45));tl.to(P5.ph,{keyframes:{y:[0,8,0,8,0]},duration:.9,ease:'sine.inOut'},A(4,2.9));
// "Kalau darahnya merembes"
tl.to(P5.seep,{attr:{opacity:.9,r:22},duration:1,ease:'power1.out'},A(4,4.3));
// "tumpuk kain baru di atasnya"
tl.to(P5.ph,{y:-90,duration:.25,ease:'power2.out'},A(4,5.75));tl.to(P5.k2,{x:0,duration:.4,ease:'power3.out'},A(4,5.9));tl.set(P5.seep,{opacity:0},A(4,6.25));tl.to(P5.ph,{y:0,duration:.25,ease:'power2.in'},A(4,6.35));
tl.to(P5.ph,{keyframes:{y:[0,8,0]},duration:.5,ease:'sine.inOut'},A(4,6.65));
// "jangan dilepas"
pop(P5.ic,A(4,7.4),.3);pop(P5.no,A(4,7.75),.3);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,500,1010,1.1);
tl.fromTo(P6.heart,{scale:1,transformOrigin:'50% 50%'},{scale:1.12,duration:.4,yoyo:true,repeat:21,ease:'sine.inOut',immediateRender:false},T[5]);
// "Angkat bagian yang luka lebih tinggi dari jantung"
tl.to(P6.ar,{y:0,duration:1.3,ease:'power2.inOut'},A(5,.35));pop(P6.up,A(5,1.5),.35);hide(P6.up,A(5,3.1),.2);
// "Kalau darahnya menyembur atau tidak mau berhenti"
tl.to(P6.seep,{attr:{opacity:.9,r:26},duration:1.2,ease:'power1.out'},A(5,3.3));
P6.sp.forEach(({d,dx,dy},i)=>tl.fromTo(d,{x:0,y:0,opacity:0},{keyframes:{x:[0,dx*.6,dx],y:[0,dy*.6,dy+20],opacity:[1,1,0]},duration:.55,ease:'none',immediateRender:false},A(5,3.45)+i*.45));
// "segera ke IGD sambil terus ditekan"
pop(P6.bub.w,A(5,5.9),.4,'0% 100%');
tl.to(P6.grip,{keyframes:{x:[0,-10,0,-10,0,-10,0]},duration:1.3,ease:'sine.inOut'},A(5,6.7));pop(P6.ok,A(5,7.0),.3);

/* ---- P7 ---- */
slide(T[6]-.28,P6,P7,'x',96);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "Darah yang tertelan saat mendongak bisa bikin muntah"
rot(P7.m.hj,A(6,.15),-35,.5);show(P7.arrow,A(6,.75),.3);pop(P7.no,A(6,1.5),.35);pop(P7.lab,A(6,2.1),.35);
// "Ingat urutannya"
hide(P7.info,A(6,3.15),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'JANGAN MENDONGAK';}},A(6,3.38));}
P7.slots.forEach((g,i)=>pop(g,A(6,3.45)+i*.09,.3));
[4.60,5.75,6.89,7.97].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke halaman (sama dengan awal P1)
slide(A(6,8.95),P7,P7k,'x',96);setCam(P7k,500,1300,1.15);face(P7k.b,'senang',A(6,8.95));
tl.to({},{duration:.01},DUR-.01);
