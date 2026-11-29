/* ---------- perkakas episode: keracunan-makanan ---------- */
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

/* ============ PANGGUNG 1 — acara kantor: nasi kotak; melilit, mual, muntah & diare; obat sembarangan? jangan dulu ============ */
function kantor(p){const o={};room(p,{wall:'#DCE6E4',floor:'#9AA7A8'});windowAt(p,-120,900);
  const bn=G({},p);LN('M 300 860 L 360 900 M 1000 860 L 940 900',C.ink,4,bn);R(360,880,580,96,C.gold,14,bn);TX(650,944,'ACARA KANTOR',46,C.ink,bn,{'font-family':DIGI});
  [[330,870],[970,870]].forEach(([x,y],i)=>CI(x,y,22,[C.coral,C.mint][i],p));
  o.rekan=character(p,880,GROUND,1.15,REKAN);table(p,560,1000,1420,C.wood);o.box=nasiKotak(p,780,1420,.9);o.box2=nasiKotak(p,930,1420,.7);return o;}
const P1=scene('kantor');{const p=P1.g;Object.assign(P1,kantor(p));
  P1.b=character(p,380,GROUND,1.25,{who:'bapak'});P1.tint=sickTint(P1.b);
  P1.tw=bellyTwist(p,400,1500);P1.q=swirlQ(p,380,1170);
  P1.bub=bubble(p,620,1080,110,'#DCEFF5');toiletIcon(P1.bub.inn,620,1080,1.1);
  P1.pills=G({opacity:0},p);pillStrip(P1.pills,640,1404,.8,-8);bottle(P1.pills,720,1420,.7);pillStrip(P1.pills,600,1412,.7,14);
  P1.inHand=G({opacity:0},P1.b.Rhand.el);pillStrip(P1.inHand,10,20,.6,80);
  P1.stop=G({opacity:0},G({transform:'translate(560,1130)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2 — tanda keracunan makanan; berhenti makan; berbaring & istirahat ============ */
const P2=scene('tanda');{const p=P2.g;room(p,{wall:'#DCE6E4',floor:'#9AA7A8'});windowAt(p,-120,900);table(p,200,1000,1420,C.wood);
  P2.box=nasiKotak(p,560,1420,1.3);P2.warn=G({opacity:0},p);excl(P2.warn,560,1040,1.2);
  P2.hand=bigHand(p,780,1330,-1,C.teal);P2.no=noSign(p,380,1250,140);}
const P2b=scene('sofa');{const p=P2b.g;room(p);windowAt(p,560,860);sofa(p,300,940);
  P2b.pil=EL(360,GROUND-130,60,30,C.white,p);P2b.b=character(p,900,GROUND,1.1,{who:'bapak-p2'});P2b.tint=sickTint(P2b.b);tl.set(P2b.tint,{opacity:.35},0);
  frontSofa(p,300,940);P2b.z=zzz(p,560,1240);
  P2b.ok=okSign(p,820,1220,58);}

/* ============ PANGGUNG 3 — kehilangan cairan; minum sedikit demi sedikit tapi sering ============ */
const P3=scene('minum');{const p=P3.g;room(p);windowAt(p,560,860);sofa(p,120,620);
  P3.b=character(p,330,GROUND-10,1.15,{who:'bapak-p3'});sit(P3.b);P3.tint=sickTint(P3.b);tl.set(P3.tint,{opacity:.35},0);frontSofa(p,120,620);
  P3.dg=dropGauge(p,760,1150,1.3);P3.out=[0,1,2].map(i=>{const g=G({opacity:0},p);dropIcon(g,700+i*60,1330,.5,'#4A90D9');return g;});
  P3.gl=G({opacity:0},P3.b.Lhand.el);{const c=glassAt(G({transform:'rotate(130) translate(0,60) scale(.8)'},P3.gl),0,0,1,.7);P3.glw=c.w;}
  P3.ok=okSign(p,760,1370,52);}

/* ============ PANGGUNG 4 — oralit: ganti cairan & garam tubuh; seduh sesuai petunjuk ============ */
const P4=scene('oralit');{const p=P4.g;room(p);windowAt(p,-100,860);table(p,120,1000,1440,C.wood);
  P4.gl=glassAt(p,680,1440,1.5,.75);P4.sc=sachet(p,400,1350,1.15);
  P4.powder=[0,1,2,3,4,5].map(i=>CI(600+i*12,1180,6,C.white,p,{opacity:0}));
  P4.spoon=G({opacity:0},p);LN('M 690 1080 L 660 1380',C.metal,10,P4.spoon);
  P4.sp=[[560,1060,.6],[800,1100,.45]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});
  P4.bub=bubble(p,560,1000,150,'#DCEFF5');P4.dg=dropGauge(P4.bub.inn,520,1010,.9);tl.set(P4.dg.o,{opacity:1},0);
  P4.salt=[[600,960],[630,1010],[600,1055]].map(([x,y])=>{const g=G({opacity:0},P4.bub.inn);R(x-14,y-14,28,28,C.white,4,g,{stroke:'#9AB0B8','stroke-width':4,transform:`rotate(20 ${x} ${y})`});return g;});
  P4.ok=okSign(p,520,1180,52);}

/* ============ PANGGUNG 5 — jangan obat penghenti diare tanpa saran dokter; demam / diare berdarah ============ */
const P5=scene('obat');{const p=P5.g;room(p);windowAt(p,560,860);
  P5.b=character(p,300,GROUND,1.2,{who:'bapak-p5'});P5.tint=sickTint(P5.b);tl.set(P5.tint,{opacity:.3},0);
  P5.bub=bubble(p,640,1060,150,'#F3E2C0');pillStrip(P5.bub.inn,600,1040,1.1,-10);bottle(P5.bub.inn,700,1130,.9);
  P5.no=noSign(p,640,1060,150);
  P5.fev=iconCircle(p,520,1030,96,g=>{const t=thermo(g,520,1040,.62);tl.set(t.g,{opacity:1},0);t.m.setAttribute('fill','#D9443A');g.querySelectorAll('circle')[3].setAttribute('fill','#D9443A');});
  P5.bld=iconCircle(p,760,1080,96,g=>dropIcon(g,760,1080,1.4));}
/* ---- 5b: simpan sisa makanan; jangan dibuang ---- */
const P5b=scene('simpan');{const p=P5b.g;room(p,{wall:'#E4EEE6',floor:'#B98A62'});R(-900,1380,1500,40,'#C9D1D3',6,p);R(-900,1420,1500,240,'#A9B5B3',0,p);
  P5b.box=nasiKotak(p,380,1380,1.1);
  P5b.bag=G({opacity:0},p);PA('M 250 1384 L 270 1200 C 300 1170 460 1170 490 1200 L 510 1384 Z','#DDEFF5',P5b.bag,{opacity:.55,stroke:'#9AB0B8','stroke-width':5});
  P5b.knot=G({opacity:0},p);PA('M 350 1190 C 360 1130 400 1130 410 1190 Z','#DDEFF5',P5b.knot,{stroke:'#9AB0B8','stroke-width':5});
  P5b.ok=okSign(p,380,1080,56);
  P5b.bin=G({opacity:0},p);trashBin(P5b.bin,760,1640,1.3);P5b.no=noSign(p,760,1500,120);}

/* ============ PANGGUNG 6 — puskesmas / IGD; tanda bahaya; telepon 119 ============ */
const P6=scene('puskesmas');{const p=P6.g;R(-900,-900,3200,2700,'url(#skyDay)',0,p);R(-900,GROUND,3200,1000,'#9AA7A8',0,p);
  R(0,1040,1080,620,C.white,0,p);PA('M -40 1050 L 540 880 L 1120 1050 Z',C.teal,p);R(-40,1040,1160,24,sh(C.teal,.8),0,p);
  [[60,1160],[820,1160]].forEach(([x,y])=>windowAt(p,x,y));R(400,1300,280,360,'#BFDDE3',8,p,{stroke:C.ink,'stroke-width':5});LN('M 540 1300 L 540 1660',C.ink,5,p);
  P6.sign=G({},p);R(330,960,420,80,'#2E8B57',12,P6.sign);TX(540,1015,'PUSKESMAS',44,C.white,P6.sign,{'font-family':DIGI});
  P6.igd=G({},p);R(470,1210,140,60,'#D9443A',10,P6.igd);TX(540,1253,'IGD',40,C.white,P6.igd,{'font-family':DIGI});
  P6.i=character(p,310,GROUND,1.05,{...ISTRI,who:'istri-p6'});P6.b=character(p,200,GROUND,1.1,{who:'bapak-p6'});P6.tint=sickTint(P6.b);tl.set(P6.tint,{opacity:.35},0);}
const P6b=scene('bahaya');{const p=P6b.g;room(p);windowAt(p,560,860);sofa(p,200,840);
  P6b.b=character(p,800,GROUND,1.05,{who:'bapak-p6b'});lie(P6b.b,106);P6b.tint=sickTint(P6b.b);tl.set(P6b.tint,{opacity:.4},0);P6b.b.eyes.sy=.4;P6b.b.eyes.apply();P6b.b.mouth.setAttribute('d',MOUTH.cemas);
  frontSofa(p,200,840);
  P6b.i=character(p,880,GROUND,1.1,{...ISTRI,who:'istri-p6b'});P6b.ph=G({opacity:0},P6b.i.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6b.ph);R(-15,-14,30,50,'#7FB8D6',4,P6b.ph);
  P6b.ic=[
    iconCircle(p,360,960,92,g=>{const c=glassAt(g,360,1010,.75,.6);tl.set(c.g,{opacity:1},0);LN('M 310 900 L 410 1010 M 410 900 L 310 1010',C.coral,12,g);}),
    iconCircle(p,600,960,92,g=>batteryLow(g,600,960,1.1)),
    iconCircle(p,360,1180,92,g=>{toiletIcon(g,350,1180,.85);dropIcon(g,410,1140,.4,'#E8C547');}),
    iconCircle(p,600,1180,92,g=>dropIcon(g,600,1190,1.4))];
  P6b.bub=bubble(p,700,1020,130,'#16243A');{const g=P6b.bub.inn;R(620,920,160,200,'#22303C',18,g);R(634,938,132,164,'#D9443A',10,g);TX(700,1040,'119',58,C.white,g,{'font-family':DIGI});
    P6b.bRings=[0,1].map(i=>CI(700,1020,70,'none',g,{stroke:'#FFD877','stroke-width':5,opacity:0}));}}

/* ============ PANGGUNG 7 — layar ponsel: membaik 1–2 hari; empat urutan; lalu kantor (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#D9E2EA',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#E8EEF3',p,{opacity:.8}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'KERACUNAN MAKANAN',26,C.gold,scr,{'font-family':DIGI});
  P7.intro=G({},scr);
  P7.cal=[0,1].map(i=>{const g=G({opacity:0},P7.intro),x=450+i*180,y=820;R(x-74,y-80,148,170,C.cream,14,g);R(x-74,y-80,148,44,C.coral,14,g);R(x-74,y-50,148,14,C.coral,0,g);
    if(i===0){CI(x,y+20,34,C.gold,g);}else{PA(`M ${x+10} ${y-16} A 40 40 0 1 0 ${x+30} ${y+50} A 32 32 0 1 1 ${x+10} ${y-16} Z`,'#5A6FA8',g);}return g;});
  P7.num=G({opacity:0},P7.intro);TX(540,1010,'1–2',70,C.mint,P7.num,{'font-family':DIGI});TX(540,1070,'HARI',40,C.mint,P7.num,{'font-family':DIGI});
  P7.okI=okSign(P7.intro,540,1180,54);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.mint,'#9FD3E8',C.gold,C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-76,y-10,152,50,'#3A6EA5',16,c.g);R(x-76,y-44,152,40,'#2E5A88',16,c.g);EL(x-44,y-14,26,16,C.white,c.g);R(x-30,y-22,96,22,C.teal,10,c.g);CI(x-50,y-26,18,C.skin,c.g);TX(x+50,y-50,'z',30,C.ink,c.g,{'font-family':HAND});}
  {const c=P7.cards[1],x=c.cx,y=c.cy;const gl=glassAt(c.g,x-10,y+50,.75,.6);[[x+48,y-46],[x+60,y-10]].forEach(([a,b])=>dropIcon(c.g,a,b,.32,'#4A90D9'));}
  {const c=P7.cards[2],x=c.cx,y=c.cy;const s=sachet(c.g,x,y,.68);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;excl(c.g,x,y+6,.9);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('kantor-akhir');{const p=P7k.g;Object.assign(P7k,kantor(p));P7k.b=character(p,380,GROUND,1.25,{who:'bapak'});}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,9.64,15.89,24.31,32.56,41.98,53.20,64.25];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,580,1250,1.2);
idle(P1.b,0);face(P1.b,'senang',0);idle(P1.rekan,0);face(P1.rekan,'senang',0);
// "Habis makan nasi kotak di acara kantor"
tl.to(P1.box.lid,{y:-4,duration:.3,yoyo:true,repeat:3},A(0,.4));
// "perutmu melilit"
rot(P1.b.Larm,A(0,2.4),-38,.35);rot(P1.b.Lfore,A(0,2.4),-75,.35);face(P1.b,'cemas',A(0,2.45));show(P1.tw,A(0,2.5),.2);
tl.to(P1.tw,{rotation:360,transformOrigin:'50% 50%',duration:1.2,ease:'none'},A(0,2.5));shiver(P1.b,A(0,2.5),.9,3);
// "mual"
tl.to(P1.tint,{opacity:.45,duration:.3},A(0,3.45));pop(P1.q.g,A(0,3.5),.3);spin(P1.q.s,A(0,3.5),1.4);hide(P1.tw,A(0,3.6),.3);
// "lalu muntah dan diare"
rot(P1.b.torso,A(0,4.1),-8,.3);pop(P1.bub.w,A(0,4.2),.35,'0% 100%');face(P1.rekan,'kaget',A(0,4.3));hide([P1.bub.w,P1.q.g],A(0,5.6),.25);rot(P1.b.torso,A(0,5.6),0,.3);
// "Langsung minum obat sembarangan?"
pop(P1.pills,A(0,5.95),.35);cam(P1,A(0,5.9),540,1260,1.3,.7,'power2.inOut');rot(P1.b.Larm,A(0,6.2),0,.3);rot(P1.b.Lfore,A(0,6.2),0,.3);
rot(P1.b.Rarm,A(0,6.4),-55,.4);show(P1.inHand,A(0,6.8),.15);face(P1.rekan,'cemas',A(0,6.6));
// "Jangan dulu."
pop(P1.stop,A(0,8.05),.36);face(P1.b,'kaget',A(0,8.08));hide(P1.inHand,A(0,8.2),.2);rot(P1.b.Rarm,A(0,8.2),0,.3);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,560,1260,1.25);
// "Itu bisa jadi tanda keracunan makanan"
pop(P2.warn,A(1,.3),.35);jiggle(P2.warn,A(1,.7),1.2,6,{origin:'50% 100%'});
// "Berhenti makan dulu"
tl.fromTo(P2.hand,{x:300},{x:0,duration:.4,ease:'power2.out',immediateRender:false},A(1,2.6));tl.to(P2.box.g,{x:-138,duration:.4,ease:'power2.out'},A(1,3.0));tl.to(P2.hand,{x:-180,duration:.4,ease:'power2.out'},A(1,3.0));pop(P2.no,A(1,3.3),.32);
// "lalu berbaring dan istirahat"
slide(A(1,3.95),P2,P2b,'x',96);setCam(P2b,620,1320,1.15);idle(P2b.b,A(1,4.0));face(P2b.b,'cemas',A(1,4.0));
lieDown(P2b.b,A(1,4.3),106,.8);tl.to(P2b.b.eyes,{sy:.06,duration:.2,onUpdate:P2b.b.eyes.apply},A(1,5.4));face(P2b.b,'datar',A(1,5.3));
P2b.z.forEach((z,i)=>tl.fromTo(z,{opacity:0,y:20},{opacity:1,y:0,duration:.35,ease:'power2.out',immediateRender:false},A(1,5.3)+i*.18));

/* ---- P3 ---- */
cut(T[2],P2b,P3);setCam(P3,500,1300,1.15);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);
// "Muntah dan diare membuat tubuh kehilangan banyak cairan"
pop(P3.dg.o,A(2,.2),.35);lvl(P3.dg,A(2,.6),.25,2.2);P3.out.forEach((d,i)=>tl.fromTo(d,{opacity:1,y:-80},{opacity:0,y:120,duration:.8,repeat:1,ease:'power1.in',immediateRender:false},A(2,.8)+i*.25));
// "Minum air sedikit demi sedikit, tapi sering"
sipTo(P3.b,A(2,3.3),false,.25);show(P3.gl,A(2,3.5),.2);[[3.7,4.5],[5.5,6.05],[6.4,7.0]].forEach(([u,d],i)=>{sipTo(P3.b,A(2,u),true,.3);sipTo(P3.b,A(2,d),false,.3);lvl(P3.dg,A(2,d),.25+.18*(i+1),.4);
  tl.to(P3.glw,{attr:{y:-120*(.7-.15*(i+1))},duration:.3},A(2,u+.3));});
// "supaya tidak memicu mual lagi"
tl.to(P3.tint,{opacity:.1,duration:.6},A(2,6.6));face(P3.b,'senang',A(2,7.0));pop(P3.ok,A(2,7.1),.32);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1290,1.3);
// "Lebih baik lagi, minum oralit"
pop(P4.sc.o,A(3,.2),.35);P4.sp.forEach((s,i)=>pop(s,A(3,.5)+i*.15,.3));
tl.to(P4.sc.j,{x:120,y:-170,r:-110,duration:.5,ease:'power2.inOut',onUpdate:P4.sc.j.apply},A(3,1.2));
P4.powder.forEach((d,i)=>tl.fromTo(d,{opacity:1,attr:{cy:1180}},{opacity:.2,attr:{cy:1340},duration:.5,repeat:1,ease:'power1.in',immediateRender:false},A(3,1.7)+i*.08));
tl.to(P4.sc.j,{x:0,y:0,r:0,duration:.4,ease:'power2.inOut',onUpdate:P4.sc.j.apply},A(3,2.9));
// "karena oralit juga mengganti garam tubuh yang ikut terbuang"
pop(P4.bub.w,A(3,2.35),.4,'50% 100%');tl.set(P4.dg.w,{attr:{y:110-220*.25}},A(3,2.3));lvl(P4.dg,A(3,3.0),.8,1.4);P4.salt.forEach((s,i)=>pop(s,A(3,3.4)+i*.3,.3));
show(P4.spoon,A(3,3.0),.2);tl.to(P4.spoon,{x:16,duration:.18,yoyo:true,repeat:9,ease:'sine.inOut'},A(3,3.1));hide(P4.spoon,A(3,5.0),.2);
// "Seduh sesuai petunjuk di bungkusnya"
hide(P4.bub.w,A(3,5.6),.25);cam(P4,A(3,5.7),420,1320,1.6,.6,'power2.inOut');
tl.to(P4.sc.j,{sx:0,duration:.18,ease:'power1.in',onUpdate:P4.sc.j.apply},A(3,5.9));tl.set(P4.sc.f,{opacity:0},A(3,6.08));tl.set(P4.sc.b,{opacity:1},A(3,6.08));
tl.to(P4.sc.j,{sx:1,duration:.18,ease:'power1.out',onUpdate:P4.sc.j.apply},A(3,6.08));tl.to(P4.ok,{x:-40,y:90,duration:.01},A(3,6.5));pop(P4.ok,A(3,6.9),.32);

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,520,1300,1.2);idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);
// "Jangan minum obat penghenti diare tanpa saran dokter"
pop(P5.bub.w,A(4,.2),.4,'0% 100%');pop(P5.no,A(4,1.4),.32);
// "apalagi kalau ada demam atau diarenya berdarah"
hide([P5.bub.w,P5.no],A(4,3.0),.25);pop(P5.fev,A(4,3.6),.35);pop(P5.bld,A(4,4.6),.35);face(P5.b,'kaget',A(4,4.6));
// "Simpan sisa makanannya"
slide(A(4,5.82),P5,P5b,'x',96);setCam(P5b,520,1260,1.25);
show(P5b.bag,A(4,6.3),.3);tl.fromTo(P5b.bag,{y:-200},{y:0,duration:.45,ease:'power2.out',immediateRender:false},A(4,6.3));pop(P5b.knot,A(4,6.9),.3);pop(P5b.ok,A(4,7.2),.32);
// "jangan dibuang dulu"
pop(P5b.bin,A(4,7.8),.3);pop(P5b.no,A(4,8.1),.3);

