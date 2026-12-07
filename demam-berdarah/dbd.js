/* ---------- perkakas episode: demam-berdarah ---------- */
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


/* ================= EPISODE: TANDA BAHAYA DEMAM BERDARAH ================= */
const AIR='#7FC4DC',DARAH='#D9443A',ANAK={who:'anak',shirt:C.gold,skin:C.skin2,pants:'#5A6E8A'};
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const ikGelas=(g,x,y,s=1)=>{PA(`M ${x-36*s} ${y-56*s} L ${x+36*s} ${y-56*s} L ${x+28*s} ${y+56*s} L ${x-28*s} ${y+56*s} Z`,'#E4F3F7',g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});PA(`M ${x-33*s} ${y-20*s} L ${x+33*s} ${y-20*s} L ${x+27*s} ${y+52*s} L ${x-27*s} ${y+52*s} Z`,AIR,g);};
const ikonJam=(g,x,y,s=1)=>{CI(x,y,54*s,C.white,g,{stroke:C.ink,'stroke-width':7*s});LN(`M ${x} ${y-32*s} L ${x} ${y} L ${x+24*s} ${y+14*s}`,C.ink,7*s,g);CI(x,y,6*s,C.coral,g);};
const plus=(g,x,y,s=1,col=C.white)=>{R(x-12*s,y-36*s,24*s,72*s,col,5*s,g);R(x-36*s,y-12*s,72*s,24*s,col,5*s,g);};
const wajah=(g,x,y,s=1,col=C.skin2,mulut='cemas')=>{CI(x,y,54*s,col,g,{stroke:C.ink,'stroke-width':4*s});PA(`M ${x-54*s} ${y-10*s} C ${x-54*s} ${y-74*s} ${x+54*s} ${y-74*s} ${x+54*s} ${y-10*s} C ${x+20*s} ${y-40*s} ${x-20*s} ${y-40*s} ${x-54*s} ${y-10*s} Z`,C.ink,g);
  CI(x-20*s,y+4*s,5*s,C.ink,g);CI(x+20*s,y+4*s,5*s,C.ink,g);LN(mulut==='buka'?`M ${x-10*s} ${y+26*s} C ${x-10*s} ${y+42*s} ${x+10*s} ${y+42*s} ${x+10*s} ${y+26*s} Z`:`M ${x-14*s} ${y+32*s} C ${x-5*s} ${y+24*s} ${x+5*s} ${y+24*s} ${x+14*s} ${y+32*s}`,C.ink,4*s,g);};
/* termometer tanpa angka: isi tinggi merah = demam, rendah hijau = turun */
function suhu(p,x,y,s=1){const g=G({opacity:0},G({transform:`translate(${x},${y}) scale(${s})`},p));CI(0,0,96,C.white,g,{stroke:C.ink,'stroke-width':5});CI(0,6,100,C.deep,g,{opacity:0});R(-17,-72,34,116,'#EEF2F4',17,g,{stroke:C.ink,'stroke-width':5});
  const b=CI(0,50,26,C.coral,g,{stroke:C.ink,'stroke-width':5}),m=R(-8,-60,16,104,C.coral,8,g);[-48,-22,4].forEach(yy=>LN(`M 24 ${yy} L 38 ${yy}`,C.ink,4,g));return {g,m,b};}
const suhuKe=(t,at,h,col,d=.8)=>{tl.to(t.m,{attr:{y:44-h,height:h},duration:d,ease:'power2.inOut'},at);tl.to([t.m,t.b],{attr:{fill:col},duration:d},at);};
function kamarAnak(sc,who){const p=sc.g;room(p,{wall:'#DCE8F0',floor:'#B98A62'});R(140,1320,36,300,C.wood2,8,p);R(150,1530,600,64,C.wood,10,p);R(170,1594,30,66,C.wood2,4,p);R(700,1594,30,66,C.wood2,4,p);R(170,1470,560,64,'#F2E7C9',14,p);EL(268,1462,96,28,C.white,p,{stroke:'#D9C29A','stroke-width':4});
  sc.a=character(p,690,1470,.8,ANAK);lie(sc.a,0);sc.a.mouth.setAttribute('d',MOUTH.cemas);R(-52,-150,104,26,C.white,10,sc.a.head.el,{stroke:'#BFDDE3','stroke-width':3});
  R(400,1384,330,100,'#9FD3E8',28,p);R(400,1384,330,26,'#BFE3F0',13,p);sc.b=character(p,850,GROUND,1.15,{who});}

