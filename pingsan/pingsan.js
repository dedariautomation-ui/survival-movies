/* ---------- perkakas episode: pingsan ---------- */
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


/* ================= EPISODE: PINGSAN ================= */
lgrad('skyHot','#F6C674','#FCEFD2');
const GROUND=1660,IBU={who:'ibu',shirt:C.coral,long:true,skin:C.skin2};
/* tidur telentang: root diputar 90° di sekitar kaki; dir -1 = kepala ke kiri */
function lie(ch,dir=-1){ch.dir=dir;ch.root.r=dir*90;ch.root.y=-66;ch.root.apply();ch.sd.setAttribute('cx',ch.x+dir*275*ch.scale);ch.sd.setAttribute('rx',320*ch.scale);}
function faint(ch){ch.eyes.sy=.06;ch.eyes.apply();ch.mouth.setAttribute('d',MOUTH.datar);}
function fall(ch,at,dir=-1,d=.55){ch.dir=dir;tl.to(ch.root,{r:dir*90,y:-66,duration:d,ease:'power2.in',onUpdate:ch.root.apply},at);
  tl.to(ch.sd,{attr:{cx:ch.x+dir*275*ch.scale,rx:320*ch.scale},duration:d,ease:'power2.in'},at);tl.to(ch.eyes,{sy:.06,duration:.1,onUpdate:ch.eyes.apply},at+d*.4);
  tl.to(ch.mouth,{attr:{d:MOUTH.datar},duration:.1},at+d*.4);}
const legsUp=(ch,at,d=.6)=>[ch.Lthigh,ch.Rthigh].forEach(j=>rot(j,at,ch.dir*28,d,'power2.out'));
const breath=(ch,at,n=4,d=.7)=>tl.to(ch.torso,{sx:1.07,duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.torso.apply},at);
const kneel=ch=>{sit(ch);};
/* latar luar: langit panas, matahari, paving */
function outside(p,{sunX=560,sunY=920,loket=true,tree=false}={}){const o={};R(-900,-900,3200,2700,'url(#skyHot)',0,p);
  [[-200,1180,260,'#F0D9A8'],[260,1120,200,'#EBCF98'],[1100,1150,240,'#F0D9A8']].forEach(([x,y,w,c])=>R(x,y,w,GROUND-y,c,0,p));
  o.sunG=G({},p);o.rays=J(G({},o.sunG),sunX,sunY);for(let k=0;k<12;k++){const a=k*Math.PI/6;LN(`M ${Math.cos(a)*84} ${Math.sin(a)*84} L ${Math.cos(a)*118} ${Math.sin(a)*118}`,'#F4A93A',10,o.rays.el);}
  CI(sunX,sunY,70,'#FFD55C',o.sunG);CI(sunX,sunY,54,'#FFE38A',o.sunG);
  R(-900,GROUND,3200,1000,'#D9C29A',0,p);R(-900,GROUND,3200,14,'#C4AC80',0,p);for(let i=0;i<26;i++)LN(`M ${-800+i*110} ${GROUND+40} l -40 160`,'#C9B28A',4,p);
  if(loket){R(900,1040,560,620,'#E4D0A8',0,p);R(880,1020,600,40,'#B4553A',8,p);[0,1,2,3,4].forEach(i=>R(890+i*120,1060,60,60,i%2?C.cream:C.coral,0,p,{opacity:.9}));
    R(960,1200,220,180,'#6F84A0',8,p,{stroke:C.cream,'stroke-width':10});R(950,1380,240,26,'#C9B68E',4,p);R(1000,1130,140,44,C.teal,8,p);TX(1070,1162,'LOKET',28,C.white,p,{'font-weight':800});}
  if(tree){o.tree=G({},p);R(392,1100,56,GROUND-1100,C.wood2,14,o.tree);[[420,980,190,'#5C9C6A'],[280,1060,130,'#6FAE78'],[560,1060,140,'#4C8458'],[420,880,130,'#6FAE78']].forEach(([x,y,r,c])=>CI(x,y,r,c,o.tree));
    o.shade=EL(440,GROUND+30,420,52,'#5D6B5A',p,{opacity:.28});}
  o.heat=[0,1,2].map(i=>LN(`M ${160+i*300} ${GROUND-20} c 20 -30 -20 -60 0 -90 c 20 -30 -20 -60 0 -90`,'#F4A93A',5,G({},p),{opacity:0}));
  return o;}
