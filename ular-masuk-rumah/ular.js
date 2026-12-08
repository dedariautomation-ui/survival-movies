/* ---------- perkakas episode: ular-masuk-rumah ---------- */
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

/* ================= EPISODE: ULAR MASUK RUMAH ================= */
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
const HIJAU='#3F9A6B',ABU='#6B7480',ULAR='#8A9A3A',CAM=[540,1430,1.15];
function ular(p,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},p),g=G({},o);EL(0,-16,80,22,ULAR,g,{stroke:C.ink,'stroke-width':5});EL(0,-40,58,18,sh(ULAR,1.14),g,{stroke:C.ink,'stroke-width':5});[-40,-12,16,44].forEach(d=>LN(`M ${d} -30 l 8 22`,sh(ULAR,.7),5,g));
  const h=G({},g);LN('M 16 -54 C 38 -72 42 -92 48 -104',C.ink,27,h);LN('M 16 -54 C 38 -72 42 -92 48 -104',ULAR,18,h);EL(58,-112,25,17,ULAR,h,{stroke:C.ink,'stroke-width':5});CI(65,-116,4.5,C.ink,h);LN('M 81 -110 l 16 -5 m -16 5 l 14 8',DARAH,3.5,h);return {o,g,h};}
const ularI=(g,x,y,s=1)=>{LN(`M ${x-50*s} ${y+26*s} c ${20*s} ${-40*s} ${30*s} ${30*s} ${50*s} ${-6*s} s ${20*s} ${-50*s} ${44*s} ${-40*s}`,C.ink,19*s,g);LN(`M ${x-50*s} ${y+26*s} c ${20*s} ${-40*s} ${30*s} ${30*s} ${50*s} ${-6*s} s ${20*s} ${-50*s} ${44*s} ${-40*s}`,ULAR,12*s,g);EL(x+50*s,y-22*s,15*s,11*s,ULAR,g,{stroke:C.ink,'stroke-width':4*s});CI(x+55*s,y-25*s,3*s,C.ink,g);};
const sapu=(p,x,y,r=0,s=1)=>{const g=G({transform:`translate(${x},${y}) rotate(${r}) scale(${s})`},p);LN('M 0 0 L 0 -300',C.wood,12,g);PA('M -34 0 L 34 0 L 46 62 L -46 62 Z',C.gold,g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});[-18,0,18].forEach(d=>LN(`M ${d} 14 L ${d*1.3} 56`,'#C8922E',4,g));return g;};
const damkar=(g,x,y,s=1)=>{R(x-64*s,y-22*s,90*s,46*s,DARAH,6*s,g,{stroke:C.ink,'stroke-width':4*s});R(x+26*s,y-36*s,42*s,60*s,DARAH,8*s,g,{stroke:C.ink,'stroke-width':4*s});R(x+38*s,y-26*s,22*s,20*s,'#CFE8EE',3*s,g);R(x+38*s,y-48*s,16*s,12*s,BIRU,3*s,g);
  LN(`M ${x-58*s} ${y-34*s} L ${x+16*s} ${y-34*s} M ${x-58*s} ${y-44*s} L ${x+16*s} ${y-44*s}`,C.ink,4*s,g);CI(x-38*s,y+26*s,13*s,C.ink,g);CI(x+42*s,y+26*s,13*s,C.ink,g);};
function kucing(p,x,y){const o=G({transform:`translate(${x},${y})`},p),g=G({},o),c='#E0A23A';LN('M -46 -40 C -80 -50 -76 -96 -60 -100',c,11,g);EL(0,-36,50,28,c,g,{stroke:C.ink,'stroke-width':4});[-28,-8,14,32].forEach(d=>R(d-6,-16,12,18,c,5,g,{stroke:C.ink,'stroke-width':3}));
  PA('M -62 -86 L -56 -112 L -40 -92 Z M -30 -92 L -16 -112 L -10 -86 Z',c,g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});CI(-36,-70,27,c,g,{stroke:C.ink,'stroke-width':4});CI(-46,-72,4,C.ink,g);CI(-27,-72,4,C.ink,g);return g;}
