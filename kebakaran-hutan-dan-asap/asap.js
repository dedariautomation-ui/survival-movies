/* ---------- perkakas episode: kebakaran-hutan-dan-asap ---------- */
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

/* ================= EPISODE: KABUT ASAP KEBAKARAN HUTAN ================= */
lgrad('skyAsap','#B9944E','#E8D6A6');
const asapKecil=(p,x,y,s=1,col='#8E8468',op=.7)=>{const g=G({opacity:0},p);[[0,0,60],[52,-14,46],[-50,-8,44],[16,-36,38]].forEach(([dx,dy,r])=>EL(x+dx*s,y+dy*s,r*s,r*s*.66,col,g,{opacity:op}));return g;};
function halaman(p){const o={};R(-900,-900,3200,2700,'url(#skyAsap)',0,p);o.sun=CI(300,930,70,'#E0714F',p,{opacity:.8});
  PA('M -900 1600 C -500 1420 -100 1500 200 1540 C 500 1440 800 1470 1200 1560 L 2400 1600 L 2400 1700 L -900 1700 Z','#9A9468',p);
  [[150,1500,.7],[215,1512,.5],[95,1516,.45]].forEach(([x,y,s])=>FLAME(G({transform:`translate(${x},${y})`},p),s));
  o.smoke=[awan(p,160,1380,1.0,'#7E755C',.6),awan(p,-150,1040,1.5,'#9C8F6E',.55),awan(p,640,1000,1.3,'#8E8468',.5),awan(p,330,1250,1.5,'#A89B78',.4)];
  R(-900,GROUND,3200,1000,'#A8A07A',0,p);R(-900,GROUND-6,3200,10,'#8F875F',0,p);pohon(p,60,GROUND,1.05,'#8A9466');
  o.house=G({},p);R(640,1130,560,530,'#EADBB8',0,o.house);PA('M 590 1140 L 920 930 L 1250 1140 Z','#B4553A',o.house);R(700,1310,200,350,'#5A3A26',8,o.house);
  o.door=R(712,1322,176,338,'#9C6847',6,o.house);CI(866,1500,10,C.gold,o.house);R(960,1320,170,160,'#D9C27A',8,o.house,{stroke:C.white,'stroke-width':12});
  o.haze=R(-900,-900,3200,3500,'#C9A866',0,p,{opacity:.16});return o;}
const asapGerak=(o,at,dur)=>o.smoke.forEach((s,i)=>tl.fromTo(s,{x:0},{x:(i%2?-1:1)*90,duration:4+i,yoyo:true,repeat:Math.ceil(dur/(4+i)),ease:'sine.inOut',immediateRender:false},at));
function jendelaAsap(p,x,y,w=280,h=240){const o={};R(x,y,w,h,'#D9BE78',10,p,{stroke:C.white,'stroke-width':14});o.asap=asapKecil(p,x+w*.5,y+h*.55,.9,'#9C8F6E',.6);tl.set(o.asap,{opacity:1},0);
  LN(`M ${x+w/2} ${y} L ${x+w/2} ${y+h}`,C.white,10,p);return o;}
function kepalaBesar(p){const g=G({},p);R(470,1400,140,160,C.skin,30,g);PA('M 300 1900 L 320 1560 C 330 1500 750 1500 760 1560 L 780 1900 Z',C.teal,g);EL(368,1260,26,40,C.skin,g);EL(712,1260,26,40,C.skin,g);
  CI(540,1250,172,C.skin,g);PA('M 372 1220 C 360 1040 720 1040 708 1220 C 640 1150 440 1150 372 1220 Z',C.ink,g);
  const eyes=G({},g);CI(478,1236,14,C.ink,eyes);CI(602,1236,14,C.ink,eyes);LN('M 450 1200 C 466 1190 490 1190 504 1198 M 576 1198 C 590 1190 614 1190 630 1200',C.ink,8,g);
  const mouth=LN('M 508 1340 C 528 1330 552 1330 572 1340',C.ink,9,g);return {g,eyes,mouth};}
