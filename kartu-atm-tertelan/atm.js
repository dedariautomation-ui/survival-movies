/* ---------- perkakas episode: kartu-atm-tertelan ---------- */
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


/* ================= EPISODE: KARTU ATM TERTELAN ================= */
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
const ASING={who:'asing',shirt:'#59606E',skin:C.skin2,pants:'#2C2A2E'};
function bilik(p){R(-900,-900,3200,GROUND+900,'#DDE6EA',0,p);R(-900,GROUND,3200,1000,'#9AA7A8',0,p);R(-900,GROUND-24,3200,26,'#7C8A8C',0,p);R(-900,700,3200,40,'#3A6EA5',0,p,{opacity:.5});}
/* mesin ATM tanpa merek; titik asal = tengah bawah */
function atm(p,x,y=GROUND){const o={x,slotY:y-314},g=G({},p);R(x-170,y-580,340,580,'#3A6EA5',18,g);R(x-170,y-640,340,76,'#16243A',14,g);TX(x,y-586,'ATM',50,C.gold,g,{'font-family':DIGI});
  R(x-130,y-540,260,180,'#16243A',12,g);o.scr=R(x-118,y-528,236,156,'#9FD3E8',8,g);o.scrG=G({opacity:0},g);excl(o.scrG,x,y-450,.8);
  R(x-90,y-330,180,34,'#22303C',8,g);R(x-74,y-320,148,12,'#0C1118',5,g);o.led=CI(x+112,y-313,9,'#5FBF7A',g);
  for(let r=0;r<4;r++)for(let c=0;c<3;c++)R(x-66+c*46,y-270+r*40,38,30,'#C9D1D3',6,g);R(x-110,y-90,220,40,'#22303C',8,g);
  o.kartu=G({},g);R(x-52,y-310,104,64,C.gold,8,o.kartu,{stroke:C.ink,'stroke-width':4});R(x-36,y-282,28,20,'#FFF3C4',4,o.kartu);return o;}
const pinQ=(p,x,y)=>iconCircle(p,x,y,76,g=>{TX(x-8,y+2,'PIN',40,C.ink,g,{'font-family':DIGI});TX(x,y+44,'****',30,C.teal,g,{'font-family':DIGI});TX(x+50,y-18,'?',44,C.coral,g,{'font-family':DIGI});});
function awalAtm(sc,who){const p=sc.g;bilik(p);sc.atm=atm(p,740);sc.b=character(p,470,GROUND,1.15,{who});sc.b.Rarm.r=-62;sc.b.Rarm.apply();sc.b.Rfore.r=-24;sc.b.Rfore.apply();}
function hpBesar(p,judul='M-BANKING'){R(-900,-900,3200,3500,'#D9E2EA',0,p);[[200,700,160],[900,900,220],[150,1500,200]].forEach(([x,y,r])=>CI(x,y,r,'#E8EEF3',p,{opacity:.8}));R(360,850,360,640,'#141A26',44,p);
  const s=G({},p);R(380,900,320,540,'#EAF2F5',16,s);R(380,900,320,90,'#237C80',16,s);ikonBank(s,430,948,.42,'#16243A');TX(572,958,judul,30,C.white,s,{'font-family':DIGI});return s;}
const jari=(p,x,y)=>{const w=G({},p),g=G({opacity:0},w);R(x-28,y,56,420,C.skin,28,g,{transform:`rotate(-18 ${x} ${y})`});return g;};
const ketuk=(j,at)=>{show(j,at-.25,.15);tl.fromTo(j,{y:40},{y:0,duration:.2,ease:'power2.out',immediateRender:false},at-.25);tl.to(j,{y:10,duration:.08,yoyo:true,repeat:1},at);hide(j,at+.5,.2);};

/* ---- P1 ---- */
const P1=scene('atm');{const p=P1.g;awalAtm(P1,'bapak');P1.sW=G({},p);P1.s=character(P1.sW,-125,GROUND,1.1,ASING);
  P1.bantu=iconCircle(p,215,925,74,g=>PALM(G({transform:'translate(215,938) scale(.9)'},g),C.skin2));P1.pin=pinQ(p,215,925);P1.stop=stopPalm(p,450,925,.9);}