/* ---- P1 ---- */
const P1=scene('kamar');{const p=P1.g;kamarAnak(P1,'bapak');P1.t=suhu(p,330,1040,1);P1.kal=iconCircle(p,560,1020,80,g=>{R(514,972,92,98,C.white,10,g,{stroke:C.ink,'stroke-width':4});R(514,972,92,28,C.coral,10,g);TX(560,1054,'3',54,C.ink,g,{'font-family':DIGI});});
  P1.sem=iconCircle(p,560,1020,80,g=>{CI(548,1020,40,'#3F9A6B',g);LN('M 530 1020 L 544 1036 L 568 1004',C.white,9,g);TX(612,1046,'?',60,C.coral,g,{'font-family':DIGI});});P1.stop=stopPalm(p,560,1020,.95);}

/* ---- P2: tanda bahaya justru muncul saat demam turun; tetap awasi ---- */
const P2=scene('awasi');{const p=P2.g;kamarAnak(P2,'bapak-p2');const k=G({},p);R(196,866,500,360,C.deep,18,k,{opacity:.2,transform:'translate(6,8)'});R(196,866,500,360,C.white,18,k,{stroke:C.ink,'stroke-width':4});
  LN('M 240 900 L 240 1180 L 660 1180',C.ink,5,k);P2.kurva=LN('M 250 1140 C 290 960 340 930 400 940 C 460 950 480 960 520 1040 C 550 1100 600 1130 650 1130',C.coral,9,k);
  P2.zona=R(480,900,180,280,C.gold,10,k,{opacity:0});P2.ex=G({opacity:0},p);excl(P2.ex,570,980,.9);P2.mata=iconCircle(p,440,1050,110,g=>ikonMata(g,440,1050,1.5));}

/* ---- P3: banyak minum sedikit-sedikit; pantau kencing 4–6 jam ---- */
const P3=scene('minum');{const p=P3.g;kamarAnak(P3,'bapak-p3');P3.gh=G({opacity:0},P3.b.Lhand.el);ikGelas(P3.gh,0,-10,.5);
  P3.gel=iconCircle(p,300,1020,92,g=>ikGelas(g,300,1020,1.2));P3.tg=[0,1,2].map(i=>{const g=G({opacity:0},p);CI(450+i*90,1020,36,C.white,g,{stroke:C.ink,'stroke-width':4});dropIcon(g,450+i*90,1024,.6,AIR);return g;});
  P3.wc=iconCircle(p,540,1030,92,g=>toiletIcon(g,536,1020,1.15));P3.jam=iconCircle(p,310,1030,92,g=>{ikonJam(g,310,1006,.8);TX(310,1098,'4–6 JAM',28,C.ink,g,{'font-family':DIGI});});P3.no=noSign(p,540,1030,100);P3.ex=G({opacity:0},p);excl(P3.ex,680,940,.7);}

