/* ---------- perkakas episode: kejang ---------- */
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

/* ================= EPISODE: MENOLONG ORANG KEJANG ================= */
const TEMAN={who:'teman',shirt:'#E8C547',skin:C.skin2,pants:'#5A6E8A'},DARAH='#D9443A',LY=GROUND-6;
const plus=(g,x,y,s=1,col=C.white)=>{R(x-12*s,y-36*s,24*s,72*s,col,5*s,g);R(x-36*s,y-12*s,72*s,24*s,col,5*s,g);};
const ikonJam=(g,x,y,s=1)=>{CI(x,y,54*s,C.white,g,{stroke:C.ink,'stroke-width':7*s});LN(`M ${x} ${y-32*s} L ${x} ${y} L ${x+24*s} ${y+14*s}`,C.ink,7*s,g);CI(x,y,6*s,C.coral,g);};
const ikSendok=(g,x,y,s=1)=>{EL(x-30*s,y-30*s,22*s,30*s,'#C9D1D3',g,{stroke:C.ink,'stroke-width':4*s,transform:`rotate(-45 ${x-30*s} ${y-30*s})`});LN(`M ${x-12*s} ${y-12*s} L ${x+44*s} ${y+44*s}`,'#A9B5B3',10*s,g);};
const ikGigi=(g,x,y,s=1)=>{PA(`M ${x-30*s} ${y-36*s} C ${x-10*s} ${y-46*s} ${x+10*s} ${y-46*s} ${x+30*s} ${y-36*s} C ${x+40*s} ${y-10*s} ${x+26*s} ${y+40*s} ${x+16*s} ${y+40*s} C ${x+8*s} ${y+40*s} ${x+8*s} ${y+6*s} ${x} ${y+6*s} C ${x-8*s} ${y+6*s} ${x-8*s} ${y+40*s} ${x-16*s} ${y+40*s} C ${x-26*s} ${y+40*s} ${x-40*s} ${y-10*s} ${x-30*s} ${y-36*s} Z`,C.white,g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});LN(`M ${x-6*s} ${y-40*s} l ${8*s} ${16*s} l ${-10*s} ${10*s} l ${8*s} ${14*s}`,DARAH,4*s,g);};
const ikMeja=(g,x,y,s=1)=>{R(x-50*s,y-30*s,100*s,16*s,C.wood,4*s,g,{stroke:C.ink,'stroke-width':3*s});R(x-42*s,y-14*s,12*s,56*s,C.wood2,3*s,g);R(x+30*s,y-14*s,12*s,56*s,C.wood2,3*s,g);};
const ikGunting=(g,x,y,s=1)=>{LN(`M ${x-30*s} ${y-40*s} L ${x+16*s} ${y+20*s} M ${x+30*s} ${y-40*s} L ${x-16*s} ${y+20*s}`,'#7C8A8C',7*s,g);CI(x-24*s,y+34*s,14*s,'none',g,{stroke:C.coral,'stroke-width':6*s});CI(x+24*s,y+34*s,14*s,'none',g,{stroke:C.coral,'stroke-width':6*s});};
const ikGelas=(g,x,y,s=1)=>{PA(`M ${x-36*s} ${y-56*s} L ${x+36*s} ${y-56*s} L ${x+28*s} ${y+56*s} L ${x-28*s} ${y+56*s} Z`,'#E4F3F7',g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});PA(`M ${x-33*s} ${y-20*s} L ${x+33*s} ${y-20*s} L ${x+27*s} ${y+52*s} L ${x-27*s} ${y+52*s} Z`,'#7FC4DC',g);};
const ikMiring=(g,x,y,s=1)=>{CI(x-50*s,y+4*s,22*s,C.skin2,g,{stroke:C.ink,'stroke-width':4*s});R(x-30*s,y-14*s,96*s,38*s,'#E8C547',16*s,g,{stroke:C.ink,'stroke-width':4*s});LN(`M ${x-20*s} ${y+20*s} L ${x-44*s} ${y+44*s} M ${x+60*s} ${y+16*s} L ${x+30*s} ${y+50*s} L ${x+70*s} ${y+50*s}`,C.ink,8*s,g);LN(`M ${x-10*s} ${y-50*s} q ${40*s} ${-26*s} ${70*s} ${10*s} m ${-18*s} ${-4*s} l ${18*s} ${6*s} l ${4*s} ${-18*s}`,C.mint,7*s,g);};
/* ruang kantor/kelas: lantai luas; korban berbaring di lantai (kepala kiri), bapak berlutut di belakangnya */
function ruang(sc,{meja=true,bapak=true,lieK=true,kx=830,bx=560}={}){const p=sc.g;room(p,{wall:'#DCE8F0',floor:'#C9A77E'});windowAt(p,130,760);R(640,780,220,150,'#3A6EA5',8,p,{stroke:C.white,'stroke-width':10});[0,1,2].forEach(i=>R(664+i*64,880-i*26-20,40,30+i*26,'#9FD3E8',4,p));
  sc.mj=G({},p);if(meja){table(sc.mj,90,330,GROUND-250,C.wood);R(250,GROUND-290,60,40,'#22303C',4,sc.mj);}
  if(bapak){sc.b=character(p,bx,GROUND-70,1.05,{who:sc.name});berlutut(sc.b);}
  sc.k=character(p,kx,LY,.9,TEMAN);if(lieK){lie(sc.k,0);faint(sc.k);sc.k.mouth.setAttribute('d',MOUTH.datar);}}
