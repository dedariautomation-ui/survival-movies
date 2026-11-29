/* ---------- perkakas episode: heatstroke ---------- */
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


/* ================= EPISODE: HEATSTROKE ================= */
lgrad('skyHot','#F6C674','#FCEFD2');
const GROUND=1660,IBU={who:'ibu',shirt:C.coral,long:true,skin:C.skin2};
function lie(ch,dir=-1){ch.dir=dir;ch.root.r=dir*90;ch.root.y=-66;ch.root.apply();ch.sd.setAttribute('cx',ch.x+dir*275*ch.scale);ch.sd.setAttribute('rx',320*ch.scale);}
function faint(ch){ch.eyes.sy=.06;ch.eyes.apply();ch.mouth.setAttribute('d',MOUTH.datar);}
function fall(ch,at,dir=-1,d=.55){ch.dir=dir;tl.to(ch.root,{r:dir*90,y:-66,duration:d,ease:'power2.in',onUpdate:ch.root.apply},at);
  tl.to(ch.sd,{attr:{cx:ch.x+dir*275*ch.scale,rx:320*ch.scale},duration:d,ease:'power2.in'},at);tl.to(ch.eyes,{sy:.06,duration:.1,onUpdate:ch.eyes.apply},at+d*.4);
  tl.to(ch.mouth,{attr:{d:MOUTH.datar},duration:.1},at+d*.4);}
const breath=(ch,at,n=4,d=.7)=>tl.to(ch.torso,{sx:1.07,duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.torso.apply},at);
/* latar luar: langit panas, matahari, paving, rumah; pohon peneduh opsional */
function outside(p,{sunX=560,sunY=920,house=true,tree=false}={}){const o={};R(-900,-900,3200,2700,'url(#skyHot)',0,p);
  [[-200,1180,260,'#F0D9A8'],[260,1120,200,'#EBCF98'],[1100,1150,240,'#F0D9A8']].forEach(([x,y,w,c])=>R(x,y,w,GROUND-y,c,0,p));
  o.sunG=G({},p);o.rays=J(G({},o.sunG),sunX,sunY);for(let k=0;k<12;k++){const a=k*Math.PI/6;LN(`M ${Math.cos(a)*84} ${Math.sin(a)*84} L ${Math.cos(a)*118} ${Math.sin(a)*118}`,'#F4A93A',10,o.rays.el);}
  CI(sunX,sunY,70,'#FFD55C',o.sunG);CI(sunX,sunY,54,'#FFE38A',o.sunG);
  if(house){R(960,1100,620,560,'#E9D6B0',0,p);PA('M 930 1110 L 1270 900 L 1610 1110 Z','#B4553A',p);R(1020,1220,150,140,'#7FB8D6',6,p,{stroke:C.cream,'stroke-width':10});R(1200,1300,120,360,C.wood,6,p);
    R(-900,1500,3200,16,'#B7A27A',0,p);for(let i=0;i<30;i++)R(-880+i*110,1440,22,220,'#CDB78E',4,p);}
  R(-900,GROUND,3200,1000,'#D9C29A',0,p);R(-900,GROUND,3200,14,'#C4AC80',0,p);for(let i=0;i<26;i++)LN(`M ${-800+i*110} ${GROUND+40} l -40 160`,'#C9B28A',4,p);
  if(tree){o.tree=G({},p);R(392,1100,56,GROUND-1100,C.wood2,14,o.tree);[[420,980,190,'#5C9C6A'],[280,1060,130,'#6FAE78'],[560,1060,140,'#4C8458'],[420,880,130,'#6FAE78']].forEach(([x,y,r,c])=>CI(x,y,r,c,o.tree));
    o.shade=EL(460,GROUND+30,440,52,'#5D6B5A',p,{opacity:.3});}
  o.heat=[0,1,2].map(i=>LN(`M ${160+i*300} ${GROUND-20} c 20 -30 -20 -60 0 -90 c 20 -30 -20 -60 0 -90`,'#F4A93A',5,G({},p),{opacity:0}));
  return o;}
