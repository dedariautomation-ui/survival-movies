/* ---------- perkakas episode: sengatan ubur-ubur ---------- */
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


/* dipinjam dari pingsan.js */
function bottle(g,s=1){R(-14*s,-60*s,28*s,80*s,'#9FD3E8',8*s,g,{stroke:'#5AABB8','stroke-width':3*s});R(-8*s,-74*s,16*s,16*s,C.teal,3*s,g);R(-14*s,-36*s,28*s,22*s,C.white,0,g,{opacity:.7});}
function ambIcon(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-90,-50,130,90,C.white,10,g);R(40,-20,50,60,C.white,10,g);R(52,-10,28,22,'#7FB8D6',4,g);
  R(-38,-30,16,50,C.coral,2,g);R(-55,-13,50,16,C.coral,2,g);CI(-55,44,16,C.ink,g);CI(60,44,16,C.ink,g);const lamp=R(-30,-66,30,16,'#E04848',6,g);return {g,lamp};}
function clockIcon(p,x,y,r=60){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,r+10,C.ink,g);CI(0,0,r,C.white,g);R(-10,-r-30,20,22,C.ink,4,g);
  const sweep=PA(`M 0 0 L 0 ${-r} A ${r} ${r} 0 0 1 0 ${-r} Z`,C.gold,g,{opacity:.85});const hand=J(G({},g));LN(`M 0 6 L 0 ${-r+10}`,C.coral,8,hand.el);CI(0,0,8,C.ink,g);return {g,hand,sweep,r};}
function sweepClock(ck,at,dur){const o={a:0},r=ck.r;tl.to(o,{a:359.9,duration:dur,ease:'none',onUpdate(){ck.hand.r=o.a;ck.hand.apply();const t=o.a*Math.PI/180,x=Math.sin(t)*r,y=-Math.cos(t)*r;ck.sweep.setAttribute('d',`M 0 0 L 0 ${-r} A ${r} ${r} 0 ${o.a>180?1:0} 1 ${x} ${y} Z`);}},at);}
function rings(p,x,y,n=3,col=C.gold){return [0,1,2].slice(0,n).map(i=>LN(`M ${x+i*26} ${y-30-i*14} C ${x+20+i*30} ${y-10} ${x+20+i*30} ${y+10} ${x+i*26} ${y+30+i*14}`,col,7,G({opacity:0},p)).parentNode);}
const flashSeq=(arr,at,d=.6,rep=1)=>arr.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:d,repeat:rep,ease:'none',immediateRender:false},at+i*.12));
function swirl(p,x,y,s=1){return LN(`M ${x-90*s} ${y} C ${x-40*s} ${y-30*s} ${x+10*s} ${y+20*s} ${x+50*s} ${y-6*s} C ${x+80*s} ${y-24*s} ${x+70*s} ${y-60*s} ${x+40*s} ${y-50*s}`,'#FFFFFF',8*s,G({opacity:0},p),{opacity:.9}).parentNode;}
function heartIcon(p,x,y,s=1){const g=G({transform:`translate(${x},${y})`},p),i=G({opacity:0},g);PA(`M 0 ${30*s} C ${-60*s} ${-10*s} ${-40*s} ${-60*s} 0 ${-30*s} C ${40*s} ${-60*s} ${60*s} ${-10*s} 0 ${30*s} Z`,C.coral,i,{stroke:C.white,'stroke-width':5});return i;}
/* dipinjam dari arus.js */
const rowsOn=(o,at,dur)=>o.rows.forEach((g,k)=>tl.fromTo(g,{x:0},{x:60,duration:1.6+k*.3,yoyo:true,repeat:Math.ceil(dur/(1.6+k*.3)),ease:'sine.inOut',immediateRender:false},at));
const bob=(el,at,dur,amp=10,per=1.1)=>tl.fromTo(el,{y:0},{y:amp,duration:per,yoyo:true,repeat:Math.ceil(dur/per),ease:'sine.inOut',immediateRender:false},at);