const heatOn=(sc,at)=>sc.heat.forEach((h,i)=>drift(h,at+i*.5,{y:-160,dur:2.2,peak:.7}));
function bottle(g,s=1){R(-14*s,-60*s,28*s,80*s,'#9FD3E8',8*s,g,{stroke:'#5AABB8','stroke-width':3*s});R(-8*s,-74*s,16*s,16*s,C.teal,3*s,g);R(-14*s,-36*s,28*s,22*s,C.white,0,g,{opacity:.7});}
function bread(g,s=1){R(-40*s,-26*s,80*s,52*s,'#E3A55C',20*s,g);R(-40*s,-26*s,80*s,20*s,'#C9853E',12*s,g);}
function ransel(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-70,-150,140,150,'#3A6EA5',26,g);R(-50,-70,100,58,'#2E5A88',14,g);R(-56,-160,112,30,'#2E5A88',14,g);return g;}
function ambIcon(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-90,-50,130,90,C.white,10,g);R(40,-20,50,60,C.white,10,g);R(52,-10,28,22,'#7FB8D6',4,g);
  R(-38,-30,16,50,C.coral,2,g);R(-55,-13,50,16,C.coral,2,g);CI(-55,44,16,C.ink,g);CI(60,44,16,C.ink,g);const lamp=R(-30,-66,30,16,'#E04848',6,g);return {g,lamp};}
function clockIcon(p,x,y,r=60){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,r+10,C.ink,g);CI(0,0,r,C.white,g);R(-10,-r-30,20,22,C.ink,4,g);
  const sweep=PA(`M 0 0 L 0 ${-r} A ${r} ${r} 0 0 1 0 ${-r} Z`,C.gold,g,{opacity:.85});const hand=J(G({},g));LN(`M 0 6 L 0 ${-r+10}`,C.coral,8,hand.el);CI(0,0,8,C.ink,g);return {g,hand,sweep,r};}
function sweepClock(ck,at,dur){const o={a:0},r=ck.r;tl.to(o,{a:359.9,duration:dur,ease:'none',onUpdate(){ck.hand.r=o.a;ck.hand.apply();const t=o.a*Math.PI/180,x=Math.sin(t)*r,y=-Math.cos(t)*r;ck.sweep.setAttribute('d',`M 0 0 L 0 ${-r} A ${r} ${r} 0 ${o.a>180?1:0} 1 ${x} ${y} Z`);}},at);}
function rings(p,x,y,n=3,col=C.gold){return [0,1,2].slice(0,n).map(i=>LN(`M ${x+i*26} ${y-30-i*14} C ${x+20+i*30} ${y-10} ${x+20+i*30} ${y+10} ${x+i*26} ${y+30+i*14}`,col,7,G({opacity:0},p)).parentNode);}
const flashSeq=(arr,at,d=.6,rep=1)=>arr.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:d,repeat:rep,ease:'none',immediateRender:false},at+i*.12));
function swirl(p,x,y,s=1){return LN(`M ${x-90*s} ${y} C ${x-40*s} ${y-30*s} ${x+10*s} ${y+20*s} ${x+50*s} ${y-6*s} C ${x+80*s} ${y-24*s} ${x+70*s} ${y-60*s} ${x+40*s} ${y-50*s}`,'#FFFFFF',8*s,G({opacity:0},p),{opacity:.9}).parentNode;}
function chev(p,x,y,up=true,col=C.mint){const g=G({opacity:0},p);LN(up?`M ${x-24} ${y+12} L ${x} ${y-12} L ${x+24} ${y+12}`:`M ${x-24} ${y-12} L ${x} ${y+12} L ${x+24} ${y-12}`,col,9,g);return g;}
function heartIcon(p,x,y,s=1){const g=G({transform:`translate(${x},${y})`},p),i=G({opacity:0},g);PA(`M 0 ${30*s} C ${-60*s} ${-10*s} ${-40*s} ${-60*s} 0 ${-30*s} C ${40*s} ${-60*s} ${60*s} ${-10*s} 0 ${30*s} Z`,C.coral,i,{stroke:C.white,'stroke-width':5});return i;}