const heatOn=(sc,at)=>sc.heat.forEach((h,i)=>drift(h,at+i*.5,{y:-160,dur:2.2,peak:.7}));
const sunOn=(sc,at)=>spin(sc.rays,at,14);
function bottle(g,s=1){R(-14*s,-60*s,28*s,80*s,'#9FD3E8',8*s,g,{stroke:'#5AABB8','stroke-width':3*s});R(-8*s,-74*s,16*s,16*s,C.teal,3*s,g);R(-14*s,-36*s,28*s,22*s,C.white,0,g,{opacity:.7});}
function broom(g){LN('M 0 -70 L 14 150',C.wood,10,g);PA('M -20 140 L 46 140 L 64 220 L -34 220 Z','#D9B45A',g,{stroke:'#B08A3A','stroke-width':4});}
function ambIcon(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-90,-50,130,90,C.white,10,g);R(40,-20,50,60,C.white,10,g);R(52,-10,28,22,'#7FB8D6',4,g);
  R(-38,-30,16,50,C.coral,2,g);R(-55,-13,50,16,C.coral,2,g);CI(-55,44,16,C.ink,g);CI(60,44,16,C.ink,g);const lamp=R(-30,-66,30,16,'#E04848',6,g);return {g,lamp};}
function clockIcon(p,x,y,r=60){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,r+10,C.ink,g);CI(0,0,r,C.white,g);R(-10,-r-30,20,22,C.ink,4,g);
  const sweep=PA(`M 0 0 L 0 ${-r} A ${r} ${r} 0 0 1 0 ${-r} Z`,C.gold,g,{opacity:.85});const hand=J(G({},g));LN(`M 0 6 L 0 ${-r+10}`,C.coral,8,hand.el);CI(0,0,8,C.ink,g);return {g,hand,sweep,r};}
function sweepClock(ck,at,dur,to=359.9){const o={a:0},r=ck.r;tl.to(o,{a:to,duration:dur,ease:'none',onUpdate(){ck.hand.r=o.a;ck.hand.apply();const t=o.a*Math.PI/180,x=Math.sin(t)*r,y=-Math.cos(t)*r;ck.sweep.setAttribute('d',`M 0 0 L 0 ${-r} A ${r} ${r} 0 ${o.a>180?1:0} 1 ${x} ${y} Z`);}},at);}
function swirl(p,x,y,s=1,col='#FFFFFF'){return LN(`M ${x-90*s} ${y} C ${x-40*s} ${y-30*s} ${x+10*s} ${y+20*s} ${x+50*s} ${y-6*s} C ${x+80*s} ${y-24*s} ${x+70*s} ${y-60*s} ${x+40*s} ${y-50*s}`,col,8*s,G({opacity:0},p),{opacity:.9}).parentNode;}
const DROP=(g,x,y,s=1,col='#7FC6DD')=>PA(`M ${x} ${y-22*s} C ${x+14*s} ${y-4*s} ${x+14*s} ${y+12*s} ${x} ${y+14*s} C ${x-14*s} ${y+12*s} ${x-14*s} ${y-4*s} ${x} ${y-22*s} Z`,col,g,{stroke:'#4E9AB0','stroke-width':2*s});
/* keringat menetes dari kepala (titik dunia) */
function sweat(p,pts){return pts.map(([x,y])=>{const g=G({opacity:0},p);DROP(g,x,y,1.1);return g;});}
const sweatOn=(arr,at,n=3)=>arr.forEach((d,i)=>tl.fromTo(d,{y:0,opacity:1},{y:90,opacity:0,duration:.7,repeat:n,ease:'power1.in',immediateRender:false},at+i*.22));
/* termometer: titik dasar bola; level 0..1 */
function thermo(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));R(-26,-230,52,250,C.white,26,g,{stroke:C.ink,'stroke-width':6});CI(0,30,44,C.white,g,{stroke:C.ink,'stroke-width':6});
  for(let k=0;k<5;k++)LN(`M 14 ${-190+k*40} L 26 ${-190+k*40}`,C.ink,4,g);const col=R(-12,-60,24,90,C.coral,12,g);CI(0,30,32,C.coral,g);
  return {g,col,set(at,lv,d=.8){tl.to(col,{attr:{y:-200*lv+10,height:200*lv+20},duration:d,ease:'power2.inOut'},at);}};}
/* jaket di badan: badan + lengan baju, disisipkan di bawah lengan depan & kepala */
function jacket(ch,col='#D9A441'){const t=ch.torso.el,parts=[];
  const body=N('g',{});PA('M -54 -150 C -70 -142 -76 -112 -72 -76 L -64 14 C -30 28 34 28 66 14 L 73 -76 C 77 -112 66 -142 51 -150 Z',col,body);LN('M 0 -140 L 0 18',sh(col,.7),5,body);
  PA('M -30 -152 L 0 -112 L 30 -152 Z',sh(col,.8),body);t.insertBefore(body,ch.Larm.el);parts.push(body);
  for(const s of ['L','R']){const sl=N('g',{});R(-20,-18,40,104,s==='L'?col:sh(col,.86),17,sl);ch[s+'arm'].el.insertBefore(sl,ch[s+'fore'].el);parts.push(sl);}
  return parts;}