const ikonParu=(g,x,y,s=1,col='#E58A9A')=>{LN(`M ${x} ${y-70*s} L ${x} ${y-24*s} M ${x} ${y-24*s} L ${x-22*s} ${y-6*s} M ${x} ${y-24*s} L ${x+22*s} ${y-6*s}`,C.ink,9*s,g);
  PA(`M ${x-12*s} ${y-30*s} C ${x-70*s} ${y-40*s} ${x-78*s} ${y+50*s} ${x-60*s} ${y+64*s} C ${x-40*s} ${y+72*s} ${x-12*s} ${y+50*s} ${x-12*s} ${y+30*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s});
  PA(`M ${x+12*s} ${y-30*s} C ${x+70*s} ${y-40*s} ${x+78*s} ${y+50*s} ${x+60*s} ${y+64*s} C ${x+40*s} ${y+72*s} ${x+12*s} ${y+50*s} ${x+12*s} ${y+30*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s});};
const ikonRumah=(g,x,y,s=1)=>{PA(`M ${x-70*s} ${y-6*s} L ${x} ${y-66*s} L ${x+70*s} ${y-6*s} Z`,'#B4553A',g);R(x-52*s,y-8*s,104*s,66*s,'#EADBB8',4*s,g);R(x-14*s,y+14*s,28*s,44*s,'#9C6847',4*s,g);};
const ikonMasker=(g,x,y,s=1,txt=true)=>{LN(`M ${x-58*s} ${y-10*s} C ${x-90*s} ${y-30*s} ${x-90*s} ${y+10*s} ${x-58*s} ${y+10*s} M ${x+58*s} ${y-10*s} C ${x+90*s} ${y-30*s} ${x+90*s} ${y+10*s} ${x+58*s} ${y+10*s}`,'#8E9A9C',6*s,g);
  PA(`M ${x-60*s} ${y-22*s} C ${x-30*s} ${y-52*s} ${x+30*s} ${y-52*s} ${x+60*s} ${y-22*s} C ${x+66*s} ${y+30*s} ${x+30*s} ${y+54*s} ${x} ${y+54*s} C ${x-30*s} ${y+54*s} ${x-66*s} ${y+30*s} ${x-60*s} ${y-22*s} Z`,C.white,g,{stroke:'#8E9A9C','stroke-width':5*s});
  if(txt)TX(x,y+14*s,'N95',26*s,'#5E6B6D',g,{'font-family':DIGI});};
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};

/* ---- P1: halaman berkabut asap ---- */
const P1=scene('halaman');{const p=P1.g;Object.assign(P1,halaman(p));P1.b=character(p,380,GROUND,1.2,{who:'bapak'});
  P1.bau=rings(p,470,1210,3,'#7E755C',1);P1.perih=[[330,1190],[430,1190]].map(([x,y])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),.35);return g;});
  P1.bub=bubbleL(p,680,1090,125,'#D9BE78');{const g=P1.bub.inn;pohon(g,630,1160,.5,'#6E8A5A');pohon(g,730,1160,.45,'#6E8A5A');FLAME(G({transform:'translate(680,1150)'},g),1.1);asapKecil(g,690,1020,.6,'#6E6652',.8).setAttribute('opacity',1);}
  P1.batuk=asapKecil(p,500,1230,.5,'#8E8468',.8);P1.stop=stopPalm(p,650,1120);}

/* ---- P2: kurangi kegiatan di luar; jangan keluar ---- */
const P2=scene('masuk');{const p=P2.g;Object.assign(P2,halaman(p));P2.bw=G({},p);P2.b=character(P2.bw,330,GROUND,1.15,{who:'bapak-p2'});
  P2.ok=okSign(p,800,1040,60);P2.no=noSign(p,470,1330,130);P2.ar=[0,1,2].map(i=>panah(p,400+i*90,1420,0,C.mint,.8));}