function dapur(sc,bx=300,ux=780){const p=sc.g;room(p,{wall:'#F1E3C8',floor:'#C9B28A'});R(626,1362,328,24,C.wood,6,p);R(640,1384,300,222,'#7A9AA8',8,p,{stroke:C.ink,'stroke-width':4});LN('M 790 1392 L 790 1598',C.ink,4,p);CI(770,1496,8,C.gold,p);CI(810,1496,8,C.gold,p);R(656,1604,18,56,C.wood2,4,p);R(906,1604,18,56,C.wood2,4,p);
  R(690,1296,120,66,'#C9D1D3',10,p,{stroke:C.ink,'stroke-width':4});R(676,1286,148,14,'#8E9A9C',6,p);sc.sp=sapu(p,520,1596,7);sc.u=ular(p,ux,GROUND,1);sc.b=character(p,bx,GROUND,1.05,{who:sc.name});}

/* ---- P1 ---- */
const P1=scene('dapur');dapur(P1);{const p=P1.g;P1.u.o.setAttribute('opacity',0);
  P1.bb=bubbleL(p,520,1150,98);ularI(P1.bb.inn,540,1180,.8);sapu(P1.bb.inn,470,1130,-50,.42);[[560,1110],[590,1140],[530,1090]].forEach(([x,y])=>SPARK(G({transform:`translate(${x},${y})`},P1.bb.inn),.22));P1.stop=stopPalm(p,520,1150,.92);}
/* ---- P2: tenang, mundur pelan ---- */
const P2=scene('mundur');dapur(P2,480);{const p=P2.g;P2.ht=heartIcon(p,380,1140,1.3);P2.ar=panah(p,330,1560,180,HIJAU,1);
  P2.ic=iconCircle(p,560,1150,94,g=>{ularI(g,548,1166,1.05);excl(g,612,1104,.36);});}
/* ---- P3: jauhkan anak & hewan ---- */
const P3=scene('jauhkan');{const p=P3.g;dapur(P3,470);R(96,1080,250,580,C.wood2,8,p);R(112,1096,218,564,'#3F4B57',4,p);P3.kc=kucing(p,650,GROUND);P3.an=character(p,570,GROUND,.68,{who:'anak',shirt:C.gold,skin:C.skin2});P3.ok=okSign(p,640,1160,44);
  p.appendChild(P3.b.sd);p.appendChild(P3.b.place);}
/* ---- P4: jangan tangkap / usir sendiri ---- */
const P4=scene('jangan');dapur(P4);{const p=P4.g;P4.t=iconCircle(p,470,1150,90,g=>{ularI(g,476,1160,.8);R(396,1124,60,26,C.teal,10,g);EL(462,1138,22,17,C.skin,g,{stroke:C.ink,'stroke-width':3});});P4.n1=noSign(p,470,1150,96);
  P4.us=iconCircle(p,670,1150,90,g=>{ularI(g,690,1176,.62);sapu(g,640,1140,-40,.4);});P4.n2=noSign(p,670,1150,96);
  P4.q=iconCircle(p,570,1150,104,g=>{ularI(g,548,1166,.9);PA('M 630 1090 C 648 1114 654 1126 654 1138 A 24 24 0 0 1 606 1138 C 606 1126 612 1114 630 1090 Z','#8BC34A',g,{stroke:C.ink,'stroke-width':4});TX(630,1220,'?',64,C.coral,g,{'font-family':DIGI});});}
/* ---- P5: awasi, ingat posisi, kolong jangan dikorek ---- */
const P5=scene('awasi');dapur(P5,250,560);{const p=P5.g;P5.mt=iconCircle(p,430,1140,80,g=>ikonMata(g,430,1140,1));
  P5.jr=G({opacity:0},p);LN('M 340 1580 L 470 1580 M 356 1566 L 340 1580 L 356 1594 M 454 1566 L 470 1580 L 454 1594',HIJAU,9,P5.jr);P5.pin=G({opacity:0},p);ikonPin(P5.pin,0,0,.9);
  P5.kr=iconCircle(p,520,1150,90,g=>{LN('M 470 1110 L 560 1186',C.wood,13,g);R(540,1170,60,34,'#3F4B57',4,g);CI(574,1186,5,C.gold,g);});P5.no=noSign(p,520,1150,96);P5.ey=G({opacity:0},p);CI(772,1638,5,C.gold,P5.ey);CI(792,1638,5,C.gold,P5.ey);}
