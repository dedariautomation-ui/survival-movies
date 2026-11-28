/* ---------- perkakas episode: rem blong ---------- */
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


/* ================= EPISODE: REM BLONG ================= */
lgrad('skyHill','#A9D6E5','#F6EFDD');
const CAR='#E0714F',CAR2=sh(CAR,.8),TAN=Math.tan(12*Math.PI/180);
const roadY=x=>1500+(x-560)*TAN;
/* jalan turunan tampak samping: turun ke kanan; o.bg = pemandangan yang bergeser */
function hillRoad(p){const o={};R(-1500,-1500,5200,5200,'url(#skyHill)',0,p);
  PA('M -900 1350 L -350 760 L 60 1120 L 480 620 L 900 1080 L 1300 760 L 1900 1350 Z','#A3BCC4',p);
  PA('M 400 668 L 480 620 L 560 668 L 520 690 L 480 664 L 440 694 Z',C.white,p,{opacity:.85});
  PA('M -900 1500 L -300 1080 L 220 1330 L 700 1020 L 1150 1300 L 1900 1000 L 1900 1800 L -900 1800 Z','#86A58E',p);
  o.bg=G({},p);
  for(let x=-900;x<4600;x+=230){const k=Math.round(x/230),y=roadY(x)-56,t=G({},o.bg),s=.8+(((k*37)%5+5)%5)*.08;
    R(x-10,y-120*s,20,120*s,C.wood2,6,t);CI(x,y-150*s,58*s,k%2?'#5C9C6A':'#4C8458',t);CI(x-30*s,y-118*s,40*s,'#6FAE78',t);}
  LN(`M -1500 ${roadY(-1500)-44} L 5200 ${roadY(5200)-44}`,'#C9D1D3',10,o.bg);
  for(let x=-1500;x<5200;x+=160)R(x-7,roadY(x)-60,14,60,'#8E9A9C',3,o.bg);
  o.sign=G({},o.bg);{const x=1150,y=roadY(1150)-60;R(x-8,y-250,16,250,'#5D6B78',4,o.sign);
    PA(`M ${x} ${y-410} L ${x+96} ${y-240} L ${x-96} ${y-240} Z`,C.gold,o.sign,{stroke:C.ink,'stroke-width':8,'stroke-linejoin':'round'});
    PA(`M ${x-52} ${y-272} L ${x+52} ${y-272} L ${x-52} ${y-326} Z`,C.ink,o.sign);}
  PA(`M -1500 ${roadY(-1500)} L 5200 ${roadY(5200)} L 5200 ${roadY(5200)+70} L -1500 ${roadY(-1500)+70} Z`,'#4A5560',p);
  LN(`M -1500 ${roadY(-1500)+10} L 5200 ${roadY(5200)+10}`,'#D9DEE0',5,p,{'stroke-dasharray':'60 40'});
  PA(`M -1500 ${roadY(-1500)+70} L 5200 ${roadY(5200)+70} L 5200 4200 L -1500 4200 Z`,'#7FA58A',p);
  return o;}
/* mobil tampak samping menghadap kanan; titik asal = tengah bawah roda; bapak di kursi depan */
function carSide(p,x,y,{s=.9,who='bapak-mobil',col=CAR}={}){const o={};o.j=J(G({},p),x,y);o.j.r=12;o.j.apply();const g=G({transform:`scale(${s})`},o.j.el);o.g=g;
  o.speed=G({opacity:0},g);[0,1,2].forEach(k=>LN(`M ${-340-k*40} ${-110-k*70} L ${-560-k*40} ${-110-k*70}`,C.white,10,o.speed,{opacity:.85}));
  o.b=character(g,40,-104,.42,{who});
  PA('M -205 -222 L -155 -340 L -45 -340 L -45 -222 Z','#BFE3EE',g,{opacity:.45});
  PA('M -20 -222 L -20 -340 L 100 -340 L 185 -222 Z','#BFE3EE',g,{opacity:.22});
  PA('M -240 -206 L -175 -352 Q -168 -366 -150 -366 L 95 -366 Q 115 -366 128 -352 L 225 -206 Z M -205 -222 L -45 -222 L -45 -340 L -155 -340 Z M -20 -222 L 185 -222 L 100 -340 L -20 -340 Z',col,g,{'fill-rule':'evenodd'});
  PA('M -300 -80 L -300 -170 C -300 -196 -280 -206 -250 -208 L 270 -208 C 300 -205 312 -180 312 -150 L 312 -80 C 312 -66 300 -60 290 -60 L -290 -60 C -298 -62 -300 -70 -300 -80 Z',col,g);
  R(-300,-128,612,16,CAR2,6,g);LN('M -32 -206 L -32 -70',CAR2,5,g);R(20,-176,50,12,'#F3E4C4',6,g);R(-240,-176,50,12,'#F3E4C4',6,g);
  R(290,-186,24,36,'#FFE9A8',8,g);R(-308,-186,18,36,'#C84040',6,g);PA('M 150 -232 L 190 -240 L 190 -212 L 158 -208 Z',CAR2,g);
  o.wh=[-190,200].map(wx=>{CI(wx,-58,70,'#263746',g);const w=J(G({},g),wx,-56);CI(0,0,56,'#2C2A2E',w.el);CI(0,0,30,C.metal,w.el);
    [0,72,144,216,288].forEach(a=>R(-5,-28,10,20,'#6E7A7C',3,w.el,{transform:`rotate(${a})`}));CI(0,0,8,'#5D6B78',w.el);return w;});
  return o;}