const P2b=scene('rentan');{const p=P2b.g;room(p);P2b.win=jendelaAsap(p,420,880);sofa(p,160,920);
  P2b.ic=[
    iconCircle(p,310,1230,104,g=>{CI(310,1235,58,C.skin2,g);LN('M 300 1178 C 300 1160 322 1160 318 1176',C.ink,7,g);CI(290,1228,7,C.ink,g);CI(330,1228,7,C.ink,g);CI(310,1262,14,'#9FD3E8',g,{stroke:C.ink,'stroke-width':4});}),
    iconCircle(p,560,1230,104,g=>{CI(548,1178,30,C.skin2,g);PA('M 520 1178 C 516 1140 580 1140 580 1180 L 584 1230 L 566 1200 C 550 1160 530 1170 520 1178 Z',C.ink,g);PA('M 520 1310 L 524 1230 C 528 1206 572 1206 578 1232 C 622 1250 622 1296 584 1306 L 584 1310 Z',C.coral,g);}),
    iconCircle(p,810,1230,104,g=>{CI(800,1190,32,C.skin,g);PA('M 768 1186 C 766 1146 834 1146 832 1186 C 812 1170 788 1170 768 1186 Z','#E8ECEC',g);PA('M 766 1310 C 766 1226 834 1226 834 1310 Z','#6A5AA8',g);LN('M 856 1240 C 846 1228 868 1224 868 1240 L 868 1310',C.wood2,8,g);R(782,1184,16,10,'none',3,g,{stroke:C.ink,'stroke-width':3});R(804,1184,16,10,'none',3,g,{stroke:C.ink,'stroke-width':3});})];}

/* ---- P3: tutup rapat pintu, jendela, lubang udara; penyaring udara ---- */
const P3=scene('tutup');{const p=P3.g;room(p);
  R(150,1070,250,590,'#D9BE78',6,p);P3.asapP=asapKecil(p,290,1360,.9,'#9C8F6E',.7);R(138,1058,274,602,'none',8,p,{stroke:C.wood2,'stroke-width':16});
  P3.door=J(G({},p),150,1070);R(0,0,250,590,C.wood,6,P3.door.el);R(30,40,190,220,sh(C.wood,.9),8,P3.door.el);R(30,300,190,240,sh(C.wood,.9),8,P3.door.el);CI(214,300,12,C.gold,P3.door.el);P3.door.sx=.35;P3.door.apply();
  R(600,900,300,250,'#D9BE78',8,p);P3.asapJ=asapKecil(p,820,1040,.8,'#9C8F6E',.7);P3.paneR=R(750,900,150,250,'#CFE8EE',4,p,{opacity:.85,stroke:C.white,'stroke-width':10});
  P3.paneL=R(600,900,150,250,'#CFE8EE',4,p,{opacity:.85,stroke:C.white,'stroke-width':10});R(588,888,324,274,'none',10,p,{stroke:C.white,'stroke-width':16});
  R(430,880,130,70,'#5A4A36',6,p);[0,1,2].forEach(i=>R(438,890+i*20,114,8,'#D9BE78',3,p));P3.asapV=asapKecil(p,495,960,.45,'#9C8F6E',.7);
  P3.kain=G({opacity:0},p);R(420,870,150,90,'#9FD3E8',10,P3.kain);[[430,878],[548,878],[430,944],[548,944]].forEach(([x,y])=>R(x,y,14,10,'#C9D1D3',2,P3.kain));
  P3.b=character(p,500,GROUND,1.05,{who:'bapak-p3'});
  P3.ok=[okSign(p,275,1010,48),okSign(p,750,840,48),okSign(p,495,820,40)];
  P3.pur=G({opacity:0},p);R(700,1380,170,280,C.white,24,P3.pur,{stroke:'#C9D4D8','stroke-width':5});[0,1,2,3,4].forEach(i=>R(724,1410+i*24,122,10,'#C9D4D8',5,P3.pur));P3.led=CI(785,1600,12,'#4A90D9',P3.pur);
  P3.udara=[0,1,2].map(i=>{const g=G({opacity:0},p);ikonAngin(g,760+i*10,1320-i*60,.9,'#7FC4DC');return g;});}