/* ---- P6: hubungi damkar / penyelamat satwa ---- */
const P6=scene('hubungi');dapur(P6,250);{const p=P6.g;P6.ph=hpTangan(P6.b,'R');P6.dk=bubbleL(p,500,1150,100,'#16243A');damkar(P6.dk.inn,494,1150,1.1);P6.rg=[0,1].map(()=>CI(500,1150,60,'none',P6.dk.inn,{stroke:C.flame,'stroke-width':5,opacity:0}));
  P6.pt=iconCircle(p,500,1150,96,g=>{ikonOrang(g,480,1160,1.3,'#E58A3A');LN('M 548 1100 L 548 1200 q 0 16 -16 16',C.ink,8,g);ularI(g,556,1226,.34);});P6.pin=G({opacity:0},p);ikonPin(P6.pin,780,1480,.9);
  P6.r=character(p,560,GROUND,1.05,{who:'petugas',shirt:'#E58A3A',skin:C.skin2});helmet(P6.r);P6.r.place.setAttribute('opacity',0);P6.r.sd.setAttribute('opacity',0);P6.ok=okSign(p,660,1120,36);}
/* ---- P7 ---- */
const P7=ponsel('ULAR MASUK RUMAH');{const g=P7.intro;P7.gr=G({opacity:0},g);R(410,790,90,130,C.white,14,P7.gr,{stroke:C.ink,'stroke-width':5});R(410,770,90,32,'#C9D1D3',10,P7.gr,{stroke:C.ink,'stroke-width':5});[430,455,480].forEach(x=>CI(x,786,4,C.ink,P7.gr));TX(455,866,'GARAM',19,C.ink,P7.gr,{'font-family':DIGI});[[520,930],[548,952],[506,960],[536,984]].forEach(([x,y])=>CI(x,y,5,C.white,P7.gr));
  P7.no=noSign(g,455,850,92);P7.ul=G({opacity:0},g);ular(P7.ul,620,1090,.95);
  {const c=P7.cards[0];ikonOrang(c.g,c.cx-40,c.cy+6,.8,C.teal);LN(`M ${c.cx+16} ${c.cy+10} L ${c.cx-10} ${c.cy+10} M ${c.cx+2} ${c.cy-2} L ${c.cx-12} ${c.cy+10} L ${c.cx+2} ${c.cy+22}`,HIJAU,7,c.g);ularI(c.g,c.cx+54,c.cy+30,.4);}
  {const c=P7.cards[1];ikonOrang(c.g,c.cx-34,c.cy+16,.62,C.gold);ikonOrang(c.g,c.cx+18,c.cy+6,.85,C.coral);LN(`M ${c.cx+76} ${c.cy-40} l -24 0 m 12 -12 l -12 12 l 12 12`,HIJAU,7,c.g);}
  {const c=P7.cards[2];ikonMata(c.g,c.cx,c.cy-6,.95);ularI(c.g,c.cx+40,c.cy+50,.36);}
  {const c=P7.cards[3];ikonHp(c.g,c.cx-36,c.cy,.62,'');damkar(c.g,c.cx+40,c.cy+18,.6);}}
const P7k=scene('dapur-akhir');dapur(P7k);P7k.u.o.setAttribute('opacity',0);