const sentak=(sc,at,dur)=>{const k=sc.k,n=Math.round(dur/.11);tl.fromTo(k.root,{x:0},{x:9,duration:.11,yoyo:true,repeat:n,ease:'sine.inOut',onUpdate:k.root.apply,immediateRender:false},at);
  [[k.Larm,24],[k.Rarm,-20],[k.Lthigh,10],[k.Rthigh,-9]].forEach(([j,a])=>tl.fromTo(j,{r:0},{r:a,duration:.13,yoyo:true,repeat:Math.round(dur/.13),ease:'sine.inOut',onUpdate:j.apply,immediateRender:false},at));};
const diam=(sc,at)=>[sc.k.Larm,sc.k.Rarm,sc.k.Lthigh,sc.k.Rthigh].forEach(j=>rot(j,at,0,.2));
const CAM=[540,1400,1.15];

/* ---- P1 ---- */
const P1=scene('ruang');ruang(P1,{lieK:false,bapak:false,kx:860});{const p=P1.g;P1.b=character(p,280,GROUND,1.05,{who:'ruang'});
  P1.zz=[[560,1470],[700,1450],[630,1410]].map(([x,y])=>LN(`M ${x} ${y} l 16 -20 l 12 20 l 16 -20`,C.coral,7,G({opacity:0},p)).parentNode);
  P1.sb=bubbleL(p,570,1090,88,'#F3E2C0');ikSendok(P1.sb.inn,566,1090,1.15);P1.stop=stopPalm(p,570,1090,.88);}
/* ---- P2: benda di mulut berbahaya; tenang, lihat jam ---- */
const P2=scene('jam');ruang(P2);{const p=P2.g;P2.i1=iconCircle(p,280,1090,84,g=>ikSendok(g,276,1090,1.1));P2.n1=noSign(p,280,1090,90);P2.gg=iconCircle(p,480,1090,84,g=>ikGigi(g,480,1090,1.2));
  P2.jam=G({opacity:0},p);CI(800,1100,96,C.deep,P2.jam,{opacity:.2,transform:'translate(0,8)'});CI(800,1100,92,C.white,P2.jam,{stroke:C.ink,'stroke-width':8});[0,1,2,3].forEach(i=>LN('M 800 1022 L 800 1036',C.ink,6,P2.jam,{transform:`rotate(${i*90} 800 1100)`}));
  LN('M 800 1100 L 800 1056',C.ink,8,P2.jam);P2.jr=J(G({},P2.jam),800,1100);LN('M 0 0 L 0 -72',C.coral,6,P2.jr.el);CI(800,1100,8,C.ink,P2.jam);}