/* ---- P4: masker menutup rapat hidung & mulut (N95); jangan berlama-lama ---- */
const P4=scene('masker');{const p=P4.g;R(-900,-900,3200,3500,'url(#skyAsap)',0,p);awan(p,120,1000,1.5,'#9C8F6E',.5);awan(p,820,1150,1.3,'#8E8468',.45);
  P4.k=kepalaBesar(p);P4.m=G({opacity:0},p);LN('M 410 1290 C 380 1270 372 1262 368 1250 M 670 1290 C 700 1270 708 1262 712 1250','#8E9A9C',9,P4.m);
  PA('M 404 1262 C 450 1220 630 1220 676 1262 C 692 1360 640 1432 540 1436 C 440 1432 388 1360 404 1262 Z',C.white,P4.m,{stroke:'#8E9A9C','stroke-width':6});LN('M 440 1300 C 500 1280 580 1280 640 1300',C.metal,6,P4.m);
  P4.n95=TX(540,1380,'N95',44,'#5E6B6D',G({opacity:0},P4.m),{'font-family':DIGI}).parentNode;
  P4.ar=[panah(p,330,1300,0,C.gold,.9),panah(p,750,1300,180,C.gold,.9),panah(p,540,1140,90,C.gold,.8)];P4.ok=okSign(p,760,1090,60);
  P4.jam=iconCircle(p,330,1050,104,g=>{CI(330,1050,74,C.white,g,{stroke:C.ink,'stroke-width':7});LN('M 330 1050 L 330 1004',C.ink,8,g);CI(330,1050,8,C.ink,g);});
  P4.jarum=J(G({},P4.jam),330,1050);LN('M 0 0 L 0 -58',C.coral,7,P4.jarum.el);}

/* ---- P5: tunda olahraga di luar ---- */
const P5=scene('olahraga');{const p=P5.g;Object.assign(P5,halaman(p));P5.b=character(p,400,GROUND,1.2,{who:'bapak-p5',shirt:'#E8C547',pants:'#22303C'});
  P5.batuk=asapKecil(p,520,1230,.5,'#8E8468',.8);P5.no=noSign(p,400,1380,190);}
/* ---- 5b: jangan menambah asap di dalam rumah (rokok, bakar sampah) ---- */
const P5b=scene('tambah-asap');{const p=P5b.g;room(p);P5b.win=jendelaAsap(p,420,860,240,200);sofa(p,160,920);
  P5b.puff=asapKecil(p,540,1180,1.6,'#8E8468',.5);
  P5b.rk=iconCircle(p,360,1250,120,g=>{R(290,1262,110,24,C.white,6,g,{stroke:C.ink,'stroke-width':4});R(400,1262,34,24,'#E58A3A',4,g,{stroke:C.ink,'stroke-width':4});LN('M 290 1250 C 270 1230 300 1215 284 1190',  '#8E9A9C',8,g);larang(g,360,1250,104);});
  P5b.sp=iconCircle(p,720,1250,120,g=>{PA('M 650 1310 C 660 1260 700 1250 720 1270 C 740 1240 790 1260 792 1310 Z','#7C8A8C',g);R(672,1282,36,22,'#C9D1D3',4,g);R(730,1288,30,18,'#9C6847',4,g);FLAME(G({transform:'translate(722,1250)'},g),1);larang(g,720,1250,104);});}

/* ---- P6: ke fasilitas kesehatan ---- */
const P6=scene('faskes');{const p=P6.g;R(-900,-900,3200,2700,'url(#skyAsap)',0,p);awan(p,120,900,1.4,'#9C8F6E',.5);R(-900,GROUND,3200,1000,'#9AA7A8',0,p);
  R(0,1040,1080,620,C.white,0,p);PA('M -40 1050 L 540 880 L 1120 1050 Z',C.teal,p);R(-40,1040,1160,24,sh(C.teal,.8),0,p);
  [[60,1160],[820,1160]].forEach(([x,y])=>windowAt(p,x,y));R(400,1300,280,360,'#BFDDE3',8,p,{stroke:C.ink,'stroke-width':5});LN('M 540 1300 L 540 1660',C.ink,5,p);
  P6.sign=G({},p);R(330,960,420,80,'#2E8B57',12,P6.sign);TX(540,1015,'PUSKESMAS',44,C.white,P6.sign,{'font-family':DIGI});
  P6.plus=G({opacity:0},p);R(470,1200,140,80,C.white,12,P6.plus,{stroke:'#D9443A','stroke-width':6});R(528,1210,24,60,'#D9443A',4,P6.plus);R(510,1228,60,24,'#D9443A',4,P6.plus);
  R(-900,-900,3200,3500,'#C9A866',0,p,{opacity:.14});P6.b=character(p,180,GROUND,1.1,{who:'bapak-p6'});
  P6.mk=G({},P6.b.head.el);ikonMasker(P6.mk,0,-48,.9,false);}