/* ---- P2: tolak, jangan sebut PIN; petugas asli tidak meminta PIN ---- */
const P2=scene('tolak');{const p=P2.g;bilik(p);P2.atm=atm(p,740);tl.set(P2.atm.kartu,{opacity:0},0);P2.atm.scr.setAttribute('fill',C.coral);P2.atm.scrG.setAttribute('opacity',1);P2.atm.led.setAttribute('fill','#D9443A');
  P2.s=character(p,205,GROUND,1.1,ASING);P2.b=character(p,470,GROUND,1.15,{who:'bapak-p2'});
  P2.pin=pinQ(p,215,925);P2.no=noSign(p,215,925,86);
  P2.ptg=iconCircle(p,500,925,76,g=>{ikonOrang(g,500,930,1.15,'#3A6EA5');R(512,950,26,18,C.gold,4,g,{stroke:C.ink,'stroke-width':3});});
  P2.pinNo=G({opacity:0},p);R(604,890,120,70,C.white,18,P2.pinNo,{stroke:C.ink,'stroke-width':4});TX(664,938,'PIN',38,C.ink,P2.pinNo,{'font-family':DIGI});larang(P2.pinNo,664,925,58);}

/* ---- P3: jangan telepon nomor yang tertempel di mesin (stiker palsu) ---- */
const P3=scene('stiker');{const p=P3.g;R(-900,-900,3200,3500,'#3A6EA5',0,p);R(200,760,680,250,'#16243A',16,p);R(216,776,648,218,C.coral,10,p);excl(p,540,880,1);
  R(330,1370,420,50,'#22303C',10,p);R(350,1386,380,16,'#0C1118',6,p);for(let c=0;c<5;c++)R(300+c*100,1480,84,60,'#C9D1D3',8,p);
  P3.stW=G({transform:'rotate(-5 540 1180)'},p);P3.st=G({},P3.stW);{const g=P3.st;R(330,1080,420,200,'#FFF3A0',6,g,{stroke:'#D9B84A','stroke-width':4});TX(540,1140,'BUTUH BANTUAN?',32,C.ink,g,{'font-family':DIGI});TX(540,1210,'08••-••••-•••',50,C.coral,g,{'font-family':DIGI});TX(540,1256,'TELEPON SEKARANG',22,C.ink,g,{'font-family':DIGI});
    R(310,1066,70,30,'#E8E2C8',2,g,{opacity:.85,transform:'rotate(-30 345 1081)'});R(700,1066,70,30,'#E8E2C8',2,g,{opacity:.85,transform:'rotate(30 735 1081)'});}
  P3.ring=R(310,1062,460,236,'none',14,p,{stroke:C.gold,'stroke-width':9,'stroke-dasharray':'22 16',opacity:0,transform:'rotate(-5 540 1180)'});P3.no=noSign(p,540,1180,150);}
/* ---- 3b: nomor call center resmi dari aplikasi / situs bank ---- */
const P3b=scene('resmi');{const p=P3b.g,s=hpBesar(p);P3b.btn=G({},s);R(420,1060,240,86,C.gold,20,P3b.btn,{stroke:C.ink,'stroke-width':4});TX(540,1114,'CALL CENTER',28,C.ink,P3b.btn,{'font-family':DIGI});
  [0,1,2].forEach(i=>R(420,1190+i*46,[240,180,210][i],22,'#C9D4D8',8,s));P3b.ok=okSign(p,706,880,46);P3b.jari=jari(p,600,1130);
  P3b.situs=iconCircle(p,800,1240,78,g=>{R(758,1196,84,60,'#22303C',6,g);R(764,1202,72,48,'#EAF2F5',3,g);R(744,1260,112,12,'#8E9A9C',5,g);gembok(g,800,1228,.38,'#5FBF7A');});}

/* ---- P4: blokir kartu lewat m-banking / call center resmi ---- */
const P4=scene('blokir');{const p=P4.g,s=hpBesar(p);P4.kartu=G({},s);ikonKartu(P4.kartu,540,1110,1.9);P4.abu=R(422,1034,236,152,'#C9D1D3',19,s,{opacity:0});
  P4.btn=R(430,1270,220,80,C.coral,40,s,{stroke:C.ink,'stroke-width':4});P4.t1=TX(540,1322,'BLOKIR',32,C.white,s,{'font-family':DIGI});P4.t2=TX(540,1320,'TERBLOKIR',26,C.white,s,{'font-family':DIGI,opacity:0});
  P4.lock=G({opacity:0},s);gembok(P4.lock,540,1110,1.5);P4.jari=jari(p,600,1330);P4.cs=iconCircle(p,810,960,72,g=>ikonHp(g,810,960,.62,'CS'));
  P4.malW=G({},p);bigHand(P4.malW,730,1120,-1,'#22262B');P4.no=noSign(p,770,1120,84);}

