/* ---------- perkakas episode: air-pam-mati ---------- */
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


/* ================= EPISODE: AIR PAM MATI ================= */
const AIR='#7FC4DC';
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const ikonBank=(g,x,y,s=1,col='#3A6EA5')=>{PA(`M ${x-60*s} ${y-20*s} L ${x} ${y-62*s} L ${x+60*s} ${y-20*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s,'stroke-linejoin':'round'});
  [-38,-13,12,37].forEach(d=>R(x+d*s-7*s,y-14*s,14*s,50*s,C.white,3*s,g,{stroke:C.ink,'stroke-width':3*s}));R(x-62*s,y+36*s,124*s,18*s,col,5*s,g,{stroke:C.ink,'stroke-width':4*s});};
const pegangHp=(ch,ph)=>{ch.Rarm.r=-40;ch.Rarm.apply();ch.Rfore.r=-100;ch.Rfore.apply();tl.set(ph,{opacity:1},0);};
const ikEmber=(g,x,y,s=1,col='#D9443A')=>{LN(`M ${x-58*s} ${y-50*s} C ${x-58*s} ${y-120*s} ${x+58*s} ${y-120*s} ${x+58*s} ${y-50*s}`,C.ink,5*s,g);PA(`M ${x-64*s} ${y-54*s} L ${x+64*s} ${y-54*s} L ${x+48*s} ${y+60*s} L ${x-48*s} ${y+60*s} Z`,col,g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});EL(x,y-54*s,60*s,13*s,AIR,g,{stroke:C.ink,'stroke-width':4*s});};
const ikGelas=(g,x,y,s=1)=>{PA(`M ${x-36*s} ${y-56*s} L ${x+36*s} ${y-56*s} L ${x+28*s} ${y+56*s} L ${x-28*s} ${y+56*s} Z`,'#E4F3F7',g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});PA(`M ${x-33*s} ${y-20*s} L ${x+33*s} ${y-20*s} L ${x+27*s} ${y+52*s} L ${x-27*s} ${y+52*s} Z`,AIR,g);};
const ikPanci=(g,x,y,s=1)=>{R(x-64*s,y-30*s,128*s,76*s,'#59606E',12*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-90*s,y-22*s,30*s,14*s,C.ink,6*s,g);R(x+60*s,y-22*s,30*s,14*s,C.ink,6*s,g);EL(x,y-30*s,58*s,10*s,AIR,g,{stroke:C.ink,'stroke-width':3*s});};
const ikTeko=(g,x,y,s=1)=>{R(x-50*s,y-50*s,100*s,110*s,'#9FD3E8',18*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-46*s,y-6*s,92*s,62*s,AIR,14*s,g);R(x-58*s,y-68*s,116*s,24*s,'#3A6EA5',10*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-12*s,y-84*s,24*s,18*s,'#3A6EA5',6*s,g);R(x+46*s,y+20*s,26*s,14*s,C.ink,4*s,g);};
const ikGayung=(g,x,y,s=1,col='#3A6EA5')=>{PA(`M ${x-44*s} ${y-26*s} L ${x+30*s} ${y-26*s} L ${x+22*s} ${y+34*s} L ${x-36*s} ${y+34*s} Z`,col,g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});R(x+26*s,y-22*s,62*s,14*s,col,7*s,g,{stroke:C.ink,'stroke-width':4*s});};
function ubin(p){R(-900,-900,3200,GROUND+900,'#CFE6E8',0,p);for(let x=-840;x<2300;x+=120)R(x,-900,5,GROUND+900,C.white,0,p,{opacity:.55});for(let y=-840;y<GROUND;y+=120)R(-900,y,3200,5,C.white,0,p,{opacity:.55});R(-900,GROUND,3200,1000,'#8FB5BA',0,p);R(-900,GROUND-18,3200,20,'#7AA0A6',0,p);}
function keran(p,x,y){const o={};R(x-16,y-44,32,88,C.metal,8,p);R(x-10,y-12,92,24,C.metal,10,p);R(x+58,y-12,24,62,C.metal,8,p);o.h=J(G({},p),x+26,y-12);R(-34,-30,68,16,C.coral,8,o.h.el);R(-6,-18,12,18,C.metal,3,o.h.el);return o;}
const garis=(p,d)=>LN(d,C.gold,9,p,{'stroke-dasharray':'22 16',opacity:0});
const kilat=(el,at,d=1.6)=>tl.fromTo(el,{opacity:0},{keyframes:{opacity:[0,1,.4,1,.4,1,0]},duration:d,ease:'none',immediateRender:false},at);
function awalMandi(sc,who){const p=sc.g;ubin(p);sc.kr=keran(p,690,1230);ikEmber(p,760,1540,1.5);sc.b=character(p,330,GROUND,1.15,{who});R(-66,-150,42,150,C.white,14,sc.b.torso.el);}

/* ---- P1 ---- */
const P1=scene('kamar-mandi');{const p=P1.g;awalMandi(P1,'bapak');P1.tetes=G({opacity:0},p);dropIcon(P1.tetes,760,1310,.5,AIR);
  P1.kosong=iconCircle(p,560,930,84,g=>{dropIcon(g,560,934,1.2,AIR);larang(g,560,930,74);});
  P1.pipa=iconCircle(p,560,930,84,g=>{R(492,912,58,36,'#8E9A9C',6,g);R(572,912,58,36,'#8E9A9C',6,g);LN('M 552 896 L 564 922 L 552 940 L 566 964',C.coral,6,g);dropIcon(g,560,990,.36,AIR);});
  P1.kal=iconCircle(p,790,960,80,g=>{R(744,912,92,98,C.white,10,g,{stroke:C.ink,'stroke-width':4});R(744,912,92,28,C.coral,10,g);TX(790,994,'3',54,C.ink,g,{'font-family':DIGI});});
  P1.mandi=iconCircle(p,560,930,84,g=>{ikGayung(g,548,908,.9);[0,1,2].forEach(i=>dropIcon(g,524+i*30,976+(i%2)*10,.33,AIR));});P1.stop=stopPalm(p,330,925,.9);}

/* ---- P2: kumpulkan semua air: bak, ember, galon; tutup rapat ---- */
const P2=scene('tampung');{const p=P2.g;ubin(p);R(110,1500,860,30,C.wood,8,p);[150,900].forEach(x=>R(x,1530,30,130,C.wood2,4,p));
  P2.w=[G({},p),G({},p),G({},p)];R(150,1320,270,180,'#E3EEF0',12,P2.w[0],{stroke:'#8FB5BA','stroke-width':6});R(162,1336,246,152,AIR,8,P2.w[0]);
  ikEmber(P2.w[1],560,1408,1.5);R(716,1290,156,210,'#9FD3E8',32,P2.w[2],{stroke:C.ink,'stroke-width':4});R(724,1350,140,144,AIR,26,P2.w[2]);R(768,1250,52,50,'#9FD3E8',8,P2.w[2],{stroke:C.ink,'stroke-width':4});
  P2.tut=[G({opacity:0},p),G({opacity:0},p),G({opacity:0},p)];R(138,1300,294,26,C.wood2,8,P2.tut[0]);R(454,1308,212,26,'#B03A30',13,P2.tut[1],{stroke:C.ink,'stroke-width':4});R(762,1232,64,26,'#3A6EA5',8,P2.tut[2],{stroke:C.ink,'stroke-width':4});
  P2.semua=iconCircle(p,540,1030,100,g=>dropIcon(g,540,1040,1.9,AIR));P2.pn=[panah(p,290,1220,90,C.gold,.8),panah(p,560,1220,90,C.gold,.8),panah(p,795,1170,90,C.gold,.8)];P2.ok=okSign(p,540,1030,70);
  P2.sp=G({opacity:0},p);SPARK(G({transform:'translate(660,950)'},P2.sp),.6);SPARK(G({transform:'translate(420,960)'},P2.sp),.45);}

/* ---- P3: utamakan minum & memasak; mandi/cuci sehemat mungkin ---- */
const P3=scene('utamakan');{const p=P3.g;R(-900,-900,3200,3500,'#EAD7B4',0,p);R(-900,1140,3200,14,'#D9C29A',0,p);
  P3.ring=R(226,866,520,244,'none',44,p,{stroke:C.gold,'stroke-width':10,'stroke-dasharray':'24 16',opacity:0});
  P3.min=iconCircle(p,350,990,96,g=>ikGelas(g,350,990,1.2));P3.mas=iconCircle(p,620,990,96,g=>{ikPanci(g,620,976,1);FLAME(G({transform:'translate(620,1060) scale(.42)'},g));});
  P3.satu=G({opacity:0},p);CI(790,900,46,C.gold,P3.satu,{stroke:C.ink,'stroke-width':5});TX(790,920,'1',56,C.ink,P3.satu,{'font-family':DIGI});
  P3.man=iconCircle(p,330,1320,88,g=>{ikGayung(g,318,1298,.9);[0,1,2].forEach(i=>dropIcon(g,296+i*30,1368+(i%2)*8,.33,AIR));});
  P3.cuc=iconCircle(p,540,1320,88,g=>{PA('M 500 1290 L 520 1272 L 560 1272 L 580 1290 L 566 1306 L 566 1360 L 514 1360 L 514 1306 Z','#E58A9A',g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});[[592,1350,12],[606,1328,8],[488,1354,9]].forEach(([x,y,r])=>CI(x,y,r,C.white,g,{stroke:AIR,'stroke-width':3}));});
  P3.lap=iconCircle(p,540,1320,88,g=>{R(496,1280,88,80,C.gold,10,g,{stroke:C.ink,'stroke-width':4});LN('M 510 1300 L 570 1300 M 510 1320 L 570 1320 M 510 1340 L 570 1340',C.white,5,g);dropIcon(g,596,1362,.3,AIR);});
  P3.dg=dropGauge(p,770,1310,.85);}

/* ---- P4: air sumur / hujan untuk menyiram toilet ---- */
const P4=scene('sumur-hujan');{const p=P4.g;langit(p,'url(#skyRain)','#8FA08A');awan(p,700,860,1.5,'#7F8FA6',1);awan(p,300,810,1.1,'#93A3B8',1);
  R(190,1400,230,180,'#B98A62',10,p,{stroke:'#8A6344','stroke-width':6});for(let i=0;i<3;i++)LN(`M 190 ${1445+i*45} L 420 ${1445+i*45}`,'#8A6344',4,p);EL(305,1400,115,22,'#3A4A5E',p,{stroke:'#8A6344','stroke-width':6});
  R(200,1180,16,220,C.wood2,4,p);R(394,1180,16,220,C.wood2,4,p);PA('M 170 1190 L 305 1110 L 440 1190 Z',C.rust,p);P4.tim=G({},p);LN('M 305 1190 L 305 1300',C.ink,4,P4.tim);ikEmber(P4.tim,305,1340,.6,'#59606E');
  P4.rain=rainBox(p,540,900,900,1440,18);ikEmber(p,720,1500,1.4,'#3A6EA5');
  P4.hl=[CI(305,1380,190,'none',p,{stroke:C.gold,'stroke-width':9,'stroke-dasharray':'22 16',opacity:0}),CI(720,1470,150,'none',p,{stroke:C.gold,'stroke-width':9,'stroke-dasharray':'22 16',opacity:0})];
  P4.wc=iconCircle(p,520,1000,92,g=>toiletIcon(g,516,990,1.15));P4.ok=okSign(p,602,922,38);}
/* ---- 4b: mau diminum → rebus sampai mendidih bergolak, biarkan dingin ---- */
const P4b=scene('rebus');{const p=P4b.g;R(-900,-900,3200,3500,'#EAD7B4',0,p);P4b.b=character(p,260,GROUND,1.15,{who:'bapak-4b'});R(-900,1420,3200,1600,'#C9D1D3',0,p);R(-900,1420,3200,20,'#8E9A9C',0,p);
  R(400,1384,300,40,'#22303C',8,p);P4b.api=G({opacity:0},p);[-70,0,70].forEach(d=>FLAME(G({transform:`translate(${550+d},1380) scale(.5)`},P4b.api)));
  P4b.pot=G({},p);R(430,1196,240,160,'#59606E',16,P4b.pot);R(396,1216,40,18,C.ink,8,P4b.pot);R(664,1216,40,18,C.ink,8,P4b.pot);EL(550,1200,112,18,AIR,P4b.pot,{stroke:'#3A4A5E','stroke-width':5});
  P4b.gel=[0,1,2,3,4].map(i=>CI(480+i*35,1200,9+(i%2)*4,C.white,p,{stroke:AIR,'stroke-width':3,opacity:0}));P4b.uap=[0,1,2].map(i=>LN(`M ${490+i*60} 1160 c -20 -30 20 -50 0 -80 c -20 -30 20 -50 0 -80`,C.white,9,G({opacity:0},p)).parentNode);
  P4b.q=iconCircle(p,790,990,84,g=>{ikGelas(g,772,990,1);TX(832,1012,'?',60,C.coral,g,{'font-family':DIGI});});P4b.th=thermo(p,800,1240,.8);P4b.ok=okSign(p,790,990,60);}

/* ---- P5: simpan di wadah bersih bertutup; tuang, jangan dicelup ---- */
const P5=scene('simpan');{const p=P5.g;R(-900,-900,3200,3500,'#EAD7B4',0,p);R(-900,1404,3200,1600,C.wood,0,p);R(-900,1404,3200,18,C.wood2,0,p);
  P5.gl=glassAt(p,640,1404,1.25,.12);P5.alir=LN('M 604 1274 Q 636 1290 640 1384',AIR,12,p,{opacity:0});
  P5.j=J(G({},p),400,1404);{const g=P5.j.el;R(-80,-220,160,220,'#9FD3E8',26,g,{stroke:C.ink,'stroke-width':5});R(-74,-150,148,144,AIR,22,g);PA('M 76 -200 L 124 -214 L 80 -170 Z','#9FD3E8',g,{stroke:C.ink,'stroke-width':5,'stroke-linejoin':'round'});LN('M -80 -170 C -130 -170 -130 -70 -80 -70',C.ink,10,g);
    P5.lid=G({},g);R(-88,-244,176,30,'#3A6EA5',12,P5.lid,{stroke:C.ink,'stroke-width':5});R(-14,-262,28,22,'#3A6EA5',6,P5.lid,{stroke:C.ink,'stroke-width':4});}
  P5.hl=R(296,1128,208,76,'none',24,p,{stroke:C.gold,'stroke-width':8,'stroke-dasharray':'18 14',opacity:0});P5.ok=okSign(p,520,1010,54);
  ikEmber(p,820,1310,1.5,'#D9443A');P5.gy=G({opacity:0},p);ikGayung(P5.gy,800,1110,1.1,'#8A6344');[[780,1100],[796,1122],[766,1128]].forEach(([x,y])=>CI(x,y,6,'#4A3524',P5.gy));EL(894,1100,34,26,C.skin,P5.gy);
  P5.no=noSign(p,820,1200,116);}

/* ---- P6: cuci tangan pakai sabun ---- */
const P6=scene('cuci-tangan');{const p=P6.g;ubin(p);R(240,1380,600,60,C.white,20,p,{stroke:'#8FB5BA','stroke-width':6});R(300,1440,480,220,'#E3EEF0',20,p);
  P6.h=[G({},p),G({},p)];R(330,1180,90,300,C.teal,36,P6.h[0],{transform:'rotate(28 375 1400)'});EL(474,1196,64,46,C.skin,P6.h[0]);R(660,1180,90,300,C.teal,36,P6.h[1],{transform:'rotate(-28 705 1400)'});EL(606,1196,64,46,C.skin,P6.h[1]);
  P6.busa=[[480,1130,22],[540,1110,28],[600,1136,20],[520,1166,16],[580,1172,14],[640,1100,12]].map(([x,y,r])=>CI(x,y,r,C.white,G({opacity:0},p),{stroke:'#BFDDE3','stroke-width':4}).parentNode);
  P6.sabun=G({opacity:0},p);R(680,940,150,90,'#E58A9A',26,P6.sabun,{stroke:C.ink,'stroke-width':5});EL(730,970,30,12,C.white,P6.sabun,{opacity:.6});P6.ok=okSign(p,330,980,54);}
/* ---- 6b: kabar resmi mobil tangki air dari PDAM / kepala lingkungan ---- */
const P6b=scene('tangki');{const p=P6b.g;langit(p);awan(p,300,800,1);jalan(p,{dash:false});
  P6b.trW=G({},p);{const g=P6b.trW;R(600,1380,340,190,'#5AABB8',84,g,{stroke:'#3A7C88','stroke-width':6});TX(770,1490,'AIR BERSIH',38,C.white,g,{'font-family':DIGI});R(500,1430,120,150,C.coral,18,g);R(514,1446,60,54,'#CFE8EE',8,g);R(500,1566,450,26,'#3A4A5E',8,g);P6b.w=[roda(g,580,1606,44),roda(g,860,1606,44)];}
  P6b.b=character(p,280,GROUND,1.15,{who:'bapak-6b'});P6b.ph=hpTangan(P6b.b,'R');pegangHp(P6b.b,P6b.ph);
  P6b.kabar=iconCircle(p,290,925,76,g=>{R(262,880,56,92,'#22303C',10,g);R(268,890,44,66,'#EAF2F5',4,g);R(274,900,32,8,'#237C80',4,g);R(274,916,24,8,'#8E9A9C',4,g);CI(322,958,20,'#3F9A6B',g,{stroke:C.white,'stroke-width':3});LN('M 313 958 L 320 965 L 332 951',C.white,5,g);});
  P6b.pd=iconCircle(p,600,1000,74,g=>{ikonBank(g,600,994,.8,'#5AABB8');dropIcon(g,648,1040,.4,AIR);});P6b.kl=iconCircle(p,780,1000,74,g=>{ikonOrang(g,780,1006,1.05,'#8A7A5C');R(754,956,52,14,'#22262B',6,g);});}

/* ---- P7 ---- */
const P7=ponsel('AIR PAM MATI');{const g=P7.intro;P7.bumi=G({opacity:0},g);CI(540,752,50,'#5AABB8',P7.bumi,{stroke:C.white,'stroke-width':5});EL(540,752,22,50,'none',P7.bumi,{stroke:C.white,'stroke-width':4});LN('M 490 752 L 590 752',C.white,4,P7.bumi);
  P7.org=G({opacity:0},g);ikonOrang(P7.org,420,970,1.8,C.teal);P7.lit=G({opacity:0},g);dropIcon(P7.lit,650,940,3,AIR);TX(650,990,'15 L',50,C.ink,P7.lit,{'font-family':DIGI});TX(650,1100,'PER HARI',26,C.white,P7.lit,{'font-family':DIGI});
  {const c=P7.cards[0];ikEmber(c.g,c.cx,c.cy+14,.9);[-24,0,24].forEach((d,i)=>dropIcon(c.g,c.cx+d,c.cy-56-(i%2)*10,.26,AIR));}
  {const c=P7.cards[1];ikGelas(c.g,c.cx-10,c.cy,1.1);CI(c.cx+52,c.cy-44,22,C.gold,c.g,{stroke:C.ink,'stroke-width':4});TX(c.cx+52,c.cy-34,'1',28,C.ink,c.g,{'font-family':DIGI});}
  {const c=P7.cards[2];ikPanci(c.g,c.cx,c.cy-16,.95);[-34,0,34].forEach(d=>FLAME(G({transform:`translate(${c.cx+d},${c.cy+64}) scale(.34)`},c.g)));}
  {const c=P7.cards[3];ikTeko(c.g,c.cx,c.cy+10,1.05);}}
const P7k=scene('kamar-mandi-akhir');awalMandi(P7k,'bapak');

/* ================= KOREOGRAFI ================= */
const T=[0, 10.93, 18.51, 27.01, 36.08, 44.06, 51.37, 64.23];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,540,1250,1.15);idle(P1.b,0);face(P1.b,'senang',0);
// "Kamu buka keran pagi-pagi, airnya tidak keluar"
rot(P1.b.Rarm,A(0,0.29),-80,.3);rot(P1.kr.h,A(0,0.58),90,.3);tl.fromTo(P1.tetes,{y:0,opacity:1},{y:150,opacity:0,duration:.6,ease:'power1.in',immediateRender:false},A(0,1.84));
pop(P1.kosong,A(0,2.19),.34);face(P1.b,'kaget',A(0,2.19));rot(P1.b.Rarm,A(0,2.49)+.2,0,.3);
// "dan kabarnya perbaikan pipa butuh tiga hari"
hide(P1.kosong,A(0,3.28),.2);pop(P1.pipa,A(0,3.79),.34);pop(P1.kal,A(0,4.93),.34);face(P1.b,'cemas',A(0,3.79));
// "Habiskan air yang tersisa untuk mandi seperti biasa?"
hide(P1.pipa,A(0,5.87),.2);face(P1.b,'senang',A(0,6.91));pop(P1.mandi,A(0,7.75),.34);
// "Jangan dulu."
pop(P1.stop,A(0,9.34),.36);face(P1.b,'kaget',A(0,9.34)+.05);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,505,1230,1.15);
pop(P2.semua,A(1,0.94),.36);P2.pn.forEach((a,i)=>show(a,A(1,1.8)+i*.1,.2));
[A(1,2.79),A(1,3.34),A(1,4.25)].forEach((t,i)=>{tl.to(P2.w[i],{scale:1.08,svgOrigin:`${[285,560,794][i]} 1500`,duration:.2,yoyo:true,repeat:1,ease:'sine.inOut'},t);tl.to(P2.pn[i],{y:16,duration:.2,yoyo:true,repeat:1},t);});
// "Tutup rapat wadahnya supaya tetap bersih"
hide(P2.pn,A(1,5.1)-.2,.2);P2.tut.forEach((t,i)=>{show(t,A(1,5.1)+i*.2,.15);tl.fromTo(t,{y:-170},{y:0,duration:.4,ease:'bounce.out',immediateRender:false},A(1,5.1)+i*.2);});
hide(P2.semua,A(1,6.15),.2);pop(P2.ok,A(1,6.79)-.15,.34);pop(P2.sp,A(1,6.79),.3);

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,540,1180,1.2);pop(P3.satu,A(2,0.0)+.15,.34);pop(P3.min,A(2,1.19),.34);pop(P3.mas,A(2,1.79),.34);kilat(P3.ring,A(2,1.79)+.3,1.2);
// "Untuk mandi dan mencuci, pakai sehemat mungkin"
pop(P3.man,A(2,3.06),.34);pop(P3.cuc,A(2,3.58),.34);pop(P3.dg.o,A(2,4.29),.34);lvl(P3.dg,A(2,4.59),.22,.9);
// "misalnya mandi dengan gayung dan lap basah"
hide(P3.cuc,A(2,5.69),.2);tl.to(P3.man,{scale:1.12,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1},A(2,6.94));pop(P3.lap,A(2,7.53),.34);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1230,1.15);rainOn(P4.rain,T[3]-.3,6);
kilat(P4.hl[0],A(3,0.22),1.2);tl.to(P4.tim,{y:-70,duration:.8,ease:'sine.inOut'},A(3,0.22));kilat(P4.hl[1],A(3,1.1),1.2);
pop(P4.wc,A(3,2.63),.36);pop(P4.ok,A(3,3.21)+.2,.3);
// "Kalau mau diminum, rebus dulu sampai mendidih bergolak, lalu biarkan dingin"
slide(A(3,4.07)-.3,P4,P4b,'x',96);setCam(P4b,520,1200,1.18);idle(P4b.b,A(3,4.07));face(P4b.b,'datar',A(3,4.07));pop(P4b.q,A(3,4.6),.34);
show(P4b.api,A(3,5.32),.2);flicker(P4b.api,A(3,5.32));hide(P4b.q,A(3,5.85),.2);
P4b.gel.forEach((g,i)=>tl.fromTo(g,{opacity:0,y:0},{keyframes:{opacity:[0,1,1,0]},y:-30,duration:.4,repeat:4,ease:'none',immediateRender:false},A(3,6.2)+i*.09));
P4b.uap.forEach((u,i)=>tl.fromTo(u,{opacity:0,y:20},{keyframes:{opacity:[0,.8,.8,0]},y:-40,duration:.9,repeat:1,ease:'none',immediateRender:false},A(3,6.2)+.2+i*.15));
tl.fromTo(P4b.pot,{x:0},{x:4,duration:.06,yoyo:true,repeat:13,ease:'none',immediateRender:false},A(3,6.67));
hide(P4b.api,A(3,7.39),.3);pop(P4b.th.g,A(3,7.68),.34);mercDown(P4b.th,A(3,8.18)-.2,50,.7);pop(P4b.ok,A(3,8.18)+.3,.34);face(P4b.b,'senang',A(3,8.18)+.3);

/* ---- P5 ---- */
slide(T[4]-.28,P4b,P5,'x',96);setCam(P5,560,1180,1.2);
// "Simpan air minum di wadah bersih yang bertutup"
kilat(P5.hl,A(4,0.99),1.6);tl.fromTo(P5.lid,{y:0},{keyframes:{y:[0,-50,0]},duration:.5,ease:'sine.inOut',immediateRender:false},A(4,1.93));
// "dan tuang lewat mulut wadahnya"
rot(P5.j,A(4,2.9),28,.4);show(P5.alir,A(4,3.24),.15);tl.to(P5.gl.w,{attr:{y:-92},duration:1,ease:'none'},A(4,3.24)+.1);hide(P5.alir,A(4,3.9)+.3,.15);rot(P5.j,A(4,3.9)+.35,0,.4);pop(P5.ok,A(4,3.9)+.5,.34);
// "Jangan dicelup dengan tangan atau gayung kotor"
show(P5.gy,A(4,4.84),.2);tl.to(P5.gy,{y:90,duration:.4,ease:'power2.in'},A(4,5.25));pop(P5.no,A(4,6.12)-.1,.34);shake(P5,A(4,6.12),7);tl.to(P5.gy,{y:0,duration:.4,ease:'power2.out'},A(4,6.79));

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,540,1180,1.2);
P6.h.forEach((h,i)=>tl.fromTo(h,{x:0,y:0},{x:i?-26:26,y:i?-12:12,duration:.22,yoyo:true,repeat:9,ease:'sine.inOut',immediateRender:false},A(5,0.39)));
pop(P6.sabun,A(5,1.17),.34);P6.busa.forEach((b,i)=>pop(b,A(5,1.56)+i*.08,.3));pop(P6.ok,A(5,1.56)+.45,.34);
// "Lalu cari kabar resmi soal mobil tangki air dari PDAM atau kepala lingkungan"
slide(A(5,2.38)-.3,P6,P6b,'x',96);setCam(P6b,540,1250,1.15);idle(P6b.b,A(5,2.38));face(P6b.b,'datar',A(5,2.38));tl.set(P6b.trW,{x:900},0);
pop(P6b.kabar,A(5,2.94),.34);tl.to(P6b.trW,{x:0,duration:1.1,ease:'power2.out'},A(5,3.92)-.2);P6b.w.forEach(w=>putar(w,A(5,3.92)-.2,1.1,-540,'power2.out'));face(P6b.b,'senang',A(5,4.27));
pop(P6b.pd,A(5,5.18),.34);pop(P6b.kl,A(5,5.74),.34);

/* ---- P7 ---- */
ponselRun(P7,P6b,6.48-.25,[7.93,8.69,9.95,10.66]);
// "Menurut Badan Kesehatan Dunia, dalam keadaan darurat tiap orang butuh sekitar lima belas liter air sehari"
pop(P7.bumi,A(6,0.45),.36);pop(P7.org,A(6,3.2),.36);pop(P7.lit,A(6,4.58),.4);tl.to(P7.lit,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1},A(6,5.17));
// kembali ke awal
slide(A(6,11.66+.1),P7,P7k,'x',96);setCam(P7k,540,1250,1.15);face(P7k.b,'senang',A(6,11.66+.1));
tl.to({},{duration:.01},DUR-.01);