const P6b=scene('tanda');{const p=P6b.g;room(p);P6b.win=jendelaAsap(p,620,880,240,200);
  P6b.b=character(p,300,GROUND,1.2,{who:'bapak-p6b'});P6b.batuk=asapKecil(p,420,1240,.5,'#C9D1D3',.9);
  P6b.ic=[iconCircle(p,560,1090,96,g=>{ikonParu(g,560,1094,.95);}),
    iconCircle(p,780,1090,96,g=>{PA('M 780 1130 C 720 1090 740 1040 780 1070 C 820 1040 840 1090 780 1130 Z',C.coral,g,{stroke:C.ink,'stroke-width':5});BOLT(G({transform:'translate(786,1090)'},g),.55);}),
    iconCircle(p,670,1300,96,g=>{CI(640,1290,30,C.skin,g);LN('M 630 1300 C 640 1310 650 1310 656 1300',C.ink,5,g);[[700,1280,22],[728,1300,16],[704,1318,14]].forEach(([x,y,r])=>EL(x,y,r,r*.7,'#8E9A9C',g));})];
  P6b.inh=iconCircle(p,670,1160,150,g=>{R(630,1070,70,150,'#4A90D9',14,g,{stroke:C.ink,'stroke-width':6});R(640,1040,50,50,'#C9D1D3',10,g,{stroke:C.ink,'stroke-width':6});R(630,1190,120,56,'#4A90D9',14,g,{stroke:C.ink,'stroke-width':6});R(742,1196,20,44,'#22303C',6,g);});
  P6b.ok=okSign(p,800,1040,54);}

/* ---- P7 ---- */
const P7=ponsel('KABUT ASAP');{const g=P7.intro;
  P7.paru=G({opacity:0},g);ikonParu(P7.paru,540,960,2.3);
  P7.dots=[0,1,2,3,4,5,6,7].map(i=>CI(500+((i*37)%90),700+((i*53)%60),7,'#C9A866',g,{opacity:0}));
  {const c=P7.cards[0];ikonRumah(c.g,c.cx,c.cy+6,1);}
  {const c=P7.cards[1];R(c.cx-56,c.cy-50,112,100,'#CFE8EE',6,c.g,{stroke:C.ink,'stroke-width':7});LN(`M ${c.cx} ${c.cy-50} L ${c.cx} ${c.cy+50}`,C.ink,7,c.g);CI(c.cx+46,c.cy+44,24,'#3F9A6B',c.g);LN(`M ${c.cx+35} ${c.cy+44} L ${c.cx+43} ${c.cy+52} L ${c.cx+57} ${c.cy+35}`,C.white,6,c.g);}
  {const c=P7.cards[2];ikonMasker(c.g,c.cx,c.cy,.95);}
  {const c=P7.cards[3];excl(c.g,c.cx,c.cy+6,.9);}}
const P7k=scene('halaman-akhir');{const p=P7k.g;Object.assign(P7k,halaman(p));P7k.b=character(p,380,GROUND,1.2,{who:'bapak'});}

