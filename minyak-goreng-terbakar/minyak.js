/* ---------- perkakas episode: minyak goreng terbakar ---------- */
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


/* ================= EPISODE: MINYAK GORENG TERBAKAR ================= */
const WX=720,WY=1200; // pusat bibir wajan
const SPAT=g=>{LN('M 0 20 L 0 104',C.wood2,9,g);R(-20,100,40,44,C.metal,8,g);};
const GAYUNG=g=>{LN('M 0 0 L 0 44','#3F8E9A',12,g);R(-36,40,72,58,C.blue,14,g);EL(0,46,30,7,'#BFE3EE',g);};
const MITT=g=>{EL(0,0,50,42,C.coral,g);EL(26,-38,16,26,C.coral,g);R(-62,-30,24,60,C.cream,8,g);[-14,8].forEach(y=>LN(`M -30 ${y} L 36 ${y}`,'#C8603F',4,g));};
function lidAt(p,x,y,op=1){const g=G({opacity:op},p),b=G({transform:`translate(${x},${y})`},g);
  PA('M -108 0 C -100 -64 100 -64 108 0 Z',C.metal,b,{stroke:'#7E8C8A','stroke-width':5});R(-112,-6,224,12,'#8E9A9C',6,b);R(-16,-74,32,18,C.ink,8,b);EL(-40,-30,14,22,'#D6DEDC',b,{opacity:.7});return g;}
function fireAt(p,x,y,s=1){const o=G({transform:`translate(${x},${y})`},p),sc=G({},o),fl=G({},sc);
  FLAME(G({transform:`translate(${-52*s},${-26*s}) scale(${1.15*s})`},fl));FLAME(G({transform:`translate(${52*s},${-26*s}) scale(${1.15*s})`},fl));FLAME(G({transform:`translate(0,${-48*s}) scale(${1.8*s})`},fl));
  return {o,sc,fl};}
/* dapur: kompor 2 tungku, wajan di tungku kanan (gagang ke kiri), lemari atas, lap, jam, pintu kanan */
function kitchenF(p,{lit=false,fire=false}={}){const o={};room(p,'#F3E4C4',1660,'#B98A64');R(-900,-900,2900,150,'#E4D0A8',0,p);
  R(30,560,300,320,C.cream,14,p);R(48,578,264,284,'#BFE3EE',4,p);CI(240,660,38,'#FFD877',p);PA('M 48 800 C 130 770 210 790 312 770 L 312 862 L 48 862 Z','#8DB86A',p);LN('M 180 578 L 180 862',C.cream,8,p);
  o.curt=J(G({},p),10,536);R(-10,0,340,44,C.coral,14,o.curt.el);
  // lemari atas
  o.cab=G({},p);R(470,860,400,150,C.wood,10,o.cab);R(486,876,180,118,C.wood2,6,o.cab);R(674,876,180,118,C.wood2,6,o.cab);CI(652,936,8,C.gold,o.cab);CI(688,936,8,C.gold,o.cab);
  // jam dinding
  CI(985,760,60,C.cream,p,{stroke:C.wood2,'stroke-width':8});[0,90,180,270].forEach(a=>R(981,708,8,14,C.ink,3,p,{transform:`rotate(${a} 985 760)`}));
  o.hr=G({},p);LN('M 985 760 L 985 726',C.ink,7,o.hr);o.mn=G({},p);LN('M 985 760 L 1015 760',C.ink,5,o.mn);CI(985,760,7,C.coral,p);
  // keramik + meja + kompor
  for(let r=0;r<4;r++)for(let c=0;c<13;c++)R(420+c*50,1110+r*45,48,43,(r+c)%2?'#FFF8EA':'#EADFC8',3,p);
  R(400,1290,660,30,C.wood,8,p);R(420,1320,620,340,C.wood2,8,p);R(440,1340,280,300,C.wood,8,p);R(740,1340,280,300,C.wood,8,p);CI(700,1490,8,C.gold,p);CI(760,1490,8,C.gold,p);
  // lap di gantungan
  R(880,1100,110,10,C.metal,4,p);o.towel=G({},p);R(900,1104,64,130,C.mint,8,o.towel);LN('M 908 1190 L 956 1190 M 908 1210 L 956 1210','#6FB8A8',5,o.towel);
  R(500,1246,320,46,'#3A4A5E',10,p);EL(580,1246,52,9,C.ink,p);EL(WX,1246,52,9,C.ink,p);
  CI(580,1270,14,C.cream,p);o.knob=G({},p);CI(760,1270,17,C.cream,o.knob,{stroke:'#9AA6A8','stroke-width':3});R(756,1254,8,16,C.coral,3,o.knob);
  o.blue=G({opacity:lit?1:0},p);[-36,-12,12,36].forEach(dx=>PA(`M ${WX+dx} 1222 C ${WX+dx+8} 1232 ${WX+dx+8} 1242 ${WX+dx} 1244 C ${WX+dx-8} 1242 ${WX+dx-8} 1232 ${WX+dx} 1222 Z`,'#5FA8F0',o.blue));
  // wajan (dalam satu grup supaya bisa diangkat)
  o.pan=G({},p);R(WX-190,WY-10,96,18,'#2C2A2E',9,o.pan);EL(WX,WY,100,13,'#3A3A40',o.pan);o.oil=EL(WX,WY+1,88,9,'#E8B04A',o.pan);
  o.fire=fireAt(o.pan,WX,WY+4,1);gsap.set(o.fire.o,{opacity:fire?1:0});
  PA(`M ${WX-102} ${WY} C ${WX-92} ${WY+46} ${WX+92} ${WY+46} ${WX+102} ${WY} Z`,'#2C2A2E',o.pan);
  o.lid=lidAt(o.pan,WX,WY-2,0);
  // pintu ke halaman
  R(1080,1040,240,620,C.wood2,10,p);R(1096,1056,208,604,'#BFE3EE',4,p);R(1096,1450,208,210,'#8DB86A',0,p);
  o.door=G({},p);R(1096,1056,208,604,C.wood,6,o.door);CI(1124,1360,11,C.gold,o.door);
  return o;}