/* ---- P4: sakit perut, muntah terus-menerus, mimisan / gusi berdarah ---- */
function poster(p){R(-900,-900,3200,3500,'#DCE8F0',0,p);R(300,790,480,84,C.gold,16,p,{stroke:C.ink,'stroke-width':5});TX(540,850,'TANDA BAHAYA',44,C.ink,p,{'font-family':DIGI});}
const kartu=(p,x,y,r,draw)=>{const g=G({opacity:0},p);CI(x,y+8,r+4,C.deep,g,{opacity:.2});CI(x,y,r,C.white,g,{stroke:C.coral,'stroke-width':8});draw(g);return g;};
const P4=scene('tanda-1');{const p=P4.g;poster(p);
  P4.k=[kartu(p,330,1060,130,g=>{PA('M 262 1150 C 262 990 398 990 398 1150 Z',C.gold,g,{stroke:C.ink,'stroke-width':4});CI(330,990,36,C.skin2,g,{stroke:C.ink,'stroke-width':4});LN('M 310 1090 c 0 -26 44 -26 44 0 c 0 18 -30 20 -30 2 c 0 -10 16 -10 16 0',DARAH,7,g);[[280,1040],[386,1052]].forEach(([x,y])=>SPARK(G({transform:`translate(${x},${y})`},g),.3));}),
    kartu(p,750,1060,130,g=>{wajah(g,740,1030,1.15,'#B9CF9A','buka');[[760,1100],[780,1130],[750,1140]].forEach(([x,y],i)=>dropIcon(g,x,y,.35-i*.04,'#9CCB7A'));LN('M 800 1010 a 26 26 0 1 1 -8 -20 M 794 972 L 794 992 L 774 990',C.ink,5,g);}),
    kartu(p,540,1350,130,g=>{wajah(g,540,1320,1.15,C.skin2,'cemas');EL(540,1338,10,7,sh(C.skin2,.85),g);dropIcon(g,548,1368,.34,DARAH);dropIcon(g,600,1420,.5,DARAH);R(470,1404,64,30,C.white,8,g,{stroke:C.ink,'stroke-width':4});LN('M 486 1404 L 486 1434 M 502 1404 L 502 1434 M 518 1404 L 518 1434',C.ink,3,g);R(470,1396,64,10,'#E58A9A',5,g);CI(476,1400,6,DARAH,g);})];}

/* ---- P5: lemas/gelisah, napas terengah, pucat berkeringat, tangan dingin ---- */
const P5=scene('tanda-2');{const p=P5.g;poster(p);
  P5.k=[kartu(p,330,1040,122,g=>{wajah(g,330,1030,1.2,C.skin2,'cemas');LN('M 296 1028 L 318 1034 M 364 1028 L 342 1034',C.ink,5,g);LN('M 250 1120 c 16 -14 30 14 46 0 M 364 1120 c 16 -14 30 14 46 0',C.teal,6,g);}),
    kartu(p,750,1040,122,g=>{wajah(g,716,1034,1,C.skin2,'buka');ikonAngin(g,800,1050,.9,'#4A90D9');}),
    kartu(p,330,1330,122,g=>{wajah(g,330,1324,1.2,'#EADFD2','cemas');[[262,1290],[400,1300],[392,1356]].forEach(([x,y])=>dropIcon(g,x,y,.34,AIR));}),
    kartu(p,750,1330,122,g=>{PALM(G({transform:'translate(740,1350) scale(1.25)'},g),'#BFD8F0');[0,60,120].forEach(a=>LN('M 808 1262 L 808 1318',"#4A90D9",6,g,{transform:`rotate(${a} 808 1290)`}));})];}

/* ---- P6: ada satu saja tanda → jangan tunggu besok ---- */
const P6=scene('segera');{const p=P6.g;kamarAnak(P6,'bapak-p6');P6.ex=G({opacity:0},p);excl(P6.ex,330,1040,1.3);
  P6.besok=iconCircle(p,570,1030,92,g=>{ikonJam(g,570,1030,1.1);});P6.no=noSign(p,570,1030,100);}