function flushOn(ch){const h=ch.head.el,g=G({opacity:0},h);EL(-44,-58,20,12,'#E8564A',g,{opacity:.55});EL(44,-58,20,12,'#E8564A',g,{opacity:.55});EL(0,-128,46,14,'#E8564A',g,{opacity:.3});return g;}
function star(p,x,y,s=1){const g=G({},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;}
function fanHand(g){LN('M 0 0 L 0 -50',C.wood,8,g);PA('M 0 -40 L -60 -120 C -30 -150 30 -150 60 -120 Z',C.mint,g,{stroke:C.teal,'stroke-width':5});for(let k=-2;k<=2;k++)LN(`M 0 -42 L ${k*24} -132`,C.teal,3,g);}
function sprayer(g){R(-20,-40,40,80,'#9FD3E8',10,g,{stroke:'#5AABB8','stroke-width':4});R(-12,-70,24,32,C.white,4,g);R(-40,-66,30,12,C.white,4,g);}
function mist(p,x0,y0,x1,y1,n=6){return Array.from({length:n},(_,i)=>CI(x0,y0+(i%3-1)*14,7+(i%3)*2,'#BFE6F2',p,{opacity:0}));}
const mistOn=(arr,at,x0,y0,x1,y1,dur)=>arr.forEach((c,i)=>tl.fromTo(c,{attr:{cx:x0,cy:y0},opacity:.95},{attr:{cx:x1,cy:y1+((i%3)-1)*40},opacity:0,duration:.6,repeat:Math.max(0,Math.round(dur/.6)-1),ease:'power1.out',immediateRender:false},at+i*.1));
function sachet(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));PA('M -60 -80 L 60 -80 L 56 80 L -56 80 Z','#F7F3E6',g,{stroke:'#E07A3A','stroke-width':5});
  R(-60,-80,120,26,'#E07A3A',0,g);TX(0,8,'ORALIT',26,'#E07A3A',g,{'font-weight':900});DROP(g,0,50,1.1);return g;}
function cloth(ch){const g=G({opacity:0},ch.head.el);R(-62,-176,124,36,'#BFE6F2',14,g,{stroke:'#5AABB8','stroke-width':4});LN('M -40 -158 L 40 -158','#5AABB8',3,g);return g;}
function phoneBub(inn,cx,cy){const g=G({},inn);R(cx-62,cy-100,124,200,'#22303C',18,g);R(cx-50,cy-82,100,150,'#16243A',8,g);TX(cx,cy-20,'119',46,C.gold,g,{'font-family':DIGI});
  R(cx-34,cy+20,68,34,'#3F9A6B',17,g);PA(`M ${cx-12} ${cy+30} c 6 -4 10 0 12 4 l 6 6 c 4 2 8 0 10 -2`,'none',g,{stroke:C.white,'stroke-width':4});return g;}
