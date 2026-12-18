/* ---------- perkakas episode: rem-motor-mendadak-los ---------- */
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

/* ================= EPISODE: REM MOTOR MENDADAK LOS ================= */
/* ---------- perkakas tambahan (batch 2026-12-01): ikon keuangan & perangkat ---------- */
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const ikonSIM=(g,x,y,s=1,col=C.gold)=>{PA(`M ${x-40*s} ${y-56*s} L ${x+16*s} ${y-56*s} L ${x+40*s} ${y-30*s} L ${x+40*s} ${y+56*s} L ${x-40*s} ${y+56*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s,'stroke-linejoin':'round'});
  R(x-22*s,y-10*s,44*s,46*s,'#FFF3C4',6*s,g,{stroke:C.ink,'stroke-width':3*s});LN(`M ${x-22*s} ${y+12*s} L ${x+22*s} ${y+12*s} M ${x} ${y-10*s} L ${x} ${y+36*s}`,C.ink,3*s,g);};
const ikonBank=(g,x,y,s=1,col='#3A6EA5')=>{PA(`M ${x-60*s} ${y-20*s} L ${x} ${y-62*s} L ${x+60*s} ${y-20*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s,'stroke-linejoin':'round'});
  [-38,-13,12,37].forEach(d=>R(x+d*s-7*s,y-14*s,14*s,50*s,C.white,3*s,g,{stroke:C.ink,'stroke-width':3*s}));R(x-62*s,y+36*s,124*s,18*s,col,5*s,g,{stroke:C.ink,'stroke-width':4*s});};
const gembok=(g,x,y,s=1,col=C.gold)=>{LN(`M ${x-18*s} ${y-6*s} L ${x-18*s} ${y-28*s} C ${x-18*s} ${y-56*s} ${x+18*s} ${y-56*s} ${x+18*s} ${y-28*s} L ${x+18*s} ${y-6*s}`,C.ink,9*s,g);
  R(x-32*s,y-8*s,64*s,52*s,col,10*s,g,{stroke:C.ink,'stroke-width':5*s});CI(x,y+14*s,8*s,C.ink,g);R(x-3*s,y+14*s,6*s,16*s,C.ink,2*s,g);};