/* ---- P6 ---- */
slide(T[5]-.28,P5b,P6,'x',96);setCam(P6,540,1240,1.15);idle(P6.i,T[5]);face(P6.i,'cemas',T[5]);face(P6.b,'cemas',T[5]);
// "Segera ke puskesmas atau IGD"
walk(P6.i,A(5,.1),1.8,90);walk(P6.b,A(5,.1),1.8,90);pop(P6.igd,A(5,1.1),.3);tl.to(P6.sign,{scale:1.06,svgOrigin:'540 1000',duration:.2,yoyo:true,repeat:1},A(5,.5));
// "kalau muntah terus sampai tidak bisa minum, sangat lemas, jarang buang air kecil, atau diare berdarah"
slide(A(5,2.2),P6,P6b,'x',96);setCam(P6b,580,1220,1.15);idle(P6b.i,A(5,2.3));face(P6b.i,'cemas',A(5,2.3));breath(P6b.b,A(5,2.3),5,.8);
[2.9,4.3,5.35,6.65].forEach((s,i)=>pop(P6b.ic[i],A(5,s),.35));
// "Kalau gawat, telepon 119"
hide(P6b.ic,A(5,7.9),.25);rot(P6b.i.Rarm,A(5,8.1),-160,.35);rot(P6b.i.Rfore,A(5,8.1),-50,.35);show(P6b.ph,A(5,8.2),.15);
pop(P6b.bub.w,A(5,8.6),.4,'100% 100%');P6b.bRings.forEach((r,i)=>tl.fromTo(r,{attr:{r:70},opacity:.9},{attr:{r:130},opacity:0,duration:.8,repeat:1,ease:'sine.out',immediateRender:false},A(5,9.2)+i*.4));

/* ---- P7 ---- */
cut(T[6],P6b,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "Kebanyakan keracunan makanan ringan membaik dalam 1–2 hari"
P7.cal.forEach((c,i)=>pop(c,A(6,.4)+i*.3,.35));pop(P7.num,A(6,2.4),.38);pop(P7.okI,A(6,3.2),.32);
// "Ingat urutannya"
hide(P7.intro,A(6,4.3),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'KERACUNAN MAKANAN';}},A(6,4.5));}
P7.slots.forEach((g,i)=>pop(g,A(6,4.6)+i*.09,.3));
[5.72,6.6,8.0,8.68].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke kantor (sama dengan awal P1)
slide(A(6,9.95),P7,P7k,'x',96);setCam(P7k,580,1250,1.2);idle(P7k.b,A(6,9.95));face(P7k.b,'senang',A(6,9.95));idle(P7k.rekan,A(6,9.95));face(P7k.rekan,'senang',A(6,9.95));
tl.to({},{duration:.01},DUR-.01);
