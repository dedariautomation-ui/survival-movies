/* ---------- perkakas episode: ban-pecah-di-tol ---------- */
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

function lie(ch,up=0){ch.dir=-1;ch.root.r=-90;ch.root.y=-66-up;ch.root.apply();ch.sd.setAttribute('cx',ch.x-275*ch.scale);ch.sd.setAttribute('rx',320*ch.scale);}
function lieDown(ch,at,up=0,d=.9){ch.dir=-1;tl.to(ch.root,{r:-90,y:-66-up,duration:d,ease:'power1.inOut',onUpdate:ch.root.apply},at);
  tl.to(ch.sd,{attr:{cx:ch.x-275*ch.scale,rx:320*ch.scale},duration:d,ease:'power1.inOut'},at);}
function faint(ch){ch.eyes.sy=.06;ch.eyes.apply();ch.mouth.setAttribute('d',MOUTH.datar);}
const breath=(ch,at,n=4,d=.7)=>tl.to(ch.torso,{sx:1.07,duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.torso.apply},at);
const kneel=ch=>sit(ch);
const shiver=(ch,at,dur,amp=5)=>tl.fromTo(ch.root,{x:0},{x:amp,duration:.05,yoyo:true,repeat:Math.round(dur/.05),ease:'none',onUpdate:ch.root.apply,immediateRender:false},at);
function thermo(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));R(-26,-120,52,190,C.white,26,g,{stroke:C.ink,'stroke-width':6});CI(0,90,44,C.white,g,{stroke:C.ink,'stroke-width':6});
  CI(0,90,32,'#4A90D9',g);const m=R(-12,-90,24,180,'#4A90D9',10,g);[-80,-50,-20,10].forEach(yy=>LN(`M 10 ${yy} L 22 ${yy}`,C.ink,4,g));return {g,m};}
const mercDown=(t,at,to=50,d=1.2)=>tl.to(t.m,{attr:{y:90-to,height:to},duration:d,ease:'power2.inOut'},at);
function bubble(p,cx,cy,r,bg='#F3E2C0'){const w=G({opacity:0},p);CI(cx+r*.7,cy+r*1.02,16,C.white,w);CI(cx+r*.95,cy+r*1.28,9,C.white,w);
  CI(cx,cy+8,r+6,C.deep,w,{opacity:.25});CI(cx,cy,r,C.white,w);const cid='bc'+(MID++),cp=N('clipPath',{id:cid},defsS);CI(cx,cy,r-8,'#fff',cp);
  const inn=G({'clip-path':`url(#${cid})`},w);R(cx-r,cy-r,2*r,2*r,bg,0,inn);return {w,inn};}
function rings(p,x,y,n=3,col=C.gold,dir=-1){return [0,1,2].slice(0,n).map(i=>LN(`M ${x+dir*i*26} ${y-30-i*14} C ${x+dir*(20+i*30)} ${y-10} ${x+dir*(20+i*30)} ${y+10} ${x+dir*i*26} ${y+30+i*14}`,col,7,G({opacity:0},p)).parentNode);}
const flashSeq=(arr,at,d=.6,rep=1)=>arr.forEach((a,i)=>tl.fromTo(a,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:d,repeat:rep,ease:'none',immediateRender:false},at+i*.12));
function chev(p,x,y,up=true,col=C.mint){const g=G({opacity:0},p);LN(up?`M ${x-24} ${y+12} L ${x} ${y-12} L ${x+24} ${y+12}`:`M ${x-24} ${y-12} L ${x} ${y+12} L ${x+24} ${y-12}`,col,9,g);return g;}
function heartIcon(p,x,y,s=1){const g=G({transform:`translate(${x},${y})`},p),i=G({opacity:0},g);PA(`M 0 ${30*s} C ${-60*s} ${-10*s} ${-40*s} ${-60*s} 0 ${-30*s} C ${40*s} ${-60*s} ${60*s} ${-10*s} 0 ${30*s} Z`,C.coral,i,{stroke:C.white,'stroke-width':5});return i;}
function swirlQ(p,x,y){const g=G({opacity:0},p);const s=J(G({},g),x,y);[0,1,2].forEach(i=>{const a=i*2.094;SPARK(G({transform:`translate(${Math.cos(a)*70},${Math.sin(a)*24})`},s.el),.45);});return {g,s};}
function mug(g,s=1){R(-30*s,-36*s,60*s,72*s,C.white,10*s,g,{stroke:C.ink,'stroke-width':4*s});LN(`M ${30*s} ${-16*s} C ${54*s} ${-16*s} ${54*s} ${18*s} ${30*s} ${18*s}`,C.ink,6*s,g);R(-24*s,-26*s,48*s,12*s,'#B5733A',4*s,g);}
const MAT=(p,x0,x1)=>{const g=G({},p);R(x0,GROUND-34,x1-x0,38,'#3F9A6B',14,g);R(x0+10,GROUND-30,x1-x0-20,8,'#64BE8E',4,g);return g;};

/* ================= EPISODE: KERACUNAN MAKANAN ================= */
const GROUND=1660,ISTRI={who:'istri',shirt:C.coral,skin:C.skin2,long:true},REKAN={who:'rekan',shirt:'#6A5AA8',skin:C.skin2};
/* nasi kotak: titik asal = tengah bawah; tutup terbuka ke belakang */
function nasiKotak(p,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),g=G({},o);
  const lid=G({},g);PA('M -96 -62 L -84 -150 L 84 -150 L 96 -62 Z','#E8DAB6',lid,{stroke:'#B9A57E','stroke-width':4});
  R(-100,-66,200,66,'#F2E7C9',8,g,{stroke:'#B9A57E','stroke-width':4});
  EL(-40,-66,52,22,C.white,g);EL(34,-70,26,16,'#B5733A',g);R(52,-80,14,26,'#E6D5AC',6,g,{transform:'rotate(30 59 -67)'});EL(70,-64,20,10,'#3F9A6B',g);CI(-2,-74,10,'#D9443A',g);
  return {o,g,lid};}