/* ================= EPISODE: SENGATAN UBUR-UBUR ================= */
const SEA='#3E9DB5',SAND='#F0DDB0',FOAM='#F4FBFC',WELT='#E0606A',JEL='#B9A8E8',GROUND=1660;
/* latar pantai tampak depan: langit, laut, pasir; pos penjaga + bendera merah-kuning */
function beach(p,{seaY=1180,sandY=1440,tower=true,palm=true}={}){const o={};R(-900,-900,3200,seaY+900,'url(#skyDay)',0,p);
  o.sun=CI(860,520,62,'#FFD877',p);[[160,560,1],[600,450,.8]].forEach(([x,y,s])=>[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,p,{opacity:.9})));
  PA(`M -900 ${seaY} C -400 ${seaY-60} 0 ${seaY-30} 300 ${seaY-50} C 500 ${seaY-70} 700 ${seaY-30} 900 ${seaY} Z`,'#86B064',p,{opacity:.6});
  R(-900,seaY,3200,1800,SEA,0,p);R(-900,seaY,3200,10,'#8FD0DC',0,p);
  o.rows=[seaY+50,seaY+120,seaY+200].map((y,k)=>{const g=G({},p);for(let i=0;i<9;i++)LN(`M ${-300+i*230+k*70} ${y} q 40 -14 80 0`,FOAM,5,g,{opacity:.55});return g;});
  const sd=`M -900 ${sandY} C -400 ${sandY-30} 200 ${sandY+20} 700 ${sandY-10} C 1200 ${sandY-30} 1800 ${sandY+10} 2300 ${sandY}`;
  PA(sd+' L 2300 2800 L -900 2800 Z','#E3CC98',p);PA(sd+' L 2300 2800 L -900 2800 Z',SAND,p,{transform:'translate(0,26)'});LN(sd,FOAM,10,p,{opacity:.9});
  if(palm){LN(`M 60 ${sandY+160} C 80 ${sandY-80} 40 ${sandY-300} 90 ${sandY-480}`,C.wood2,26,p);[-80,-40,0,40,80].forEach(a=>EL(90+Math.cos(a*Math.PI/90)*80,sandY-488+Math.abs(a)*.5,96,24,'#4C8458',p,{transform:`rotate(${a*.6} 90 ${sandY-480})`}));}
  if(tower){const q=G({},p),x=930,y=sandY+60;LN(`M ${x-60} ${y} L ${x-40} ${y-260} M ${x+60} ${y} L ${x+40} ${y-260} M ${x-50} ${y-120} L ${x+50} ${y-120}`,C.wood2,12,q);
    R(x-80,y-380,160,124,C.cream,10,q);PA(`M ${x-100} ${y-372} L ${x} ${y-440} L ${x+100} ${y-372} Z`,'#E0452A',q);R(x-50,y-350,100,50,'#6F84A0',6,q);
    LN(`M ${x+80} ${y-380} L ${x+80} ${y-520}`,C.ink,6,q);o.flag=G({},q);R(x+80,y-520,70,24,'#E0452A',0,o.flag);R(x+80,y-496,70,24,C.gold,0,o.flag);o.fx=x+80;o.fy=y-508;}
  return o;}
const live=(sc,at,dur)=>{rowsOn(sc,at,dur);if(sc.flag)tl.fromTo(sc.flag,{scaleX:1,svgOrigin:`${sc.fx} ${sc.fy}`},{scaleX:.8,svgOrigin:`${sc.fx} ${sc.fy}`,duration:.4,yoyo:true,repeat:Math.ceil(dur/.4),ease:'sine.inOut',immediateRender:false},at);};
/* ubur-ubur: payung transparan + tentakel bergelombang; titik asal = tengah bawah payung */
function jelly(p,x,y,s=1,op=.9){const o0=G({transform:`translate(${x},${y}) scale(${s})`},p),o=G({},o0),g=G({opacity:op},o),t=G({},g);
  [-44,-16,14,42].forEach((dx,i)=>LN(`M ${dx} 0 C ${dx-20} 40 ${dx+20} 80 ${dx} 120 C ${dx-20} 160 ${dx+16} 190 ${dx+4} ${210+i*14}`,JEL,7,t,{opacity:.85}));
  PA('M -70 0 C -74 -90 74 -90 70 0 C 50 14 30 -6 14 10 C 0 -4 -20 14 -36 4 C -50 14 -62 6 -70 0 Z',JEL,g,{stroke:'#8E7CCB','stroke-width':4});
  EL(-24,-40,16,10,C.white,g,{opacity:.55});CI(0,-22,18,'#D9CFF5',g,{opacity:.7});return {o,g,t};}