/* ---- P5: catat lokasi & jam; cek mutasi; laporkan transaksi mencurigakan ---- */
const P5=scene('catat');{const p=P5.g;bilik(p);P5.b=character(p,360,GROUND,1.15,{who:'bapak-p5'});P5.ph=hpTangan(P5.b,'R');pegangHp(P5.b,P5.ph);
  P5.lok=iconCircle(p,620,950,80,g=>ikonPin(g,620,954,1));P5.jam=iconCircle(p,800,1090,74,g=>ikonJam(g,800,1090,.95));
  P5.mut=G({opacity:0},p);{const g=P5.mut;R(540,890,340,420,C.deep,18,g,{opacity:.2,transform:'translate(6,8)'});R(540,890,340,420,C.white,18,g,{stroke:C.ink,'stroke-width':4});R(540,890,340,70,'#237C80',18,g);TX(710,938,'MUTASI',30,C.white,g,{'font-family':DIGI});
    P5.merah=R(552,1146,316,70,'#F6D5CC',10,g,{opacity:0});[0,1,2,3].forEach(i=>{R(566,996+i*80,120,14,'#B9C4C8',6,g);R(566,1020+i*80,80,10,'#D5DDE0',5,g);TX(800,1022+i*80,i===2?'-Rp ???':'-Rp ••',i===2?30:26,i===2?C.coral:C.ink,g,{'font-family':DIGI});});}
  P5.ex=G({opacity:0},p);excl(P5.ex,860,1130,.55);P5.call=bubble(p,250,925,100,'#16243A');ikonBank(P5.call.inn,250,930,1.1,'#5AABB8');}

/* ---- P6: ke kantor cabang, bawa KTP, tanyakan syarat lain ---- */
const P6=scene('cabang');{const p=P6.g;P6.r=loket(p,'KANTOR CABANG','#3A6EA5','#E3E9EC','#3A6EA5');P6.b=character(p,340,GROUND,1.15,{who:'bapak-p6'});
  P6.baru=iconCircle(p,580,1070,90,g=>ikonKartu(g,580,1070,1.05));P6.sp=G({opacity:0},p);SPARK(G({transform:'translate(684,990)'},P6.sp),.6);SPARK(G({transform:'translate(486,1000)'},P6.sp),.4);
  P6.ktpW=G({},p);P6.ktp=kartuId(P6.ktpW,470,1300);
  P6.syarat=iconCircle(p,580,1070,90,g=>{R(520,1006,90,124,C.white,6,g,{stroke:C.ink,'stroke-width':4});[0,1,2].forEach(i=>{R(532,1026+i*34,16,16,'none',3,g,{stroke:C.ink,'stroke-width':3});R(556,1030+i*34,42,8,'#8E9A9C',4,g);});TX(636,1098,'?',70,C.coral,g,{'font-family':DIGI});});}

/* ---- P7 ---- */
const P7=ponsel('KARTU TERTELAN');{const g=P7.intro;P7.m=G({opacity:0},g);R(466,760,148,236,'#3A6EA5',14,P7.m);R(484,780,112,76,'#9FD3E8',6,P7.m);R(496,878,88,14,'#0C1118',5,P7.m);R(514,886,52,44,C.gold,5,P7.m,{stroke:C.ink,'stroke-width':3});
  P7.gir=G({opacity:0},g);{const j=G({transform:'translate(384,880)'},P7.gir);for(let a=0;a<8;a++)R(-9,-48,18,96,'#8E9A9C',4,j,{transform:`rotate(${a*22.5})`});CI(0,0,32,'#8E9A9C',j);CI(0,0,13,'#16243A',j);excl(P7.gir,414,930,.34);}
  P7.mal=G({opacity:0},g);ikonOrang(P7.mal,700,884,1.3,'#22262B');R(672,832,56,16,'#22262B',6,P7.mal);excl(P7.mal,734,932,.34);
  P7.uang=[0,1,2].map(i=>{const o=G({opacity:0},g);ikonUang(o,540,1050,.6);return o;});
  {const c=P7.cards[0];ikonOrang(c.g,c.cx,c.cy+6,1.2,'#59606E');larang(c.g,c.cx,c.cy,72);}
  {const c=P7.cards[1];R(c.cx-40,c.cy-68,80,136,'#22303C',14,c.g);R(c.cx-32,c.cy-56,64,104,'#EAF2F5',6,c.g);ikonBank(c.g,c.cx,c.cy-14,.42);CI(c.cx+34,c.cy+44,22,'#3F9A6B',c.g,{stroke:C.white,'stroke-width':3});LN(`M ${c.cx+24} ${c.cy+44} L ${c.cx+31} ${c.cy+52} L ${c.cx+45} ${c.cy+36}`,C.white,5,c.g);}
  {const c=P7.cards[2];ikonKartu(c.g,c.cx-6,c.cy-8,1.05);gembok(c.g,c.cx+42,c.cy+36,.62,'#5FBF7A');}
  {const c=P7.cards[3];ikonBank(c.g,c.cx,c.cy,1.15);}}