const stir=(ch,at,dur)=>tl.to(ch.Rarm,{keyframes:{r:[-64,-76,-64,-76,-64,-76,-64,-76,-64].slice(0,Math.max(3,Math.round(dur/.3)))},duration:dur,ease:'sine.inOut',onUpdate:ch.Rarm.apply},at);
const fireUp=(o,at,s=1,d=.35)=>{tl.fromTo(o.fire.o,{opacity:0},{opacity:1,duration:.05,immediateRender:false},at);tl.fromTo(o.fire.sc,{scale:.1,svgOrigin:'0 0'},{scale:s,svgOrigin:'0 0',duration:d,ease:'back.out(2)',immediateRender:false},at);};
const fireBurn=(o,at)=>flicker(o.fire.fl,at);
const steamW=(p,n=3)=>[...Array(n)].map((_,i)=>{const g=G({opacity:0},p);LN(`M ${WX-40+i*40} ${WY-20} C ${WX-60+i*40} ${WY-70} ${WX-20+i*40} ${WY-100} ${WX-40+i*40} ${WY-150}`,C.steam,7,g);return g;});
function cook(sc,b){sc.b=b;const sp=G({},b.Rhand.el);SPAT(sp);pose(b,{Rarm:-64,Rfore:-30});return sp;}