/* blue bottle: kantung udara biru + jambul + tentakel biru panjang */
function blueBottle(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);
  [[-20,1],[10,.8],[34,1.1]].forEach(([dx,k])=>LN(`M ${dx} 20 C ${dx+40} 40 ${dx+80*k} 10 ${dx+130*k} 34 C ${dx+170*k} 50 ${dx+200*k} 26 ${dx+240*k} 40`,'#3F6FD8',7,g,{opacity:.9}));
  PA('M -90 10 C -100 -40 -40 -66 30 -60 C 90 -56 110 -20 96 10 C 60 30 -50 30 -90 10 Z','#8FC3F2',g,{stroke:'#3F6FD8','stroke-width':5,opacity:.95});
  PA('M -60 -40 C -40 -90 30 -96 60 -56','none',g,{stroke:'#C27BD8','stroke-width':10,'stroke-linecap':'round'});EL(-30,-20,20,10,C.white,g,{opacity:.6});return g;}
const zapAt=(p,x,y,s=.6)=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);SPARK(G({transform:`translate(${x+50},${y-40})`},g),s*.6);return g;};
const flashOn=(el,at,n=3,d=.25)=>tl.fromTo(el,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:d,repeat:n,ease:'none',immediateRender:false},at);
function splashes(p,pts){return pts.map(([x,y])=>{const g=G({opacity:0},p);[[-18,-10],[0,-22],[18,-10]].forEach(([dx,dy])=>EL(x+dx,y+dy,7,12,FOAM,g));return g;});}
const splashOn=(arr,at,n=6)=>arr.forEach((g,i)=>tl.fromTo(g,{opacity:0,y:0},{keyframes:{opacity:[0,1,0]},y:-40,duration:.4,repeat:n,ease:'power1.out',immediateRender:false},at+i*.13));
const STOP=(p,x,y)=>{const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;};
/* baskom air panas + uap */
function basin(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);PA('M -150 -90 L 150 -90 L 120 0 L -120 0 Z','#5AABB8',g);EL(0,-90,150,22,'#3E8C9C',g);EL(0,-90,136,16,'#9FD3E8',g);
  const st=[-115,115].map(dx=>LN(`M ${dx} -110 c 16 -24 -16 -48 0 -72 c 16 -24 -16 -48 0 -72`,C.white,8,G({opacity:0},g),{opacity:.8}).parentNode);return {g,st};}
const steamOn=(arr,at)=>arr.forEach((h,i)=>drift(h,at+i*.4,{y:-90,dur:1.8,peak:.85}));
function icePack(g){R(-70,-50,140,100,'#9FD3E8',18,g,{stroke:'#5AABB8','stroke-width':5});[[-34,-14],[10,-20],[-8,20],[36,14]].forEach(([x,y])=>R(x-16,y-16,32,32,C.white,6,g,{opacity:.9,transform:`rotate(12 ${x} ${y})`}));}
function dropIc(g,col){PA('M 0 -60 C 24 -24 40 0 40 20 C 40 44 22 60 0 60 C -22 60 -40 44 -40 20 C -40 0 -24 -24 0 -60 Z',col,g,{stroke:C.ink,'stroke-width':4});}
function rubIc(g){EL(0,10,60,40,C.skin,g);[-36,-14,8,30].forEach(x=>R(x-9,-40,18,52,C.skin,9,g));[[-90,0],[90,0]].forEach(([x])=>LN(`M ${x} -30 L ${x} 50`,C.white,7,g));LN('M -110 -10 L -80 -10 M 80 -10 L 110 -10',C.white,7,g);}
function tweezers(p){const g=G({opacity:0},p),m=G({},g);LN('M -8 0 L 140 -250',C.metal,12,m);LN('M 8 4 L 170 -236',sh(C.metal,.8),12,m);R(130,-280,60,40,'#C9D1D3',10,m,{transform:'rotate(-60 160 -260)'});return {g,m};}
function card(p){const g=G({opacity:0},p),m=G({},g);R(-120,-75,240,150,'#5AABB8',16,m,{stroke:C.white,'stroke-width':5});R(-120,-40,240,26,'#2A7F9C',0,m);R(-90,10,70,46,C.gold,8,m);return {g,m};}
function badge(p,x,y,draw){const g=G({opacity:0},G({transform:`translate(${x},${y})`},p));CI(0,0,62,C.white,g,{stroke:C.coral,'stroke-width':7});draw(g);return g;}
const mini=(g,x,y)=>{EL(x,y+14,26,13,C.teal,g);CI(x,y,17,C.skin,g);PA(`M ${x-17} ${y-2} C ${x-17} ${y-24} ${x+17} ${y-24} ${x+17} ${y-2} C ${x+8} ${y-10} ${x-8} ${y-10} ${x-17} ${y-2} Z`,C.ink,g);};