const ikonSurat=(g,x,y,s=1)=>{R(x-56*s,y-38*s,112*s,76*s,C.white,8*s,g,{stroke:C.ink,'stroke-width':5*s});LN(`M ${x-52*s} ${y-32*s} L ${x} ${y+8*s} L ${x+52*s} ${y-32*s}`,C.ink,5*s,g);};
const ikonDompet=(g,x,y,s=1,col='#8A5A3A')=>{R(x-56*s,y-38*s,112*s,80*s,col,12*s,g,{stroke:C.ink,'stroke-width':5*s});R(x+14*s,y-12*s,48*s,30*s,sh(col,1.3),8*s,g,{stroke:C.ink,'stroke-width':4*s});CI(x+30*s,y+3*s,6*s,C.gold,g);};
const ikonChat=(g,x,y,s=1,col='#5FBF7A')=>{PA(`M ${x-30*s} ${y+24*s} L ${x-46*s} ${y+54*s} L ${x-4*s} ${y+28*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s,'stroke-linejoin':'round'});R(x-56*s,y-42*s,112*s,72*s,col,22*s,g,{stroke:C.ink,'stroke-width':5*s});[-24,0,24].forEach(d=>CI(x+d*s,y-6*s,7*s,C.white,g));};
const ikonKartu=(g,x,y,s=1,col='#3A6EA5')=>{R(x-62*s,y-40*s,124*s,80*s,col,10*s,g,{stroke:C.ink,'stroke-width':5*s});R(x-62*s,y-22*s,124*s,16*s,C.ink,0,g);R(x-46*s,y+6*s,30*s,22*s,C.gold,4*s,g);R(x+2*s,y+14*s,44*s,8*s,C.white,3*s,g,{opacity:.8});};
const ikonJam=(g,x,y,s=1)=>{CI(x,y,54*s,C.white,g,{stroke:C.ink,'stroke-width':7*s});LN(`M ${x} ${y-32*s} L ${x} ${y} L ${x+24*s} ${y+14*s}`,C.ink,7*s,g);CI(x,y,6*s,C.coral,g);};
function laptop(p,x,y,w=560,h=380){const g=G({},p);R(x-w/2-20,y-h-20,w+40,h+40,'#22303C',18,g);const scr=G({},g);R(x-w/2,y-h,w,h,'#EAF2F5',8,scr);
  PA(`M ${x-w/2-20} ${y+20} L ${x+w/2+20} ${y+20} L ${x+w/2+70} ${y+90} L ${x-w/2-70} ${y+90} Z`,'#C9D1D3',g);for(let r=0;r<3;r++)for(let c=0;c<11;c++)R(x-w/2-r*8+c*((w+r*16)/11)+4,y+30+r*19,(w+r*16)/11-8,12,'#8E9A9C',3,g);
  R(x-w/2-70,y+90,w+140,14,'#A9B5B3',6,g);return {g,scr};}
function kartuId(p,x,y,label='KTP'){const g=G({opacity:0},p);R(x-75,y-48,150,96,'#BFDDE3',10,g,{stroke:C.ink,'stroke-width':4});R(x-63,y-22,44,56,C.skin,4,g);TX(x+22,y-24,label,22,C.ink,g,{'font-family':DIGI});[0,1,2].forEach(i=>R(x-9,y-12+i*18,[70,56,64][i],8,C.ink,3,g,{opacity:.5}));return g;}
const denyut=(els,at,n=4,r0=30,r1=110)=>els.forEach((r,i)=>tl.fromTo(r,{attr:{r:r0},opacity:.9},{attr:{r:r1},opacity:0,duration:1,repeat:n,ease:'sine.out',immediateRender:false},at+i*.5));
const ketik=(el,at,dur)=>tl.fromTo(el,{y:0},{y:-9,duration:.09,yoyo:true,repeat:Math.max(1,Math.round(dur/.09)|1),ease:'sine.inOut',immediateRender:false},at);
const ikonUang=(g,x,y,s=1)=>{R(x-60*s,y-34*s,120*s,68*s,'#7CC08A',8*s,g,{stroke:C.ink,'stroke-width':5*s});CI(x,y,22*s,'#CFEBD3',g);TX(x,y+9*s,'Rp',22*s,C.ink,g,{'font-family':DIGI});};
const map=(g,x,y,s=1)=>{R(x-70*s,y-52*s,64*s,26*s,'#E0A23A',6*s,g);R(x-56*s,y-46*s,112*s,60*s,C.white,4*s,g,{stroke:C.ink,'stroke-width':3*s});R(x-72*s,y-30*s,144*s,92*s,C.gold,10*s,g,{stroke:C.ink,'stroke-width':5*s});};
function loket(p,label,col,wall='#CFE3E6',shirt='#6A5AA8'){R(-900,-900,3200,GROUND+900,wall,0,p);R(-900,GROUND,3200,1000,'#9AA7A8',0,p);R(290,830,500,110,col,16,p);TX(540,902,label,40,C.white,p,{'font-family':DIGI});
  const r=character(p,800,GROUND,1.1,{who:'petugas',shirt,skin:C.skin2});R(610,1400,470,260,'#3A4A5E',14,p);R(590,1380,510,34,'#C9D1D3',10,p);return r;}
const tangan=p=>[400,620].map(x=>{const g=G({},p);R(x-10,1380,90,400,C.teal,36,g);EL(x+35,1372,48,32,C.skin,g);return g;});
const pegangHp=(ch,ph)=>{ch.Rarm.r=-40;ch.Rarm.apply();ch.Rfore.r=-100;ch.Rfore.apply();tl.set(ph,{opacity:1},0);};
const menelepon=(ch,ph)=>{ch.Rarm.r=-160;ch.Rarm.apply();ch.Rfore.r=-50;ch.Rfore.apply();tl.set(ph,{opacity:1},0);};
const DARAH='#D9443A',BIRU='#4A90D9',AIR='#7FC4DC',UNGU='#6A5AA8';
const plus=(g,x,y,s=1,col=C.white)=>{R(x-12*s,y-36*s,24*s,72*s,col,5*s,g);R(x-36*s,y-12*s,72*s,24*s,col,5*s,g);};
const ikRS=(g,x,y,s=1)=>{R(x-56*s,y-44*s,112*s,90*s,C.white,8*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-56*s,y-44*s,112*s,30*s,DARAH,8*s,g);TX(x,y-20*s,'IGD',24*s,C.white,g,{'font-family':DIGI});plus(g,x,y+16*s,.36*s,DARAH);};
const muka=(g,x,y,s=1,col=C.skin)=>{CI(x,y,54*s,col,g,{stroke:C.ink,'stroke-width':5*s});CI(x-20*s,y-10*s,6*s,C.ink,g);CI(x+20*s,y-10*s,6*s,C.ink,g);};
function lari(ch,at,dur,dx,arms=true){const n=Math.max(2,Math.round(dur/.15));tl.to(ch.root,{x:'+='+dx,duration:dur,ease:'none',onUpdate:ch.root.apply},at);tl.to(ch.sd,{x:'+='+dx*ch.scale,duration:dur,ease:'none'},at);
  const leg=(j,a,b)=>tl.fromTo(j,{r:a},{r:b,duration:.15,ease:'sine.inOut',yoyo:true,repeat:n-1,onUpdate:j.apply,immediateRender:false},at);leg(ch.Lthigh,-32,32);leg(ch.Rthigh,32,-32);leg(ch.Lshin,0,40);leg(ch.Rshin,40,0);
  const js=[ch.Lthigh,ch.Rthigh,ch.Lshin,ch.Rshin];if(arms){leg(ch.Larm,40,-40);leg(ch.Rarm,-40,40);js.push(ch.Larm,ch.Rarm);}js.forEach(j=>rot(j,at+dur,0,.2));rot(ch.torso,at,10,.2);rot(ch.torso,at+dur,0,.2);}
const dokter=(p,x,s=1)=>{const d=character(p,x,GROUND,s,{who:'dokter',shirt:'#F7F4EA',skin:C.skin2,pants:'#3A6EA5'});plus(d.torso.el,-24,-104,.3,DARAH);return d;};
const denyutS=(el,at,n=3,sc=1.12,d=.25)=>tl.to(el,{scale:sc,transformOrigin:'50% 50%',duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut'},at);
const gelap=p=>{R(-900,-900,3200,3500,'#16243A',0,p);[[200,700,160],[900,1500,220]].forEach(([x,y,r])=>CI(x,y,r,'#1E3150',p));};
const terang=(p,bg='#DCEBEA')=>{R(-900,-900,3200,3500,bg,0,p);[[180,760,150],[930,1500,210]].forEach(([x,y,r])=>CI(x,y,r,sh(bg,1.04),p));};
const suntik=(g,x,y,s=1,rot=-35)=>{const k=G({transform:`translate(${x},${y}) rotate(${rot}) scale(${s})`},g);R(-44,-13,70,26,C.white,5,k,{stroke:C.ink,'stroke-width':5});R(-30,-9,40,18,'#9FD3E8',3,k);LN('M 26 0 L 66 0',C.ink,4,k);LN('M -44 0 L -70 0',C.ink,6,k);LN('M -70 -16 L -70 16',C.ink,7,k);return k;};
const cincin=(p,x,y,r=100)=>[0,1].map(()=>CI(x,y,r,'none',p,{stroke:C.flame,'stroke-width':7,opacity:0}));
const cincinOn=(rs,at,r0=90,r1=190,rep=2)=>rs.forEach((r,i)=>tl.fromTo(r,{attr:{r:r0},opacity:.9},{attr:{r:r1},opacity:0,duration:.8,repeat:rep,ease:'sine.out',immediateRender:false},at+i*.4));
const HIJAU='#3F9A6B',CAM=[540,1280,1.15],CAMC=[540,1000,1.12],INK={stroke:C.ink,'stroke-width':5};
/* tangan besar telapak: outline menyatu; jari ke kanan. tips = ujung jari (x,y) */
function tanganBesar(p,y=1060,sleeve=C.teal){const g=G({},p),L=[200,232,222,170],sh_=[[-500,y-72,860,144,40],[300,y-112,230,222,64],...L.map((w,i)=>[470,y-110+i*56,w,46,23])];
  const th=(k,a)=>R(380,y-210,52,150,k,26,g,{transform:`rotate(28 406 ${y-100})`,...a});th(C.ink,{stroke:C.ink,'stroke-width':12});sh_.forEach(([x,yy,w,h,r])=>R(x,yy,w,h,C.ink,r,g,{stroke:C.ink,'stroke-width':12}));
  th(C.skin,{});sh_.forEach(([x,yy,w,h,r])=>R(x,yy,w,h,C.skin,r,g));R(-500,y-90,640,180,sleeve,30,g,INK);R(120,y-96,44,192,sh(sleeve,.85),12,g,INK);
  L.forEach((w,i)=>R(470+w-40,y-102+i*56,30,30,'#F6DCC8',12,g,{stroke:sh(C.skin,.8),'stroke-width':3}));return {g,tips:L.map((w,i)=>({x:470+w-24,y:y-87+i*56}))};}
const keranB=(p,x=560,y=620)=>{R(x-40,y-300,80,480,C.metal,20,p,INK);R(x-100,y,200,50,C.metal,20,p,INK);R(x-30,y+176,60,26,'#8E9A9C',6,p);};
function airAlir(p,x,y0,y1){const g=G({opacity:0},p);R(x-22,y0,44,y1-y0,AIR,20,g,{opacity:.85});LN(`M ${x-6} ${y0+14} L ${x-6} ${y1-14}`,C.white,6,g,{opacity:.7});[[-70,30],[70,24],[-46,70],[52,74]].forEach(([dx,dy])=>dropIcon(g,x+dx,y1+dy,.4,AIR));return g;}
const alirOn=(g,at,dur)=>{show(g,at,.2);tl.to(g,{y:8,duration:.1,yoyo:true,repeat:Math.max(1,Math.round(dur/.1)|1),ease:'sine.inOut'},at);};
function busa(p,x,y){const g=G({opacity:0},p);[[-40,0,26],[14,-22,32],[56,8,24],[-8,24,20]].forEach(([dx,dy,r])=>CI(x+dx,y+dy,r,C.white,g,{stroke:AIR,'stroke-width':5,opacity:.95}));return g;}
const sabunI=(g,x,y,s=1)=>{R(x-46*s,y-14*s,92*s,54*s,'#F2B8C6',22*s,g,{stroke:C.ink,'stroke-width':5*s});[[-38,-40,13],[-4,-56,18],[34,-42,12]].forEach(([a,b,r])=>CI(x+a*s,y+b*s,r*s,C.white,g,{stroke:AIR,'stroke-width':4*s}));};
const esI=(g,x,y,s=1)=>[[-26,-12],[22,-22],[2,26]].forEach(([a,b])=>R(x+a*s-22*s,y+b*s-22*s,44*s,44*s,'#BFE6F2',8*s,g,{stroke:BIRU,'stroke-width':5*s}));
const botolI=(g,x,y,s=1,lab='ANTISEPTIK',col='#8A4A2A')=>{R(x-20*s,y-76*s,40*s,34*s,C.white,6*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-42*s,y-46*s,84*s,116*s,col,14*s,g,{stroke:C.ink,'stroke-width':5*s});R(x-42*s,y-14*s,84*s,48*s,C.white,0,g);TX(x,y+15*s,lab,12.5*s,C.ink,g,{'font-family':DIGI});};
const gedung=(g,x,y,s=1,lab='PUSKESMAS')=>{R(x-66*s,y-30*s,132*s,84*s,C.white,6*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-74*s,y-58*s,148*s,34*s,HIJAU,6*s,g,{stroke:C.ink,'stroke-width':4*s});TX(x,y-34*s,lab,20*s,C.white,g,{'font-family':DIGI});plus(g,x,y,.42*s,DARAH);R(x-14*s,y+22*s,28*s,32*s,'#9FD3E8',3*s,g,{stroke:C.ink,'stroke-width':3*s});};
const kunciI=(g,x,y,s=1,col=C.gold)=>[[C.ink,16],[col,9]].forEach(([c,w])=>{CI(x-30*s,y,20*s,'none',g,{stroke:c,'stroke-width':w*s});LN(`M ${x-8*s} ${y} L ${x+52*s} ${y} M ${x+30*s} ${y} l 0 ${18*s} M ${x+48*s} ${y} l 0 ${18*s}`,c,w*s,g);});
const damkarI=(g,x,y,s=1)=>{R(x-64*s,y-22*s,90*s,46*s,DARAH,6*s,g,{stroke:C.ink,'stroke-width':4*s});R(x+26*s,y-36*s,42*s,60*s,DARAH,8*s,g,{stroke:C.ink,'stroke-width':4*s});R(x+38*s,y-26*s,22*s,20*s,'#CFE8EE',3*s,g);R(x+38*s,y-48*s,16*s,12*s,BIRU,3*s,g);LN(`M ${x-58*s} ${y-34*s} L ${x+16*s} ${y-34*s} M ${x-58*s} ${y-44*s} L ${x+16*s} ${y-44*s}`,C.ink,4*s,g);CI(x-38*s,y+26*s,13*s,C.ink,g);CI(x+42*s,y+26*s,13*s,C.ink,g);};
const panahI=(g,x,y,r=0,s=1,col=HIJAU)=>LN('M -44 0 L 40 0 M 12 -28 L 44 0 L 12 28',col,13,G({transform:`translate(${x},${y}) rotate(${r}) scale(${s})`},g));
const larangI=(p,x,y,r,draw)=>{const i=iconCircle(p,x,y,r,draw),n=noSign(p,x,y,r+6);return {i,n};};
const larangOn=(o,at,d=.28)=>{pop(o.i,at,.34);pop(o.n,at+d,.28);};
const sembunyi=c=>{c.place.setAttribute('opacity',0);c.sd.setAttribute('opacity',0);},muncul=(c,at)=>{tl.set([c.place,c.sd],{opacity:1},at);};
/* kepala kecil untuk ikon: rambut + ekspresi */
const kepalaI=(g,x,y,s=1,{mulut='datar',mata='buka',col=C.skin,benjol=false}={})=>{const k=G({transform:`translate(${x},${y}) scale(${s})`},g);if(benjol)EL(34,-52,20,18,'#E0604F',k,{stroke:C.ink,'stroke-width':4});CI(0,0,54,col,k,INK);PA('M -54 -6 A 54 54 0 0 1 54 -6 C 30 -30 -24 -34 -54 -6 Z',C.ink,k);
  if(mata==='tutup')LN('M -30 2 q 9 8 18 0 M 12 2 q 9 8 18 0',C.ink,5,k);else if(mata==='silang')LN('M -28 -6 l 14 14 m 0 -14 l -14 14 M 14 -6 l 14 14 m 0 -14 l -14 14',C.ink,5,k);else [-20,20].forEach(d=>CI(d,2,6,C.ink,k));
  const M={datar:'M -14 26 L 14 26',senang:'M -16 22 Q 0 38 16 22',cemas:'M -16 32 Q 0 18 16 32'};LN(M[mulut],C.ink,5,k);return k;};
const kasurI=(g,x,y,s=1)=>{R(x-62*s,y-2*s,124*s,30*s,C.white,8*s,g,{stroke:C.ink,'stroke-width':5*s});R(x-30*s,y-16*s,92*s,30*s,BIRU,10*s,g,{stroke:C.ink,'stroke-width':5*s});CI(x-42*s,y-16*s,20*s,C.skin2,g,{stroke:C.ink,'stroke-width':4*s});};
/* kendaraan: supir, hazard, jalan & mobil tampak atas (dari kehabisan-bensin-di-jalan) */
const AMBER='#FFB02E';
const supir=(m,x=70,col=C.skin)=>{const g=G({},m.b);CI(x,-206,26,col,g);PA(`M ${x-26} -210 A 26 26 0 0 1 ${x+26} -210 C ${x+10} -222 ${x-10} -222 ${x-26} -210 Z`,C.ink,g);return g;};
const hazardI=(g,x,y,s=1)=>{R(x-54*s,y-48*s,108*s,96*s,'#22262B',16*s,g,{stroke:C.ink,'stroke-width':5*s});PA(`M ${x} ${y-32*s} L ${x+36*s} ${y+28*s} L ${x-36*s} ${y+28*s} Z`,'none',g,{stroke:DARAH,'stroke-width':8*s,'stroke-linejoin':'round'});PA(`M ${x} ${y-10*s} L ${x+16*s} ${y+17*s} L ${x-16*s} ${y+17*s} Z`,'none',g,{stroke:DARAH,'stroke-width':5*s,'stroke-linejoin':'round'});};
function atas(sc,tol){const p=sc.g;R(-900,-900,3200,3500,'#8DBF7A',0,p);[[40,560,70],[110,1320,90],[20,960,60],[130,760,44]].forEach(([x,y,r])=>CI(x,y,r,'#6BA877',p));R(330,-900,2000,3500,'#5E6B73',0,p);R(330,-900,130,3500,'#77848C',0,p);R(456,-900,10,3500,C.white,0,p);
  sc.d=G({},p);for(let y=-700;y<2400;y+=220)R(700,y,16,120,C.white,4,sc.d,{opacity:.85});if(tol){R(302,-900,16,3500,'#C9D1D3',0,p,INK);for(let y=-800;y<2400;y+=150)R(296,y,28,26,'#8E9A9C',4,p,{stroke:C.ink,'stroke-width':3});}}
function mobilAtas(p,x,y,s=1,col=C.coral){const g=G({transform:`translate(${x},${y}) scale(${s})`},p),b=G({},g);[[-70,-92],[58,-92],[-70,58],[58,58]].forEach(([a,c])=>R(a,c,14,42,'#22262B',5,b));R(-62,-130,124,260,col,34,b,INK);PA('M -46 -62 L 46 -62 L 40 -26 L -40 -26 Z','#CFE8EE',b,{stroke:C.ink,'stroke-width':4});R(-42,-20,84,74,sh(col,1.12),12,b);PA('M -40 62 L 40 62 L 46 90 L -46 90 Z','#CFE8EE',b,{stroke:C.ink,'stroke-width':4});
  [-42,42].forEach(d=>CI(d,-122,11,'#FFF3A0',b,{stroke:C.ink,'stroke-width':3}));const k=[[-56,-110],[-56,112]].map(([a,c])=>CI(a,c,22,AMBER,b,{opacity:0})),n=[[56,-110],[56,112]].map(([a,c])=>CI(a,c,22,AMBER,b,{opacity:0}));return {g,b,k,n};}
const ikonP=(g,x,y,s=1)=>{R(x-46*s,y-46*s,92*s,92*s,BIRU,14*s,g,{stroke:C.ink,'stroke-width':5*s});TX(x,y+27*s,'P',78*s,C.white,g,{'font-family':DIGI});};
const speedo=(g,x,y,s=1)=>{PA(`M ${x-100*s} ${y} A ${100*s} ${100*s} 0 0 1 ${x+100*s} ${y} Z`,C.white,g,{stroke:C.ink,'stroke-width':6*s,'stroke-linejoin':'round'});LN(`M ${x-76*s} ${y-18*s} A ${78*s} ${78*s} 0 0 1 ${x-38*s} ${y-68*s}`,HIJAU,12*s,g);LN(`M ${x-24*s} ${y-74*s} A ${78*s} ${78*s} 0 0 1 ${x+24*s} ${y-74*s}`,C.gold,12*s,g);LN(`M ${x+38*s} ${y-68*s} A ${78*s} ${78*s} 0 0 1 ${x+76*s} ${y-18*s}`,DARAH,12*s,g);const n=G({},g);LN(`M ${x} ${y-4*s} L ${x} ${y-62*s}`,C.ink,8*s,n);CI(x,y-4*s,11*s,C.ink,g);return {n,o:`${x} ${y-4*s}`};};
const jarum=(d,at,a,b,dur=.8)=>tl.fromTo(d.n,{rotation:a,svgOrigin:d.o},{rotation:b,svgOrigin:d.o,duration:dur,ease:'power2.inOut',immediateRender:false},at);
const MOT='#D9443A',CAMT=[540,1230,1.15];
/* tuas rem: gagang + tuas yang berputar di titik (x-50,y-6) */
const tuasI=(g,x,y,s=1)=>{const o=G({transform:`translate(${x},${y}) scale(${s})`},g);R(-84,-36,44,50,'#8E9A9C',8,o,INK);R(-44,-26,130,34,'#22262B',16,o,INK);const t=G({},o);PA('M -62 14 L -44 44 L 70 52 C 84 52 84 36 70 34 L -30 22 Z','#C9D1D3',t,INK);return {o,t};};
const tarikTuas=(u,at,n=1,d=.16)=>tl.fromTo(u.t,{rotation:0,svgOrigin:'-60 10'},{rotation:-15,svgOrigin:'-60 10',duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut',immediateRender:false},at);
const cakramI=(g,x,y,s=1)=>{const o=G({transform:`translate(${x},${y}) scale(${s})`},g);CI(0,0,92,'#C9D1D3',o,INK);const h=CI(0,0,88,DARAH,o,{opacity:0});CI(0,0,46,'#8E9A9C',o,INK);CI(0,0,16,C.ink,o);for(let i=0;i<10;i++){const a=i*.628;CI(Math.cos(a)*69,Math.sin(a)*69,7,C.ink,o);}
  const k=G({},o);R(54,-52,56,104,'#E0A23A',12,k,INK);R(66,-34,14,68,C.ink,4,k);return {o,h,k};};
const asapG=(p,x,y,s=1)=>{const g=G({opacity:0},p);[[0,0,34],[26,-30,28],[-24,-36,24],[6,-70,20]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,'#B9C1C4',g,{opacity:.75}));return g;};
const klaksonI=(g,x,y,s=1)=>{const o=G({transform:`translate(${x},${y}) scale(${s})`},g);PA('M -20 -18 L 36 -50 L 36 50 L -20 18 Z',C.gold,o,{...INK,'stroke-linejoin':'round'});R(-52,-20,36,40,C.ink,10,o);return o;};
const gigiI=(g,x,y,s=1)=>{const o=G({transform:`translate(${x},${y}) scale(${s})`},g);for(let i=0;i<8;i++)R(-13,-76,26,34,'#8E9A9C',5,o,{transform:`rotate(${i*45})`,stroke:C.ink,'stroke-width':4});CI(0,0,56,'#8E9A9C',o,INK);CI(0,0,40,'#16243A',o);return o;};
function pengendara(p,x){const rd=G({},p),ch=character(rd,x-20,GROUND,1,{who:'rider'+x});sit(ch);pose(ch,{Rarm:-62,Larm:-62,Rfore:-24,Lfore:-24});helm(ch,'#3A6EA5');const mt=motor(rd,x,GROUND-2,1,MOT);return {rd,ch,mt};}
/* turunan: dunia miring 9 derajat, pagar & garis bergerak */
function turunan(sc){const p=sc.g;langit(p,'url(#skyDay)','#8DBF7A');awan(p,260,760,.9);awan(p,800,700,.8);PA('M -300 1500 C 0 1000 300 1000 560 1400 L 1400 1800 L -300 1900 Z','#A9CFA0',p);const w=G({transform:`rotate(9 540 ${GROUND})`},p);R(-900,GROUND-30,3200,1500,'#8DBF7A',0,w);
  sc.ph=G({},w);for(let x=-800;x<3600;x+=560)pohon(sc.ph,x,GROUND-20,.95);sc.pg=G({},w);R(-900,GROUND-96,3400,18,'#C9D1D3',4,w,{stroke:C.ink,'stroke-width':3});for(let x=-880;x<2600;x+=220)R(x,GROUND-100,18,90,'#8E9A9C',3,sc.pg,{stroke:C.ink,'stroke-width':3});
  sc.d=jalan(w,{y:GROUND-12,col:'#5E6B73'});sc.r=pengendara(w,430);sc.ang=G({opacity:0},w);[[0,0,120],[-30,50,90],[10,100,130]].forEach(([dx,dy,L])=>LN(`M ${300+dx} ${GROUND-300+dy} l ${-L} 0`,C.white,9,sc.ang));}
const laju=(sc,at,dur,per=.32)=>{const n=Math.ceil(dur/per);[sc.pg,sc.d].forEach(g=>tl.fromTo(g,{x:0},{x:-220,duration:per,repeat:n,ease:'none',immediateRender:false},at));tl.fromTo(sc.ph,{x:0},{x:-560,duration:per*4,repeat:Math.ceil(n/4),ease:'none',immediateRender:false},at);putar(sc.r.mt.w1,at,dur,dur*900);putar(sc.r.mt.w2,at,dur,dur*900);tl.to(sc.r.rd,{y:-5,duration:.12,yoyo:true,repeat:Math.round(dur/.12)|1,ease:'sine.inOut'},at);};
const motorAtas=(p,x,y)=>{const g=G({transform:`translate(${x},${y})`},p),b=G({},g);R(-13,-92,26,50,'#22262B',12,b,INK);R(-13,52,26,50,'#22262B',12,b,INK);R(-22,-62,44,130,MOT,20,b,INK);LN('M -58 -44 L 58 -44',C.ink,12,b);LN('M -34 4 L -50 -38 M 34 4 L 50 -38',C.teal,20,b);R(-40,-12,80,50,C.teal,24,b,INK);CI(0,0,32,'#3A6EA5',b,INK);R(-20,-28,40,12,'#22262B',6,b);return {g,b};};

/* ---- P1 ---- */
const P1=scene('turunan');turunan(P1);{const p=P1.g;P1.ic=iconCircle(p,720,930,110,g=>{P1.tu=tuasI(g,722,920,1);});P1.bb=bubble(p,720,930,100);{const k=G({transform:'translate(730,935) rotate(28)'},P1.bb.inn);ikonOrang(k,0,0,1);}panahI(P1.bb.inn,668,900,-150,.55,DARAH);P1.stop=stopPalm(p,720,930,.98);}
/* ---- P2: setang ---- */
const P2=scene('setang');{const p=P2.g;terang(p,'#DCE8EE');P2.hb=G({},p);LN('M 210 900 C 330 880 400 960 540 960 C 680 960 750 880 870 900',C.ink,40,P2.hb);LN('M 210 900 C 330 880 400 960 540 960 C 680 960 750 880 870 900','#8E9A9C',28,P2.hb);R(140,872,150,56,'#22262B',26,P2.hb,INK);P2.gp=G({},P2.hb);R(790,872,150,56,'#22262B',26,P2.gp,INK);
  R(400,700,280,190,'#22303C',30,P2.hb,INK);P2.sp=speedo(P2.hb,540,860,1.15);
  P2.hd=[[215,0],[865,1]].map(([x])=>{const g=G({},p);R(x-46,920,92,700,C.teal,40,g,INK);R(x-40,900,80,90,C.skin,30,g,INK);[-36,-12,12,36].forEach(d=>R(x+d-12,858,24,66,C.skin,11,g,{stroke:C.ink,'stroke-width':4}));return g;});
  P2.ar=G({opacity:0},p);panahI(P2.ar,820,778,-90,1,HIJAU);P2.x=larangI(p,540,1120,92,g=>{kunciI(g,526,1104,1.2);TX(540,1168,'OFF',28,DARAH,g,{'font-family':DIGI});});}
/* ---- P3: coba semua tuas ---- */
const P3=scene('kocok');{const p=P3.g;gelap(p);P3.a=iconCircle(p,340,800,124,g=>{P3.t1=tuasI(g,340,794,1.15);});P3.c=iconCircle(p,740,800,124,g=>{P3.t2=tuasI(g,740,794,1.15);});P3.n=noSign(p,340,800,130);P3.ok=okSign(p,836,706,34);
  P3.ds=G({opacity:0},p);P3.ck=cakramI(P3.ds,540,1100,1.05);P3.k=CI(540,1100,104,'none',p,{stroke:C.gold,'stroke-width':10,opacity:0});P3.ok2=okSign(p,668,1010,34);}
/* ---- P4: gigi ---- */
const P4=scene('gigi');{const p=P4.g;terang(p,'#E8E4D4');P4.a=G({opacity:0},p);P4.gr=G({},P4.a);gigiI(P4.gr,400,840,1.7);P4.nm=['4','3','2'].map((t,i)=>TX(400,872,t,88,C.flame,P4.a,{'font-family':DIGI,opacity:i?0:1}));P4.sp=speedo(P4.a,740,880,1.15);P4.ar=G({opacity:0},p);panahI(P4.ar,560,820,90,.9,HIJAU);
  P4.m=iconCircle(p,370,1120,104,g=>{motor(g,365,1168,.6,BIRU);TX(370,1070,'MATIK',24,C.ink,g,{'font-family':DIGI});});P4.x=larangI(p,600,1120,70,g=>gigiI(g,600,1120,.6));P4.r=iconCircle(p,780,1120,92,g=>{P4.tu=tuasI(g,780,1114,.85);});P4.ok=okSign(p,850,1050,28);}
/* ---- P5: menepi (tampak atas) ---- */
const P5=scene('menepi');atas(P5,false);{const p=P5.g;R(250,700,216,1700,'#8B979E',24,p);P5.m=motorAtas(p,620,1150);P5.ic=iconCircle(p,760,800,96,g=>klaksonI(g,755,800,1.05));P5.rg=cincin(p,760,800,100);P5.ar=G({opacity:0},p);LN('M 600 1010 C 590 930 480 930 420 880 M 420 880 l 44 -4 M 420 880 l 14 42',C.white,14,P5.ar);P5.p=G({opacity:0},p);ikonP(P5.p,350,760,.9);}
/* ---- P6: dinginkan, bengkel ---- */
const P6=scene('dingin');{const p=P6.g;langit(p,'url(#skyDay)','#8B979E');R(-900,GROUND-10,3200,14,'#DDE3E0',0,p);pohon(p,880,GROUND-6,1.1);P6.b=character(p,270,GROUND,1.05,{who:'p6'});helm(P6.b,'#3A6EA5');P6.m=motor(p,600,GROUND,1.25,MOT);P6.ht=CI(740,GROUND-64,44,DARAH,p,{opacity:.75});P6.as=asapG(p,740,GROUND-140,1.1);
  P6.th=thermo(p,760,1020,1.1);P6.ic=[g=>{R(370,920,36,110,C.ink,8,g,INK);R(406,930,24,90,'#8A5A3A',6,g,INK);R(456,930,24,90,'#8A5A3A',6,g,INK);R(480,920,36,110,C.ink,8,g,INK);},g=>botolI(g,620,980,.95,'REM','#E0A23A'),g=>{ikonOrang(g,800,985,1.15,'#3A4A5E');PA('M 772 940 C 772 900 828 900 828 940 Z',BIRU,g,{stroke:C.ink,'stroke-width':4});}].map((f,i)=>iconCircle(p,443+i*178,975,82,f));}
/* ---- P7 ---- */
const P7=ponsel('REM LOS');{const g=P7.intro;P7.w=G({opacity:0},g);R(360,680,360,240,C.cream,18,P7.w);P7.ck=cakramI(P7.w,450,800,.95);P7.as=asapG(g,450,740,.9);P7.sp=G({opacity:0},g);{const s=speedo(P7.sp,630,840,.72);P7.sd=s;}
  {const c=P7.cards[0];kepalaI(c.g,c.cx,c.cy+4,1.1,{mulut:'senang',mata:'tutup'});}
  {const c=P7.cards[1];R(c.cx-70,c.cy-10,120,50,'#22262B',22,c.g,INK);panahI(c.g,c.cx-10,c.cy-56,-90,.6,HIJAU);}
  {const c=P7.cards[2];tuasI(c.g,c.cx,c.cy-6,.85);}
  {const c=P7.cards[3];motor(c.g,c.cx-16,c.cy+60,.5,MOT);ikonP(c.g,c.cx+52,c.cy-40,.5);}}
const P7k=scene('turunan-akhir');turunan(P7k);

/* ================= KOREOGRAFI ================= */
const T=[0, 8.13, 14.83, 22.01, 31.62, 37.15, 45.36, 57.07];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,...CAMT);laju(P1,0,T[1]+.2);face(P1.r.ch,'senang',0);pop(P1.ic,A(0,1.85)-.1,.36);tarikTuas(P1.tu,A(0,2.3)-.1,2);face(P1.r.ch,'kaget',A(0,3.82));show(P1.ang,A(0,4.15),.2);tl.to(P1.ang,{x:-40,duration:.15,yoyo:true,repeat:15},A(0,4.15));
hide(P1.ic,A(0,4.94)-.2,.15);face(P1.r.ch,'cemas',A(0,4.94));pop(P1.bb.w,A(0,5.49)-.1,.36);hide(P1.bb.w,A(0,6.55)-.2,.15);pop(P1.stop,A(0,6.55),.36);
/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,...CAMC);P2.hd.forEach(g=>tl.fromTo(g,{y:260},{y:0,duration:.35,ease:'back.out(1.4)',immediateRender:false},A(1,0.92)-.2));tl.set(P2.hd,{y:260},0);jarum(P2.sp,0,60,60,.01);tl.to(P2.hb,{y:5,duration:.12,yoyo:true,repeat:17},T[1]);
pop(P2.ar,A(1,3.11)-.1,.34);tl.to(P2.hd[1],{y:14,duration:.5},A(1,3.46));jarum(P2.sp,A(1,3.46),60,-10,1.1);larangOn(P2.x,A(1,4.67)-.1,.4);
/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,...CAMC);pop(P3.a,T[2]-.12,.32);pop(P3.n,A(2,0.31)+.1,.28);pop(P3.c,A(2,0.55)-.05,.36);denyutS(P3.c,A(2,0.87),1,1.08,.2);show(P3.ds,A(2,2.41)-.2,.3);tarikTuas(P3.t2,A(2,2.41),1,.28);tarikTuas(P3.t2,A(2,3.68),4,.14);tl.fromTo(P3.ck.k,{x:12},{x:0,duration:.14,yoyo:true,repeat:7,immediateRender:false},A(2,3.68));
hide(P3.n,A(2,4.82),.2);tarikTuas(P3.t1,A(2,4.82)+.2,2,.14);tl.set(P3.k,{opacity:1},A(2,6.25));tl.fromTo(P3.k,{attr:{r:104}},{attr:{r:150},opacity:0,duration:.5,immediateRender:false},A(2,6.25));pop(P3.ok,A(2,6.04),.3);pop(P3.ok2,A(2,6.25),.3);
/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,...CAMC);pop(P4.a,T[3]-.12,.32);jarum(P4.sp,0,62,62,.01);pop(P4.ar,A(3,1.82)-.1,.3);[A(3,2.35),A(3,2.82)+.2].forEach((t,i)=>{tl.set(P4.nm[i],{opacity:0},t);tl.set(P4.nm[i+1],{opacity:1},t);tl.to(P4.gr,{rotation:-45*(i+1),svgOrigin:'400 840',duration:.25,ease:'back.out(2)'},t);});jarum(P4.sp,A(3,4.07)-.2,62,-30,1);
pop(P4.m,A(3,5.21)-.1,.36);larangOn(P4.x,A(3,5.86)-.1,.3);pop(P4.r,A(3,7.33)-.1,.36);tarikTuas(P4.tu,A(3,7.83),3,.16);pop(P4.ok,A(3,8.59),.3);
/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,540,1020,1.12);tl.fromTo(P5.d,{y:0},{y:220,duration:.4,repeat:6,ease:'none',immediateRender:false},T[4]-.1);tl.fromTo(P5.d,{y:0},{y:330,duration:1.6,ease:'power2.out',immediateRender:false},T[4]+2.7);
pop(P5.ic,T[4]-.05,.32);cincinOn(P5.rg,A(4,0.5),100,180,2);pop(P5.ar,A(4,2.52)-.1,.3);tl.to(P5.m.b,{x:-250,y:-90,duration:1.5,ease:'power2.inOut'},A(4,2.52)+.1);tl.to(P5.m.b,{rotation:-24,transformOrigin:'50% 50%',duration:.5,yoyo:true,repeat:1,ease:'sine.inOut'},A(4,2.52)+.2);hide(P5.ar,A(4,3.42)+.3,.2);pop(P5.p,A(4,4.25)-.1,.34);
/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,...CAMT);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);show(P6.as,T[5],.2);tl.fromTo(P6.as,{y:0},{y:-40,duration:.9,yoyo:true,repeat:5,ease:'sine.inOut',immediateRender:false},T[5]);pop(P6.th.g,A(5,1.58)-.1,.36);tl.set(P6.th.m,{attr:{fill:DARAH,y:-80,height:170}},0);mercDown(P6.th,A(5,3.45),50,1.3);tl.to(P6.ht,{opacity:0,duration:1.2},A(5,3.45));hide(P6.as,A(5,4.26),.4);face(P6.b,'datar',A(5,4.26));
hide(P6.th.g,A(5,4.89)-.1,.2);pop(P6.ic[2],A(5,5.45)-.1,.34);pop(P6.ic[0],A(5,6.45)-.1,.34);pop(P6.ic[1],A(5,7.01)-.1,.34);face(P6.b,'senang',A(5,7.01));
/* ---- P7 ---- */
ponselRun(P7,P6,5.57-.25,[6.8,7.76,8.65,9.77]);pop(P7.w,T[6]-.05,.3);tl.to(P7.ck.h,{opacity:.75,duration:.9},A(6,0.46));show(P7.as,A(6,2.08)-.1,.3);tl.to(P7.as,{y:-20,duration:.6,yoyo:true,repeat:3},A(6,2.08));pop(P7.sp,A(6,2.93)-.1,.34);jarum(P7.sd,A(6,3.17),55,-50,.9);
// kembali ke awal
slide(A(6,10.51+.1),P7,P7k,'x',96);setCam(P7k,...CAMT);laju(P7k,A(6,10.51+.1),2);face(P7k.r.ch,'senang',A(6,10.51+.1));
tl.to({},{duration:.01},DUR-.01);