/* ============ PANGGUNG 1 — lagi menggoreng; minyak di wajan menyala; mau disiram air? jangan ============ */
const P1=scene('menggoreng');{const p=P1.g;Object.assign(P1,kitchenF(p,{lit:true}));
  P1.b=character(p,400,1660,1.4,{who:'bapak'});cook(P1,P1.b);P1.gay=G({opacity:0},P1.b.Lhand.el);GAYUNG(P1.gay);
  P1.st=steamW(p);
  P1.stop=G({opacity:0},G({transform:'translate(560,870)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2 — kenapa jangan air: uap melontarkan minyak menyala ============ */
const P2=scene('air');{const p=P2.g;Object.assign(P2,kitchenF(p,{lit:true,fire:true}));
  P2.gayG=G({},p);P2.gay=G({transform:'translate(520,980) rotate(-35)'},P2.gayG);LN('M -40 -10 L -300 -150','#3F8E9A',22,P2.gay);R(-70,-50,150,110,C.blue,24,P2.gay);EL(5,-48,70,12,'#BFE3EE',P2.gay);
  P2.drops=[0,1,2,3,4].map(i=>PA(`M 0 -16 C 10 0 10 10 0 12 C -10 10 -10 0 0 -16 Z`,'#7FC6DD',G({opacity:0},p)).parentNode);
  P2.puffs=[[-60,-40],[30,-70],[80,-20],[-10,-110]].map(([dx,dy])=>{const g=G({opacity:0},p);CI(WX+dx,WY+dy,40,C.steam,g,{opacity:.9});CI(WX+dx+30,WY+dy+10,28,C.steam,g,{opacity:.9});return g;});
  P2.ball=G({opacity:0},p);P2.ballS=G({},P2.ball);{const f=G({},P2.ballS);P2.ballF=f;CI(WX,WY-150,150,'#F28C38',f,{opacity:.85});CI(WX,WY-150,95,'#FFD877',f,{opacity:.9});FLAME(G({transform:`translate(${WX},${WY-200}) scale(3)`},f));}
  P2.spray=[...Array(12)].map((_,i)=>CI(WX,WY-20,10+(i%3)*4,i%2?'#F28C38':'#FFD877',p,{opacity:0}));
  P2.no=noSign(p,470,960,120);}

/* ============ PANGGUNG 3 — matikan kompor; jangan angkat wajan ============ */
const P3=scene('kompor');{const p=P3.g;Object.assign(P3,kitchenF(p,{lit:true,fire:true}));
  P3.ring=G({opacity:0},p);EL(WX,WY-60,170,190,'none',P3.ring,{stroke:'#3F9A6B','stroke-width':8,'stroke-dasharray':'24 14'});
  P3.hand=bigHand(p,700,1276,1);P3.arc=G({opacity:0},p);LN('M 800 1230 C 830 1250 830 1290 800 1310',C.teal,7,P3.arc);PA('M 790 1316 L 812 1318 L 804 1296 Z',C.teal,P3.arc);
  P3.grab=bigHand(p,470,1196,1);P3.no=noSign(p,560,1080,110);gsap.set([P3.hand,P3.grab],{x:-700});}

/* ============ PANGGUNG 4 — sarung tangan, geser tutup dari samping; api padam ============ */
const P4=scene('tutup');{const p=P4.g;Object.assign(P4,kitchenF(p,{fire:true}));
  P4.b=character(p,400,1660,1.4,{who:'bapak-p4'});P4.bm=G({opacity:0},P4.b.Rhand.el);MITT(G({transform:'translate(0,10) scale(.5)'},P4.bm));
  P4.m=G({},p);{const lid=lidAt(P4.m,WX,WY-40);R(-200,WY-74,700,64,C.teal,30,P4.m);MITT(G({transform:`translate(${WX-150},${WY-42})`},P4.m));P4.mLid=lid;}
  gsap.set(P4.m,{x:-900});
  P4.air=[[WX-200,WY-130,1],[WX+200,WY-130,-1],[WX,WY-230,0]].map(([x,y,d])=>{const g=G({opacity:0},p);
    if(d)LN(`M ${x} ${y} C ${x+d*30} ${y-20} ${x+d*60} ${y+10} ${x+d*80} ${y+40}`,'#7FC6DD',8,g);else LN(`M ${x} ${y} L ${x} ${y+70}`,'#7FC6DD',8,g);return g;});
  P4.noA=noSign(p,WX,WY-140,150);
  P4.smk=[0,1].map(i=>{const g=G({opacity:0},p);CI(WX-60+i*120,WY-30,20,'#C9C9C9',g,{opacity:.7});return g;});}

/* ============ PANGGUNG 5 — biarkan tertutup sampai dingin; jangan diintip ============ */
const P5=scene('dingin');{const p=P5.g;Object.assign(P5,kitchenF(p));gsap.set(P5.lid,{opacity:1});
  P5.b=character(p,330,1660,1.4,{who:'bapak-p5'});
  P5.heat=[0,1,2].map(i=>{const g=G({opacity:0},p);LN(`M ${WX-50+i*50} ${WY-80} C ${WX-70+i*50} ${WY-110} ${WX-30+i*50} ${WY-130} ${WX-50+i*50} ${WY-160}`,C.coral,6,g);return g;});
  P5.hand=bigHand(p,790,WY-74,-1);gsap.set(P5.hand,{x:700});
  P5.no=noSign(p,WX,WY-200,110);P5.no2=noSign(p,WX-170,WY-120,80);}

/* ============ PANGGUNG 6a — api menjalar keluar wajan: tinggalkan dapur ============ */
const P6=scene('menjalar');{const p=P6.g;Object.assign(P6,kitchenF(p,{fire:true}));
  P6.big=[[600,1010,1.3],[790,1004,1.2],[932,1150,1.1]].map(([x,y,s])=>{const g=G({opacity:0},p);const f=G({},g);FLAME(G({transform:`translate(${x},${y}) scale(${s})`},f));return {g,f,x,y};});
  P6.smoke=[[560,800,90],[720,780,110],[880,800,90],[420,760,80],[1000,760,80]].map(([x,y,r])=>EL(x,y,r,r*.6,'#5D6B78',p,{opacity:0}));
  P6.b=character(p,400,1660,1.4,{who:'bapak-p6'});}

/* ============ PANGGUNG 6b — halaman: keluar rumah, telepon 113 / 112 ============ */
function yardF(p){const o={};R(-900,-900,3200,2400,'url(#skyDay)',0,p);
  [[300,560,1],[1300,500,.9]].forEach(([x,y,s])=>[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,p,{opacity:.85})));
  PA('M -900 1450 C -400 1380 200 1420 700 1390 C 1100 1370 1600 1420 2300 1400 L 2300 1500 L -900 1500 Z','#86B064',p);R(-900,1460,3200,1600,'#9CC47A',0,p);
  for(let i=0;i<22;i++){const x=-300+i*90,y=1500+(i*41)%140;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#6F9C50',4,p);}
  R(-500,780,700,880,'#F3E4C4',0,p);PA('M -540 790 L -150 560 L 240 790 Z','#B4553A',p);R(40,1060,160,600,'#3A2E28',6,p);R(196,1060,30,600,C.wood,4,p);
  R(-300,960,160,140,'#5D6B78',6,p,{stroke:C.cream,'stroke-width':8});o.glow=EL(-220,1060,60,30,'#F28C38',p,{opacity:.8});
  o.tree=G({},p);R(1488,1060,30,420,C.wood2,8,o.tree);CI(1503,1010,120,'#5C9C6A',o.tree);CI(1440,1060,80,'#6FAE78',o.tree);
  for(let i=0;i<10;i++)R(300+i*120,1380,16,110,'#C9A27A',4,p);R(290,1400,1200,12,'#C9A27A',4,p);
  o.smoke=[0,1,2,3].map(i=>{const g=G({},p);CI(i%2?-220:120,i%2?950:1040,34-i*3,'#6E7A84',g,{opacity:.75});return g;});
  return o;}
const P6y=scene('halaman');{const p=P6y.g;Object.assign(P6y,yardF(p));
  P6y.b=character(p,380,1660,1.4,{who:'bapak-tel'});P6y.ph=G({opacity:0},P6y.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6y.ph);R(-15,-14,30,50,'#7FB8D6',4,P6y.ph);
  P6y.bub=bubble(p,660,830,180,'#16243A');{const q=P6y.bub.inn;R(480,650,360,360,'#16243A',0,q);P6y.lab=TX(660,760,'DAMKAR',26,C.mint,q,{'font-family':DIGI});
    P6y.num=TX(660,850,'113',90,C.white,q,{'font-family':DIGI});P6y.rings=[0,1].map(i=>CI(660,940,22,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(660,940,24,'#3F9A6B',q);
    PA('M 650 932 C 654 946 666 952 672 948 L 670 942 L 664 942 C 660 938 656 934 656 930 L 656 924 L 650 922 Z',C.white,q);}}

/* ============ PANGGUNG 7 — layar ponsel: Nusa Dua; urutan 4 langkah; lalu dapur (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,640,'NUSA DUA · APR 2026',26,C.gold,scr,{'font-family':DIGI});
  P7.map=G({},scr);P7.mapIn=G({transform:'translate(540,770) scale(.82)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  P7.pin=G({opacity:0},P7.mapIn);P7.pulse=[0,1].map(i=>CI(46,104,14,'none',P7.pin,{stroke:C.coral,'stroke-width':4}));CI(46,104,12,C.coral,P7.pin);
  // ilustrasi: mesin penggoreng + restoran
  P7.ill=G({},scr);R(350,1086,380,8,'#3B4C6B',4,P7.ill);
  P7.fry=G({opacity:0},P7.ill);R(370,990,130,96,C.metal,10,P7.fry);R(380,982,110,16,'#E8B04A',6,P7.fry);LN('M 400 982 L 400 950 L 470 950 L 470 982',C.ink,5,P7.fry);R(390,1030,90,10,'#7E8C8A',4,P7.fry);
  P7.fryF=G({opacity:0},P7.ill);FLAME(G({transform:'translate(435,968) scale(.7)'},P7.fryF));
  P7.resto=G({opacity:0},P7.ill);R(560,996,160,90,C.cream,8,P7.resto);PA('M 550 1000 L 570 960 L 710 960 L 730 1000 Z',C.coral,P7.resto);[0,1,2,3].forEach(i=>R(566+i*40,1000,20,12,C.white,0,P7.resto));R(580,1026,40,30,'#6F84A0',3,P7.resto);R(650,1030,40,56,C.wood2,3,P7.resto);
  P7.restoF=G({opacity:0},P7.ill);FLAME(G({transform:'translate(690,950) scale(.6)'},P7.restoF));FLAME(G({transform:'translate(600,955) scale(.45)'},P7.restoF));
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.blue,C.gold,C.mint,C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+86};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;PA(`M ${x} ${y-56} C ${x+40} ${y-6} ${x+44} ${y+40} ${x} ${y+44} C ${x-44} ${y+40} ${x-40} ${y-6} ${x} ${y-56} Z`,C.blue,c.g);CI(x,y,66,'none',c.g,{stroke:C.coral,'stroke-width':10});LN(`M ${x-46} ${y-46} L ${x+46} ${y+46}`,C.coral,10,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;CI(x,y+6,50,C.white,c.g,{stroke:'#9AA6A8','stroke-width':6});R(x-8,y-40,16,36,C.coral,5,c.g);LN(`M ${x+58} ${y-34} C ${x+80} ${y-6} ${x+80} ${y+24} ${x+58} ${y+50}`,C.teal,8,c.g);PA(`M ${x+48} ${y+58} L ${x+72} ${y+60} L ${x+64} ${y+36} Z`,C.teal,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy+30;PA(`M ${x-70} ${y} C ${x-62} ${y+34} ${x+62} ${y+34} ${x+70} ${y} Z`,'#2C2A2E',c.g);R(x-130,y-6,64,12,'#2C2A2E',6,c.g);PA(`M ${x-74} ${y-2} C ${x-68} ${y-48} ${x+68} ${y-48} ${x+74} ${y-2} Z`,C.metal,c.g,{stroke:'#7E8C8A','stroke-width':4});R(x-12,y-56,24,14,C.ink,6,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy+44;PA(`M ${x-54} ${y} C ${x-48} ${y+26} ${x+48} ${y+26} ${x+54} ${y} Z`,'#2C2A2E',c.g);PA(`M ${x-58} ${y-2} C ${x-52} ${y-38} ${x+52} ${y-38} ${x+58} ${y-2} Z`,C.metal,c.g);
    CI(x,y-82,36,C.white,c.g,{stroke:C.teal,'stroke-width':6});LN(`M ${x} ${y-82} L ${x} ${y-104} M ${x} ${y-82} L ${x+16} ${y-82}`,C.ink,5,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('dapur-akhir');{const p=P7k.g;Object.assign(P7k,kitchenF(p,{lit:true}));P7k.b=character(p,400,1660,1.4,{who:'bapak'});cook(P7k,P7k.b);P7k.st=steamW(p);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.32,14.52,20.85,29.58,36.48,44.74,57.86];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const steamOn=(arr,at)=>arr.forEach((s,i)=>drift(s,at+i*.4,{y:-120,dur:1.8,peak:.7}));
const blueOn=(o,at)=>tl.fromTo(o.blue,{scaleY:1},{scaleY:.8,svgOrigin:`${WX} 1244`,duration:.25,yoyo:true,repeat:-1,ease:'sine.inOut',immediateRender:false},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1160,1.3);
idle(P1.b,0);face(P1.b,'senang',0);sway(P1.curt,0,2,1.6);blueOn(P1,0);steamOn(P1.st,0);stir(P1.b,0,2.4);
// "tiba-tiba minyak di wajan menyala"
fireUp(P1,A(0,2.3),1,.4);fireBurn(P1,A(0,2.3));P1.st.forEach(s=>hide(s,A(0,2.3),.2));face(P1.b,'kaget',A(0,2.45));
cam(P1,A(0,2.2),660,1120,1.5,.6,'power2.out');rot(P1.b.Rarm,A(0,2.5),-20,.25);rot(P1.b.Rfore,A(0,2.5),0,.25);
// "Mau langsung disiram air?"
cam(P1,A(0,3.6),480,1100,1.35,.8,'power2.inOut');face(P1.b,'cemas',A(0,3.8));show(P1.gay,A(0,3.9),.15);rot(P1.b.Larm,A(0,3.9),150,.4);rot(P1.b.Lfore,A(0,3.9),-20,.4);
// "Jangan dulu."
pop(P1.stop,A(0,5.7),.36);face(P1.b,'kaget',A(0,5.75));rot(P1.b.Larm,A(0,5.85),0,.3);rot(P1.b.Lfore,A(0,5.85),0,.3);hide(P1.gay,A(0,5.9),.2);
tl.to(P1.stop,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},A(0,6.2));

/* ---- P2: air kena minyak → uap → minyak menyala terlontar ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,660,1060,1.55);fireBurn(P2,T[1]);blueOn(P2,T[1]);
tl.fromTo(P2.gayG,{x:-500,y:-100},{x:0,y:0,duration:.4,ease:'power2.out',immediateRender:false},A(1,.0));
// "Air yang kena minyak panas"
P2.drops.forEach((d,i)=>tl.fromTo(d,{x:590+i*14,y:1000,opacity:1},{x:WX-30+i*16,y:WY-6,duration:.38,ease:'power1.in',repeat:2,immediateRender:false},A(1,.4)+i*.09));
P2.drops.forEach(d=>tl.set(d,{opacity:0},A(1,1.75)));
// "langsung menguap"
P2.puffs.forEach((g,i)=>tl.fromTo(g,{opacity:0,scale:.3,svgOrigin:`${WX} ${WY}`},{keyframes:{opacity:[0,1,.6,0]},scale:1.3,y:-80,duration:1.4,ease:'sine.out',immediateRender:false},A(1,1.5)+i*.08));
hide(P2.gayG,A(1,2.0),.3);
// "melontarkan minyak yang terbakar"
cam(P2,A(1,2.3),WX,1000,1.15,.5,'power2.out');tl.set(P2.ball,{opacity:1},A(1,2.6));
tl.fromTo(P2.ballS,{scale:.1,svgOrigin:`${WX} ${WY}`},{scale:1,duration:.45,ease:'back.out(1.6)',immediateRender:false},A(1,2.6));flicker(P2.ballF,A(1,2.6));
P2.spray.forEach((c,i)=>{const a=-Math.PI*(.08+.84*i/11),r=330+(i%4)*60;tl.fromTo(c,{attr:{cx:WX,cy:WY-60},opacity:1},{attr:{cx:WX+Math.cos(a)*r,cy:WY-60+Math.sin(a)*r*.8+ (i%3)*60},opacity:0,duration:1.1,ease:'power2.out',immediateRender:false},A(1,2.7)+(i%3)*.05);});
shake(P2,A(1,2.7),16);
// "Apinya malah menyembur ke mana-mana"
P2.spray.forEach((c,i)=>{const a=-Math.PI*(.04+.92*((i*5)%12)/11),r=380;tl.fromTo(c,{attr:{cx:WX,cy:WY-60},opacity:1},{attr:{cx:WX+Math.cos(a)*r,cy:WY-60+Math.sin(a)*r*.7},opacity:0,duration:1,ease:'power2.out',immediateRender:false},A(1,4.9)+(i%4)*.06);});
tl.to(P2.ballS,{scale:1.2,svgOrigin:`${WX} ${WY}`,duration:.3,yoyo:true,repeat:1},A(1,4.9));shake(P2,A(1,5.0),12);
// tanda larangan di atas gayung
show(P2.gayG,A(1,5.7),.2);hide(P2.ball,A(1,5.7),.3);cam(P2,A(1,5.7),600,1040,1.35,.5,'power2.inOut');pop(P2.no,A(1,5.95),.3);

/* ---- P3: matikan kompor; jangan angkat wajan ---- */
cut(T[2],P2,P3);setCam(P3,690,1160,1.75);fireBurn(P3,T[2]);blueOn(P3,T[2]);
// "Kalau apinya masih di dalam wajan"
pop(P3.ring,A(2,.8),.35);hide(P3.ring,A(2,1.9),.25);
// "matikan kompornya dulu"
cam(P3,A(2,1.8),740,1230,2.1,.5,'power2.inOut');
tl.fromTo(P3.hand,{x:-700},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(2,2.0));
tl.to(P3.knob,{rotation:-90,svgOrigin:'760 1270',duration:.3,ease:'back.out(2)'},A(2,2.5));pop(P3.arc,A(2,2.5),.25);
hide(P3.blue,A(2,2.7),.2);tl.to(P3.hand,{x:-700,duration:.35,ease:'power2.in'},A(2,3.3));hide(P3.arc,A(2,3.3),.2);
// "Jangan coba mengangkat wajannya"
cam(P3,A(2,3.6),640,1130,1.5,.5,'power2.inOut');
tl.fromTo(P3.grab,{x:-700},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(2,3.9));
tl.to([P3.grab,P3.pan],{y:-40,duration:.3,ease:'power2.out'},A(2,4.45));tl.to([P3.grab,P3.pan],{keyframes:{x:[0,-8,8,-6,0]},duration:.6,ease:'none'},A(2,4.75));
pop(P3.no,A(2,4.75),.3);tl.to([P3.grab,P3.pan],{y:0,duration:.3,ease:'power2.in'},A(2,5.6));tl.to(P3.grab,{x:-700,duration:.35,ease:'power2.in'},A(2,5.95));

/* ---- P4: sarung tangan; geser tutup dari samping; api padam ---- */
cut(T[3],P3,P4);setCam(P4,640,1150,1.55);fireBurn(P4,T[3]);idle(P4.b,T[3]);face(P4.b,'datar',T[3]);
// "Lalu pakai sarung tangan masak"
tl.fromTo(P4.m,{x:-900},{x:-430,duration:.5,ease:'power2.out',immediateRender:false},A(3,.3));
tl.to(P4.m,{y:-16,duration:.2,yoyo:true,repeat:1,ease:'sine.inOut'},A(3,1.0));
// "geser tutup panci atau loyang dari samping sampai wajan tertutup rapat"
cam(P4,A(3,1.8),WX-40,1140,1.9,.6,'power2.inOut');
tl.to(P4.m,{x:0,duration:1.7,ease:'sine.inOut'},A(3,2.0));
tl.to(P4.fire.sc,{scale:.45,svgOrigin:'0 0',duration:1.0,ease:'power1.in'},A(3,3.0));
tl.to(P4.m,{y:38,duration:.35,ease:'power2.in'},A(3,4.2));tl.set(P4.fire.o,{opacity:0},A(3,4.5));tl.set(P4.lid,{opacity:1},A(3,4.55));tl.set(P4.mLid,{opacity:0},A(3,4.55));
tl.to(P4.m,{x:-900,duration:.5,ease:'power2.in'},A(3,5.0));
P4.smk.forEach((s,i)=>drift(s,A(3,4.6)+i*.3,{y:-100,dur:1.6,peak:.7}));
// "Api padam karena kehabisan udara"
P4.air.forEach((g,i)=>show(g,A(3,6.4)+i*.12,.2));pop(P4.noA,A(3,7.0),.3);
hide([...P4.air,P4.noA],A(3,7.9),.3);cam(P4,A(3,7.9),580,1130,1.3,.5,'power2.inOut');show(P4.bm,A(3,7.9),.1);face(P4.b,'senang',A(3,8.1));

/* ---- P5: biarkan tertutup sampai dingin; jangan diintip ---- */
cut(T[4],P4,P5);setCam(P5,640,1060,1.25);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);
P5.heat.forEach((h,i)=>tl.fromTo(h,{opacity:0,y:0},{keyframes:{opacity:[0,.9,0]},y:-50,duration:.9,repeat:2,ease:'none',immediateRender:false},A(4,.1)+i*.2));
// "sampai wajannya dingin" — jarum jam berputar
tl.to(P5.mn,{rotation:720,svgOrigin:'985 760',duration:2.4,ease:'power1.inOut'},A(4,.2));tl.to(P5.hr,{rotation:60,svgOrigin:'985 760',duration:2.4,ease:'power1.inOut'},A(4,.2));
cam(P5,A(4,.2),760,980,1.35,.8,'power2.inOut');cam(P5,A(4,2.0),640,1060,1.25,.6,'power2.inOut');face(P5.b,'senang',A(4,2.3));
// "Jangan diintip"
cam(P5,A(4,2.6),WX,1100,1.8,.5,'power2.inOut');tl.fromTo(P5.hand,{x:700},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(4,2.7));pop(P5.no2,A(4,3.0),.3);hide(P5.no2,A(4,3.9),.2);
// "karena udara baru bisa menyalakan api lagi"
tl.to([P5.hand,P5.lid],{y:-50,x:'+=30',duration:.35,ease:'power2.out'},A(4,4.1));
fireUp(P5,A(4,5.3),.8,.3);fireBurn(P5,A(4,5.3));shake(P5,A(4,5.35),8);pop(P5.no,A(4,5.5),.3);
tl.to([P5.hand,P5.lid],{y:0,x:'-=30',duration:.25,ease:'power2.in'},A(4,6.0));tl.set(P5.fire.o,{opacity:0},A(4,6.22));tl.to(P5.hand,{x:700,duration:.35,ease:'power2.in'},A(4,6.35));

/* ---- P6a: api menjalar; tinggalkan dapur ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,700,1080,1.15);fireBurn(P6,T[5]);idle(P6.b,T[5]);face(P6.b,'kaget',T[5]);
tl.set(P6.fire.sc,{scale:1.3,svgOrigin:'0 0'},T[5]);
// "Kalau api sudah menjalar keluar wajan"
P6.big.forEach((b,i)=>{tl.set(b.g,{opacity:1},A(5,.7)+i*.3);tl.fromTo(b.f,{scale:.1,svgOrigin:`${b.x} ${b.y+30}`},{scale:1,duration:.4,ease:'back.out(2)',immediateRender:false},A(5,.7)+i*.3);flicker(b.f,A(5,.7)+i*.3);});
P6.smoke.forEach((s,i)=>tl.to(s,{attr:{opacity:.75},duration:1.2},A(5,.9)+i*.15));
// "tinggalkan dapur, keluar rumah"
tl.to(P6.door,{scaleX:.1,svgOrigin:'1304 1358',duration:.4,ease:'power2.out'},A(5,2.1));
walk(P6.b,A(5,2.3),1.56,(1200-400)/1.4);cam(P6,A(5,2.3),960,1140,1.15,1.4,'sine.inOut');
/* ---- P6b: halaman — telepon damkar 113 / 112 ---- */
slide(A(5,3.5),P6,P6y,'x',96);setCam(P6y,500,1150,1.3);idle(P6y.b,A(5,3.8));face(P6y.b,'cemas',A(5,3.8));
P6y.smoke.forEach((s,i)=>drift(s,A(5,3.6)+i*.45,{y:-280,x:40,dur:2.2,peak:.8}));
rot(P6y.b.Rarm,A(5,4.4),-168,.35);rot(P6y.b.Rfore,A(5,4.4),-48,.35);show(P6y.ph,A(5,4.5),.15);
pop(P6y.bub.w,A(5,4.6),.4,'0% 100%');cam(P6y,A(5,4.6),580,1010,1.4,.8,'power2.inOut');
P6y.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:22},opacity:.9},{attr:{r:70},opacity:0,duration:.9,repeat:3,ease:'sine.out',immediateRender:false},A(5,5.0)+i*.45));
tl.fromTo(P6y.num,{scale:1},{scale:1.2,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1,immediateRender:false},A(5,5.5));
{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P6y.num.textContent=o.v>.5?'112':'113';}},A(5,6.75));}
tl.fromTo(P6y.num,{scale:.6},{scale:1,transformOrigin:'50% 50%',duration:.3,ease:'back.out(3)',immediateRender:false},A(5,6.78));face(P6y.b,'datar',A(5,7.2));