/* ============ PANGGUNG 1 — main air, kaki perih tersengat; disiram air minum? jangan dulu ============ */
function scnLaut(sc){const p=sc.g;Object.assign(sc,beach(p,{sandY:2000,palm:false,tower:false}));
  sc.b=character(p,420,GROUND,1.3,{who:sc.name==='laut'?'bapak':'bapak-akhir'});sc.b.sd.setAttribute('opacity',0);
  sc.front=flood(p,1530,{col:'#4FB0C6',op:.85,amp:12});sc.jel=jelly(p,730,1560,.8,.85);sc.sp=splashes(p,[[330,1530],[520,1530]]);}
const P1=scene('laut');scnLaut(P1);{const p=P1.g;P1.bot=G({opacity:0},P1.b.Lhand.el);P1.botR=J(G({},P1.bot),0,10);bottle(P1.botR.el,1);
  P1.zap=zapAt(p,470,1470,.6);P1.stop=STOP(p,700,1090);}

/* ============ PANGGUNG 2 — keluar dari air dengan tenang; panggil penjaga pantai ============ */
const P2=scene('keluar');{const p=P2.g;Object.assign(P2,beach(p,{sandY:1440}));
  P2.pen=character(p,860,GROUND,1.15,{who:'penjaga',shirt:'#E0452A',pants:C.gold});
  P2.b=character(p,170,GROUND,1.25,{who:'bapak-p2'});
  P2.wet=PA('M -900 1450 L 420 1450 C 380 1540 330 1620 250 1720 L -900 1720 Z','#4FB0C6',p,{opacity:.8});LN('M 420 1452 C 380 1540 330 1620 250 1720','#F4FBFC',10,p,{opacity:.9});
  P2.sp=splashes(p,[[140,1650],[220,1650]]);P2.jel=jelly(p,230,1330,.55,.75);P2.no=noSign(p,240,1270,90);
  P2.ring=rings(p,560,1060,3,C.gold);P2.ok=okSign(p,780,960,56);}

/* ============ PANGGUNG 3 — bilas air laut, jangan air tawar; jangan digosok/digaruk ============ */
const P3=scene('bilas');{const p=P3.g;Object.assign(P3,beach(p,{sandY:1400,tower:false}));
  P3.b=character(p,420,GROUND,1.25,{who:'bapak-p3'});sit(P3.b);
  P3.welt=LN('M 446 1560 c 10 -16 26 16 36 0 c 10 -16 26 16 36 0',WELT,8,p,{opacity:.85});
  P3.buck=G({transform:'translate(650,1670)'},p);PA('M -70 -110 L 70 -110 L 56 0 L -56 0 Z',C.coral,P3.buck);EL(0,-110,70,14,'#3E9DB5',P3.buck);LN('M -64 -100 C -60 -190 60 -190 64 -100',C.ink,5,P3.buck);
  P3.cup=G({opacity:0},P3.b.Rhand.el);R(-24,-6,48,50,'#F4BC52',8,P3.cup);R(-20,-2,40,14,SEA,4,P3.cup);
  P3.drops=[0,1,2,3].map(i=>CI(520-i*8,1440,8,'#7FC6DD',p,{opacity:0}));
  P3.ok=okSign(p,280,1200,56);
  P3.fresh=G({opacity:0},p);bottle(G({transform:'translate(700,1260)'},P3.fresh),1.8);P3.no1=noSign(p,700,1220,120);
  P3.rub=G({opacity:0},G({transform:'translate(700,1220)'},p));rubIc(P3.rub);P3.no2=noSign(p,700,1220,120);}