/* mobil tampak atas, depan = atas */
function carTop(p,x,y,col=CAR,s=1){const j=J(G({},p),x,y);const g=G({transform:`scale(${s})`},j.el);
  [[-80,-80],[80,-80],[-80,80],[80,80]].forEach(([wx,wy])=>R(wx-14,wy-34,28,68,'#1E2B33',8,g));
  R(-75,-135,150,270,col,44,g);R(-60,-74,120,58,'#22303C',16,g);R(-58,24,116,42,'#22303C',14,g);R(-56,-12,112,32,sh(col,1.12),10,g);
  R(-62,-138,34,16,'#FFE9A8',6,g);R(28,-138,34,16,'#FFE9A8',6,g);R(-62,124,30,12,'#C84040',5,g);R(32,124,30,12,'#C84040',5,g);return j;}
function inCar(p){R(-300,-300,1680,2520,'#2B3445',0,p);}
function keyIgn(p,cx,cy){const o={};o.g=G({opacity:0},p);CI(cx,cy,70,'#9AA6A8',o.g);CI(cx,cy,46,'#5D6B78',o.g);
  TX(cx+62,cy-82,'ON',28,C.mint,o.g,{'font-family':DIGI});TX(cx-70,cy-76,'OFF',28,C.coral,o.g,{'font-family':DIGI});
  o.key=J(G({},o.g),cx,cy);o.key.r=35;o.key.apply();R(-7,-48,14,48,'#C9D1D3',3,o.key.el);R(-32,-116,64,72,'#2B3445',22,o.key.el);CI(0,-94,9,'#5D6B78',o.key.el);return o;}
const upArrow=(p,x,y,s=1,col='#5FE07A')=>{const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));PA('M 0 -60 L 42 0 L 16 0 L 16 52 L -16 52 L -16 0 L -42 0 Z',col,g,{stroke:C.white,'stroke-width':5,'stroke-linejoin':'round'});return g;};