const P7k=scene('atm-akhir');awalAtm(P7k,'bapak');

/* ================= KOREOGRAFI ================= */
const T=[0, 11.97, 19.28, 28.66, 34.97, 44.08, 52.7, 65.79];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,490,1250,1.15);idle(P1.b,0);face(P1.b,'senang',0);
// "tiba-tiba kartu ATM-mu tertelan mesin"
tl.to(P1.atm.scr,{attr:{fill:C.coral},duration:.15},A(0,1.45));show(P1.atm.scrG,A(0,1.45),.15);tl.to(P1.atm.kartu,{scaleY:0,svgOrigin:`740 ${P1.atm.slotY}`,duration:.35,ease:'power2.in'},A(0,2.96));
tl.to(P1.atm.led,{attr:{fill:'#D9443A'},duration:.1},A(0,2.96)+.3);shake(P1,A(0,2.96)+.35,8);face(P1.b,'kaget',A(0,2.96)+.2);rot(P1.b.Rarm,A(0,3.57),0,.35);rot(P1.b.Rfore,A(0,3.57),0,.35);
// "Lalu ada orang asing yang ramah menawarkan bantuan"
walk(P1.s,A(0,4.35),1.2,300);face(P1.s,'senang',A(0,4.35));tl.to(P1.s.Larm,{keyframes:{r:[0,150,130,150,130,0]},duration:1.1,ease:'sine.inOut',onUpdate:P1.s.Larm.apply},A(0,5.74));face(P1.b,'cemas',A(0,4.81));
pop(P1.bantu,A(0,6.07),.34);
// "dan menanyakan PIN-mu"
hide(P1.bantu,A(0,7.4)-.1,.15);pop(P1.pin,A(0,7.4)+.1,.34);
// "Terima bantuannya?"
tl.to(P1.b.head,{keyframes:{r:[0,-10,0]},duration:1,ease:'sine.inOut',onUpdate:P1.b.head.apply},A(0,8.87));
// "Jangan dulu."
pop(P1.stop,A(0,10.38),.36);face(P1.b,'kaget',A(0,10.38)+.05);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,490,1250,1.15);idle(P2.b,T[1]);idle(P2.s,T[1]);face(P2.s,'senang',T[1]);face(P2.b,'cemas',T[1]);tl.set(P2.pin,{opacity:1},0);
// "Tolak dengan sopan, dan jangan sebutkan PIN kepada siapa pun"
rot(P2.b.Larm,A(1,0.0)+.1,78,.25);face(P2.b,'datar',A(1,0.0)+.1);tl.to(P2.b.head,{keyframes:{r:[0,-8,8,-6,0]},duration:.9,ease:'sine.inOut',onUpdate:P2.b.head.apply},A(1,0.85));
pop(P2.no,A(1,1.69),.34);face(P2.s,'datar',A(1,1.69)+.2);
// "Petugas bank yang asli pun tidak akan memintanya"
rot(P2.b.Larm,A(1,4.24)-.2,0,.3);pop(P2.ptg,A(1,4.24),.34);pop(P2.pinNo,A(1,5.65),.34);face(P2.s,'cemas',A(1,5.65));hide([P2.pin,P2.no],A(1,6.22),.25);walk(P2.s,A(1,6.22),.9,-330);

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,540,1150,1.2);
// "Jangan menelepon nomor yang tertempel di mesin ATM"
tl.fromTo(P3.ring,{opacity:0},{keyframes:{opacity:[0,1,.4,1,.4,1,0]},duration:2.2,ease:'none',immediateRender:false},A(2,1.0));
// "karena bisa saja itu stiker palsu"
tl.to(P3.st,{rotation:4,svgOrigin:'540 1080',duration:.14,yoyo:true,repeat:5,ease:'sine.inOut'},A(2,4.26));pop(P3.no,A(2,4.66),.34);shake(P3,A(2,4.66)+.05,8);
// "Pakai nomor call center resmi dari aplikasi atau situs bank"
slide(A(2,5.42)-.3,P3,P3b,'x',96);setCam(P3b,540,1160,1.2);tl.to(P3b.btn,{scale:1.08,svgOrigin:'540 1103',duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},A(2,6.12));pop(P3b.ok,A(2,6.82),.34);ketuk(P3b.jari,A(2,7.45));pop(P3b.situs,A(2,8.3),.34);