/* ============ PANGGUNG 4 — tentakel menempel: jangan tangan kosong; pinset / pinggiran kartu ============ */
const P4=scene('tentakel');{const p=P4.g;R(-900,-900,3200,3600,SAND,0,p);for(let i=0;i<40;i++)CI(-200+(i*137)%1400,700+(i*251)%1200,4+i%3*2,'#E3CC98',p);
  R(-300,1080,420,280,'#3A4A5E',60,p);R(40,1110,1300,220,C.skin,110,p);R(40,1110,1300,60,sh(C.skin,1.08),30,p,{opacity:.5});EL(860,1335,300,22,C.deep,p,{opacity:.12});
  const tp='M 300 1210 C 380 1170 460 1260 540 1210 C 620 1160 700 1250 780 1200';
  P4.welt=LN(tp,WELT,22,p,{opacity:.55});LN('M 190 1250 c 30 -20 60 20 90 0',WELT,20,p,{opacity:.5});
  P4.tent=G({},p);LN(tp,JEL,9,P4.tent);[[360,1196],[520,1218],[700,1214]].forEach(([x,y])=>CI(x,y,7,'#8E7CCB',P4.tent));
  P4.tent2=G({},p);LN('M 190 1250 c 30 -20 60 20 90 0',JEL,9,P4.tent2);
  P4.hand=G({},p);P4.handIn=bigHand(P4.hand,420,960,1);gsap.set(P4.hand,{x:-700});P4.no=noSign(p,560,1000,110);
  P4.tw=tweezers(p);gsap.set(P4.tw.g,{x:540,y:1210});P4.card=card(p);gsap.set(P4.card.g,{x:120,y:1150,rotation:-20,svgOrigin:'0 0'});
  P4.ok=okSign(p,720,980,60);}

/* ============ PANGGUNG 5 — rendam air panas ±30 menit; jangan es, jangan dikencingi ============ */
const P5=scene('rendam');{const p=P5.g;Object.assign(P5,beach(p,{sandY:1400,tower:false}));
  P5.b=character(p,400,GROUND,1.25,{who:'bapak-p5'});sit(P5.b);P5.bs=basin(p,410,1700,1);
  P5.ok=okSign(p,240,1220,56);
  P5.ck=clockIcon(p,720,1080,80);
  P5.ice=G({opacity:0},G({transform:'translate(720,1290)'},p));icePack(P5.ice);P5.no1=noSign(p,720,1290,110);
  P5.pee=G({opacity:0},G({transform:'translate(720,1290)'},p));dropIc(P5.pee,'#F2D35C');P5.no2=noSign(p,720,1290,110);}