function pillStrip(p,x,y,s=1,rot=0){const g=G({transform:`translate(${x},${y}) rotate(${rot}) scale(${s})`},p);R(-60,-30,120,60,'#C9D1D3',8,g,{stroke:'#8E9A9C','stroke-width':3});
  [-36,-12,12,36].forEach(dx=>[-12,12].forEach(dy=>EL(dx,dy,9,7,C.white,g,{stroke:'#8E9A9C','stroke-width':2})));return g;}
function bottle(p,x,y,s=1,col='#E58A3A'){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-32,-80,64,80,col,12,g);R(-36,-104,72,28,C.white,8,g);R(-32,-56,64,30,C.cream,2,g);return g;}
function glassAt(p,x,y,s=1,lvl=.7){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);const cid='gl'+(MID++),cp=N('clipPath',{id:cid},defsS);PA('M -40 -120 L 40 -120 L 32 0 L -32 0 Z','#fff',cp);
  const inn=G({'clip-path':`url(#${cid})`},g);PA('M -40 -120 L 40 -120 L 32 0 L -32 0 Z','#E4F3F7',inn,{opacity:.8});const w=R(-50,-120*lvl,100,130,'#7FC4DC',0,inn,{opacity:.9});
  PA('M -40 -120 L 40 -120 L 32 0 L -32 0 Z','none',g,{stroke:C.ink,'stroke-width':4});LN('M -26 -100 L -22 -20',C.white,5,g,{opacity:.7});return {g,w};}
function sachet(p,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),j=J(G({},o)),f=G({},j.el),b=G({opacity:0},j.el);
  R(-62,-86,124,172,'#F3F7F9',10,f,{stroke:'#9AB0B8','stroke-width':4});R(-62,-86,124,46,'#3F9A6B',10,f);TX(0,-54,'ORALIT',24,C.white,f,{'font-family':DIGI});
  PA('M 0 -24 C 22 6 30 22 30 36 A 30 30 0 0 1 -30 36 C -30 22 -22 6 0 -24 Z','#7FC4DC',f);[[-34,58],[0,66],[34,58]].forEach(([a,c])=>R(a-6,c-6,12,12,C.white,2,f,{stroke:'#9AB0B8','stroke-width':2}));
  R(-62,-86,124,172,'#F3F7F9',10,b,{stroke:'#9AB0B8','stroke-width':4});R(-62,-86,124,34,'#3F9A6B',10,b);TX(0,-60,'PETUNJUK',16,C.white,b,{'font-family':DIGI});
  [0,1,2,3,4].forEach(k=>{TX(-40,-18+k*26,String(k+1),15,C.ink,b,{'font-family':DIGI});R(-26,-26+k*26,74,9,'#C9D4D8',3,b);});return {o,j,f,b};}
/* wadah tetes = cairan tubuh; level 0..1 */
function dropGauge(p,x,y,s=1){const o=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));const d='M 0 -110 C 50 -40 74 0 74 36 A 74 74 0 0 1 -74 36 C -74 0 -50 -40 0 -110 Z';
  const cid='dg'+(MID++),cp=N('clipPath',{id:cid},defsS);PA(d,'#fff',cp);PA(d,C.white,o,{opacity:.95});const inn=G({'clip-path':`url(#${cid})`},o);
  const w=R(-80,-110,160,230,'#4A90D9',0,inn);PA(d,'none',o,{stroke:C.ink,'stroke-width':7});LN('M -36 0 C -40 20 -34 40 -20 54',C.white,8,o,{opacity:.7});return {o,w,inn};}
const lvl=(dg,at,v,d=.8)=>tl.to(dg.w,{attr:{y:110-220*v},duration:d,ease:'power2.inOut'},at);
function sickTint(ch){const t=EL(0,-80,66,56,'#9CCB7A',ch.head.el,{opacity:0});ch.head.el.insertBefore(t,ch.eyes.el);return t;}
function bellyTwist(p,x,y){const g=G({opacity:0},p);LN(`M ${x} ${y} m -30 0 c 0 -30 50 -30 50 0 c 0 20 -34 22 -34 2 c 0 -12 18 -12 18 0`,C.coral,6,g);return g;}
function room(p,{wall='#EAD7B4',floor='#B98A62'}={}){R(-900,-900,3200,GROUND+900,wall,0,p);R(-900,GROUND,3200,1000,floor,0,p);R(-900,GROUND-24,3200,26,sh(floor,.8),0,p);}
function sofa(p,x0,x1,seat=GROUND-120,col='#3A6EA5'){const g=G({},p);R(x0,seat-180,x1-x0,200,sh(col,.85),40,g);R(x0-30,seat-70,60,170,sh(col,.75),26,g);R(x1-30,seat-70,60,170,sh(col,.75),26,g);
  R(x0,seat,x1-x0,90,col,24,g);R(x0+20,GROUND-30,30,30,C.wood2,6,g);R(x1-50,GROUND-30,30,30,C.wood2,6,g);return g;}
function frontSofa(p,x0,x1,seat=GROUND-120,col='#3A6EA5'){const g=G({},p);R(x0-30,seat-70,60,170,sh(col,.75),26,g);R(x1-30,seat-70,60,170,sh(col,.75),26,g);return g;}
function windowAt(p,x,y){R(x,y,260,220,'#BFDDE3',10,p,{stroke:C.white,'stroke-width':14});LN(`M ${x+130} ${y} L ${x+130} ${y+220} M ${x} ${y+110} L ${x+260} ${y+110}`,C.white,10,p);}
function table(p,x0,x1,top,col=C.wood){R(x0,top,x1-x0,26,col,6,p);R(x0+20,top+26,22,GROUND-top-26,sh(col,.8),4,p);R(x1-42,top+26,22,GROUND-top-26,sh(col,.8),4,p);}
function toiletIcon(g,x,y,s=1){R(x-40*s,y-70*s,30*s,70*s,C.white,6*s,g,{stroke:C.ink,'stroke-width':4*s});EL(x+6*s,y+4*s,46*s,18*s,C.white,g,{stroke:C.ink,'stroke-width':4*s});
  PA(`M ${x-30*s} ${y+10*s} L ${x+40*s} ${y+10*s} L ${x+24*s} ${y+56*s} L ${x-14*s} ${y+56*s} Z`,C.white,g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});}