/* ---- P4 ---- */
slide(T[3]-.28,P3b,P4,'x',96);setCam(P4,540,1160,1.2);tl.set(P4.malW,{x:560},0);
// "Segera blokir kartumu lewat mobile banking atau call center resmi"
ketuk(P4.jari,A(3,0.4)+.15);tl.to(P4.btn,{attr:{fill:'#3F9A6B'},duration:.15},A(3,0.4)+.2);tl.set(P4.t1,{opacity:0},A(3,0.4)+.2);tl.set(P4.t2,{opacity:1},A(3,0.4)+.2);
tl.to(P4.abu,{opacity:.6,duration:.3},A(3,0.81));pop(P4.lock,A(3,0.81),.36);pop(P4.cs,A(3,2.75),.34);
// "supaya tidak bisa dipakai orang lain"
tl.to(P4.malW,{x:0,duration:.45,ease:'power2.out'},A(3,3.99)+.2);pop(P4.no,A(3,4.9),.34);tl.to(P4.malW,{x:560,duration:.5,ease:'power2.in'},A(3,5.32)+.1);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,540,1250,1.15);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);
// "Catat lokasi mesin ATM dan jam kejadiannya"
pop(P5.lok,A(4,0.39),.34);pop(P5.jam,A(4,1.73),.34);
// "lalu cek mutasi rekeningmu"
hide([P5.lok,P5.jam],A(4,3.08),.25);pop(P5.mut,A(4,3.36),.36);
// "Kalau ada transaksi yang mencurigakan, laporkan saat itu juga"
tl.fromTo(P5.merah,{opacity:0},{keyframes:{opacity:[0,1,.4,1]},duration:.9,ease:'none',immediateRender:false},A(4,5.55));pop(P5.ex,A(4,6.33),.32);face(P5.b,'kaget',A(4,6.33));
telepon(P5.b,P5.ph,A(4,7.29));pop(P5.call.w,A(4,7.29)+.2,.36,'100% 100%');face(P5.b,'datar',A(4,7.29)+.3);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,560,1260,1.15);idle(P6.b,T[5]);idle(P6.r,T[5]);face(P6.r,'senang',T[5]);face(P6.b,'datar',T[5]);
// "datang ke kantor cabang bank untuk mengurus kartu pengganti"
pop(P6.baru,A(5,3.54),.36);pop(P6.sp,A(5,3.86),.3);hide([P6.baru,P6.sp],A(5,4.84)-.3,.2);
// "Bawa KTP"
rot(P6.b.Rarm,A(5,4.84)-.1,-60,.3);pop(P6.ktp,A(5,4.84),.32);tl.to(P6.ktpW,{x:170,y:50,duration:.5,ease:'power2.inOut'},A(5,5.39)+.1);
// "dan tanyakan dulu syarat lainnya ke bank"
pop(P6.syarat,A(5,6.23),.36);face(P6.b,'senang',A(5,6.98));

/* ---- P7 ---- */
ponselRun(P7,P6,6.43-.25,[7.69,8.84,9.83,10.91]);
// "Kartu tertelan bisa terjadi karena gangguan mesin, tapi bisa juga modus kejahatan untuk menguras rekening"
pop(P7.m,A(6,.1),.4);pop(P7.gir,A(6,1.9),.34);pop(P7.mal,A(6,3.77),.34);
P7.uang.forEach((u,i)=>tl.fromTo(u,{opacity:0,x:0,y:-120,scale:.6,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,1,0]},x:110+i*10,y:-150+i*36,scale:1,duration:.8,ease:'power1.out',immediateRender:false},A(6,4.99)+i*.18));
// kembali ke awal
slide(A(6,11.89+.1),P7,P7k,'x',96);setCam(P7k,490,1250,1.15);face(P7k.b,'senang',A(6,11.89+.1));
tl.to({},{duration:.01},DUR-.01);