/* ============ PANGGUNG 6 — tanda bahaya: sesak, nyeri dada, bengkak, pusing → 112 ============ */
const P6=scene('darurat');{const p=P6.g;Object.assign(P6,beach(p,{sandY:1440}));
  P6.b=character(p,380,GROUND,1.3,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.br=rings(p,470,1030,3,C.white);
  P6.ic=[[720,900,g=>{[0,1,2].forEach(k=>LN(`M -34 ${-22+k*22} q 17 -12 34 0 q 17 12 34 0`,'#5AABB8',7,g));}],
    [720,1050,g=>{PA('M 0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z',C.coral,g,{transform:'translate(0,6) scale(.85)'});}],
    [720,1200,g=>{CI(0,0,22,WELT,g);[0,90,180,270].forEach(a=>LN('M 0 -32 L 0 -48 M -8 -40 L 0 -50 L 8 -40',C.coral,5,g,{transform:`rotate(${a})`}));}],
    [720,1350,g=>{LN('M 0 0 C 0 -14 18 -14 18 0 C 18 22 -26 22 -26 0 C -26 -32 34 -32 34 0 C 34 40 -40 40 -40 2','#9C6B9E',6,g);}]].map(([x,y,d])=>badge(p,x,y,d));
  P6.dz=G({opacity:0},p);[0,1,2].forEach(i=>SPARK(G({transform:`translate(${300+i*80},${880-i%2*30})`},P6.dz),.35));
  P6.swell=CI(450,1560,40,'none',p,{stroke:WELT,'stroke-width':8,opacity:0});
  P6.bub=bubble(p,640,1060,160,'#16243A');P6.amb=ambIcon(P6.bub.inn,640,1110,1.0);TX(640,1020,'112',64,C.gold,P6.bub.inn,{'font-family':DIGI});
  P6.bRings=[0,1].map(i=>CI(640,1100,60,'none',P6.bub.inn,{stroke:'#5FE07A','stroke-width':4,opacity:0}));}

/* ============ PANGGUNG 7 — layar ponsel: blue bottle di Sanur; empat urutan; lalu laut (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'PANTAI SANUR',26,C.gold,scr,{'font-family':DIGI});
  P7.intro=G({},scr);
  P7.pic=G({opacity:0},P7.intro);R(340,690,400,300,'#62BBCB',14,P7.pic);[0,1].forEach(k=>LN(`M 350 ${720+k*40} q 25 -14 50 0 q 25 14 50 0 q 25 -14 50 0 q 25 14 50 0 q 25 -14 50 0 q 25 14 50 0 q 25 -14 50 0 q 25 14 50 0`,FOAM,5,P7.pic,{opacity:.7}));
  PA('M 340 860 C 440 830 600 850 740 830 L 740 990 L 340 990 Z',SAND,P7.pic);blueBottle(P7.pic,470,910,.9);
  P7.date=G({opacity:0},P7.intro);TX(540,1050,'JULI 2026',30,C.white,P7.date,{'font-family':DIGI});
  P7.zap=zapAt(P7.intro,560,860,.5);P7.no=noSign(P7.intro,640,930,70);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,'#BFE3EE',16,c);R(cx-96,top+172,192,38,[C.coral,C.mint,C.gold,'#9BD68B'][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;[0,1].forEach(k=>LN(`M ${x-80} ${y+30+k*18} q 20 -12 40 0 q 20 12 40 0 q 20 -12 40 0 q 20 12 40 0`,'#3E9DB5',6,c.g));mini(c.g,x-20,y-34);
    PA(`M ${x+20} ${y-70} L ${x+70} ${y-70} L ${x+70} ${y-88} L ${x+92} ${y-56} L ${x+70} ${y-24} L ${x+70} ${y-42} L ${x+20} ${y-42} Z`,'#3F9A6B',c.g);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;[0,1].forEach(k=>LN(`M ${x-80} ${y+40+k*18} q 20 -12 40 0 q 20 12 40 0 q 20 -12 40 0 q 20 12 40 0`,'#3E9DB5',6,c.g));[[-30,-40],[0,-10],[30,-44]].forEach(([dx,dy])=>dropIc(G({transform:`translate(${x+dx},${y+dy}) scale(.34)`},c.g),'#7FC6DD'));}
  {const c=P7.cards[2],x=c.cx,y=c.cy;LN(`M ${x-70} ${y+44} C ${x-40} ${y+20} ${x-10} ${y+60} ${x+20} ${y+36}`,JEL,8,c.g);LN(`M ${x+20} ${y+36} L ${x+70} ${y-60} M ${x+34} ${y+40} L ${x+86} ${y-52}`,C.metal,8,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;const b=G({transform:`translate(${x},${y+60}) scale(.42)`},c.g);PA('M -150 -90 L 150 -90 L 120 0 L -120 0 Z','#5AABB8',b);EL(0,-90,150,22,'#3E8C9C',b);
    [-50,0,50].forEach(dx=>LN(`M ${x+dx*.42} ${y} c 10 -14 -10 -28 0 -42 c 10 -14 -10 -28 0 -42`,C.coral,6,c.g));}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('laut-akhir');scnLaut(P7k);

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,9.25,16.08,22.88,31.34,39.31,46.79,60.75];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const seaOn=(sc,at,dur)=>{live(sc,at,dur);if(sc.front)waveOn(sc.front,at,dur,1.2);if(sc.jel)bob(sc.jel.o,at,dur,12,1.2);};

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1300,1.15);seaOn(P1,0,T[1]+.5);
idle(P1.b,0);face(P1.b,'senang',0);rot(P1.b.Larm,0,60,.01);rot(P1.b.Rarm,0,-60,.01);splashOn(P1.sp,.2,4);
// "kakimu tiba-tiba perih seperti tersengat"
rot(P1.b.Larm,A(0,2.0),0,.25);rot(P1.b.Rarm,A(0,2.0),0,.25);face(P1.b,'kaget',A(0,2.05));flashOn(P1.zap,A(0,2.1),3);jiggle(P1.b.torso,A(0,2.1),.6,6,{period:.18});shake(P1,A(0,2.15),10);
face(P1.b,'cemas',A(0,3.2));
// "Ubur-ubur!"
cam(P1,A(0,4.3),680,1420,1.45,.6,'power2.inOut');tl.to(P1.jel.g,{scale:1.25,svgOrigin:'0 0',duration:.25,yoyo:true,repeat:1},A(0,4.5));
// "Langsung disiram air minum?"
cam(P1,A(0,5.5),470,1300,1.25,.6,'power2.inOut');pop(P1.bot,A(0,5.6),.3);rot(P1.b.Larm,A(0,5.7),40,.4);rot(P1.botR,A(0,6.2),-110,.5);
// "Jangan dulu."
pop(P1.stop,A(0,7.64),.36);face(P1.b,'kaget',A(0,7.66));rot(P1.botR,A(0,7.8),0,.3);rot(P1.b.Larm,A(0,7.8),0,.3);hide(P1.bot,A(0,8.1),.25);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,500,1290,1.05);live(P2,T[1],T[2]-T[1]);idle(P2.pen,T[1]);face(P2.pen,'datar',T[1]);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);bob(P2.jel.o,T[1],7,10,1.2);
// "keluar dari air dengan tenang"
splashOn(P2.sp,A(1,.9),3);walk(P2.b,A(1,.93),1.6,280/1.25);face(P2.b,'datar',A(1,1.2));
// "supaya tidak tersengat lagi"
pop(P2.no,A(1,2.7),.32);
// "Lalu panggil penjaga pantai"
cam(P2,A(1,4.4),560,1230,1.1,.6,'power2.inOut');rot(P2.b.Rarm,A(1,4.65),-150,.35);
tl.to(P2.b.Rarm,{keyframes:[{r:-130,duration:.18},{r:-155,duration:.18},{r:-130,duration:.18},{r:-155,duration:.18}],onUpdate:P2.b.Rarm.apply},A(1,5.0));
face(P2.b,'kaget',A(1,4.7));flashSeq(P2.ring,A(1,4.75),.5,1);face(P2.pen,'cemas',A(1,5.0));walk(P2.pen,A(1,5.3),.8,-90/1.15);pop(P2.ok,A(1,6.0),.3);rot(P2.b.Rarm,A(1,6.0),0,.3);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,520,1370,1.25);live(P3,T[2],T[3]-T[2]);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);
// "Bilas bagian yang tersengat dengan air laut"
rot(P3.b.Rarm,A(2,.1),-40,.4);rot(P3.b.Rfore,A(2,.1),-60,.4);show(P3.cup,A(2,.3),.2);
P3.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cy:1450},opacity:1},{attr:{cy:1560},opacity:0,duration:.4,repeat:3,ease:'power1.in',immediateRender:false},A(2,.6)+i*.1));
pop(P3.ok,A(2,1.6),.3);face(P3.b,'senang',A(2,1.7));
// "jangan air tawar"
hide(P3.ok,A(2,2.5),.2);pop(P3.fresh,A(2,2.62),.3);pop(P3.no1,A(2,2.9),.3);
// "Jangan digosok, dan jangan digaruk"
rot(P3.b.Rarm,A(2,3.9),0,.3);rot(P3.b.Rfore,A(2,3.9),0,.3);hide(P3.cup,A(2,3.9),.2);hide([P3.fresh,P3.no1],A(2,3.9),.2);
pop(P3.rub,A(2,4.12),.3);jiggle(P3.rub,A(2,4.3),1.8,8,{period:.15,origin:'50% 50%',prop:'x'});pop(P3.no2,A(2,4.6),.3);face(P3.b,'datar',A(2,4.4));

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,520,1180,1.0);
// "Ada tentakel yang masih menempel?"
cam(P4,A(3,.2),500,1220,1.25,1.4,'sine.inOut');jiggle(P4.tent,A(3,.4),1.4,3,{period:.3,origin:'50% 50%',prop:'y'});
// "Jangan dipegang dengan tangan kosong"
cam(P4,A(3,2.2),520,1140,1.05,.6,'power2.inOut');tl.to(P4.hand,{x:0,y:0,duration:.6,ease:'power2.out'},A(3,2.35));tl.to(P4.hand,{y:120,duration:.4,ease:'power1.in'},A(3,3.0));
pop(P4.no,A(3,3.4),.3);tl.to(P4.hand,{x:-700,y:0,duration:.5,ease:'power2.in'},A(3,4.0));hide(P4.no,A(3,4.2),.2);
// "Angkat pelan-pelan pakai pinset"
tl.fromTo(P4.tw.g,{opacity:0,x:760,y:900},{opacity:1,x:540,y:1210,duration:.5,ease:'power2.out',immediateRender:false},A(3,4.87));
tl.to(P4.tw.m,{rotation:-4,svgOrigin:'0 0',duration:.12},A(3,5.4));tl.to([P4.tw.g,P4.tent],{y:'-=240',duration:.7,ease:'power1.inOut'},A(3,5.6));hide([P4.tw.g,P4.tent],A(3,6.3),.3);
// "atau pinggiran kartu"
tl.to(P4.card.g,{opacity:1,x:250,y:1170,rotation:-40,svgOrigin:'0 0',duration:.4,ease:'power2.out'},A(3,6.7));tl.to([P4.card.g,P4.tent2],{y:'-=200',duration:.5,ease:'power1.inOut'},A(3,7.2));hide([P4.card.g,P4.tent2],A(3,7.7),.3);
pop(P4.ok,A(3,7.8),.3);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,520,1370,1.2);live(P5,T[4],T[5]-T[4]);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);steamOn(P5.bs.st,T[4]);
// "Lalu rendam di air panas yang masih nyaman di kulit"
face(P5.b,'senang',A(4,1.4));pop(P5.ok,A(4,1.8),.3);
// "sekitar tiga puluh menit"
hide(P5.ok,A(4,2.8),.2);pop(P5.ck.g,A(4,2.93),.3);{const ck=P5.ck,o={a:0},r=ck.r;tl.to(o,{a:180,duration:1.2,ease:'none',onUpdate(){ck.hand.r=o.a;ck.hand.apply();const t=o.a*Math.PI/180;ck.sweep.setAttribute('d',`M 0 0 L 0 ${-r} A ${r} ${r} 0 0 1 ${Math.sin(t)*r} ${-Math.cos(t)*r} Z`);}},A(4,3.1));}
// "Jangan dikompres es"
pop(P5.ice,A(4,4.72),.3);pop(P5.no1,A(4,5.0),.3);face(P5.b,'cemas',A(4,4.8));
// "dan jangan dikencingi"
hide([P5.ice,P5.no1],A(4,6.05),.2);pop(P5.pee,A(4,6.26),.3);pop(P5.no2,A(4,6.6),.3);

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,520,1290,1.12);live(P6,T[5],T[6]-T[5]);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);
// "Kalau muncul sesak napas"
rot(P6.b.Larm,A(5,.1),-25,.3);rot(P6.b.Lfore,A(5,.1),-110,.3);face(P6.b,'kaget',A(5,.3));flashSeq(P6.br,A(5,.3),.5,1);pop(P6.ic[0],A(5,.4),.3);
// "nyeri dada"
pop(P6.ic[1],A(5,1.87),.3);jiggle(P6.b.torso,A(5,1.9),.5,4,{period:.15});
// "bengkak parah"
pop(P6.ic[2],A(5,2.81),.3);tl.fromTo(P6.swell,{opacity:0,attr:{r:30}},{opacity:1,attr:{r:70},duration:.6,ease:'sine.out',yoyo:true,repeat:1,immediateRender:false},A(5,2.85));
// "atau pusing mau pingsan"
pop(P6.ic[3],A(5,3.73),.3);show(P6.dz,A(5,3.8),.2);tl.to(P6.dz,{rotation:360,svgOrigin:'380 860',duration:1.2,ease:'none'},A(5,3.8));jiggle(P6.b.head,A(5,3.8),1.2,8,{period:.3,origin:'50% 100%'});
// "segera telepon seratus dua belas"
hide([P6.dz,...P6.ic],A(5,5.0),.25);rot(P6.b.Larm,A(5,5.0),0,.3);rot(P6.b.Lfore,A(5,5.0),0,.3);
rot(P6.b.Rarm,A(5,5.1),-160,.35);rot(P6.b.Rfore,A(5,5.1),-50,.35);show(P6.ph,A(5,5.2),.15);
pop(P6.bub.w,A(5,5.25),.4,'0% 100%');tl.to(P6.amb.lamp,{attr:{fill:'#4A7BE0'},duration:.01,yoyo:true,repeat:9,repeatDelay:.15},A(5,5.6));
P6.bRings.forEach((r,i)=>tl.fromTo(r,{attr:{r:60},opacity:.9},{attr:{r:140},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,5.6)+i*.45));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
// "Juli lalu, ubur-ubur blue bottle terdampar di Pantai Sanur"
pop(P7.date,A(6,.1),.3);pop(P7.pic,A(6,1.15),.4);
// "Yang sudah mati pun masih bisa menyengat"
flashOn(P7.zap,A(6,4.5),3,.3);pop(P7.no,A(6,5.3),.3);
// "Ingat urutannya"
hide(P7.intro,A(6,6.5),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'PANTAI SANUR';}},A(6,6.7));}
P7.slots.forEach((g,i)=>pop(g,A(6,6.8)+i*.09,.3));
[8.01,9.26,10.42,11.57].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke laut (sama dengan awal P1)
slide(A(6,13.0),P7,P7k,'x',96);setCam(P7k,560,1300,1.15);seaOn(P7k,A(6,13.0),2);idle(P7k.b,A(6,13.0));face(P7k.b,'senang',A(6,13.0));rot(P7k.b.Larm,A(6,13.0),60,.01);rot(P7k.b.Rarm,A(6,13.0),-60,.01);
tl.to({},{duration:.01},DUR-.01);