function dropIcon(g,x,y,s=1,col='#D9443A'){PA(`M ${x} ${y-40*s} C ${x+20*s} ${y-14*s} ${x+30*s} ${y} ${x+30*s} ${y+14*s} A ${30*s} ${30*s} 0 0 1 ${x-30*s} ${y+14*s} C ${x-30*s} ${y} ${x-20*s} ${y-14*s} ${x} ${y-40*s} Z`,col,g,{stroke:C.ink,'stroke-width':4*s});}
function batteryLow(g,x,y,s=1){R(x-60*s,y-30*s,110*s,60*s,C.white,10*s,g,{stroke:C.ink,'stroke-width':6*s});R(x+50*s,y-12*s,14*s,24*s,C.ink,4*s,g);R(x-50*s,y-20*s,22*s,40*s,C.coral,4*s,g);}
function excl(g,x,y,s=1){PA(`M ${x} ${y-70*s} L ${x+68*s} ${y+52*s} L ${x-68*s} ${y+52*s} Z`,C.gold,g,{stroke:C.ink,'stroke-width':7*s,'stroke-linejoin':'round'});R(x-7*s,y-34*s,14*s,50*s,C.ink,6*s,g);CI(x,y+32*s,8*s,C.ink,g);}
function iconCircle(p,x,y,r,draw){const g=G({opacity:0},p);CI(x,y+6,r+4,C.deep,g,{opacity:.22});CI(x,y,r,C.white,g,{stroke:C.ink,'stroke-width':5});draw(g);return g;}
function trashBin(g,x,y,s=1){R(x-46*s,y-100*s,92*s,110*s,'#7C8A8C',10*s,g);R(x-56*s,y-116*s,112*s,22*s,'#5E6B6D',8*s,g);[-20,0,20].forEach(d=>LN(`M ${x+d*s} ${y-80*s} L ${x+d*s} ${y-10*s}`,'#5E6B6D',5*s,g));}
const zzz=(p,x,y)=>[0,1,2].map(i=>TX(x+i*34,y-i*40,'z',34+i*8,C.white,G({opacity:0},p),{'font-family':HAND}).parentNode);
function sipTo(ch,at,up=true,d=.35){rot(ch.Larm,at,up?-62:-50,d);rot(ch.Lfore,at,up?-95:-80,d);}
/* ---------- perkakas tambahan (batch 2026-11-30): luar ruang, kendaraan, ponsel ringkasan ---------- */
const langit=(p,grad='url(#skyDay)',ground='#9AA7A8')=>{R(-900,-900,3200,2700,grad,0,p);R(-900,GROUND,3200,1000,ground,0,p);};
function awan(p,x,y,s=1,col=C.white,op=.9){const g=G({opacity:op},p);[[0,0,70],[70,-20,56],[-66,-6,50],[130,4,44]].forEach(([dx,dy,r])=>EL(x+dx*s,y+dy*s,r*s,r*s*.6,col,g));return g;}
function pohon(p,x,y,s=1,col='#4E8A5A'){const g=G({},p);R(x-12*s,y-120*s,24*s,120*s,C.wood2,6*s,g);CI(x,y-190*s,90*s,col,g);CI(x-56*s,y-140*s,60*s,sh(col,.9),g);CI(x+56*s,y-140*s,60*s,sh(col,1.08),g);return g;}
function jalan(p,{y=GROUND,col='#5E6B73',dash=true}={}){R(-900,y,3200,1000,col,0,p);R(-900,y-10,3200,14,'#DDE3E0',0,p);const d=G({},p);if(dash)for(let x=-1300;x<2600;x+=220)R(x,y+150,120,16,C.white,4,d,{opacity:.85});return d;}
function roda(p,x,y,r){const j=J(G({},p),x,y);CI(0,0,r,'#22262B',j.el);CI(0,0,r*.55,'#C9D1D3',j.el);[0,60,120].forEach(a=>R(-r*.5,-3,r,6,'#7C8A8C',2,j.el,{transform:`rotate(${a})`}));CI(0,0,r*.16,'#5E6B6D',j.el);return j;}
/* mobil tampak samping, hadap kanan; titik asal = tengah bawah (dasar roda) */
function mobil(p,x,y,s=1,col=C.coral){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),g=G({},o),b=G({},g);
  PA('M -250 -60 L -250 -130 C -250 -150 -236 -160 -214 -162 L -150 -170 L -96 -246 C -88 -258 -76 -264 -60 -264 L 84 -264 C 100 -264 112 -258 122 -246 L 176 -170 L 226 -160 C 246 -156 256 -144 256 -124 L 256 -60 Z',col,b);
  PA('M -132 -172 L -88 -236 C -84 -242 -78 -246 -70 -246 L 0 -246 L 0 -172 Z','#CFE8EE',b);PA('M 18 -172 L 18 -246 L 78 -246 C 86 -246 92 -242 96 -236 L 150 -172 Z','#CFE8EE',b);
  R(-250,-84,506,26,sh(col,.8),10,b);R(236,-150,22,34,'#FFE9A6',6,b);R(-252,-150,14,34,'#D9443A',5,b);R(-20,-150,36,10,sh(col,.7),4,b);
  const hz=[G({opacity:0},b),G({opacity:0},b)];CI(250,-134,30,'#FFB02E',hz[0],{opacity:.9});CI(-250,-134,30,'#FFB02E',hz[1],{opacity:.9});
  const w1=roda(g,-150,-52,52),w2=roda(g,150,-52,52);return {o,g,b,w1,w2,hz};}
const kedip=(els,at,dur,per=.5)=>tl.fromTo(els,{opacity:0},{keyframes:{opacity:[1,1,0,0]},duration:per,repeat:Math.max(0,Math.ceil(dur/per)-1),ease:'none',immediateRender:false},at);
const putar=(j,at,dur,deg=720,ease='none')=>tl.fromTo(j,{r:0},{r:deg,duration:dur,ease,onUpdate:j.apply,immediateRender:false},at);
/* motor tampak samping; titik asal = tengah bawah */
function motor(p,x,y,s=1,col='#D9443A'){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),j=J(G({},o)),g=j.el;
  LN('M -110 -50 L -40 -120 L 60 -120 L 112 -50',C.ink,12,g);R(-70,-150,120,36,'#22262B',16,g);PA('M 10 -128 L 70 -170 L 96 -150 L 60 -110 Z',col,g);R(-96,-124,70,26,col,10,g);
  LN('M 66 -160 L 84 -214 L 60 -220',C.ink,9,g);CI(92,-180,13,'#FFE9A6',g);R(-60,-100,80,44,'#7C8A8C',10,g);
  const w1=roda(g,-110,-50,50),w2=roda(g,112,-50,50);return {o,j,w1,w2};}