/* ---- 6b: segera ke rumah sakit / puskesmas ---- */
function rs(p){langit(p,'url(#skyDay)','#9AA7A8');awan(p,240,780,1);R(380,950,640,710,C.white,12,p,{stroke:'#C9D1D3','stroke-width':6});R(380,950,640,124,'#237C80',12,p);plus(p,446,1012,.8);TX(730,1034,'RUMAH SAKIT',50,C.white,p,{'font-family':DIGI});
  [[430,1120],[600,1120],[770,1120]].forEach(([x,y])=>R(x,y,130,120,'#BFDDE3',8,p,{stroke:'#8FB5BA','stroke-width':5}));R(560,1290,290,70,C.coral,12,p);TX(705,1340,'IGD',44,C.white,p,{'font-family':DIGI});R(590,1360,230,300,'#3A4A5E',8,p);R(700,1360,6,300,'#22303C',0,p);}
const P6b=scene('rs');{const p=P6b.g;rs(p);P6b.b=character(p,110,GROUND,1.15,{who:'bapak-6b'});P6b.a=character(p,250,GROUND,.75,ANAK);
  P6b.pk=iconCircle(p,330,930,84,g=>{PA('M 276 934 L 330 886 L 384 934 Z','#237C80',g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});R(288,934,84,56,C.white,4,g,{stroke:C.ink,'stroke-width':4});plus(g,330,962,.5,'#3F9A6B');});P6b.pn=[0,1].map(i=>panah(p,500+i*80,1200,0,C.gold,.8));}

/* ---- P7 ---- */
const P7=ponsel('DEMAM BERDARAH');{const g=P7.intro;P7.t=suhu(g,420,900,1.05);P7.ne=TX(540,930,'≠',90,C.gold,g,{'font-family':DIGI,opacity:0});
  P7.sem=G({opacity:0},g);CI(660,900,74,'#3F9A6B',P7.sem,{stroke:C.white,'stroke-width':6});LN('M 628 900 L 652 926 L 694 874',C.white,14,P7.sem);
  {const c=P7.cards[0];ikonMata(c.g,c.cx,c.cy,1.15);}
  {const c=P7.cards[1];ikGelas(c.g,c.cx-14,c.cy,1.1);dropIcon(c.g,c.cx+48,c.cy+10,.5,AIR);}
  {const c=P7.cards[2];excl(c.g,c.cx,c.cy+6,1.05);}
  {const c=P7.cards[3];R(c.cx-62,c.cy-54,124,116,C.white,8,c.g,{stroke:C.ink,'stroke-width':4});R(c.cx-62,c.cy-54,124,34,'#237C80',8,c.g);plus(c.g,c.cx,c.cy+22,.7,C.coral);}}
const P7k=scene('kamar-akhir');kamarAnak(P7k,'bapak');