/* ============ PANGGUNG 1 — antre di bawah terik; ibu di depan pingsan; siram air? jangan dulu ============ */
const P1=scene('antrean');{const p=P1.g;Object.assign(P1,outside(p));
  P1.b=character(p,300,GROUND,1.3,{who:'bapak'});P1.bot=G({opacity:0},P1.b.Lhand.el);P1.botR=J(G({},P1.bot),0,10);bottle(P1.botR.el,1);
  P1.ibu=character(p,820,GROUND,1.15,IBU);
  P1.stop=G({opacity:0},G({transform:'translate(560,1170)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));
  P1.drops=[0,1,2].map(i=>CI(260+i*20,1500,7,'#7FC6DD',p,{opacity:0}));}

/* ============ PANGGUNG 2 — tepuk bahu, panggil keras; lihat dada & perut: masih bernapas ============ */
const P2=scene('cek');{const p=P2.g;Object.assign(P2,outside(p,{loket:false,sunX:860,sunY:900}));
  P2.b=character(p,600,GROUND,1.25,{who:'bapak-p2'});kneel(P2.b);
  P2.ibu=character(p,900,GROUND,1.1,{...IBU,who:'ibu-p2'});lie(P2.ibu,-1);faint(P2.ibu);
  P2.ring=rings(p,700,1150,3,C.gold);P2.tap=[0,1].map(i=>LN(`M ${490+i*60} 1470 l ${i?16:-16} -30`,C.coral,7,G({opacity:0},p)).parentNode);
  P2.up=[chev(p,560,1440,true),chev(p,560,1400,true)];P2.ok=okSign(p,760,1300,64);}

/* ============ PANGGUNG 3 — napas normal: telentang di tempat teduh, kaki diangkat, ganjal tas ============ */
const P3=scene('teduh');{const p=P3.g;Object.assign(P3,outside(p,{loket:false,tree:true,sunX:860,sunY:930}));
  P3.b=character(p,790,GROUND,1.2,{who:'bapak-p3'});kneel(P3.b);
  P3.bagG=G({opacity:0},p);P3.bag=G({},P3.bagG);ransel(P3.bag,780,GROUND,.95);
  P3.ibu=character(p,860,GROUND,1.1,{...IBU,who:'ibu-p3'});lie(P3.ibu,-1);faint(P3.ibu);
  P3.ok=okSign(p,300,1250,60);P3.up=[chev(p,860,1330,true,C.white),chev(p,860,1290,true,C.white)];}

/* ============ PANGGUNG 4 — orang-orang mundur, udara segar; belum sadar: jangan beri makan/minum ============ */
const P4=scene('kerumunan');{const p=P4.g;Object.assign(P4,outside(p,{loket:false,sunX:880,sunY:860}));
  P4.w=[[380,'#6F84A0',{}],[600,'#9C6B9E',{long:true,skin:C.skin2}],[820,'#5FA37A',{}]].map(([x,c,o],i)=>character(p,x,GROUND,1.2,{who:'warga'+i,shirt:c,...o}));
  P4.ibu=character(p,880,GROUND,1.1,{...IBU,who:'ibu-p4'});lie(P4.ibu,-1);faint(P4.ibu);
  P4.b=character(p,200,GROUND,1.25,{who:'bapak-p4'});
  P4.air=[[420,1240,1],[620,1190,.8],[300,1330,.9]].map(([x,y,s])=>swirl(p,x,y,s));
  P4.food=G({opacity:0},p);bottle(G({transform:'translate(340,1330)'},P4.food),1.6);bread(G({transform:'translate(500,1330)'},P4.food),1.3);P4.no=noSign(p,420,1320,150);}

/* ============ PANGGUNG 5 — cepat sadar; bantu duduk pelan; sudah sadar: minuman manis ============ */
const P5=scene('sadar');{const p=P5.g;Object.assign(P5,outside(p,{loket:false,tree:true,sunX:900,sunY:900}));
  P5.b=character(p,430,GROUND,1.25,{who:'bapak-p5'});kneel(P5.b);
  P5.ibu=character(p,880,GROUND,1.1,{...IBU,who:'ibu-p5'});lie(P5.ibu,-1);faint(P5.ibu);
  P5.cup=G({opacity:0},G({transform:'translate(700,1460) scale(1.3)'},p));R(-22,-10,44,64,'#FFFFFF',8,P5.cup,{opacity:.85,stroke:'#C9D4D8','stroke-width':3});R(-18,6,36,44,'#D98A3A',6,P5.cup);LN('M 8 -30 L 4 20',C.coral,5,P5.cup);
  P5.sp=[[560,1150,.7],[620,1210,.5]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});
  P5.ok=okSign(p,820,1180,58);}

/* ============ PANGGUNG 6 — tidak bernapas / 1 menit belum sadar: ambulans; bernapas: posisi pemulihan ============ */
const P6=scene('darurat');{const p=P6.g;Object.assign(P6,outside(p,{loket:false,sunX:900,sunY:880}));
  P6.b=character(p,640,GROUND,1.25,{who:'bapak-tel'});kneel(P6.b);P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.ibu=character(p,900,GROUND,1.1,{...IBU,who:'ibu-p6'});lie(P6.ibu,-1);faint(P6.ibu);
  P6.ck=clockIcon(p,330,1090,80);
  P6.bub=bubble(p,400,980,150,'#16243A');P6.amb=ambIcon(P6.bub.inn,400,990,1.05);P6.bRings=[0,1].map(i=>CI(400,990,60,'none',P6.bub.inn,{stroke:'#5FE07A','stroke-width':4,opacity:0}));
  P6.arr=G({opacity:0},p);LN('M 300 1400 C 360 1320 480 1320 540 1390',C.gold,10,P6.arr);PA('M 560 1412 L 518 1404 L 548 1372 Z',C.gold,P6.arr);}
const P6b=scene('pijat');{const p=P6b.g;Object.assign(P6b,outside(p,{loket:false,sunX:900,sunY:880}));
  P6b.b=character(p,560,GROUND,1.25,{who:'bapak-cpr'});kneel(P6b.b);
  P6b.ibu=character(p,900,GROUND,1.1,{...IBU,who:'ibu-p6b'});lie(P6b.ibu,-1);faint(P6b.ibu);
  P6b.heart=heartIcon(p,780,1200,1.3);}

/* ============ PANGGUNG 7 — layar ponsel: kapan ke faskes; empat urutan; lalu antrean (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'CEK KE FASKES',26,C.gold,scr,{'font-family':DIGI});
  P7.intro=G({},scr);
  P7.headIc=G({opacity:0},P7.intro);{const g=G({transform:'translate(430,800)'},P7.headIc);CI(0,0,70,C.skin2,g);PA('M -70 -10 C -76 -80 76 -80 70 -10 C 40 -50 -40 -50 -70 -10 Z',C.ink,g);EL(30,-58,22,16,'#E07A6A',g);SPARK(G({transform:'translate(70,-80)'},g),.5);}
  P7.rep=G({opacity:0},P7.intro);{const g=G({transform:'translate(650,800)'},P7.rep);LN('M -40 -10 C -40 -50 40 -50 40 -10',C.mint,10,g);PA('M 52 -14 L 28 -14 L 40 8 Z',C.mint,g);LN('M 40 20 C 40 60 -40 60 -40 20',C.mint,10,g);PA('M -52 24 L -28 24 L -40 2 Z',C.mint,g);}
  P7.clinic=G({opacity:0},P7.intro);{const g=G({transform:'translate(540,1020)'},P7.clinic);R(-130,-60,260,140,C.cream,10,g);PA('M -150 -56 L 0 -120 L 150 -56 Z',C.teal,g);R(-30,10,60,70,'#7FB8D6',4,g);
    CI(0,-40,34,C.white,g,{stroke:'#3F9A6B','stroke-width':5});R(-8,-62,16,44,'#3F9A6B',2,g);R(-22,-48,44,16,'#3F9A6B',2,g);}
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.mint,C.gold,'#9FD3E8',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;PA(`M ${x-50} ${y+66} L ${x-56} ${y-20} C ${x-56} ${y-50} ${x-30} ${y-56} ${x} ${y-56} C ${x+30} ${y-56} ${x+56} ${y-50} ${x+56} ${y-20} L ${x+50} ${y+66} Z`,C.teal,c.g);
    LN(`M ${x-20} ${y+4} L ${x} ${y-20} L ${x+20} ${y+4}`,C.white,8,c.g);LN(`M ${x-20} ${y+26} L ${x} ${y+50} L ${x+20} ${y+26}`,C.white,8,c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x-84,y+50,168,8,'#C9B68E',3,c.g);R(x-80,y+20,90,30,C.coral,14,c.g);CI(x-84,y+28,20,C.skin2,c.g);LN(`M ${x+8} ${y+34} L ${x+64} ${y-12}`,'#3A4A5E',16,c.g);R(x+36,y+6,46,44,'#3A6EA5',8,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;[[-30,1],[0,.85],[30,.7]].forEach(([dy,s])=>LN(`M ${x-70*s} ${y+dy} C ${x-30*s} ${y+dy-24} ${x+10*s} ${y+dy+16} ${x+50*s} ${y+dy-4} C ${x+76*s} ${y+dy-18} ${x+66*s} ${y+dy-44} ${x+40*s} ${y+dy-36}`,'#5AABB8',9,c.g));}
  {const c=P7.cards[3],x=c.cx,y=c.cy;ambIcon(c.g,x-6,y+16,.72);CI(x+54,y-44,26,C.white,c.g,{stroke:C.ink,'stroke-width':5});LN(`M ${x+54} ${y-44} L ${x+54} ${y-62} M ${x+54} ${y-44} L ${x+66} ${y-38}`,C.ink,4,c.g);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('antrean-akhir');{const p=P7k.g;Object.assign(P7k,outside(p));P7k.b=character(p,300,GROUND,1.3,{who:'bapak'});P7k.ibu=character(p,820,GROUND,1.15,IBU);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,8.20,15.36,23.48,30.52,38.27,50.98,63.81];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const sunOn=(sc,at)=>spin(sc.rays,at,14);
const blinkIbu=(ch,at,n)=>{for(let k=0;k<n;k++)blink(ch,at+k*2.9);};

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1260,1.2);sunOn(P1,0);heatOn(P1,0);
idle(P1.b,0);face(P1.b,'datar',0);sway(P1.ibu.head,0,-3,1.8);blinkIbu(P1.ibu,.8,1);
// "di bawah terik matahari"
tl.to(P1.sunG,{scale:1.15,svgOrigin:'560 920',duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},A(0,.9));
// ibu lemas: tangan ke kepala
face(P1.ibu,'cemas',A(0,1.2));rot(P1.ibu.Larm,A(0,1.4),150,.4);rot(P1.ibu.Lfore,A(0,1.4),30,.4);
// "tiba-tiba pingsan"
rot(P1.ibu.Larm,A(0,2.3),0,.3);rot(P1.ibu.Lfore,A(0,2.3),0,.3);jiggle(P1.ibu.torso,A(0,2.25),.5,6,{period:.2});
fall(P1.ibu,A(0,2.75),-1,.55);shake(P1,A(0,3.3),10);face(P1.b,'kaget',A(0,2.9));
cam(P1,A(0,2.6),500,1300,.95,.8,'power2.inOut');
// "Langsung siram air ke wajahnya?"
cam(P1,A(0,4.4),380,1420,1.25,.7,'power2.inOut');face(P1.b,'cemas',A(0,4.5));pop(P1.bot,A(0,4.5),.3);rot(P1.botR,A(0,5.2),-110,.5);
P1.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cy:1480},opacity:1},{attr:{cy:1560},opacity:0,duration:.4,repeat:1,ease:'power1.in',immediateRender:false},A(0,5.6)+i*.12));
// "Jangan dulu."
pop(P1.stop,A(0,6.58),.36);face(P1.b,'kaget',A(0,6.6));rot(P1.botR,A(0,6.7),0,.3);hide(P1.bot,A(0,7.0),.25);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,560,1400,1.25);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);sunOn(P2,T[1]);
// "Tepuk pelan bahunya"
rot(P2.b.Larm,A(1,.3),12,.3);rot(P2.b.Lfore,A(1,.3),-6,.3);
tl.to(P2.b.Lfore,{keyframes:[{r:-16,duration:.14},{r:-4,duration:.14},{r:-16,duration:.14},{r:-4,duration:.14}],onUpdate:P2.b.Lfore.apply},A(1,.7));flashSeq(P2.tap,A(1,.75),.28,1);
// "panggil dengan suara keras"
face(P2.b,'kaget',A(1,1.6));flashSeq(P2.ring,A(1,1.6),.5,1);
// "Lalu lihat dada dan perutnya"
rot(P2.b.Larm,A(1,3.2),0,.3);rot(P2.b.Lfore,A(1,3.2),0,.3);face(P2.b,'datar',A(1,3.3));
cam(P2,A(1,3.3),600,1460,1.75,.7,'power2.inOut');breath(P2.ibu,A(1,3.6),3,.75);
P2.up.forEach((c,i)=>tl.fromTo(c,{opacity:0,y:20},{opacity:1,y:-20,duration:.75,repeat:3,ease:'sine.out',immediateRender:false},A(1,3.7)+i*.25));
// "pastikan dia masih bernapas"
hide(P2.up,A(1,5.0),.2);pop(P2.ok,A(1,5.3),.32);face(P2.b,'senang',A(1,5.4));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,560,1300,1.1);idle(P3.b,T[2]);face(P3.b,'datar',T[2]);sunOn(P3,T[2]);breath(P3.ibu,T[2],6,.8);
// "baringkan telentang di tempat teduh"
tl.fromTo(P3.shade,{attr:{opacity:.1}},{attr:{opacity:.36},duration:.6,immediateRender:false},A(2,1.7));pop(P3.ok,A(2,2.3),.3);
// "Angkat kedua kakinya lebih tinggi"
hide(P3.ok,A(2,3.6),.2);cam(P3,A(2,3.7),700,1400,1.35,.6,'power2.inOut');legsUp(P3.ibu,A(2,3.9),.7);rot(P3.b.Larm,A(2,3.9),-20,.5);face(P3.b,'senang',A(2,4.0));
P3.up.forEach((c,i)=>tl.fromTo(c,{opacity:0,y:20},{opacity:1,y:-20,duration:.6,repeat:1,ease:'sine.out',immediateRender:false},A(2,4.0)+i*.2));
// "ganjal dengan tas atau bantal"
tl.set(P3.bagG,{opacity:1},A(2,5.8));tl.fromTo(P3.bag,{x:300,opacity:0},{x:0,opacity:1,duration:.45,ease:'back.out(1.6)',immediateRender:false},A(2,5.8));rot(P3.b.Larm,A(2,6.0),0,.4);

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,540,1260,.95);sunOn(P4,T[3]);P4.w.forEach(c=>{idle(c,T[3]);face(c,'cemas',T[3]);});idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);
// "Minta orang-orang mundur"
rot(P4.b.Larm,A(3,.3),110,.35);rot(P4.b.Rarm,A(3,.3),-60,.35);face(P4.b,'kaget',A(3,.4));
walk(P4.w[0],A(3,.9),1.6,-260/1.2);walk(P4.w[1],A(3,1.0),1.6,-200/1.2);walk(P4.w[2],A(3,1.1),1.6,240/1.2);
// "supaya dia dapat udara segar"
rot(P4.b.Larm,A(3,2.0),0,.3);rot(P4.b.Rarm,A(3,2.0),0,.3);face(P4.b,'senang',A(3,2.2));
P4.air.forEach((s,i)=>tl.fromTo(s,{opacity:0,x:-60},{keyframes:{opacity:[0,1,1,0]},x:80,duration:1.6,repeat:1,ease:'none',immediateRender:false},A(3,1.9)+i*.3));
// "Selama belum sadar"
cam(P4,A(3,3.3),470,1440,1.35,.6,'power2.inOut');
// "jangan beri makan atau minum"
pop(P4.food,A(3,4.85),.32);pop(P4.no,A(3,5.3),.3);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,560,1420,1.25);idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);sunOn(P5,T[4]);breath(P5.ibu,T[4],2,.6);
// "Biasanya dia cepat sadar lagi"
face(P5.ibu,'datar',A(4,.6));blink(P5.ibu,A(4,1.2));face(P5.b,'senang',A(4,.9));
// "Bantu duduk pelan-pelan"
rot(P5.b.Rarm,A(4,2.2),-40,.4);rot(P5.ibu.torso,A(4,2.4),90,1.4,'sine.inOut');rot(P5.ibu.head,A(4,2.4),-8,1.4);rot(P5.b.Rarm,A(4,3.2),-20,.6);
// "Sesudah benar-benar sadar"
face(P5.ibu,'senang',A(4,4.1));blink(P5.ibu,A(4,4.6));
// "boleh diberi minuman manis"
rot(P5.b.Rarm,A(4,5.6),-70,.35);rot(P5.b.Rfore,A(4,5.6),-30,.35);pop(P5.cup,A(4,5.8),.3);P5.sp.forEach((s,i)=>pop(s,A(4,6.1)+i*.15,.3));pop(P5.ok,A(4,6.7),.3);

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,520,1300,1.1);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);sunOn(P6,T[5]);
// "Kalau dia tidak bernapas, atau satu menit belum sadar"
pop(P6.ck.g,A(5,1.6),.3);sweepClock(P6.ck,A(5,1.8),1.6);
// "segera panggil ambulans"
hide(P6.ck.g,A(5,3.4),.2);rot(P6.b.Rarm,A(5,3.4),-160,.35);rot(P6.b.Rfore,A(5,3.4),-50,.35);show(P6.ph,A(5,3.5),.15);face(P6.b,'kaget',A(5,3.5));
pop(P6.bub.w,A(5,3.7),.4,'100% 100%');tl.to(P6.amb.lamp,{attr:{fill:'#4A7BE0'},duration:.01,yoyo:true,repeat:9,repeatDelay:.15},A(5,4.0));
P6.bRings.forEach((r,i)=>tl.fromTo(r,{attr:{r:60},opacity:.9},{attr:{r:140},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,4.0)+i*.45));
// "Selama masih bernapas, miringkan tubuhnya ke posisi pemulihan"
hide([P6.bub.w,P6.ph],A(5,5.3),.25);rot(P6.b.Rarm,A(5,5.4),0,.35);rot(P6.b.Rfore,A(5,5.4),0,.35);face(P6.b,'datar',A(5,5.4));breath(P6.ibu,A(5,5.4),4,.7);
cam(P6,A(5,5.5),560,1420,1.3,.6,'power2.inOut');pop(P6.arr,A(5,6.85),.3);
rot(P6.ibu.Lthigh,A(5,7.2),-75,.6);rot(P6.ibu.Lshin,A(5,7.2),100,.6);rot(P6.ibu.head,A(5,7.2),-18,.6);rot(P6.ibu.Larm,A(5,7.3),-40,.6);
// "Kalau napasnya berhenti, mulai pijat jantung"
slide(A(5,9.3),P6,P6b,'x',96);setCam(P6b,560,1400,1.25);face(P6b.b,'cemas',A(5,9.3));
rot(P6b.b.Larm,A(5,10.8),-16,.3);rot(P6b.b.Rarm,A(5,10.8),16,.3);
tl.to(P6b.b.root,{y:66,duration:.27,yoyo:true,repeat:5,ease:'sine.inOut',onUpdate:P6b.b.root.apply},A(5,11.1));
tl.to(P6b.ibu.torso,{sx:.93,duration:.27,yoyo:true,repeat:5,ease:'sine.inOut',onUpdate:P6b.ibu.torso.apply},A(5,11.1));
pop(P6b.heart,A(5,11.1),.3);tl.to(P6b.heart,{scale:1.15,svgOrigin:'0 0',duration:.27,yoyo:true,repeat:3},A(5,11.45));

/* ---- P7 ---- */
cut(T[6],P6b,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "Kalau kepalanya terbentur atau pingsannya berulang"
pop(P7.headIc,A(6,.4),.35);pop(P7.rep,A(6,1.9),.35);
tl.to(P7.rep,{rotation:360,svgOrigin:'650 800',duration:.8,ease:'power2.inOut'},A(6,2.2));
// "periksakan ke tenaga kesehatan"
pop(P7.clinic,A(6,3.0),.38);
// "Ingat urutannya"
hide(P7.intro,A(6,4.9),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'CEK KE FASKES';}},A(6,5.1));}
P7.slots.forEach((g,i)=>pop(g,A(6,5.2)+i*.09,.3));
[6.30,7.24,8.24,9.39].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke antrean (sama dengan awal P1)
slide(A(6,11.75),P7,P7k,'x',96);setCam(P7k,560,1260,1.2);idle(P7k.b,A(6,11.75));face(P7k.b,'datar',A(6,11.75));sunOn(P7k,A(6,11.75));
tl.to({},{duration:.01},DUR-.01);