function helm(ch,col='#E8C547'){const h=ch.head.el;PA('M -86 -30 C -98 -214 98 -214 86 -30 L 62 -30 L 62 -112 C 30 -128 -30 -128 -62 -112 L -62 -30 Z',col,h,{stroke:sh(col,.75),'stroke-width':4});R(-66,-132,132,14,'#22262B',7,h);}
function segitiga(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));PA('M 0 -110 L 64 0 L -64 0 Z','#D9443A',g,{stroke:'#D9443A','stroke-width':10,'stroke-linejoin':'round'});PA('M 0 -72 L 34 -14 L -34 -14 Z',C.white,g);R(-50,0,100,10,'#5E6B6D',4,g);return g;}
function stopPalm(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));CI(0,0,86,C.coral,g);CI(0,0,74,'none',g,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},g));return g;}
function bubbleL(p,cx,cy,r,bg='#F3E2C0'){const w=G({opacity:0},p);CI(cx-r*.7,cy+r*1.02,16,C.white,w);CI(cx-r*.95,cy+r*1.28,9,C.white,w);
  CI(cx,cy+8,r+6,C.deep,w,{opacity:.25});CI(cx,cy,r,C.white,w);const cid='bc'+(MID++),cp=N('clipPath',{id:cid},defsS);CI(cx,cy,r-8,'#fff',cp);
  const inn=G({'clip-path':`url(#${cid})`},w);R(cx-r,cy-r,2*r,2*r,bg,0,inn);return {w,inn};}
function callBub(p,cx,cy,num,r=130,left=false){const b=(left?bubbleL:bubble)(p,cx,cy,r,'#16243A'),g=b.inn;R(cx-80,cy-100,160,200,'#22303C',18,g);R(cx-66,cy-82,132,164,'#D9443A',10,g);TX(cx,cy+20,num,num.length>3?40:58,C.white,g,{'font-family':DIGI});
  b.rings=[0,1].map(i=>CI(cx,cy,70,'none',g,{stroke:'#FFD877','stroke-width':5,opacity:0}));return b;}