/* ================= KOREOGRAFI ================= */
const T=[0, 9.9, 17.06, 26.6, 32.74, 40.36, 47.54, 58.07];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,540,1250,1.15);idle(P1.b,0);face(P1.b,'cemas',0);breath(P1.a,.2,6,.7);
// "Anakmu demam tinggi sudah tiga hari"
pop(P1.t.g,A(0,0.4),.36);pop(P1.kal,A(0,1.47),.34);
// "lalu hari ini demamnya turun"
suhuKe(P1.t,A(0,3.0),30,'#3F9A6B',.9);
// "Kamu lega dan mengira dia sudah sembuh"
face(P1.b,'senang',A(0,4.54));rot(P1.b.Larm,A(0,4.54),30,.3);rot(P1.b.Rarm,A(0,4.54),-30,.3);hide(P1.kal,A(0,4.98),.2);pop(P1.sem,A(0,5.93)-.2,.34);
// "Berhenti memantaunya?"
rot(P1.b.Larm,A(0,6.72),0,.3);rot(P1.b.Rarm,A(0,6.72),0,.3);walk(P1.b,A(0,6.72)+.1,1.1,110);
// "Jangan dulu."
hide(P1.sem,A(0,8.32)-.3,.2);pop(P1.stop,A(0,8.32),.36);face(P1.b,'kaget',A(0,8.32)+.05);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,540,1250,1.15);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);breath(P2.a,T[1],5,.7);
drawOn(P2.kurva,A(1,0.0)+.1,1.6);
// "tanda bahaya justru bisa muncul saat demam mulai turun"
pop(P2.ex,A(1,1.34),.34);tl.fromTo(P2.zona,{opacity:0},{keyframes:{opacity:[0,.45,.2,.45,.2,.45]},duration:1.6,ease:'none',immediateRender:false},A(1,3.07));
// "Jadi tetap awasi dia dengan ketat"
pop(P2.mata,A(1,5.36)-.1,.36);tl.to(P2.mata,{scale:1.1,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1},A(1,6.36));tl.to(P2.b.head,{r:-8,duration:.3,onUpdate:P2.b.head.apply},A(1,5.36));

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,540,1250,1.15);idle(P3.b,T[2]);face(P3.b,'datar',T[2]);breath(P3.a,T[2],7,.7);
// "Beri dia banyak minum, sedikit demi sedikit tapi sering"
tl.set(P3.gh,{opacity:1},A(2,0.0));rot(P3.b.Larm,A(2,0.0),62,.35);pop(P3.gel,A(2,0.95),.34);[A(2,1.55),A(2,2.14),A(2,2.73)].forEach((t,i)=>pop(P3.tg[i],t,.28));
// "dan perhatikan buang air kecilnya"
hide([P3.gel,...P3.tg],A(2,3.28),.2);rot(P3.b.Larm,A(2,3.28),0,.35);tl.set(P3.gh,{opacity:0},A(2,3.28)+.3);pop(P3.wc,A(2,4.06),.34);
// "Kalau dalam empat sampai enam jam tidak kencing, itu tanda bahaya"
pop(P3.jam,A(2,6.01)-.1,.34);pop(P3.no,A(2,7.07),.34);pop(P3.ex,A(2,8.24),.34);face(P3.b,'kaget',A(2,8.24));

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1180,1.2);[A(3,1.79),A(3,2.67),A(3,4.04)].forEach((t,i)=>{pop(P4.k[i],t,.36);tl.to(P4.k[i],{scale:1.06,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1},t+.5);});

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,540,1180,1.2);[A(4,1.41),A(4,2.8),A(4,4.61),A(4,6.22)].forEach((t,i)=>{pop(P5.k[i],t,.36);tl.to(P5.k[i],{scale:1.06,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1},t+.5);});

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,540,1250,1.15);idle(P6.b,T[5]);face(P6.b,'cemas',T[5]);breath(P6.a,T[5],3,.7);
pop(P6.ex,A(5,0.61),.36);face(P6.b,'kaget',A(5,0.61));pop(P6.besok,A(5,2.09),.34);pop(P6.no,A(5,2.44),.34);
// "Segera bawa dia ke rumah sakit atau puskesmas terdekat"
slide(A(5,3.63)-.3,P6,P6b,'x',96);setCam(P6b,600,1250,1.15);face(P6b.b,'datar',A(5,3.63));P6b.a.mouth.setAttribute('d',MOUTH.cemas);
walk(P6b.b,A(5,3.63),1.6,170);walk(P6b.a,A(5,3.63),1.6,260);P6b.pn.forEach((a,i)=>{show(a,A(5,4.04)+i*.1,.2);hide(a,A(5,4.64)+.5,.2);});pop(P6b.pk,A(5,5.58),.36);

/* ---- P7 ---- */
ponselRun(P7,P6b,3.83-.25,[5.06,6.07,7.07,8.31]);
// "Demam yang turun pada demam berdarah belum tentu berarti sembuh"
pop(P7.t.g,A(6,.1),.4);suhuKe(P7.t,A(6,0.57),30,'#3F9A6B',.7);pop(P7.ne,A(6,1.97),.36);pop(P7.sem,A(6,3.04),.36);
// kembali ke awal
slide(A(6,9.33+.1),P7,P7k,'x',96);setCam(P7k,540,1250,1.15);face(P7k.b,'cemas',A(6,9.33+.1));
tl.to({},{duration:.01},DUR-.01);