/* ---- P7: layar ponsel — Nusa Dua, urutan 4 langkah → dapur (loop ke P1) ---- */
cut(T[6],P6y,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "minyak yang terlalu panas di mesin penggoreng"
pop(P7.fry,A(6,1.3),.35,'50% 100%');tl.set(P7.fryF,{opacity:1},A(6,2.7));pop(P7.fryF,A(6,2.7),.3,'50% 100%');flicker(P7.fryF,A(6,3.0));
// "diduga memicu kebakaran sebuah restoran"
pop(P7.resto,A(6,4.4),.35,'50% 100%');tl.set(P7.restoF,{opacity:1},A(6,4.8));pop(P7.restoF,A(6,4.8),.3,'50% 100%');flicker(P7.restoF,A(6,5.1));
// "di Nusa Dua"
tl.fromTo(P7.pin,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},A(6,5.5));
P7.pulse.forEach((c,i)=>tl.fromTo(c,{attr:{r:14},opacity:.9},{attr:{r:60},opacity:0,duration:1,repeat:0,ease:'sine.out',immediateRender:false},A(6,5.8)+i*.4));
// "Ingat urutannya"
hide([P7.map,P7.ill],A(6,6.25),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'NUSA DUA · APR 2026';}},A(6,6.47));}
P7.slots.forEach((g,i)=>pop(g,A(6,6.6)+i*.09,.3));
[7.73,8.75,9.97,10.98].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke dapur (sama dengan awal P1)
slide(A(6,11.95),P7,P7k,'x',96);setCam(P7k,560,1160,1.3);idle(P7k.b,A(6,11.95));face(P7k.b,'senang',A(6,11.95));sway(P7k.curt,A(6,11.95),2,1.6);blueOn(P7k,A(6,11.95));steamOn(P7k.st,A(6,12.0));stir(P7k.b,A(6,12.1),1.2);
tl.to({},{duration:.01},DUR-.01);