const ringOn=(b,at)=>b.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:70},opacity:.9},{attr:{r:130},opacity:0,duration:.8,repeat:1,ease:'sine.out',immediateRender:false},at+i*.4));
function hpTangan(ch,side='R'){const g=G({opacity:0},ch[side+'hand'].el);R(-20,-20,40,70,'#22303C',8,g);R(-15,-14,30,50,'#7FB8D6',4,g);return g;}
const telepon=(ch,ph,at,side='R')=>{rot(ch[side+'arm'],at,side==='R'?-160:160,.35);rot(ch[side+'fore'],at,side==='R'?-50:50,.35);show(ph,at+.1,.15);};
function panah(p,x,y,rot_=0,col=C.mint,s=1){const g=G({opacity:0},p);const i=G({transform:`translate(${x},${y}) rotate(${rot_}) scale(${s})`},g);LN('M -50 0 L 40 0 M 10 -30 L 44 0 L 10 30',col,14,i);return g;}
const ikonPin=(g,x,y,s=1)=>{PA(`M ${x} ${y+56*s} C ${x-50*s} ${y} ${x-44*s} ${y-56*s} ${x} ${y-56*s} C ${x+44*s} ${y-56*s} ${x+50*s} ${y} ${x} ${y+56*s} Z`,C.coral,g,{stroke:C.ink,'stroke-width':4*s});CI(x,y-16*s,16*s,C.white,g);};
const ikonOrang=(g,x,y,s=1,col=C.teal)=>{CI(x,y-34*s,22*s,C.skin,g);PA(`M ${x-34*s} ${y+50*s} C ${x-34*s} ${y-20*s} ${x+34*s} ${y-20*s} ${x+34*s} ${y+50*s} Z`,col,g);};
const ikonMata=(g,x,y,s=1)=>{PA(`M ${x-60*s} ${y} C ${x-30*s} ${y-44*s} ${x+30*s} ${y-44*s} ${x+60*s} ${y} C ${x+30*s} ${y+44*s} ${x-30*s} ${y+44*s} ${x-60*s} ${y} Z`,C.white,g,{stroke:C.ink,'stroke-width':6*s});CI(x,y,22*s,'#3A6EA5',g);CI(x,y,9*s,C.ink,g);};
const ikonAngin=(g,x,y,s=1,col='#4A90D9')=>{[[-20,-26,60],[-40,0,90],[-20,26,60]].forEach(([dx,dy,L])=>LN(`M ${x+dx*s} ${y+dy*s} q ${L*.5*s} ${-14*s} ${L*s} 0`,col,8*s,g));};
const ikonHp=(g,x,y,s=1,num='119')=>{R(x-44*s,y-74*s,88*s,148*s,'#22303C',14*s,g);R(x-36*s,y-60*s,72*s,112*s,'#D9443A',8*s,g);TX(x,y+10*s,num,30*s,C.white,g,{'font-family':DIGI});};
const ikonTulang=(g,x,y,s=1)=>{[0,1,2,3,4].forEach(i=>R(x-26*s+Math.sin(i*.8)*8*s,y-70*s+i*30*s,52*s,22*s,i===2?'#D9443A':C.white,8*s,g,{stroke:C.ink,'stroke-width':4*s}));};
/* panggung 7: layar ponsel, 4 kartu urutan. Isi ikon: P7.cards[i].g di sekitar (cx,cy); pembuka: P7.intro (x 340..740, y 680..1110) */
function ponsel(title,cols=[C.mint,'#9FD3E8',C.gold,C.coral]){const P7=scene('ponsel'),p=P7.g;R(-900,-900,3000,3500,'#D9E2EA',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#E8EEF3',p,{opacity:.8}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.title=title;P7.head=TX(540,636,title,26,C.gold,scr,{'font-family':DIGI});P7.intro=G({},scr);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,cols[i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);return P7;}
function ponselRun(P7,from,tHide,times){cut(T[6],from,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
  hide(P7.intro,A(6,tHide),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':P7.title;}},A(6,tHide+.2));}
  P7.slots.forEach((g,i)=>pop(g,A(6,tHide+.3)+i*.09,.3));
  times.forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});}
function berlutut(ch){[ch.Lthigh,ch.Rthigh].forEach(j=>{j.sy=.35;j.apply();});[ch.Lshin,ch.Rshin].forEach(j=>{j.sy=.45/.35;j.apply();});ch.root.y=125;ch.root.apply();}
function berlututAnim(ch,at,d=.3){const up=()=>legJ(ch).forEach(j=>j.apply());tl.to([ch.Lthigh,ch.Rthigh],{sy:.35,duration:d,onUpdate:up},at);tl.to([ch.Lshin,ch.Rshin],{sy:.45/.35,duration:d,onUpdate:up},at);tl.to(ch.root,{y:125,duration:d,onUpdate:up},at);}

/* ================= EPISODE: BAN PECAH DI TOL ================= */
const gulir=(el,at,dur,period,dist)=>tl.fromTo(el,{x:0},{x:-dist,duration:period,repeat:Math.max(0,Math.ceil(dur/period)-1),ease:'none',immediateRender:false},at);
function latarTol(p,{dash=true,bahu=false}={}){const o={};langit(p,'url(#skyDay)','#5E6B73');awan(p,220,820,1.1);awan(p,880,930,.8);
  PA('M -900 1600 C -400 1380 -100 1500 200 1560 C 500 1400 900 1420 1300 1560 C 1700 1450 2100 1500 2400 1600 L 2400 1700 L -900 1700 Z','#9DBF9A',p);R(-900,GROUND-64,3200,70,'#B7C4B0',0,p);
  o.belakang=G({},p);o.pagar=G({},p);R(-1300,GROUND-84,4000,22,'#C9D1D3',6,o.pagar);for(let x=-1280;x<2700;x+=160)R(x,GROUND-84,14,84,'#8E9A9C',3,o.pagar);
  R(-900,GROUND,3200,1000,'#5E6B73',0,p);R(-900,GROUND-6,3200,10,'#DDE3E0',0,p);
  o.dash=G({},p);if(dash)for(let x=-1300;x<2600;x+=220)R(x,GROUND+190,120,16,C.white,4,o.dash,{opacity:.85});
  if(bahu)R(-900,GROUND+80,3200,14,'#F4E7A1',0,p);return o;}
function sopir(car){const b=car.b;CI(84,-200,30,C.skin,b);PA('M 54 -206 C 54 -244 114 -244 114 -206 C 96 -220 72 -220 54 -206 Z',C.ink,b);R(60,-176,56,10,C.teal,5,b);}
function awal(p){const o=latarTol(p);o.car=mobil(p,470,GROUND+70,1.2,C.coral);sopir(o.car);return o;}
function melaju(o,at,dur,k=1){gulir(o.dash,at,dur,.22/k,220);gulir(o.pagar,at,dur,.2/k,160);putar(o.car.w1,at,dur,dur*900*k);putar(o.car.w2,at,dur,dur*900*k);
  tl.fromTo(o.car.b,{y:0},{y:-4,duration:.16,yoyo:true,repeat:Math.max(1,Math.round(dur/.16)),ease:'sine.inOut',immediateRender:false},at);}
/* setir besar + dua tangan (ikut berputar) */
function setir(p,x,y){const o={};o.arm=G({},p);LN(`M ${x-196} ${y-106} L ${x-330} ${y+420}`,C.teal,84,o.arm);LN(`M ${x+196} ${y-106} L ${x+330} ${y+420}`,C.teal,84,o.arm);
  o.j=J(G({},p),x,y);const g=o.j.el;CI(0,0,230,'none',g,{stroke:'#22262B','stroke-width':46});LN('M -210 20 L -60 10 M 210 20 L 60 10 M 0 60 L 0 215','#22262B',34,g);CI(0,10,66,'#3A4450',g);CI(0,10,26,'#7C8A8C',g);
  o.hands=G({},g);EL(-200,-108,54,44,C.skin,o.hands);EL(200,-108,54,44,C.skin,o.hands);[-1,1].forEach(s=>[0,1,2].forEach(i=>R(s*200-34+i*24,-150,18,40,sh(C.skin,1.06),9,o.hands)));return o;}
function kabin(p){R(-900,-900,3200,2400,'url(#skyDay)',0,p);PA('M -900 1320 L 380 1000 L 700 1000 L 2000 1320 Z','#9DBF9A',p);PA('M 250 1320 L 500 940 L 580 940 L 830 1320 Z','#5E6B73',p);
  const d=G({},p);[[536,960,8,30],[532,1030,16,50],[526,1130,28,80],[518,1260,44,60]].forEach(([x,y,w,h])=>R(x,y,w,h,C.white,3,d,{opacity:.85}));
  R(-900,1300,3200,1500,'#2B3445',0,p);R(-900,1300,3200,26,'#3B4C6B',0,p);R(200,1340,160,90,'#16243A',14,p);R(720,1340,160,90,'#16243A',14,p);return d;}
/* pedal: rem (kiri, lebar) dan gas (kanan); sepatu = J */
function pedalScene(p){const o={};R(-900,-900,3200,3500,'#2B3445',0,p);R(160,900,760,900,'#3A4450',40,p);
  o.rem=G({},p);LN('M 440 940 L 440 1260','#8E9A9C',26,o.rem);R(330,1240,220,150,'#A9B5B3',22,o.rem);[0,1,2].forEach(i=>R(350,1262+i*40,180,14,'#7C8A8C',6,o.rem));TX(440,1450,'REM',40,'#C9D1D3',o.rem,{'font-family':DIGI});
  o.gas=G({},p);R(660,1150,120,250,'#A9B5B3',22,o.gas);[0,1,2,3].forEach(i=>R(676,1176+i*52,88,14,'#7C8A8C',6,o.gas));TX(720,1450,'GAS',40,'#C9D1D3',o.gas,{'font-family':DIGI});
  o.shoe=J(G({},p),720,1300);const g=o.shoe.el;R(-76,150,152,900,'#3A4A5E',40,g);R(-66,-150,132,330,'#2C2A2E',62,g);R(-66,60,132,120,'#1E1C20',40,g);LN('M -30 -70 L 30 -70 M -30 -30 L 30 -30',C.white,7,g);return o;}
function speedo(p,cx,cy,r=150){const o={};o.g=G({opacity:0},p);const g=o.g;CI(cx,cy+8,r+8,C.deep,g,{opacity:.25});CI(cx,cy,r,'#16243A',g,{stroke:C.white,'stroke-width':10});
  for(let a=-120;a<=120;a+=30){const t=a*Math.PI/180;LN(`M ${cx+Math.sin(t)*(r-34)} ${cy-Math.cos(t)*(r-34)} L ${cx+Math.sin(t)*(r-16)} ${cy-Math.cos(t)*(r-16)}`,a>60?C.coral:C.white,7,g);}
  o.num=TX(cx,cy+r*.62,'100',44,C.gold,g,{'font-family':DIGI});TX(cx,cy+r*.86,'km/jam',20,C.white,g,{'font-family':DIGI});
  o.n=J(G({},g),cx,cy);LN(`M 0 14 L 0 ${-(r-44)}`,C.coral,10,o.n.el);CI(cx,cy,16,C.white,g);o.n.r=80;o.n.apply();return o;}
const ikonBan=(g,x,y,s=1)=>{CI(x,y,60*s,'#22262B',g);CI(x,y,30*s,'#C9D1D3',g);R(x-70*s,y+44*s,140*s,24*s,'#22262B',10*s,g);SPARK(G({transform:`translate(${x+62*s},${y+40*s})`},g),.5*s);};
const ikonPedal=(g,x,y,s=1)=>{LN(`M ${x} ${y-70*s} L ${x} ${y}`,'#8E9A9C',12*s,g);R(x-46*s,y-6*s,92*s,64*s,'#7C8A8C',12*s,g);[0,1].forEach(i=>R(x-34*s,y+6*s+i*22*s,68*s,8*s,'#5E6B6D',4*s,g));};

/* ---- P1: melaju di tol; ledakan; oleng; injak rem? jangan dulu ---- */
const P1=scene('tol');{const p=P1.g;Object.assign(P1,awal(p));
  P1.bang=G({opacity:0},p);SPARK(G({transform:'translate(650,1700)'},P1.bang),2.2);[[560,1640,.8],[740,1640,.7],[650,1600,.6]].forEach(([x,y,s])=>SPARK(G({transform:`translate(${x},${y})`},P1.bang),s));
  P1.bub=bubbleL(p,720,1250,115,'#3A4450');ikonPedal(P1.bub.inn,720,1270,1.2);P1.foot=G({},P1.bub.inn);R(676,1130,88,150,'#2C2A2E',40,P1.foot);
  P1.stop=stopPalm(p,720,1260);}

/* ---- P2: tanda ban pecah; pegang setir dua tangan; jaga lurus ---- */
const P2=scene('setir');{const p=P2.g;P2.d=kabin(p);P2.s=setir(p,540,1400);
  P2.ban=iconCircle(p,540,1000,110,g=>ikonBan(g,530,990,1.1));
  P2.grip=[[340,1260],[740,1260]].map(([x,y])=>{const g=G({opacity:0},p);CI(x,y,78,'none',g,{stroke:C.gold,'stroke-width':9});return g;});
  P2.up=panah(p,540,1080,-90,C.mint,1.6);P2.ok=okSign(p,760,1040,56);}

/* ---- P3: jangan injak rem dalam-dalam ---- */
const P3=scene('rem');{const p=P3.g;Object.assign(P3,pedalScene(p));P3.shoe.x=-280;P3.shoe.y=-160;P3.shoe.apply();P3.no=noSign(p,440,1240,170);}
/* ---- 3b: jangan banting setir ---- */
const P3b=scene('banting');{const p=P3b.g;P3b.d=kabin(p);P3b.s=setir(p,540,1400);P3b.no=noSign(p,540,1330,190);}
/* ---- 3c: mobil bisa melintir (tampak atas) ---- */
const P3c=scene('melintir');{const p=P3c.g;R(-900,-900,3200,3500,'#5E6B73',0,p);R(-900,-900,1040,3500,'#9DBF9A',0,p);R(940,-900,1400,3500,'#9DBF9A',0,p);R(140,-900,16,3500,C.white,0,p);R(924,-900,16,3500,C.white,0,p);
  for(let y=-800;y<2600;y+=200)R(532,y,16,110,C.white,4,p,{opacity:.85});
  P3c.sk=LN('M 470 1700 C 440 1500 700 1400 560 1150 M 600 1700 C 580 1520 800 1400 660 1180',C.ink,12,p,{opacity:0});
  P3c.c=J(G({},p),560,1500);{const g=P3c.c.el;R(-74,-135,148,270,C.coral,46,g);R(-56,-80,112,56,'#CFE8EE',16,g);R(-52,60,104,40,'#CFE8EE',14,g);R(-60,-128,30,14,'#FFE9A6',6,g);R(30,-128,30,14,'#FFE9A6',6,g);}
  P3c.warn=G({opacity:0},p);excl(P3c.warn,330,1050,1.3);}

/* ---- P4: lepas gas pelan-pelan; kecepatan turun sendiri ---- */
const P4=scene('gas');{const p=P4.g;Object.assign(P4,pedalScene(p));P4.up=panah(p,880,1200,-90,C.mint,1.1);P4.ok=okSign(p,880,1340,54);P4.sp=speedo(p,440,1060,150);}

/* ---- P5: lampu sein; menepi ke bahu jalan; sejauh mungkin dari lajur ---- */
const P5=scene('menepi');{const p=P5.g;Object.assign(P5,latarTol(p,{dash:false,bahu:true}));P5.car=mobil(p,520,GROUND+50,1.15,C.coral);sopir(P5.car);
  P5.sein=iconCircle(p,300,1340,90,g=>LN('M 340 1340 L 262 1340 M 296 1306 L 260 1340 L 296 1374','#FFB02E',16,g));
  P5.dn=[0,1].map(i=>panah(p,340+i*360,1830,90,C.gold,.8));P5.ok=okSign(p,780,1340,58);}

/* ---- P6: hazard; segitiga pengaman; tunggu di balik pagar; hubungi petugas tol ---- */
const P6=scene('bahu');{const p=P6.g;langit(p,'url(#skyDay)','#5E6B73');awan(p,220,820,1.1);awan(p,880,930,.8);
  PA('M -900 1600 C -400 1380 -100 1500 200 1560 C 500 1400 900 1420 1300 1560 C 1700 1450 2100 1500 2400 1600 L 2400 1700 L -900 1700 Z','#9DBF9A',p);R(-900,GROUND-64,3200,70,'#B7C4B0',0,p);
  P6.bw=G({opacity:0},p);P6.b=character(P6.bw,800,GROUND-20,1.05,{who:'bapak-p6'});P6.ph=hpTangan(P6.b,'R');
  R(-1300,GROUND-84,4000,22,'#C9D1D3',6,p);for(let x=-1280;x<2700;x+=160)R(x,GROUND-84,14,84,'#8E9A9C',3,p);
  R(-900,GROUND,3200,1000,'#5E6B73',0,p);R(-900,GROUND-6,3200,10,'#DDE3E0',0,p);R(-900,GROUND+230,3200,14,'#F4E7A1',0,p);
  P6.car=mobil(p,470,GROUND+130,.95,C.coral);P6.car.w2.sy=.8;P6.car.w2.apply();
  P6.seg=segitiga(p,130,GROUND+140,1.1);P6.ok=okSign(p,640,1240,56);
  P6.gh=G({opacity:0},p);ikonOrang(P6.gh,800,GROUND+60,2.2,'#8E9A9C');P6.no=noSign(p,800,GROUND+40,120);
  P6.bub=callBub(p,560,1250,'TOL',112,false);}

/* ---- P7 ---- */
const P7=ponsel('BAN PECAH DI TOL');{const g=P7.intro;
  P7.tire=G({opacity:0},g);CI(470,880,110,'#22262B',P7.tire);CI(470,880,56,'#C9D1D3',P7.tire);R(350,960,240,40,'#22262B',16,P7.tire);
  P7.gauge=G({opacity:0},g);CI(650,820,70,C.white,P7.gauge,{stroke:C.ink,'stroke-width':6});LN('M 650 820 L 610 846',C.coral,9,P7.gauge);CI(650,820,9,C.ink,P7.gauge);LN('M 600 800 A 54 54 0 0 1 626 772',C.coral,10,P7.gauge);
  P7.dn=panah(g,650,940,90,C.coral,.7);P7.okI=okSign(g,540,1070,50);
  {const c=P7.cards[0];CI(c.cx,c.cy,58,'none',c.g,{stroke:'#22262B','stroke-width':16});CI(c.cx,c.cy,16,'#22262B',c.g);LN(`M ${c.cx-50} ${c.cy} L ${c.cx+50} ${c.cy}`,'#22262B',12,c.g);EL(c.cx-56,c.cy-24,20,16,C.skin,c.g);EL(c.cx+56,c.cy-24,20,16,C.skin,c.g);}
  {const c=P7.cards[1];ikonPedal(c.g,c.cx,c.cy+6,.9);CI(c.cx,c.cy,70,'none',c.g,{stroke:C.coral,'stroke-width':11});LN(`M ${c.cx-48} ${c.cy-48} L ${c.cx+48} ${c.cy+48}`,C.coral,11,c.g);}
  {const c=P7.cards[2];R(c.cx-50,c.cy-30,50,90,'#7C8A8C',10,c.g);LN(`M ${c.cx+40} ${c.cy+50} L ${c.cx+40} ${c.cy-40} M ${c.cx+16} ${c.cy-14} L ${c.cx+40} ${c.cy-42} L ${c.cx+64} ${c.cy-14}`,'#3F9A6B',12,c.g);}
  {const c=P7.cards[3];R(c.cx-70,c.cy+50,140,8,'#F4E7A1',0,c.g);R(c.cx-56,c.cy-10,112,34,C.coral,12,c.g);R(c.cx-30,c.cy-36,60,30,C.coral,10,c.g);CI(c.cx-30,c.cy+28,13,'#22262B',c.g);CI(c.cx+30,c.cy+28,13,'#22262B',c.g);LN(`M ${c.cx+60} ${c.cy-60} L ${c.cx+60} ${c.cy-30} M ${c.cx+46} ${c.cy-44} L ${c.cx+60} ${c.cy-28} L ${c.cx+74} ${c.cy-44}`,'#3F9A6B',9,c.g);}}
const P7k=scene('tol-akhir');{const p=P7k.g;Object.assign(P7k,awal(p));}

/* ================= KOREOGRAFI ================= */
const T=[0,8.46,15.87,21.2,25.98,33.73,43.43,54.28];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,540,1480,1.1);
melaju(P1,0,A(0,1.89));
// "tiba-tiba terdengar ledakan"
pop(P1.bang,A(0,1.89),.25);hide(P1.bang,A(0,2.5),.3);shake(P1,A(0,1.9),18);tl.to(P1.car.w2,{sy:.8,duration:.15,onUpdate:P1.car.w2.apply},A(0,1.9));
melaju(P1,A(0,1.89),T[1]-A(0,1.89),.8);
// "dan mobil oleng"
tl.to(P1.car.g,{keyframes:{x:[0,-30,26,-22,18,-10,0],rotation:[0,-3,3,-2.5,2,-1,0]},transformOrigin:'50% 100%',duration:2.6,ease:'sine.inOut'},A(0,3.3));cam(P1,A(0,3.3),560,1470,1.18,1,'power2.inOut');
// "Langsung injak rem sekuat tenaga?"
pop(P1.bub.w,A(0,4.65),.38,'0% 100%');tl.fromTo(P1.foot,{y:-70},{y:10,duration:.22,ease:'power2.in',repeat:3,yoyo:true,immediateRender:false},A(0,5.17));
// "Jangan dulu."
hide(P1.bub.w,A(0,6.8),.15);pop(P1.stop,A(0,6.89),.36);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,540,1230,1.15);
tl.fromTo(P2.s.j,{r:0},{keyframes:{r:[0,-9,8,-7,6,-4,3,0]},duration:2.4,ease:'sine.inOut',onUpdate:P2.s.j.apply,immediateRender:false},T[1]);tl.set(P2.s.hands,{opacity:.0},0);
tl.to(P2.s.arm,{opacity:0,duration:.01},0);
// "Itu tanda ban pecah"
pop(P2.ban,A(1,.27),.35);jiggle(P2.ban,A(1,.7),.9,5);
// "Tetap tenang dan pegang setir kuat-kuat dengan dua tangan"
hide(P2.ban,A(1,2.5),.25);show([P2.s.hands,P2.s.arm],A(1,2.71),.2);P2.grip.forEach((g,i)=>tl.fromTo(g,{opacity:0,scale:1.5,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,1,0],scale:[1.5,1,1,1]},duration:.7,repeat:1,ease:'none',immediateRender:false},A(1,3.4)+i*.5));
// "Jaga mobil tetap lurus"
show(P2.up,A(1,5.25),.2);tl.fromTo(P2.up,{y:60},{y:-40,duration:.6,repeat:2,ease:'sine.out',immediateRender:false},A(1,5.25));pop(P2.ok,A(1,6.51),.32);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,540,1240,1.15);
// "Jangan injak rem dalam-dalam"
tl.to(P3.shoe,{y:-30,duration:.18,ease:'power2.in',onUpdate:P3.shoe.apply},A(2,.41));tl.to(P3.rem,{y:36,duration:.1},A(2,.55));shake(P3,A(2,.6),14);pop(P3.no,A(2,.76),.32);
// "dan jangan banting setir"
slide(A(2,1.5),P3,P3b,'x',96);setCam(P3b,540,1230,1.15);
tl.to(P3b.s.j,{r:-140,duration:.35,ease:'power3.in',onUpdate:P3b.s.j.apply},A(2,2.1));tl.to(P3b.s.arm,{opacity:0,duration:.1},A(2,2.1));pop(P3b.no,A(2,2.4),.32);
// "karena mobil bisa melintir"
slide(A(2,3.1),P3b,P3c,'x',96);setCam(P3c,540,1240,1.15);
tl.to(P3c.c,{r:400,x:90,y:-330,duration:1.7,ease:'power2.out',onUpdate:P3c.c.apply},A(2,3.5));show(P3c.sk,A(2,3.7),.5);pop(P3c.warn,A(2,4.34),.32);shake(P3c,A(2,4.4),10);