/* ---- P3: jauhkan benda keras/tajam, alasi kepala, longgarkan leher ---- */
const P3=scene('amankan');ruang(P3);{const p=P3.g;P3.gt=G({},p);ikGunting(P3.gt,300,GROUND-10,1);P3.pn=[0,1].map(i=>panah(p,250-i*70,1500,180,C.gold,.9));
  P3.bt=G({opacity:0},p);R(280,LY-50,170,50,'#9FD3E8',22,P3.bt,{stroke:'#6FB3CF','stroke-width':5});P3.ok=okSign(p,300,1380,50);
  P3.kr=G({opacity:0},p);LN('M 470 1540 q 30 26 60 0',C.gold,7,P3.kr);[0,1].forEach(i=>SPARK(G({transform:`translate(${450+i*100},${1500})`},P3.kr),.4));P3.k.place.parentNode.appendChild(P3.k.place);}
/* ---- P4: jangan menahan; biarkan berhenti sendiri ---- */
const P4=scene('jangan-tahan');ruang(P4);{const p=P4.g;P4.th=iconCircle(p,300,1090,100,g=>{ikMiring(G({transform:'translate(0,20)'},g),300,1090,1);PALM(G({transform:'translate(260,1040) rotate(160) scale(.6)'},g),C.skin);PALM(G({transform:'translate(340,1040) rotate(200) scale(.6)'},g),C.skin);});P4.no=noSign(p,300,1090,108);
  P4.jam=iconCircle(p,800,1090,90,g=>ikonJam(g,800,1090,1.25));}
/* ---- P5: miringkan, temani sampai sadar, jangan makan/minum ---- */
const P5=scene('miring');ruang(P5);{const p=P5.g;P5.pm=G({opacity:0},p);LN('M 520 1440 C 560 1380 660 1380 700 1440 M 676 1408 L 702 1442 L 664 1452',C.mint,12,P5.pm);P5.ok=okSign(p,800,1380,50);
  P5.ht=heartIcon(p,300,1090,1.4);P5.ic=[iconCircle(p,700,1090,78,g=>{CI(700,1090,40,C.white,g,{stroke:C.ink,'stroke-width':4});CI(700,1090,24,'#F2E7C9',g);}),iconCircle(p,860,1090,78,g=>ikGelas(g,860,1090,.8))];P5.no=[700,860].map(x=>noSign(p,x,1090,84));}
/* ---- P6: kapan telepon 119 ---- */
const P6=scene('telepon');{const p=P6.g;R(-900,-900,3200,3500,'#DCE8F0',0,p);R(250,820,580,124,DARAH,20,p,{stroke:C.ink,'stroke-width':5});TX(540,868,'TELEPON',34,C.white,p,{'font-family':DIGI});TX(540,926,'119',56,C.white,p,{'font-family':DIGI});
  const k=(x,y,draw)=>{const g=G({opacity:0},G({transform:`translate(0,${y===1090?-40:-70})`},p));CI(x,y+8,88,C.deep,g,{opacity:.2});CI(x,y,84,C.white,g,{stroke:C.coral,'stroke-width':8});draw(g);return g;};
  P6.k=[k(250,1090,g=>{ikonJam(g,250,1074,.75);TX(250,1150,'>5 MENIT',24,C.ink,g,{'font-family':DIGI});}),
    k(540,1090,g=>{LN('M 500 1090 a 40 40 0 1 1 14 30 M 500 1130 L 516 1118 L 500 1104',C.ink,8,g);}),
    k(830,1090,g=>{ikonMata(g,830,1090,1);LN('M 780 1040 L 880 1140',C.coral,8,g);}),
    k(250,1310,g=>{ikonAngin(g,230,1310,1.1);LN('M 200 1260 L 300 1360',C.coral,8,g);}),
    k(540,1310,g=>{R(490,1296,100,30,C.white,8,g,{stroke:C.ink,'stroke-width':4,transform:'rotate(-20 540 1310)'});plus(g,540,1310,.3,DARAH);}),
    k(830,1310,g=>{CI(830,1270,20,C.skin2,g,{stroke:C.ink,'stroke-width':4});PA('M 806 1360 L 810 1300 C 814 1288 846 1288 850 1300 C 880 1320 872 1350 854 1360 Z','#B5637A',g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});}),
    k(540,1500,g=>{TX(540,1522,'1',70,C.ink,g,{'font-family':DIGI});SPARK(G({transform:'translate(590,1456)'},g),.4);})];}