const spiral=(p,x,y)=>LN(`M ${x} ${y} m -4 0 a 4 4 0 1 1 8 0 a 10 10 0 1 1 -20 0 a 16 16 0 1 1 32 0`,'#7A5BB0',6,G({opacity:0},p)).parentNode;
function noDrop(p,x,y,r){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,r,C.white,g,{opacity:.85});DROP(g,0,6,r/30);CI(0,0,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${-r*.68} ${-r*.68} L ${r*.68} ${r*.68}`,C.coral,r*.16,g);return g;}

/* ============ PANGGUNG 1 — menyapu di halaman siang terik; pusing, mual, keringat; tetap di bawah matahari? jangan dulu ============ */
function yard(sc){const p=sc.g;Object.assign(sc,outside(p,{sunX:620,sunY:900}));
  sc.b=character(p,280,GROUND,1.3,{who:'bapak'});sc.ibu=character(p,760,GROUND,1.15,IBU);sc.brm=J(G({},sc.ibu.Lhand.el),0,6);broom(sc.brm.el);}
const P1=scene('halaman');{const p=P1.g;yard(P1);
  P1.stars=[0,1,2].map(i=>{const g=G({opacity:0},p);SPARK(G({transform:'translate(0,0)'},g),.75);return g;});P1.starC=P1.stars.map(()=>({a:0}));
  P1.sw=sweat(p,[[690,1110],[835,1120],[700,1160]]);P1.nau=swirl(p,860,1150,.55,'#7FB06A');
  P1.th=thermo(p,960,1260,1.05);
  P1.stop=G({opacity:0},G({transform:'translate(520,1150)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2 — pindah ke tempat teduh; lepaskan jaket ============ */
const P2=scene('teduh');{const p=P2.g;Object.assign(P2,outside(p,{house:false,tree:true,sunX:880,sunY:880}));
  P2.b=character(p,700,GROUND,1.25,{who:'bapak-p2'});P2.ibu=character(p,930,GROUND,1.15,{...IBU,who:'ibu-p2'});P2.jk=jacket(P2.ibu);
  P2.sw=sweat(p,[[860,1110],[1000,1120]]);
  P2.fly=G({opacity:0},p);P2.flyJ=G({transform:'translate(760,1600) scale(.8)'},P2.fly);PA('M -70 -60 L 70 -60 L 90 60 L -90 60 Z','#D9A441',P2.flyJ);R(-120,-60,50,90,'#C9953A',20,P2.flyJ);R(70,-60,50,90,'#C9953A',20,P2.flyJ);LN('M 0 -60 L 0 60','#9C7430',5,P2.flyJ);
  P2.ok=okSign(p,760,1150,58);}

/* ============ PANGGUNG 3 — sadar & bisa menelan: beri minum, oralit ============ */
const P3=scene('minum');{const p=P3.g;Object.assign(P3,outside(p,{house:false,tree:true,sunX:880,sunY:880}));
  P3.ibu=character(p,500,GROUND,1.15,{...IBU,who:'ibu-p3'});sit(P3.ibu);
  P3.b=character(p,820,GROUND,1.25,{who:'bapak-p3'});P3.bot=G({},P3.b.Lhand.el);bottle(G({transform:'translate(0,10)'},P3.bot),1.1);
  P3.ibot=G({opacity:0},P3.ibu.Lhand.el);bottle(G({transform:'translate(0,10) rotate(180)'},P3.ibot),1.1);
  P3.ok=okSign(p,280,1110,56);P3.sa=sachet(p,655,1240,.85);P3.sp=[[600,1080,.5],[790,1060,.4]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});}

/* ============ PANGGUNG 4 — dinginkan kulit: semprot/seka air sejuk, kipasi ============ */
const P4=scene('dingin');{const p=P4.g;Object.assign(P4,outside(p,{house:false,tree:true,sunX:880,sunY:880}));
  P4.ibu=character(p,500,GROUND,1.15,{...IBU,who:'ibu-p4'});sit(P4.ibu);P4.fl=flushOn(P4.ibu);P4.cl=cloth(P4.ibu);
  P4.b=character(p,840,GROUND,1.25,{who:'bapak-p4'});P4.spr=G({opacity:0},P4.b.Lhand.el);sprayer(G({transform:'translate(0,20)'},P4.spr));
  P4.fan=G({opacity:0},P4.b.Lhand.el);P4.fanJ=J(G({},P4.fan),0,0);fanHand(P4.fanJ.el);
  P4.mist=mist(p,0,0,0,0,7);P4.wind=[[560,1120,.6],[600,1200,.5],[540,1270,.55]].map(([x,y,s])=>swirl(p,x,y,s,'#FFFFFF'));
  P4.th=thermo(p,870,1100,.8);}

/* ============ PANGGUNG 5 — 30 menit membaik; kalau belum: bantuan medis ============ */
const P5=scene('pulih');{const p=P5.g;Object.assign(P5,outside(p,{house:false,tree:true,sunX:880,sunY:880}));
  P5.ibu=character(p,500,GROUND,1.15,{...IBU,who:'ibu-p5'});sit(P5.ibu);
  P5.b=character(p,840,GROUND,1.25,{who:'bapak-p5'});P5.ph=G({opacity:0},P5.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P5.ph);R(-15,-14,30,50,'#7FB8D6',4,P5.ph);
  P5.ck=clockIcon(p,660,960,70);P5.sp=[[340,1090,.6],[640,1120,.45]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});
  P5.sw=sweat(p,[[430,1180],[575,1190]]);
  P5.bub=bubble(p,560,960,140,'#EAF4F2');{const g=G({transform:'translate(560,960)'},P5.bub.inn);R(-90,-50,180,110,C.white,10,g);PA('M -110 -46 L 0 -100 L 110 -46 Z',C.teal,g);CI(0,0,38,C.white,g,{stroke:'#3F9A6B','stroke-width':6});R(-9,-26,18,52,'#3F9A6B',2,g);R(-26,-9,52,18,'#3F9A6B',2,g);}}

/* ============ PANGGUNG 6 — tanda heatstroke: panas & kering, bingung, kejang, pingsan → 119 ============ */
const P6=scene('heatstroke');{const p=P6.g;Object.assign(P6,outside(p,{sunX:620,sunY:900}));
  P6.b=character(p,300,GROUND,1.25,{who:'bapak-p6'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.ibu=character(p,780,GROUND,1.15,{...IBU,who:'ibu-p6'});P6.fl=flushOn(P6.ibu);
  P6.hot=[0,1,2].map(i=>LN(`M ${700+i*70} 1180 c 14 -20 -14 -40 0 -60 c 14 -20 -14 -40 0 -60`,'#E8564A',6,G({opacity:0},p)));
  P6.nd=noDrop(p,960,1060,52);P6.sp=[[700,1010],[790,980],[870,1015]].map(([x,y])=>spiral(p,x,y));
  P6.th=thermo(p,900,1260,.95);
  P6.bub=bubble(p,610,1060,150,'#16243A');P6.pb=phoneBub(P6.bub.inn,610,1075);P6.bRings=[0,1].map(i=>CI(610,1075,70,'none',P6.bub.inn,{stroke:'#5FE07A','stroke-width':4,opacity:0}));}
const P6b=scene('menunggu');{const p=P6b.g;Object.assign(P6b,outside(p,{house:false,tree:true,sunX:880,sunY:880}));
  P6b.ibu=character(p,900,GROUND,1.1,{...IBU,who:'ibu-p6b'});lie(P6b.ibu,-1);faint(P6b.ibu);
  P6b.b=character(p,380,GROUND,1.25,{who:'bapak-p6b'});sit(P6b.b);P6b.fan=G({opacity:0},P6b.b.Lhand.el);P6b.fanJ=J(G({},P6b.fan),0,0);fanHand(P6b.fanJ.el);
  P6b.spr=G({opacity:0},P6b.b.Rhand.el);sprayer(G({transform:'translate(0,20)'},P6b.spr));
  P6b.mist=mist(p,0,0,0,0,7);P6b.wind=[[520,1400,.5],[560,1470,.45]].map(([x,y,s])=>swirl(p,x,y,s));
  P6b.bot=G({opacity:0},G({transform:'translate(640,1250)'},p));bottle(P6b.bot,1.6);P6b.no=noSign(p,640,1230,110);}

/* ============ PANGGUNG 7 — layar ponsel: 41°C dalam 10–15 menit; empat urutan; lalu halaman (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'SUHU TUBUH',28,C.gold,scr,{'font-family':DIGI});
  P7.intro=G({},scr);
  P7.th=thermo(P7.intro,430,960,1.05);
  P7.deg=TX(630,840,'37°C',64,C.white,P7.intro,{'font-family':DIGI,opacity:0});
  P7.ck=clockIcon(P7.intro,640,960,52);P7.min=TX(600,1080,'10–15 MENIT',30,C.mint,P7.intro,{'font-family':DIGI,opacity:0});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.mint,'#9FD3E8',C.gold,C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-8,y-6,16,76,C.wood2,5,c.g);[[0,-30,46,'#5C9C6A'],[-36,-6,32,'#6FAE78'],[36,-6,34,'#4C8458']].forEach(([dx,dy,r,col])=>CI(x+dx,y+dy,r,col,c.g));EL(x,y+72,70,10,'#5D6B5A',c.g,{opacity:.4});}
  {const c=P7.cards[1],x=c.cx,y=c.cy;bottle(G({transform:`translate(${x},${y+30})`},c.g),1.3);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;[[-34,-24],[0,-44],[30,-14]].forEach(([dx,dy])=>DROP(c.g,x+dx,y+dy,1.1));[[10,1],[40,.8]].forEach(([dy,s])=>LN(`M ${x-60*s} ${y+dy} C ${x-20*s} ${y+dy-20} ${x+20*s} ${y+dy+14} ${x+56*s} ${y+dy-4}`,'#5AABB8',8,c.g));}
  {const c=P7.cards[3],x=c.cx,y=c.cy;ambIcon(c.g,x-4,y+30,.62);TX(x,y-36,'119',42,C.coral,c.g,{'font-family':DIGI});}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('halaman-akhir');yard(P7k);

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,9.33,16.48,21.36,27.35,33.78,46.70,60.46];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const sweepBroom=(sc,at,n)=>tl.fromTo(sc.ibu.Larm,{r:-10},{r:14,duration:.42,yoyo:true,repeat:n,ease:'sine.inOut',onUpdate:sc.ibu.Larm.apply,immediateRender:false},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1260,1.2);sunOn(P1,0);heatOn(P1,0);
idle(P1.b,0);face(P1.b,'senang',0);sway(P1.ibu.head,0,-3,1.8);sweepBroom(P1,0,3);
tl.to(P1.sunG,{scale:1.12,svgOrigin:'620 900',duration:.4,yoyo:true,repeat:1,ease:'sine.inOut'},A(0,.1));
// "tetanggamu mendadak pusing"
face(P1.ibu,'cemas',A(0,1.2));rot(P1.ibu.Rarm,A(0,1.3),-150,.4);rot(P1.ibu.Rfore,A(0,1.3),-30,.4);jiggle(P1.ibu.torso,A(0,1.4),1.2,4,{period:.3});
P1.stars.forEach((s,i)=>{show(s,A(0,1.4),.2);const o={a:i*2.1};tl.to(o,{a:i*2.1+Math.PI*4,duration:2.2,ease:'none',onUpdate(){s.setAttribute('transform',`translate(${760+Math.cos(o.a)*80},${1010+Math.sin(o.a)*20})`);}},A(0,1.4));hide(s,A(0,3.5),.3);});
face(P1.b,'cemas',A(0,1.6));
// "mual"
tl.to(P1.ibu.mouth,{attr:{d:MOUTH.datar},duration:.1},A(0,2.8));pop(P1.nau,A(0,2.85),.3);hide(P1.nau,A(0,3.6),.2);
// "dan keringatnya bercucuran"
cam(P1,A(0,3.4),720,1240,1.45,.6,'power2.inOut');sweatOn(P1.sw,A(0,3.5),2);
// "Dibiarkan tetap di bawah matahari?"
cam(P1,A(0,5.3),680,1220,1.05,.8,'power2.inOut');tl.to(P1.sunG,{scale:1.18,svgOrigin:'620 900',duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},A(0,5.5));
pop(P1.th.g,A(0,5.6),.3);P1.th.set(A(0,5.8),.9,1.2);sweatOn(P1.sw,A(0,5.8),1);
// "Jangan dulu."
cam(P1,A(0,7.5),560,1260,1.2,.4,'power2.out');pop(P1.stop,A(0,7.71),.36);face(P1.b,'kaget',A(0,7.72));hide(P1.th.g,A(0,7.6),.2);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,700,1300,1.1);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);sunOn(P2,T[1]);heatOn(P2,T[1]);face(P2.ibu,'cemas',T[1]);
tl.set(P2.ibu.Rarm,{r:-150,onUpdate:P2.ibu.Rarm.apply},T[1]);tl.set(P2.ibu.Rfore,{r:-30,onUpdate:P2.ibu.Rfore.apply},T[1]);
// "Itu tanda kepanasan."
sweatOn(P2.sw,A(1,.2),1);rot(P2.b.Rarm,A(1,.3),-70,.35);rot(P2.b.Rarm,A(1,1.4),0,.3);
// "Ajak dia pindah ke tempat yang teduh"
rot(P2.ibu.Rarm,A(1,1.9),0,.3);rot(P2.ibu.Rfore,A(1,1.9),0,.3);
walk(P2.b,A(1,2.0),1.6,-380/1.25);walk(P2.ibu,A(1,2.0),1.6,-380/1.15);cam(P2,A(1,2.0),460,1300,1.1,1.6,'sine.inOut');
tl.fromTo(P2.shade,{attr:{opacity:.12}},{attr:{opacity:.38},duration:.6,immediateRender:false},A(1,3.3));face(P2.ibu,'datar',A(1,3.5));
// "lalu lepaskan jaket"
cam(P2,A(1,3.8),560,1320,1.35,.5,'power2.inOut');face(P2.b,'senang',A(1,3.9));
tl.to(P2.jk,{opacity:0,duration:.25},A(1,4.1));tl.set(P2.fly,{opacity:1},A(1,4.1));
tl.fromTo(P2.fly,{x:-200,y:-380,rotation:0},{x:0,y:0,rotation:360,svgOrigin:'760 1600',duration:.7,ease:'power2.out',immediateRender:false},A(1,4.1));
// "atau pakaian yang tidak perlu"
pop(P2.ok,A(1,5.4),.3);face(P2.ibu,'senang',A(1,5.6));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,600,1360,1.2);idle(P3.b,T[2]);face(P3.b,'senang',T[2]);breath(P3.ibu,T[2],2,.8);face(P3.ibu,'datar',T[2]);
// "Kalau dia sadar dan bisa menelan"
blink(P3.ibu,A(2,.4));pop(P3.ok,A(2,.9),.3);
// "beri air minum yang cukup"
hide(P3.ok,A(2,1.9),.2);rot(P3.b.Larm,A(2,2.0),55,.4);
tl.set(P3.bot,{opacity:0},A(2,2.6));tl.set(P3.ibot,{opacity:1},A(2,2.6));rot(P3.ibu.Larm,A(2,2.6),150,.4);rot(P3.ibu.Lfore,A(2,2.6),40,.4);rot(P3.b.Larm,A(2,2.7),0,.4);
tl.to(P3.ibu.head,{r:-12,duration:.4,onUpdate:P3.ibu.head.apply},A(2,2.8));face(P3.ibu,'senang',A(2,3.3));
// "atau oralit"
pop(P3.sa,A(2,3.65),.35);P3.sp.forEach((s,i)=>pop(s,A(2,3.9)+i*.15,.3));

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,620,1330,1.2);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);face(P4.ibu,'cemas',T[3]);breath(P4.ibu,T[3],3,.8);
tl.set(P4.fl,{opacity:1},T[3]);tl.set(P4.th.g,{opacity:1},T[3]);P4.th.set(T[3],.85,.01);
// "Lalu dinginkan kulitnya."
tl.fromTo(P4.th.g,{scale:.6},{scale:1,svgOrigin:'870 1100',duration:.3,ease:'back.out(2)',immediateRender:false},A(3,.2));
// "Semprot atau seka dengan air sejuk"
rot(P4.b.Larm,A(3,1.8),62,.35);show(P4.spr,A(3,1.85),.15);face(P4.b,'senang',A(3,2.0));mistOn(P4.mist,A(3,2.0),690,1180,500,1140,1.2);
P4.th.set(A(3,2.2),.6,1.2);tl.to(P4.fl,{opacity:.5,duration:.8},A(3,2.2));
pop(P4.cl,A(3,3.0),.3);
// "sambil terus dikipasi"
tl.set(P4.spr,{opacity:0},A(3,4.0));tl.set(P4.fan,{opacity:1},A(3,4.0));
tl.fromTo(P4.fanJ,{r:-22},{r:22,duration:.22,yoyo:true,repeat:11,ease:'sine.inOut',onUpdate:P4.fanJ.apply,immediateRender:false},A(3,4.05));
P4.wind.forEach((s,i)=>tl.fromTo(s,{opacity:0,x:60},{keyframes:{opacity:[0,1,1,0]},x:-80,duration:1.0,repeat:1,ease:'none',immediateRender:false},A(3,4.1)+i*.2));
P4.th.set(A(3,4.3),.3,1.4);tl.to(P4.fl,{opacity:0,duration:1},A(3,4.4));face(P4.ibu,'senang',A(3,5.0));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,600,1300,1.15);idle(P5.b,T[4]);face(P5.b,'senang',T[4]);face(P5.ibu,'datar',T[4]);breath(P5.ibu,T[4],2,.8);
// "Biasanya dalam tiga puluh menit dia mulai membaik."
pop(P5.ck.g,A(4,.3),.3);sweepClock(P5.ck,A(4,.6),2.0,180);face(P5.ibu,'senang',A(4,2.2));P5.sp.forEach((s,i)=>pop(s,A(4,2.3)+i*.15,.3));
// "Kalau belum,"
P5.sp.forEach(s=>hide(s,A(4,3.3),.2));face(P5.ibu,'cemas',A(4,3.4));sweatOn(P5.sw,A(4,3.4),1);face(P5.b,'cemas',A(4,3.5));
tl.to(P5.ck.g,{rotation:-8,svgOrigin:'0 0',duration:.08,yoyo:true,repeat:5},A(4,3.4));
// "segera minta bantuan medis"
hide(P5.ck.g,A(4,4.1),.2);rot(P5.b.Rarm,A(4,4.2),-160,.35);rot(P5.b.Rfore,A(4,4.2),-50,.35);show(P5.ph,A(4,4.3),.15);pop(P5.bub.w,A(4,4.4),.4,'100% 100%');

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,700,1220,1.4);idle(P6.b,T[5]);face(P6.b,'datar',T[5]);sunOn(P6,T[5]);face(P6.ibu,'cemas',T[5]);sway(P6.ibu.head,T[5],-4,1.2);
// "Tapi kalau kulitnya panas"
show(P6.fl,A(5,.4),.4);P6.hot.forEach((h,i)=>drift(h,A(5,.5)+i*.3,{y:-90,dur:1.5,peak:.9}));
// "dan kering"
pop(P6.nd,A(5,2.2),.3);
// "dia bingung"
hide(P6.nd,A(5,3.0),.2);P6.sp.forEach((s,i)=>{pop(s,A(5,3.06)+i*.1,.25);tl.to(s.firstChild,{rotation:360,svgOrigin:`${[700,790,870][i]} ${[1010,980,1015][i]}`,duration:.8,repeat:1,ease:'none'},A(5,3.1));});
// "kejang"
hide(P6.sp,A(5,3.75),.15);jiggle(P6.ibu.torso,A(5,3.8),.8,8,{period:.1});jiggle(P6.ibu.head,A(5,3.8),.8,10,{period:.1});shake(P6,A(5,3.9),8);face(P6.b,'kaget',A(5,3.9));
// "atau pingsan"
cam(P6,A(5,4.7),560,1280,1.1,.6,'power2.inOut');fall(P6.ibu,A(5,4.85),-1,.55);shake(P6,A(5,5.4),10);
// "itu heatstroke"
pop(P6.th.g,A(5,6.15),.3);P6.th.set(A(5,6.3),1,.8);tl.to(P6.th.col,{attr:{fill:'#FF3B30'},duration:.15,yoyo:true,repeat:7},A(5,6.4));
// "Segera telepon satu satu sembilan"
hide(P6.th.g,A(5,7.3),.2);rot(P6.b.Rarm,A(5,7.3),-160,.35);rot(P6.b.Rfore,A(5,7.3),-50,.35);show(P6.ph,A(5,7.4),.15);
pop(P6.bub.w,A(5,7.5),.4,'0% 100%');P6.bRings.forEach((r,i)=>tl.fromTo(r,{attr:{r:70},opacity:.9},{attr:{r:150},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,7.9)+i*.45));
// "Sambil menunggu, terus dinginkan"
slide(A(5,8.6),P6,P6b,'x',96);setCam(P6b,600,1420,1.2);face(P6b.b,'cemas',A(5,8.6));breath(P6b.ibu,A(5,8.9),4,.7);
rot(P6b.b.Larm,A(5,9.9),40,.3);show(P6b.fan,A(5,9.95),.15);tl.fromTo(P6b.fanJ,{r:-22},{r:22,duration:.22,yoyo:true,repeat:9,ease:'sine.inOut',onUpdate:P6b.fanJ.apply,immediateRender:false},A(5,10.0));
rot(P6b.b.Rarm,A(5,9.9),-60,.3);show(P6b.spr,A(5,9.95),.15);mistOn(P6b.mist,A(5,10.1),520,1340,700,1440,1.2);
P6b.wind.forEach((s,i)=>tl.fromTo(s,{opacity:0,x:-40},{keyframes:{opacity:[0,1,1,0]},x:80,duration:1.0,repeat:1,ease:'none',immediateRender:false},A(5,10.1)+i*.25));
// "dan jangan beri minum"
pop(P6b.bot,A(5,11.2),.3);pop(P6b.no,A(5,11.5),.3);

/* ---- P7 ---- */
cut(T[6],P6b,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
// "Saat heatstroke, suhu tubuh bisa naik sampai 41 derajat"
pop(P7.th.g,A(6,.3),.35);P7.th.set(A(6,.3),.35,.01);show(P7.deg,A(6,1.5),.3);P7.th.set(A(6,1.7),1,2.2);count(P7.deg,A(6,1.7),37,41,2.2,v=>Math.round(v)+'°C','power1.inOut');
tl.to(P7.deg,{attr:{fill:'#FF6B4A'},duration:.2},A(6,3.9));
// "dalam sepuluh sampai lima belas menit"
pop(P7.ck.g,A(6,4.3),.3);show(P7.min,A(6,4.5),.3);sweepClock(P7.ck,A(6,4.5),1.4,90);
// "Ingat urutannya"
hide(P7.intro,A(6,6.1),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'SUHU TUBUH';}},A(6,6.3));}
P7.slots.forEach((g,i)=>pop(g,A(6,6.4)+i*.09,.3));
[7.58,8.57,9.48,10.43].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke halaman (sama dengan awal P1)
slide(A(6,12.62),P7,P7k,'x',96);setCam(P7k,560,1260,1.2);idle(P7k.b,A(6,12.62));face(P7k.b,'senang',A(6,12.62));sunOn(P7k,A(6,12.62));sweepBroom(P7k,A(6,12.9),1);
tl.to({},{duration:.01},DUR-.01);