/* ================= KOREOGRAFI ================= */
const T=[0,10.89,18.65,26.37,33.95,40.9,50.54,62.52];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,560,1280,1.15);idle(P1.b,0);face(P1.b,'senang',0);asapGerak(P1,0,T[1]);
// "Pagi-pagi langit menguning"
tl.to(P1.haze,{opacity:.3,duration:1.5,ease:'sine.inOut'},A(0,.3));tl.to(P1.sun,{scale:1.12,transformOrigin:'50% 50%',duration:.8,yoyo:true,repeat:3},A(0,.5));
// "udara bau terbakar"
flashSeq(P1.bau,A(0,1.9),.7,1);face(P1.b,'cemas',A(0,2.15));
// "dan matamu perih"
rot(P1.b.Larm,A(0,3.4),-25,.3);rot(P1.b.Lfore,A(0,3.4),-150,.3);tl.to(P1.b.eyes,{sy:.2,duration:.15,onUpdate:P1.b.eyes.apply},A(0,3.6));P1.perih.forEach((s,i)=>pop(s,A(0,3.85)+i*.1,.25));hide(P1.perih,A(0,4.5),.3);
// "karena kabut asap kebakaran hutan"
rot(P1.b.Larm,A(0,4.4),0,.3);rot(P1.b.Lfore,A(0,4.4),0,.3);pop(P1.bub.w,A(0,4.56),.4,'0% 100%');
// "Tetap beraktivitas di luar seperti biasa?"
hide(P1.bub.w,A(0,6.3),.25);walk(P1.b,A(0,6.5),2.3,0);pop(P1.batuk,A(0,7.76),.3);hide(P1.batuk,A(0,8.5),.4);
// "Jangan dulu."
pop(P1.stop,A(0,9.27),.36);face(P1.b,'kaget',A(0,9.3));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,600,1280,1.15);asapGerak(P2,T[1],5);face(P2.b,'cemas',T[1]);
// "Kurangi kegiatan di luar rumah"
pop(P2.no,A(1,.5),.32);hide(P2.no,A(1,1.9),.25);
// "Kalau tidak perlu, jangan keluar"
P2.ar.forEach((a,i)=>show(a,A(1,2.0)+i*.1,.2));walk(P2.b,A(1,2.24),1.3,410);hide(P2.ar,A(1,3.3),.2);hide(P2.bw,A(1,3.45),.15);
tl.to(P2.door,{attr:{fill:'#B07A52'},duration:.15,yoyo:true,repeat:1},A(1,3.6));pop(P2.ok,A(1,3.77),.32);
// "terutama balita, ibu hamil, dan lansia"
slide(A(1,4.25),P2,P2b,'x',96);setCam(P2b,560,1280,1.15);[4.96,5.6,6.77].forEach((s,i)=>pop(P2b.ic[i],A(1,s),.35));

/* ---- P3 ---- */
slide(T[2]-.28,P2b,P3,'x',96);setCam(P3,540,1260,1.12);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);[P3.asapP,P3.asapJ,P3.asapV].forEach(a=>tl.set(a,{opacity:1},0));
// "Tutup rapat pintu"
rot(P3.b.Larm,A(2,.3),70,.3);tl.to(P3.door,{sx:1,duration:.4,ease:'power2.in',onUpdate:P3.door.apply},A(2,.5));pop(P3.ok[0],A(2,.95),.3);
// "jendela"
rot(P3.b.Larm,A(2,1.3),0,.3);rot(P3.b.Rarm,A(2,1.3),-70,.3);tl.fromTo(P3.paneR,{x:-140},{x:0,duration:.35,ease:'power2.in',immediateRender:false},A(2,1.45));tl.set(P3.paneR,{x:-140},0);pop(P3.ok[1],A(2,1.85),.3);
// "dan lubang udara"
rot(P3.b.Rarm,A(2,2.4),-150,.3);pop(P3.kain,A(2,2.6),.3);hide(P3.asapV,A(2,2.6),.2);pop(P3.ok[2],A(2,3.0),.3);
// "supaya asap tidak masuk"
rot(P3.b.Rarm,A(2,3.3),0,.3);face(P3.b,'senang',A(2,3.6));
// "Kalau ada, nyalakan penyaring udara"
hide(P3.ok,A(2,4.7),.25);pop(P3.pur,A(2,5.33),.35,'50% 100%');tl.to(P3.led,{attr:{fill:'#9BE38B'},duration:.1},A(2,5.9));P3.udara.forEach((u,i)=>tl.fromTo(u,{opacity:0,y:30},{keyframes:{opacity:[0,1,0],y:[30,-10,-50]},duration:1.1,repeat:1,ease:'none',immediateRender:false},A(2,6.0)+i*.25));

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1250,1.15);
// "Kalau terpaksa keluar, pakai masker"
show(P4.m,A(3,1.52),.2);tl.fromTo(P4.m,{y:260},{y:0,duration:.45,ease:'back.out(1.6)',immediateRender:false},A(3,1.52));
// "yang menutup rapat hidung dan mulut"
P4.ar.forEach((a,i)=>{show(a,A(3,2.33)+i*.3,.2);hide(a,A(3,3.9),.2);});pop(P4.ok,A(3,3.46),.32);
// "misalnya N95"
pop(P4.n95,A(3,4.62),.35);
// "dan jangan berlama-lama"
hide(P4.ok,A(3,5.6),.2);pop(P4.jam,A(3,5.82),.35);putar(P4.jarum,A(3,6.0),1.6,720);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,560,1280,1.15);asapGerak(P5,T[4],3);face(P5.b,'cemas',T[4]);
// "Tunda olahraga di luar ruangan"
walk(P5.b,T[4],1.9,0);pop(P5.batuk,A(4,.6),.3);hide(P5.batuk,A(4,1.3),.4);pop(P5.no,A(4,.9),.32);
// "dan jangan menambah asap di dalam rumah"
slide(A(4,1.9),P5,P5b,'x',96);setCam(P5b,540,1260,1.15);pop(P5b.puff,A(4,2.6),.5);hide(P5b.puff,A(4,4.2),.5);
// "misalnya dari rokok atau membakar sampah"
pop(P5b.rk,A(4,4.9),.35);pop(P5b.sp,A(4,5.57),.35);