/* ---- P7 ---- */
const P7=ponsel('ORANG KEJANG');{const g=P7.intro;P7.jam=G({opacity:0},g);ikonJam(P7.jam,540,860,1.7);P7.ok=G({opacity:0},g);CI(660,960,50,'#3F9A6B',P7.ok,{stroke:C.white,'stroke-width':6});LN('M 638 960 L 654 978 L 684 942',C.white,11,P7.ok);
  {const c=P7.cards[0];ikMeja(c.g,c.cx+24,c.cy,.8);LN(`M ${c.cx-10} ${c.cy+10} L ${c.cx-60} ${c.cy+10} M ${c.cx-40} ${c.cy-10} L ${c.cx-62} ${c.cy+10} L ${c.cx-40} ${c.cy+30}`,C.coral,8,c.g);}
  {const c=P7.cards[1];ikSendok(c.g,c.cx-4,c.cy,.9);CI(c.cx,c.cy,70,'none',c.g,{stroke:C.coral,'stroke-width':10});LN(`M ${c.cx+48} ${c.cy-48} L ${c.cx-48} ${c.cy+48}`,C.coral,10,c.g);}
  {const c=P7.cards[2];ikMiring(c.g,c.cx-6,c.cy+10,.95);}
  {const c=P7.cards[3];ikonOrang(c.g,c.cx-30,c.cy+6,.9,C.teal);ikonOrang(c.g,c.cx+30,c.cy+6,.9,'#E8C547');}}
const P7k=scene('ruang-akhir');ruang(P7k,{lieK:false,bapak:false,kx:860});P7k.b=character(P7k.g,280,GROUND,1.05,{who:'ruang'});