/* ================= KOREOGRAFI ================= */
const T=[0, 8.19, 13.49, 17.19, 23.65, 31.26, 38.27, 50.46];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const desis=(u,at,n=3)=>tl.to(u.h,{rotation:-9,svgOrigin:'16 -54',duration:.3,yoyo:true,repeat:n*2-1,ease:'sine.inOut'},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,...CAM);idle(P1.b,0);face(P1.b,'senang',0);
rot(P1.b.Larm,A(0,0.51),-62,.35);rot(P1.b.Lfore,A(0,0.51),-30,.35);tl.to(P1.u.o,{opacity:1,duration:.2},A(0,2.38));desis(P1.u,A(0,2.57),4);
face(P1.b,'kaget',A(0,2.38)+.1);shake(P1,A(0,2.57),9);rot(P1.b.Larm,A(0,2.57),0,.2);rot(P1.b.Lfore,A(0,2.57),0,.2);tl.to(P1.b.root,{y:-40,duration:.16,yoyo:true,repeat:1,ease:'power2.out',onUpdate:P1.b.root.apply},A(0,2.57));face(P1.b,'cemas',A(0,3.51));
pop(P1.bb.w,A(0,4.55),.36);hide(P1.bb.w,A(0,6.6)-.2,.15);pop(P1.stop,A(0,6.6),.36);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,...CAM);face(P2.b,'cemas',0);desis(P2.u,T[1],8);
pop(P2.ht,A(1,0.34)-.1,.34);denyutS(P2.ht,A(1,0.34)+.3,2,1.15,.3);breath(P2.b,A(1,0.34),1,.4);hide(P2.ht,A(1,0.95),.2);show(P2.ar,A(1,0.95),.2);
walk(P2.b,A(1,0.95),1.56,-190);face(P2.b,'datar',A(1,1.35));hide(P2.ar,A(1,2.52)-.2,.2);pop(P2.ic,A(1,3.22)-.2,.36);shake(P2,A(1,3.22),6);denyutS(P2.ic,A(1,4.38),2,1.08,.15);

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,...CAM);face(P3.b,'cemas',0);face(P3.an,'kaget',0);desis(P3.u,T[2],5);
rot(P3.b.Rarm,T[2]+.1,70,.3);rot(P3.b.Rfore,T[2]+.1,20,.3);lari(P3.an,A(2,0.47),1.1,-330);tl.to(P3.kc,{x:-390,duration:1.1,ease:'power1.in'},A(2,1.29));tl.to(P3.kc,{y:-14,duration:.14,yoyo:true,repeat:7,ease:'sine.inOut'},A(2,1.29));
tl.to([P3.an.place,P3.an.sd],{opacity:0,duration:.2},A(2,0.47)+1.05);hide(P3.kc,A(2,1.29)+1,.2);pop(P3.ok,A(2,2.57),.3);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,...CAM);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);desis(P4.u,T[3],8);
pop(P4.t,A(3,0.82)-.2,.36);pop(P4.n1,A(3,0.82)+.2,.3);pop(P4.us,A(3,1.64)-.2,.36);pop(P4.n2,A(3,1.64)+.3,.3);shake(P4,A(3,1.64)+.3,5);
hide([P4.t,P4.n1,P4.us,P4.n2],A(3,3.04)-.1,.2);pop(P4.q,A(3,3.67),.36);denyutS(P4.q,A(3,4.99),2,1.08,.2);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,...CAM);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);desis(P5.u,T[4],4);gsap.set(P5.pin,{x:560,y:1470});
pop(P5.mt,A(4,0.0),.36);show(P5.jr,A(4,0.67),.25);pop(P5.pin,A(4,1.94)-.1,.34);hide([P5.mt,P5.jr],A(4,3.63)-.2,.2);
tl.to(P5.u.g,{x:228,duration:1.1,ease:'power1.inOut'},A(4,4.18)-.2);tl.to(P5.u.g,{scaleY:.36,opacity:.55,transformOrigin:'50% 100%',duration:.35},A(4,4.61));tl.to(P5.pin,{x:786,y:1330,duration:1.1,ease:'power1.inOut'},A(4,4.18)-.2);show(P5.ey,A(4,4.98)+.2,.2);
pop(P5.kr,A(4,6.28)-.3,.36);pop(P5.no,A(4,6.69)-.1,.3);shake(P5,A(4,6.69)-.1,5);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,...CAM);idle(P6.b,T[5]);face(P6.b,'datar',T[5]);desis(P6.u,T[5],7);
telepon(P6.b,P6.ph,T[5]+.1,'R');pop(P6.dk.w,A(5,0.44)-.2,.36);P6.rg.forEach((r,i)=>tl.fromTo(r,{attr:{r:60},opacity:.9},{attr:{r:112},opacity:0,duration:.8,ease:'sine.out',immediateRender:false},A(5,0.88)+i*.3));
hide(P6.dk.w,A(5,1.69)-.2,.2);pop(P6.pt,A(5,1.69)-.05,.36);hide(P6.pt,A(5,3.96)-.1,.2);rot(P6.b.Rarm,A(5,3.96),0,.3);rot(P6.b.Rfore,A(5,3.96),0,.3);hide(P6.ph,A(5,3.96),.1);
rot(P6.b.Larm,A(5,4.21),-78,.3);rot(P6.b.Lfore,A(5,4.21),-10,.3);pop(P6.pin,A(5,4.77)-.1,.34);tl.to(P6.pin,{y:-14,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut'},A(5,5.14));
tl.to([P6.r.place,P6.r.sd],{opacity:1,duration:.25},A(5,5.82));pop(P6.ok,A(5,6.19),.3);face(P6.b,'senang',A(5,6.19));

/* ---- P7 ---- */
ponselRun(P7,P6,5.61-.25,[6.87,7.65,8.94,9.76]);
pop(P7.gr,A(6,.1),.4);pop(P7.no,A(6,0.83),.3);pop(P7.ul,A(6,1.72)-.1,.36);
// kembali ke awal
slide(A(6,10.99+.1),P7,P7k,'x',96);setCam(P7k,...CAM);face(P7k.b,'senang',A(6,10.99+.1));
tl.to({},{duration:.01},DUR-.01);