/* ---- P6 ---- */
slide(T[5]-.28,P5b,P6,'x',96);setCam(P6,540,1250,1.15);face(P6.b,'cemas',T[5]);
// "Segera ke fasilitas kesehatan"
walk(P6.b,A(5,.1),1.5,200);pop(P6.plus,A(5,.9),.3);tl.to(P6.sign,{scale:1.06,svgOrigin:'540 1000',duration:.2,yoyo:true,repeat:1},A(5,.56));
// "kalau sesak napas, nyeri dada, atau batuk tidak berhenti"
slide(A(5,1.7),P6,P6b,'x',96);setCam(P6b,540,1260,1.15);face(P6b.b,'cemas',A(5,1.8));
[2.16,3.1,4.28].forEach((s,i)=>pop(P6b.ic[i],A(5,s),.35));rot(P6b.b.Larm,A(5,2.1),-38,.3);rot(P6b.b.Lfore,A(5,2.1),-110,.3);
[4.3,4.9].forEach(s=>{pop(P6b.batuk,A(5,s),.2);hide(P6b.batuk,A(5,s+.3),.25);rot(P6b.b.torso,A(5,s),6,.12);rot(P6b.b.torso,A(5,s+.15),0,.15);});
// "Penderita asma, siapkan obat sesuai anjuran dokter"
hide(P6b.ic,A(5,5.6),.25);pop(P6b.inh,A(5,6.52),.38);pop(P6b.ok,A(5,7.54),.32);tl.set(P6b.ok,{x:60,y:-40},0);

/* ---- P7 ---- */
ponselRun(P7,P6b,5.2,[6.71,7.68,8.57,9.58]);
// "Asap kebakaran hutan mengandung partikel sangat halus yang bisa masuk jauh ke dalam paru-paru"
pop(P7.paru,A(6,.2),.4);P7.dots.forEach((d,i)=>tl.fromTo(d,{opacity:0,y:0},{keyframes:{opacity:[0,1,1,0],y:[0,90,200,280]},duration:1.6,repeat:1,ease:'none',immediateRender:false},A(6,1.78)+i*.14));
// kembali ke halaman (sama dengan awal P1)
slide(A(6,10.88),P7,P7k,'x',96);setCam(P7k,560,1280,1.15);idle(P7k.b,A(6,10.88));face(P7k.b,'senang',A(6,10.88));asapGerak(P7k,A(6,10.88),2);
tl.to({},{duration:.01},DUR-.01);