/* ============ PANGGUNG 1 — turunan panjang; rem diinjak, mobil tetap melaju; matikan mesin? jangan dulu ============ */
const P1=scene('turunan');{const p=P1.g;Object.assign(P1,hillRoad(p));P1.car=carSide(p,560,roadY(560));
  P1.bub=bubble(p,800,975,135,'#34404F');{const q=P1.bub.inn,cx=800,cy=975;
    P1.pedG=G({},q);PA(`M ${cx-150} ${cy-150} L ${cx-70} ${cy-150} L ${cx-112} ${cy+150} L ${cx-150} ${cy+150} Z`,'#1E2B33',P1.pedG);
    P1.ped=J(G({},P1.pedG),cx+30,cy-150);R(-8,0,16,190,'#7E8A8C',4,P1.ped.el);R(-26,176,22,74,'#1E2B33',6,P1.ped.el);
    LN('M 90 200 L 300 20','#3A4A5E',80,P1.ped.el);PA('M -2 178 C 30 160 96 158 124 176 L 130 244 L 6 246 C -4 232 -6 200 -2 178 Z','#2C2A2E',P1.ped.el);
    Object.assign(P1,{ign:keyIgn(q,cx,cy+24)});}
  P1.stop=G({opacity:0},G({transform:'translate(420,990)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2 — tenang, pegang setir; lepas gas; lampu hazard ============ */
const P2=scene('setir');{const p=P2.g;inCar(p);
  const ws=G({},p);R(-300,0,1680,760,'url(#skyHill)',0,ws);
  PA('M -300 460 L 60 330 L 330 420 L 640 300 L 1000 430 L 1380 340 L 1380 760 L -300 760 Z','#86A58E',ws);
  PA('M 450 430 L 520 430 L 1150 760 L -180 760 Z','#4A5560',ws);
  LN('M 458 432 L -90 760',C.white,6,ws);LN('M 512 432 L 1060 760',C.white,6,ws);
  P2.dash=LN('M 485 432 L 485 760',C.white,9,ws,{'stroke-dasharray':'36 44'});
  [[120,470,50],[230,440,36],[800,460,44],[920,500,60]].forEach(([x,y,r])=>{R(x-6,y,12,r*.9,C.wood2,4,ws);CI(x,y,r,'#5C9C6A',ws);});
  PA('M -300 -300 L 1380 -300 L 1380 230 C 900 170 100 170 -300 230 Z','#1E2B33',p);
  PA('M -300 230 L 80 196 L -60 760 L -300 760 Z','#1E2B33',p);PA('M 1380 230 L 900 196 L 1040 760 L 1380 760 Z','#1E2B33',p);
  R(395,206,190,62,'#16202A',22,p);R(408,216,164,42,'#8FC3DA',15,p);
  PA('M -300 760 C 100 670 860 670 1380 760 L 1380 2300 L -300 2300 Z','#34404F',p);
  PA('M -300 760 C 100 670 860 670 1380 760 L 1380 790 C 860 702 100 702 -300 790 Z','#45525F',p);
  R(275,730,310,120,'#16202A',40,p);[360,500].forEach(x=>{CI(x,792,42,'#16243A',p,{stroke:'#5D6B78','stroke-width':4});LN(`M ${x} 792 L ${x-26} 770`,C.coral,5,p);});
  P2.turn=[PA('M 296 760 L 322 744 L 322 776 Z','#5FE07A',p,{opacity:.2}),PA('M 564 760 L 538 744 L 538 776 Z','#5FE07A',p,{opacity:.2})];
  P2.btn=J(G({},p),800,780);P2.glow=R(-76,-60,152,120,'#FFB23E',30,P2.btn.el,{opacity:0});R(-56,-42,112,84,'#C84040',18,P2.btn.el);
  PA('M 0 -24 L 26 18 L -26 18 Z','none',P2.btn.el,{stroke:C.white,'stroke-width':7,'stroke-linejoin':'round'});
  P2.wheel=J(G({},p),430,960);{const w=P2.wheel.el;R(-210,-16,420,32,'#1E2B33',10,w);R(-16,0,32,220,'#1E2B33',10,w);
    CI(0,0,232,'none',w,{stroke:'#1E2B33','stroke-width':46});CI(0,0,232,'none',w,{stroke:'#2B3A48','stroke-width':6});CI(0,10,74,'#2B3445',w);CI(0,10,30,'#3A4654',w);
    bigHand(w,-258,-40,1,C.teal);bigHand(w,258,-40,-1,C.teal);}
  P2.bub=bubble(p,730,440,135,'#34404F');{const q=P2.bub.inn,cx=730,cy=440;
    P2.gas=J(G({},q),cx-10,cy-150);R(-8,0,16,170,'#7E8A8C',4,P2.gas.el);R(-22,150,24,96,'#1E2B33',6,P2.gas.el);P2.gas.r=18;P2.gas.apply();
    P2.shoe=G({},q);const sx=cx-80;LN(`M ${sx+110} ${cy+70} L ${sx+340} ${cy-110}`,'#3A4A5E',80,P2.shoe);
    PA(`M ${sx} ${cy+40} C ${sx+30} ${cy+20} ${sx+100} ${cy+18} ${sx+130} ${cy+36} L ${sx+136} ${cy+104} L ${sx+6} ${cy+106} C ${sx-4} ${cy+92} ${sx-6} ${cy+62} ${sx} ${cy+40} Z`,'#2C2A2E',P2.shoe);
    P2.up=upArrow(q,cx+90,cy-30,.9);}}

/* ============ PANGGUNG 3 — injak rem berulang-ulang ============ */
const P3=scene('pedal');{const p=P3.g;inCar(p);
  PA('M -300 -300 L 1380 -300 L 1380 250 C 900 300 100 300 -300 250 Z','#34404F',p);
  R(-300,780,1680,1600,'#1E2B33',0,p);R(80,830,820,700,'#3A4654',50,p);for(let k=0;k<6;k++)LN(`M 120 ${880+k*60} L 860 ${880+k*60}`,'#2F3A47',8,p);
  P3.peds=[[250,'k'],[480,'b'],[720,'g']].map(([x,t])=>{const j=J(G({},p),x,250),w=t==='g'?64:t==='b'?150:116;R(-11,0,22,t==='g'?300:400,'#5D6B78',6,j.el);
    if(t==='g'){R(-w/2,260,w,190,'#22303C',14,j.el);for(let k=0;k<3;k++)LN(`M ${-w/2+12} ${300+k*50} L ${w/2-12} ${300+k*50}`,'#3A4654',5,j.el);}
    else{R(-w/2,380,w,84,'#22303C',16,j.el);for(let k=0;k<3;k++)LN(`M ${-w/2+14} ${400+k*22} L ${w/2-14} ${400+k*22}`,'#3A4654',5,j.el);}return j;});
  P3.hl=R(395,620,170,104,'none',24,p,{stroke:C.coral,'stroke-width':8,opacity:0});
  P3.foot=G({},p);R(410,600,140,1100,'#3A4A5E',60,P3.foot);PA('M 404 520 C 404 470 556 470 556 520 L 570 700 C 570 750 390 750 390 700 Z','#2C2A2E',P3.foot);R(392,668,176,30,'#1A1A1E',10,P3.foot);
  P3.arr=[0,1].map(i=>{const g=G({opacity:0},p),y=i?600:470,d=i?1:-1;LN(`M 610 ${y-d*22} L 640 ${y} L 670 ${y-d*22}`,C.gold,10,g);LN(`M 610 ${y-d*52} L 640 ${y-d*30} L 670 ${y-d*52}`,C.gold,10,g);return g;});
  P3.firm=[0,1,2].map(i=>LN(`M ${330-i*28} ${560+i*40} C ${312-i*28} ${600+i*40} ${312-i*28} ${640+i*40} ${330-i*28} ${680+i*40}`,C.mint,7,G({opacity:0},p)).parentNode);
  P3.ok=okSign(p,690,480,56);}

/* ============ PANGGUNG 4 — turunkan gigi bertahap; matik jangan langsung L ============ */
const P4=scene('gigi');{const p=P4.g;inCar(p);
  PA('M -300 -300 L 1380 -300 L 1380 560 C 900 600 100 600 -300 560 Z','#34404F',p);
  const gauge=(x,y,col)=>{CI(x,y,118,'#16202A',p);CI(x,y,104,'#16243A',p,{stroke:'#5D6B78','stroke-width':5});
    for(let k=0;k<=8;k++){const a=(-120+k*30)*Math.PI/180;LN(`M ${x+Math.sin(a)*82} ${y-Math.cos(a)*82} L ${x+Math.sin(a)*98} ${y-Math.cos(a)*98}`,k>6?C.coral:C.cream,5,p);}
    const n=J(G({},p),x,y);LN('M 0 12 L 0 -84',col,8,n.el);CI(0,0,14,'#5D6B78',n.el);return n;};
  P4.spd=gauge(290,410,C.coral);P4.rpm=gauge(670,410,C.gold);P4.spd.r=60;P4.spd.apply();P4.rpm.r=-60;P4.rpm.apply();
  P4.man=G({},p);R(310,590,340,320,'#1E2B33',40,P4.man);R(326,606,308,288,'#22303C',32,P4.man);
  LN('M 370 650 L 370 830 M 480 650 L 480 830 M 590 650 L 590 830 M 370 740 L 590 740','#0F1620',20,P4.man);
  P4.num={};[['1',370,622],['3',480,622],['5',590,622],['2',370,876],['4',480,876],['R',590,876]].forEach(([t,x,y])=>P4.num[t]=TX(x,y+10,t,30,'#8E9A9C',P4.man,{'font-family':DIGI}));
  P4.knob=J(G({},P4.man),480,740);P4.knob.x=110;P4.knob.y=-90;P4.knob.apply();{const k=P4.knob.el;LN('M 30 30 L 420 620',C.teal,90,k);CI(0,0,46,'#16202A',k);EL(14,-10,52,40,C.skin,k);
    [-24,-6,12].forEach((dy,i)=>R(-56,dy-8,44,15,sh(C.skin,1.05-i*.03),7,k));}
  P4.mat=G({opacity:0},p);R(380,500,220,440,'#1E2B33',36,P4.mat);LN('M 520 540 L 520 900','#0F1620',20,P4.mat);
  P4.ml={};['P','R','N','D','3','2','L'].forEach((t,i)=>P4.ml[t]=TX(440,560+i*60,t,34,'#8E9A9C',P4.mat,{'font-family':DIGI}));
  P4.lev=J(G({},P4.mat),520,728);{const k=P4.lev.el;LN('M 20 20 L 400 520',C.teal,90,k);R(-36,-32,72,64,'#5D6B78',20,k);R(-12,-46,24,16,'#A9B5B3',5,k);EL(12,-2,46,34,C.skin,k);}
  P4.darr=G({opacity:0},P4.mat);LN('M 588 730 C 668 770 668 870 600 900',C.coral,9,P4.darr,{'stroke-dasharray':'18 12'});PA('M 580 910 L 606 878 L 620 910 Z',C.coral,P4.darr);
  P4.no=noSign(P4.mat,440,908,54);}

/* ============ PANGGUNG 5 — rem tangan pelan-pelan; ban selip; mesin jangan dimatikan; setir berat ============ */
const P5=scene('remtangan');{const p=P5.g;inCar(p);
  R(-300,380,380,1900,'#3A4654',90,p);R(880,380,500,1900,'#3A4654',90,p);R(140,520,700,1700,'#22303C',50,p);
  P5.hb=G({},p);R(270,820,200,110,'#16202A',40,P5.hb);
  P5.tick=[0,1,2].map(i=>{const g=G({opacity:0},P5.hb);LN(`M ${300-i*0} ${770} l -18 -26 M 330 762 l 0 -32 M 360 770 l 18 -26`,C.gold,7,g);return g;});
  P5.lev=J(G({},P5.hb),360,860);P5.lev.r=-6;P5.lev.apply();{const k=P5.lev.el;R(0,-26,440,52,'#5D6B78',26,k);R(230,-34,230,68,'#16202A',34,k);CI(452,0,16,'#A9B5B3',k);bigHand(k,330,0,-1,C.teal);}
  P5.ghost=G({opacity:0},p);P5.ghostIn=G({},P5.ghost);{const g=G({transform:'rotate(-28 360 860)'},P5.ghostIn);R(360,834,460,52,'none',26,g,{stroke:C.white,'stroke-width':6,'stroke-dasharray':'18 12'});}
  P5.whip=G({opacity:0},p);[0,1].forEach(i=>LN(`M ${760+i*30} ${560-i*40} C ${790+i*30} ${500-i*40} ${780+i*30} ${430-i*40} ${740+i*30} ${400-i*40}`,C.white,7,P5.whip));
  P5.no=noSign(p,560,450,96);
  P5.bub=bubble(p,470,470,160,'#BFDDE3');{const q=P5.bub.inn,cx=470,cy=470;R(cx-200,cy+96,400,120,'#4A5560',0,q);
    P5.skid=R(cx-200,cy+90,240,18,'#15151A',6,q);
    P5.slipG=G({},q);PA(`M ${cx-60} ${cy-40} L ${cx+200} ${cy-40} L ${cx+200} ${cy+60} L ${cx-60} ${cy+60} Z`,CAR,P5.slipG);R(cx-70,cy-30,18,34,'#C84040',6,P5.slipG);
    CI(cx+40,cy+40,70,'#263746',P5.slipG);CI(cx+40,cy+40,58,'#2C2A2E',P5.slipG);CI(cx+40,cy+40,28,C.metal,P5.slipG);LN(`M ${cx+40} ${cy+16} L ${cx+40} ${cy+64}`,'#6E7A7C',8,P5.slipG);
    P5.smoke=[0,1,2].map(i=>CI(cx-10-i*30,cy+80-i*16,30+i*6,'#E8ECEC',q,{opacity:0}));}
  P5.ign=keyIgn(p,320,600);P5.karr=G({opacity:0},p);LN('M 386 486 A 130 130 0 0 0 246 490',C.coral,8,P5.karr,{'stroke-dasharray':'16 12'});PA('M 232 474 L 262 482 L 240 510 Z',C.coral,P5.karr);
  P5.kno=noSign(p,316,446,62);
  P5.whG=G({opacity:0},p);P5.wh=J(G({},P5.whG),690,620);{const w=P5.wh.el;R(-140,-12,280,24,'#16202A',8,w);R(-12,0,24,150,'#16202A',8,w);
    CI(0,0,150,'none',w,{stroke:'#16202A','stroke-width':34});CI(0,8,46,'#2B3445',w);bigHand(w,-176,-10,1,C.teal);
    LN('M 0 150 L 0 188','#16202A',8,w);CI(0,206,22,'none',w,{stroke:'#16202A','stroke-width':12});CI(0,266,60,'#16202A',w);EL(-20,246,16,24,'#3A4654',w);}
  P5.strain=[0,1,2].map(i=>{const g=G({opacity:0},p);LN(`M ${870} ${520+i*50} l 40 ${-10+i*10}`,C.gold,8,g);return g;});}

/* ============ PANGGUNG 6 — tampak atas: menepi / jalur penyelamat; jangan paksakan manuver ============ */
const P6=scene('menepi');{const p=P6.g;R(-800,-1700,2700,4400,'#8DB86A',0,p);
  for(let i=0;i<40;i++){const x=-300+((i*173)%1300),y=-1500+((i*389)%3900);if(x>100&&x<740)continue;LN(`M ${x} ${y} l -8 -20 M ${x} ${y} l 8 -22`,'#6F9C50',5,p);}
  R(120,-1700,500,4400,'#4A5560',0,p);R(620,-1700,100,4400,'#5D6B78',0,p);
  LN('M 130 -1700 L 130 2700',C.white,8,p);LN('M 620 -1700 L 620 2700',C.white,8,p);LN('M 370 -1700 L 370 2700',C.white,8,p,{'stroke-dasharray':'60 60'});
  PA('M 620 140 L 720 140 L 980 -820 L 740 -820 Z','#D9C29A',p);
  for(let i=0;i<70;i++){const t=(i*0.618)%1,u=(i*0.377)%1,y=140-t*960,x0=620+(740-620)*t,x1=720+(980-720)*t;CI(x0+(x1-x0)*u,y,5+(i%3)*2,i%2?'#C9A27A':'#B8925F',p);}
  LN('M 620 140 L 740 -820',C.coral,9,p,{'stroke-dasharray':'30 24'});LN('M 720 140 L 980 -820',C.coral,9,p,{'stroke-dasharray':'30 24'});
  EL(860,-830,160,56,'#C9A27A',p);EL(860,-850,120,36,'#D9B98A',p);
  P6.sign=G({},p);R(793,300,14,150,'#5D6B78',4,P6.sign);R(712,186,176,124,'#3F9A6B',14,P6.sign,{stroke:C.white,'stroke-width':5});
  TX(800,238,'JALUR',30,C.white,P6.sign,{'font-weight':800});TX(800,280,'PENYELAMAT',24,C.white,P6.sign,{'font-weight':800});
  P6.arr=G({opacity:0},p);LN('M 520 1060 C 540 980 600 950 640 880',C.mint,10,P6.arr,{'stroke-dasharray':'20 14'});PA('M 618 870 L 660 846 L 656 896 Z',C.mint,P6.arr);
  P6.gold=carTop(p,245,1150,C.gold);P6.car=carTop(p,495,1300,CAR);
  P6.grav=[[700,-180],[760,-330],[810,-470]].map(([x,y])=>{const g=G({opacity:0},p);[[0,0,10],[-30,20,8],[28,24,9],[-18,-22,7],[20,-18,8]].forEach(([dx,dy,r])=>CI(x+dx,y+dy,r,'#B8925F',g));return g;});
  P6.ok=okSign(p,700,-690,50);
  P6.bub=bubble(p,440,-720,150,'#8DB86A');{const q=P6.bub.inn,cx=440,cy=-720;R(cx-120,cy-160,240,320,'#4A5560',0,q);LN(`M ${cx} ${cy-160} L ${cx} ${cy+160}`,C.white,5,q,{'stroke-dasharray':'22 22'});
    P6.mg=carTop(q,cx-56,cy-40,C.gold,.32);P6.mc=carTop(q,cx+56,cy+70,CAR,.32);
    P6.mpath=LN(`M ${cx+56} ${cy+30} C ${cx+56} ${cy-10} ${cx+10} ${cy-20} ${cx-20} ${cy-40}`,C.white,5,q,{'stroke-dasharray':'12 10',opacity:0});
    P6.star=G({opacity:0},q);PA(`M ${cx-28} ${cy-70} L ${cx-18} ${cy-50} L ${cx+4} ${cy-56} L ${cx-8} ${cy-36} L ${cx+6} ${cy-18} L ${cx-18} ${cy-24} L ${cx-30} ${cy-4} L ${cx-36} ${cy-28} L ${cx-58} ${cy-30} L ${cx-42} ${cy-46} Z`,C.flame,P6.star,{stroke:C.coral,'stroke-width':4});}
  P6.no=noSign(p,440,-720,118);}

/* ============ PANGGUNG 7 — layar ponsel: jalur penyelamat; 4 kartu urutan; lalu turunan (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'JALUR PENYELAMAT',26,C.gold,scr,{'font-family':DIGI});
  P7.ill=G({},scr);PA('M 330 770 L 750 970 L 750 1090 L 330 1090 Z','#3C5A48',P7.ill);LN('M 330 760 L 750 960','#5D6B78',22,P7.ill);
  PA('M 596 888 L 750 836 L 750 872 L 612 912 Z','#D9C29A',P7.ill);EL(744,834,30,16,'#C9A27A',P7.ill);
  LN('M 340 700 L 340 760',C.metal,5,P7.ill);R(300,668,80,40,'#3F9A6B',6,P7.ill);
  P7.mc=J(G({},P7.ill),360,758);P7.mc.r=25.5;P7.mc.apply();R(-36,-34,72,28,CAR,10,P7.mc.el);R(-14,-50,34,20,CAR,8,P7.mc.el);CI(-22,-4,9,'#1E2B33',P7.mc.el);CI(22,-4,9,'#1E2B33',P7.mc.el);
  P7.puff=G({opacity:0},P7.ill);[[0,0,9],[-18,6,7],[14,8,8],[-6,-12,6]].forEach(([dx,dy,r])=>CI(686+dx,846+dy,r,'#D9C29A',P7.puff));
  P7.ok=okSign(scr,640,740,40);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#C9A27A',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-56,y-20,40,84,'#2B3445',8,c.g,{transform:`rotate(-12 ${x-36} ${y+22})`});PA(`M ${x-60} ${y-40} C ${x-40} ${y-56} ${x} ${y-56} ${x+16} ${y-44} L ${x+20} ${y-8} L ${x-58} ${y-8} Z`,'#2C2A2E',c.g);
    const a=G({transform:`translate(${x+48},${y+6}) scale(.62)`},c.g);PA('M 0 -60 L 42 0 L 16 0 L 16 52 L -16 52 L -16 0 L -42 0 Z','#3F9A6B',a);}
  {const c=P7.cards[1],x=c.cx-20,y=c.cy;R(x-8,y-20,16,84,'#5D6B78',6,c.g);CI(x,y-34,32,'#2B3445',c.g);
    const a=G({transform:`translate(${x+64},${y+6}) scale(.62) rotate(180)`},c.g);PA('M 0 -60 L 42 0 L 16 0 L 16 52 L -16 52 L -16 0 L -42 0 Z',C.coral,a);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-70,y+40,60,26,'#2B3445',10,c.g);LN(`M ${x-46} ${y+46} L ${x+50} ${y-20}`,'#5D6B78',22,c.g);LN(`M ${x+20} ${y} L ${x+56} ${y-24}`,'#2B3445',26,c.g);
    LN(`M ${x+60} ${y+40} C ${x+80} ${y+20} ${x+80} ${y-6} ${x+70} ${y-26}`,'#3F9A6B',7,c.g,{'stroke-dasharray':'10 8'});}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-80,y-70,120,140,'#4A5560',6,c.g);R(x+40,y-70,36,140,'#8E9A9C',4,c.g);LN(`M ${x+40} ${y-70} L ${x+40} ${y+70}`,C.white,4,c.g);
    carTop(c.g,x+56,y+20,CAR,.24);LN(`M ${x-30} ${y+60} C ${x-30} ${y+20} ${x+20} ${y} ${x+46} ${y-20}`,'#3F9A6B',6,c.g,{'stroke-dasharray':'10 8'});}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('turunan-akhir');{const p=P7k.g;Object.assign(P7k,hillRoad(p));P7k.car=carSide(p,560,roadY(560),{who:'bapak-akhir'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.81,15.88,20.64,30.51,39.65,47.92,59.26];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const roll=(o,at,dur,period=.45)=>o.wh.forEach(w=>tl.fromTo(w,{r:0},{r:360,duration:period,ease:'none',repeat:Math.ceil(dur/period),onUpdate:w.apply,immediateRender:false},at));
const scroll=(o,at,dur,dist)=>tl.fromTo(o.bg,{x:0,y:0},{x:-dist,y:-dist*TAN,duration:dur,ease:'none',immediateRender:false},at);
const zoomLines=(o,at,dur)=>tl.fromTo(o.speed,{opacity:0},{keyframes:{opacity:[0,1,.4,1,.5,1]},duration:.6,repeat:Math.ceil(dur/.6),ease:'none',immediateRender:false},at);
const bob=(o,at,dur)=>tl.fromTo(o.g,{y:0},{y:-4,duration:.18,yoyo:true,repeat:Math.ceil(dur/.18),ease:'sine.inOut',immediateRender:false},at);
const press=(j,at,d=.24)=>tl.to(j,{keyframes:{sx:[1,.86,1],sy:[1,.86,1]},duration:d,onUpdate:j.apply},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1240,1.05);
idle(P1.car.b,0);face(P1.car.b,'datar',0);roll(P1.car,0,T[1]+.6);scroll(P1,0,T[1]+.6,3000);bob(P1.car,0,T[1]+.6);zoomLines(P1.car,0,T[1]+.4);
// "pedal rem diinjak tapi mobil tetap melaju"
pop(P1.bub.w,A(0,2.18),.35,'0% 100%');rot(P1.ped,A(0,2.6),30,.7,'power2.in');face(P1.car.b,'kaget',A(0,3.2));shake(P1,A(0,3.3),6);
// "Langsung panik dan matikan mesin?"
tl.to(P1.pedG,{opacity:0,duration:.2},A(0,4.8));tl.to(P1.ign.g,{opacity:1,duration:.2},A(0,4.85));face(P1.car.b,'cemas',A(0,4.94));rot(P1.ign.key,A(0,5.7),-40,.7,'power1.inOut');
// "Jangan dulu."
pop(P1.stop,A(0,7.24),.36);rot(P1.ign.key,A(0,7.4),35,.3,'back.out(2)');face(P1.car.b,'kaget',A(0,7.24));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,476.5,768,1);
tl.fromTo(P2.dash,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':-80},duration:.25,repeat:Math.ceil((T[2]-T[1])/.25)+1,ease:'none',immediateRender:false},T[1]-.3);
// "Tetap tenang dan pegang setir dengan mantap"
tl.to(P2.wheel,{keyframes:{r:[0,-7,6,-5,4,-2,0]},duration:1.4,ease:'none',onUpdate:P2.wheel.apply},A(1,0));cam(P2,A(1,1.0),476.5,800,1.06,1.2);
// "Angkat kaki dari pedal gas"
pop(P2.bub.w,A(1,2.75),.35,'0% 100%');tl.to(P2.shoe,{x:30,y:-70,duration:.4,ease:'power2.out'},A(1,3.15));rot(P2.gas,A(1,3.2),0,.4,'power2.out');pop(P2.up,A(1,3.4),.3);
// "nyalakan lampu hazard kalau sempat"
hide(P2.bub.w,A(1,4.2),.2);cam(P2,A(1,4.3),620,780,1.12,.5,'power2.inOut');press(P2.btn,A(1,4.6));
tl.fromTo([P2.glow,...P2.turn],{opacity:.15},{opacity:1,duration:.4,yoyo:true,repeat:Math.ceil((T[2]-A(1,4.7))/.4)+1,ease:'steps(1)',immediateRender:false},A(1,4.7));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,476.5,768,1);pop(P3.hl,A(2,.05),.3);hide(P3.hl,A(2,.6),.2);
const pump=(at,n,dy)=>{tl.fromTo(P3.peds[1],{y:0,sx:1,sy:1},{y:dy,sx:.92,sy:.92,duration:.22,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:P3.peds[1].apply,immediateRender:false},at);
  tl.fromTo(P3.foot,{y:0,scale:1},{y:dy,scale:.95,transformOrigin:'50% 0%',duration:.22,yoyo:true,repeat:n*2-1,ease:'sine.inOut',immediateRender:false},at);};
// "Coba injak pedal rem berulang-ulang"
pump(A(2,.35),4,-70);P3.arr.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.44,repeat:3,ease:'none',immediateRender:false},A(2,.35)+i*.22));
// "karena kadang rem hanya blong sementara"
pump(A(2,2.4),3,-28);P3.firm.forEach((f,i)=>pop(f,A(2,2.6)+i*.12,.25));pop(P3.ok,A(2,3.4),.35);

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,476.5,768,1);tl.set(P4.num['5'],{attr:{fill:C.gold}},T[3]);
const gsh=(at,pts,num,d=.5)=>{tl.to(P4.knob,{keyframes:pts.map(([x,y])=>({x,y,duration:d/pts.length})),ease:'power1.inOut',onUpdate:P4.knob.apply},at);
  tl.set(Object.values(P4.num),{attr:{fill:'#8E9A9C'}},at+d);tl.set(P4.num[num],{attr:{fill:C.gold}},at+d);};
const shiftJolt=(at,rpm,spd)=>{rot(P4.rpm,at,rpm,.3,'power2.out');rot(P4.spd,at,spd,1.1);};
// "Turunkan gigi secara bertahap"
gsh(A(3,.5),[[110,0],[0,0],[0,90]],'4',.6);shiftJolt(A(3,1.1),10,40);
// "dari tinggi ke rendah"
gsh(A(3,2.15),[[0,0],[0,-90]],'3',.45);shiftJolt(A(3,2.6),35,20);
// "supaya mesin ikut menahan laju mobil"
gsh(A(3,3.4),[[0,0],[-110,0],[-110,90]],'2',.6);shiftJolt(A(3,4.0),60,-10);cam(P4,A(3,4.1),480,640,1.04,.8);
// "Mobil matik juga"
tl.to(P4.man,{opacity:0,duration:.2},A(3,5.75));tl.to(P4.mat,{opacity:1,duration:.25},A(3,5.9));tl.set(P4.ml.D,{attr:{fill:C.gold}},A(3,5.9));cam(P4,A(3,5.85),476.5,768,1.0,.5);rot(P4.rpm,A(3,5.9),-20,.5);
// "jangan langsung ke gigi satu atau L"
show(P4.darr,A(3,7.25),.3);pop(P4.no,A(3,8.6),.32);

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,476.5,768,1);
// "tarik rem tangan pelan-pelan"
[[.3,-14],[.9,-21],[1.5,-28]].forEach(([s,r],i)=>{rot(P5.lev,A(4,s),r,.35,'power1.out');pop(P5.tick[i],A(4,s+.3),.2);hide(P5.tick[i],A(4,s+.55),.15);});
// "Jangan ditarik sekaligus"
show(P5.ghost,A(4,2.43),.12);tl.fromTo(P5.ghostIn,{rotation:0},{rotation:-22,svgOrigin:'360 860',duration:.16,ease:'power3.out',immediateRender:false},A(4,2.45));
show(P5.whip,A(4,2.55),.1);pop(P5.no,A(4,3.0),.3);hide([P5.ghost,P5.whip,P5.no],A(4,3.85),.2);
// "karena ban bisa selip"
pop(P5.bub.w,A(4,4.1),.35,'50% 100%');tl.fromTo(P5.skid,{scaleX:0},{scaleX:1,transformOrigin:'100% 50%',duration:.9,ease:'power1.out',immediateRender:false},A(4,4.3));
tl.fromTo(P5.slipG,{x:-30,rotation:0},{x:20,rotation:-4,svgOrigin:'510 510',duration:.9,ease:'power1.out',immediateRender:false},A(4,4.3));
P5.smoke.forEach((s,i)=>tl.fromTo(s,{opacity:0,x:0,scale:.6},{keyframes:{opacity:[0,.85,0]},x:-110,scale:1.4,transformOrigin:'50% 50%',duration:.8,repeat:1,ease:'sine.out',immediateRender:false},A(4,4.4)+i*.18));
// "Mesin jangan dimatikan"
hide([P5.hb,P5.bub.w],A(4,5.5),.2);show(P5.ign.g,A(4,5.65),.25);show(P5.karr,A(4,6.0),.25);pop(P5.kno,A(4,6.4),.3);
// "nanti setir jadi berat"
hide([P5.ign.g,P5.karr,P5.kno],A(4,7.0),.2);show(P5.whG,A(4,7.2),.25);tl.to(P5.wh,{keyframes:{r:[0,5,2,7,3,8,4]},duration:1.6,ease:'none',onUpdate:P5.wh.apply},A(4,7.4));P5.strain.forEach((s,i)=>pop(s,A(4,7.6)+i*.15,.25));

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,476.5,1368,1);
// "Arahkan mobil ke bahu jalan"
tl.to(P6.car,{y:-1050,duration:1.9,ease:'none',onUpdate:P6.car.apply},A(5,0));tl.to(P6.car,{x:105,duration:1.1,ease:'sine.inOut',onUpdate:P6.car.apply},A(5,.5));
tl.to(P6.car,{keyframes:{r:[0,9,0]},duration:1.1,ease:'none',onUpdate:P6.car.apply},A(5,.5));
tl.to(P6.gold,{y:-1200,duration:4.4,ease:'none',onUpdate:P6.gold.apply},A(5,0));cam(P6,A(5,0),476.5,318,1,1.9,'none');pop(P6.arr,A(5,.25),.3);hide(P6.arr,A(5,1.5),.25);
// "atau masuk ke jalur penyelamat kalau ada"
tl.to(P6.car,{keyframes:[{x:185,y:-1400,r:14,duration:1.0,ease:'none'},{x:325,y:-1820,r:18,duration:1.2,ease:'power2.out'}],onUpdate:P6.car.apply},A(5,1.9));
cam(P6,A(5,1.9),700,-450,1,2.2,'power1.out');P6.grav.forEach((g,i)=>tl.fromTo(g,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,1,0]},scale:1.5,duration:.7,ease:'sine.out',immediateRender:false},A(5,2.8)+i*.45));
pop(P6.ok,A(5,4.15),.35);
// "Jangan paksakan manuver yang bisa menabrak kendaraan lain"
pop(P6.bub.w,A(5,4.6),.35,'100% 100%');show(P6.mpath,A(5,4.9),.2);
tl.to(P6.mc,{keyframes:[{x:-30,y:-60,r:-30,duration:.6,ease:'power1.in'},{x:-62,y:-100,r:-36,duration:.25,ease:'none'}],onUpdate:P6.mc.apply},A(5,5.2));
pop(P6.star,A(5,6.0),.25);shake(P6,A(5,6.0),8);pop(P6.no,A(5,6.4),.32);

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "Jalur penyelamat memang dibuat untuk menghentikan kendaraan yang remnya gagal"
tl.to(P7.mc,{keyframes:[{x:235,y:118,duration:1.7,ease:'power1.in'},{x:330,y:84,r:-17,duration:.9,ease:'power2.out'}],onUpdate:P7.mc.apply},A(6,.5));
tl.fromTo(P7.puff,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.8,ease:'none',immediateRender:false},A(6,2.4));pop(P7.ok,A(6,3.3),.35);
// "Ingat urutannya:"
hide([P7.ill,P7.ok],A(6,4.4),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'JALUR PENYELAMAT';}},A(6,4.66));}
P7.slots.forEach((g,i)=>pop(g,A(6,4.75)+i*.09,.3));
[5.91,6.89,8.01,9.40].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke turunan (sama dengan awal P1)
slide(A(6,10.35),P7,P7k,'x',96);setCam(P7k,560,1240,1.05);idle(P7k.car.b,A(6,10.35));face(P7k.car.b,'datar',A(6,10.35));
roll(P7k.car,A(6,10.3),1.2);bob(P7k.car,A(6,10.3),1.2);zoomLines(P7k.car,A(6,10.3),1.2);
tl.to({},{duration:.01},DUR-.01);