/* ---- P4 ---- */
slide(T[3]-.28,P3c,P4,'x',96);setCam(P4,560,1240,1.15);
// "Lepas pedal gas pelan-pelan"
tl.set(P4.gas,{y:30},0);tl.to(P4.shoe,{y:-110,duration:1.5,ease:'sine.inOut',onUpdate:P4.shoe.apply},A(3,.2));tl.to(P4.gas,{y:0,duration:1.3,ease:'sine.inOut'},A(3,.2));
show(P4.up,A(3,.4),.2);tl.fromTo(P4.up,{y:30},{y:-30,duration:.7,repeat:1,ease:'sine.out',immediateRender:false},A(3,.4));pop(P4.ok,A(3,1.3),.32);
// "biarkan kecepatan turun dengan sendirinya"
pop(P4.sp.g,A(3,1.96),.38);tl.to(P4.sp.n,{r:-40,duration:2.2,ease:'sine.inOut',onUpdate:P4.sp.n.apply},A(3,2.3));count(P4.sp.num,A(3,2.3),100,40,2.2,v=>String(Math.round(v)),'sine.inOut');

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,540,1560,1.1);
gulir(P5.pagar,T[4],3,.5,160);gulir(P5.pagar,T[4]+3,1.6,.8,160);tl.fromTo(P5.pagar,{x:0},{x:-160,duration:1.6,ease:'power2.out',immediateRender:false},T[4]+4.6);
putar(P5.car.w1,T[4],6.2,1500,'power1.out');putar(P5.car.w2,T[4],6.2,1500,'power1.out');
// "nyalakan lampu sein"
pop(P5.sein,A(4,1.52),.35);kedip(P5.car.hz,A(4,1.6),4.2,.5);kedip(P5.sein,A(4,2.1),3.4,.5);
// "lalu menepi perlahan ke bahu jalan"
tl.to(P5.car.g,{y:95,duration:2.2,ease:'sine.inOut'},A(4,2.94));P5.dn.forEach((d,i)=>{show(d,A(4,3.19)+i*.1,.2);hide(d,A(4,5.0),.3);});
// "Berhentilah sejauh mungkin dari lajur"
hide(P5.sein,A(4,5.6),.2);pop(P5.ok,A(4,6.26),.32);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,500,1540,1);
// "Nyalakan lampu hazard"
kedip(P6.car.hz,A(5,.3),T[6]-A(5,.3),.5);
// "dan pasang segitiga pengaman di belakang mobil"
pop(P6.seg,A(5,1.8),.35,'50% 100%');
// "Tunggu di balik pagar pembatas"
show(P6.bw,A(5,4.2),.3);idle(P6.b,A(5,4.2));face(P6.b,'senang',A(5,4.2));pop(P6.ok,A(5,5.01),.32);
// "jangan berdiri di dekat mobil"
hide(P6.ok,A(5,5.9),.2);show(P6.gh,A(5,6.07),.2);pop(P6.no,A(5,6.43),.32);hide([P6.gh,P6.no],A(5,7.6),.25);
// "lalu hubungi petugas tol"
telepon(P6.b,P6.ph,A(5,7.8));pop(P6.bub.w,A(5,8.2),.4,'100% 100%');ringOn(P6.bub,A(5,8.5));

/* ---- P7 ---- */
ponselRun(P7,P6,4.4,[5.91,6.85,8.17,9.15]);
// "Tekanan ban yang kurang termasuk pemicu ban pecah, jadi cek sebelum berangkat"
pop(P7.tire,A(6,.1),.35);pop(P7.gauge,A(6,.5),.35);show(P7.dn,A(6,.86),.2);pop(P7.okI,A(6,3.09),.32);
// kembali ke tol (sama dengan awal P1)
slide(A(6,9.75),P7,P7k,'x',96);setCam(P7k,540,1480,1.1);melaju(P7k,A(6,9.75),DUR-A(6,9.75));
tl.to({},{duration:.01},DUR-.01);