/* ================= KOREOGRAFI ================= */
const T=[0, 9.41, 18.0, 26.62, 32.58, 43.72, 54.35, 65.46];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,...CAM);idle(P1.b,0);
// "Temanmu tiba-tiba jatuh"
lieDown(P1.k,A(0,1.14)-.2,0,.5);tl.set(P1.k.eyes,{sy:.06,onComplete:P1.k.eyes.apply},A(0,1.14));tl.to(P1.k.eyes,{sy:.06,duration:.05,onUpdate:P1.k.eyes.apply},A(0,1.14));face(P1.b,'kaget',A(0,1.14)+.2);shake(P1,A(0,1.14)+.3,10);
// "tubuhnya kaku dan menyentak-nyentak"
sentak(P1,A(0,2.49),T[1]-.3-A(0,2.49));flashSeq(P1.zz,A(0,2.91),.5,2);
// "Memasukkan sendok ke mulutnya?"
pop(P1.sb.w,A(0,4.91)-.2,.36);walk(P1.b,A(0,5.84),1,40);
// "Jangan dulu."
hide(P1.sb.w,A(0,7.82)-.25,.2);pop(P1.stop,A(0,7.82),.36);face(P1.b,'cemas',A(0,7.82)+.1);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,...CAM);face(P2.b,'cemas',T[1]);sentak(P2,T[1],T[2]-T[1]);
pop(P2.i1,A(1,0.66),.34);pop(P2.n1,A(1,1.12),.3);pop(P2.gg,A(1,2.56)-.2,.34);
// "Tetap tenang, dan lihat jam untuk menghitung berapa lama kejangnya"
hide([P2.i1,P2.n1,P2.gg],A(1,4.6)-.1,.25);face(P2.b,'datar',A(1,4.92));pop(P2.jam,A(1,5.74),.36);tl.to(P2.b.head,{r:10,duration:.3,onUpdate:P2.b.head.apply},A(1,5.74));
tl.fromTo(P2.jr,{r:0},{r:150,duration:2.6,ease:'none',onUpdate:P2.jr.apply,immediateRender:false},A(1,6.02));

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,...CAM);face(P3.b,'datar',T[2]);sentak(P3,T[2],T[3]-T[2]);
// "Jauhkan benda keras dan tajam dari sekitarnya"
P3.pn.forEach((a,i)=>{show(a,A(2,0.0)+i*.12,.2);hide(a,A(2,2.94),.2);});tl.to(P3.mj,{x:-260,duration:1,ease:'power2.inOut'},A(2,0.82));tl.to(P3.gt,{x:-300,duration:.8,ease:'power2.in'},A(2,1.37));
// "alasi kepalanya dengan jaket atau bantal tipis"
tl.fromTo(P3.bt,{y:-60,opacity:0},{y:0,opacity:1,duration:.4,ease:'back.out(2)',immediateRender:false},A(2,3.22));pop(P3.ok,A(2,5.23),.34);
// "Longgarkan pakaian di lehernya"
hide(P3.ok,A(2,6.4),.2);rot(P3.b.Larm,A(2,6.4),-30,.3);show(P3.kr,A(2,6.4)+.2,.25);hide(P3.kr,A(2,7.64)+.4,.2);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,...CAM);face(P4.b,'cemas',T[3]);sentak(P4,T[3],(A(3,5.06))-T[3]);
pop(P4.th,A(3,0.41),.34);pop(P4.no,A(3,1.17),.34);rot(P4.b.Larm,A(3,0.41),50,.3);rot(P4.b.Rarm,A(3,0.41),-50,.3);
// "Biarkan kejangnya berhenti sendiri"
pop(P4.jam,A(3,3.5),.34);diam(P4,A(3,5.06));tl.to(P4.k.mouth,{attr:{d:MOUTH.datar}},A(3,5.06));

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,...CAM);face(P5.b,'datar',T[4]);
// "miringkan tubuhnya ke satu sisi"
show(P5.pm,A(4,1.76),.25);rot(P5.b.Larm,A(4,1.76),-30,.3);rot(P5.b.Rarm,A(4,1.76),30,.3);tl.to(P5.k.root,{y:-90,duration:.6,ease:'power2.inOut',onUpdate:P5.k.root.apply},A(4,1.76)+.2);rot(P5.k.Larm,A(4,1.76)+.2,-60,.6);rot(P5.k.Lthigh,A(4,1.76)+.2,-40,.6);rot(P5.k.Lshin,A(4,1.76)+.2,50,.6);
hide(P5.pm,A(4,3.65),.3);pop(P5.ok,A(4,5.68),.34);
// "Temani dia sampai benar-benar sadar"
hide(P5.ok,A(4,6.51),.2);pop(P5.ht,A(4,6.51),.36);face(P5.b,'senang',A(4,6.51));breath(P5.k,A(4,6.51),4,.6);tl.to(P5.k.eyes,{sy:1,duration:.2,onUpdate:P5.k.eyes.apply},A(4,8.05));
// "jangan beri makan atau minum dulu"
[A(4,9.47),A(4,10.08)].forEach((t,i)=>{pop(P5.ic[i],t-.1,.3);pop(P5.no[i],t+.15,.3);});

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,540,1240,1.12);[A(5,2.25),A(5,3.65),A(5,4.64),A(5,5.87),A(5,7.06),A(5,8.2),A(5,9.58)-.3].forEach((t,i)=>{pop(P6.k[i],t,.34);tl.to(P6.k[i],{scale:1.06,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1},t+.4);});

/* ---- P7 ---- */
ponselRun(P7,P6,3.48-.25,[4.74,6.11,7.88,8.73]);
pop(P7.jam,A(6,.1),.4);pop(P7.ok,A(6,1.6),.34);
// kembali ke awal
slide(A(6,9.91+.1),P7,P7k,'x',96);setCam(P7k,...CAM);
tl.to({},{duration:.01},DUR-.01);
