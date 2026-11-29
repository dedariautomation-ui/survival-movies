/* ---------- perkakas episode: kecelakaan-motor ---------- */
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

/* ================= EPISODE: KECELAKAAN MOTOR (menolong korban) ================= */
const KORBAN={who:'korban',shirt:'#D98A3A',pants:'#4A5568'};
function latarJalan(p){langit(p);awan(p,240,760,1.1);awan(p,900,860,.8);[[-60,1.3],[1090,1.1]].forEach(([x,s])=>pohon(p,x,GROUND-8,s));R(-900,GROUND-60,3200,56,'#B7C4B0',0,p);jalan(p);}
function korbanBaring(p,x,sc=1,who='korban'){const k=character(p,x,GROUND+30,sc,{...KORBAN,who});helm(k);lie(k,0);faint(k);return k;}
/* panggung awal: motor terjatuh + korban tergeletak; bapak di kiri */
function awal(p){const o={};latarJalan(p);
  o.mt=motor(p,820,GROUND-6,1.05);o.mt.j.r=-72;o.mt.j.y=-30;o.mt.j.apply();
  o.skid=LN('M 1250 1700 C 1100 1690 980 1700 900 1690',C.ink,10,p,{opacity:.35});
  o.k=korbanBaring(p,1010,.95);return o;}

/* ---- P1 ---- */
const P1=scene('jalan');{const p=P1.g;Object.assign(P1,awal(p));P1.b=character(p,380,GROUND+30,1.15,{who:'bapak'});
  P1.sp=[[700,1380,.7],[930,1420,.5],[820,1300,.45]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});
  P1.up=[0,1].map(i=>panah(p,560+i*200,1440,-90,C.gold,.8));
  P1.stop=stopPalm(p,720,1130);}

/* ---- P2: amankan diri; berhenti di tempat aman; hazard ---- */
const P2=scene('aman');{const p=P2.g;latarJalan(p);P2.car=mobil(p,470,GROUND+40,1.05,'#3A6EA5');
  P2.b=character(p,860,GROUND+30,1.1,{who:'bapak-p2'});
  P2.hzI=iconCircle(p,470,1090,96,g=>{PA('M 470 1030 L 532 1136 L 408 1136 Z','#D9443A',g,{stroke:'#D9443A','stroke-width':12,'stroke-linejoin':'round'});PA('M 470 1066 L 502 1120 L 438 1120 Z',C.white,g);});
  P2.ok=okSign(p,860,1040,56);}
/* ---- 2b: lalu lintas di sekitar korban berhenti ---- */
const P2b=scene('lalin');{const p=P2b.g;latarJalan(p);P2b.mt=motor(p,930,GROUND-6,1);P2b.mt.j.r=-72;P2b.mt.j.y=-30;P2b.mt.j.apply();
  P2b.k=korbanBaring(p,1120,.9,'korban-2b');P2b.car=mobil(p,-500,GROUND+60,1.05,'#7C8A8C');
  P2b.b=character(p,560,GROUND+30,1.1,{who:'bapak-2b'});P2b.stop=stopPalm(p,390,1130,.9);P2b.ok=okSign(p,700,1130,56);}

/* ---- P3: telepon 119; minta orang lain menelepon; lokasi & jumlah korban ---- */
const P3=scene('telepon');{const p=P3.g;latarJalan(p);
  P3.r=character(p,820,GROUND+30,1.1,{...REKAN,who:'rekan-p3'});P3.rph=hpTangan(P3.r,'L');
  P3.b=character(p,330,GROUND+30,1.2,{who:'bapak-p3'});P3.ph=hpTangan(P3.b,'R');
  P3.bub=callBub(p,620,1040,'119',130,true);
  P3.pin=iconCircle(p,440,1010,100,g=>ikonPin(g,440,1010,1.15));
  P3.org=iconCircle(p,690,1010,100,g=>{ikonOrang(g,668,1020,1,'#D98A3A');TX(736,1040,'1',64,C.ink,g,{'font-family':DIGI});});}

/* ---- P4: dekati, sapa, tepuk bahu; merespons & bernapas? ---- */
const P4=scene('cek');{const p=P4.g;latarJalan(p);P4.k=korbanBaring(p,1040,1,'korban-p4');
  P4.b=character(p,330,GROUND+30,1.1,{who:'bapak-p4'});
  P4.rg=rings(p,420,1290,3,C.gold,1);
  P4.tap=[0,1].map(i=>LN(`M ${600+i*26} ${1470-i*10} l 14 -30`,C.gold,8,G({opacity:0},p)).parentNode);
  P4.eye=iconCircle(p,560,1050,96,g=>ikonMata(g,560,1050,1));
  P4.air=iconCircle(p,790,1050,96,g=>ikonAngin(g,772,1050,1.2));}

/* ---- P5: jangan pindahkan korban ---- */
const P5=scene('pindah');{const p=P5.g;latarJalan(p);P5.k=korbanBaring(p,930,1,'korban-p5');
  P5.h1=bigHand(p,330,1560,1,C.teal);P5.h2=bigHand(p,960,1560,-1,'#6A5AA8');
  P5.up=[0,1,2].map(i=>panah(p,440+i*150,1400,-90,C.gold,.8));P5.no=noSign(p,640,1260,150);}
/* ---- 5b: jangan sembarangan melepas helm; leher & tulang belakang ---- */
const P5b=scene('helm');{const p=P5b.g;R(-900,-900,3200,3500,'#DCE6E4',0,p);R(-900,1500,3200,1200,'#5E6B73',0,p);
  const hd=G({},p);R(470,1380,140,160,C.skin,30,hd);R(380,1470,320,300,'#D98A3A',60,hd);CI(540,1250,150,C.skin,hd);CI(488,1262,12,C.ink,hd);CI(592,1262,12,C.ink,hd);LN('M 512 1330 C 530 1320 550 1320 568 1330',C.ink,8,hd);
  P5b.hl=G({},p);PA('M 372 1330 C 352 1000 728 1000 708 1330 L 664 1330 L 664 1200 C 600 1170 480 1170 416 1200 L 416 1330 Z','#E8C547',P5b.hl,{stroke:'#B89A2E','stroke-width':6});R(410,1160,260,26,'#22262B',12,P5b.hl);
  P5b.hA=bigHand(p,380,1240,1,C.teal);P5b.hB=bigHand(p,700,1240,-1,C.teal);
  P5b.no=noSign(p,540,1180,150);
  P5b.bub=bubble(p,560,1010,140,'#F3E2C0');ikonTulang(P5b.bub.inn,560,1010,1.5);
  P5b.sp=G({opacity:0},p);SPARK(G({transform:'translate(640,1000)'},P5b.sp),.8);}
/* ---- 5c: pindahkan hanya kalau ada bahaya, misalnya api ---- */
const P5c=scene('api');{const p=P5c.g;latarJalan(p);P5c.mt=motor(p,930,GROUND-6,1.05);P5c.mt.j.r=-72;P5c.mt.j.y=-30;P5c.mt.j.apply();
  P5c.fl=[[880,1560,1.6],[960,1590,1.2],[830,1600,1]].map(([x,y,s])=>{const g=G({opacity:0},p);FLAME(G({transform:`translate(${x},${y})`},g),s);return g;});
  P5c.kw=G({},p);P5c.k=korbanBaring(P5c.kw,740,.9,'korban-5c');
  P5c.ar=[0,1,2].map(i=>panah(p,520-i*100,1400,180,C.mint,.9));P5c.warn=G({opacity:0},p);excl(P5c.warn,900,1230,1.1);}

/* ---- P6: tekan luka dengan kain bersih ---- */
const P6=scene('luka');{const p=P6.g;R(-900,-900,3200,3500,'#DCE6E4',0,p);R(-900,1480,3200,1200,'#5E6B73',0,p);
  R(-200,1300,1500,170,C.skin,80,p);R(-300,1280,420,210,'#D98A3A',40,p);
  P6.w=G({},p);EL(600,1330,70,26,'#B3261E',P6.w);P6.dr=[0,1,2].map(i=>{const g=G({},P6.w);dropIcon(g,560+i*44,1420+i%2*20,.45);return g;});
  P6.cl=G({opacity:0},p);R(470,1270,260,110,C.white,18,P6.cl,{stroke:'#C9D4D8','stroke-width':5});LN('M 500 1300 L 700 1300 M 500 1340 L 700 1340','#DDE6E8',5,P6.cl);
  P6.hand=G({opacity:0},p);R(540,700,130,560,C.teal,50,P6.hand);R(528,1180,154,40,sh(C.teal,.85),12,P6.hand);EL(605,1290,96,60,C.skin,P6.hand);
  P6.dn=[0,1].map(i=>panah(p,420+i*370,1180,90,C.gold,.8));P6.ok=okSign(p,820,1040,60);}
/* ---- 6b: temani & ajak bicara sampai bantuan datang ---- */
const P6b=scene('temani');{const p=P6b.g;latarJalan(p);
  P6b.amb=G({},p);{const g=G({transform:`translate(1500,${GROUND+10})`},P6b.amb);R(-230,-300,460,260,C.white,26,g,{stroke:'#C9D4D8','stroke-width':5});R(120,-250,90,100,'#CFE8EE',10,g);R(-230,-150,460,30,'#D9443A',0,g);
    R(-90,-262,30,90,'#D9443A',4,g);R(-120,-232,90,30,'#D9443A',4,g);P6b.lamp=R(-30,-330,60,34,'#4A90D9',10,g);roda(g,-130,-40,48);roda(g,130,-40,48);}
  P6b.k=korbanBaring(p,1040,1,'korban-6b');P6b.b=character(p,330,GROUND+30,1.1,{who:'bapak-6b'});
  P6b.rg=rings(p,420,1290,3,C.gold,1);P6b.hrt=heartIcon(p,560,1120,1.6);}

/* ---- P7: layar ponsel ---- */
const P7=ponsel('KECELAKAAN MOTOR');{const g=P7.intro;
  P7.fig=G({opacity:0},g);R(420,930,240,44,'#D98A3A',22,P7.fig);CI(410,950,34,C.skin,P7.fig);PA('M 376 950 C 372 900 448 900 444 950 Z','#E8C547',P7.fig);
  P7.ups=[0,1].map(i=>panah(g,470+i*140,860,-90,C.gold,.7));P7.noI=noSign(g,540,900,130);P7.ex=G({opacity:0},g);excl(P7.ex,540,1080,.7);
  {const c=P7.cards[0];const t=G({},c.g);PA(`M ${c.cx} ${c.cy-56} L ${c.cx+62} ${c.cy+50} L ${c.cx-62} ${c.cy+50} Z`,'#D9443A',t,{stroke:'#D9443A','stroke-width':10,'stroke-linejoin':'round'});PA(`M ${c.cx} ${c.cy-20} L ${c.cx+32} ${c.cy+36} L ${c.cx-32} ${c.cy+36} Z`,C.white,t);}
  {const c=P7.cards[1];ikonHp(c.g,c.cx,c.cy,.95);}
  {const c=P7.cards[2];ikonMata(c.g,c.cx-10,c.cy-20,.9);ikonAngin(c.g,c.cx-10,c.cy+46,.8);}
  {const c=P7.cards[3];R(c.cx-64,c.cy+6,128,30,'#D98A3A',15,c.g);CI(c.cx-66,c.cy+20,22,C.skin,c.g);CI(c.cx,c.cy,70,'none',c.g,{stroke:C.coral,'stroke-width':11});LN(`M ${c.cx-48} ${c.cy-48} L ${c.cx+48} ${c.cy+48}`,C.coral,11,c.g);}}
const P7k=scene('jalan-akhir');{const p=P7k.g;Object.assign(P7k,awal(p));P7k.b=character(p,380,GROUND+30,1.15,{who:'bapak'});}

/* ================= KOREOGRAFI ================= */
const T=[0,8.31,16.96,24.23,30.5,40.12,47.3,58.12];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,620,1440,1.15);
idle(P1.b,0);face(P1.b,'senang',0);
// "Di depanmu ada pengendara motor terjatuh dan tergeletak di jalan"
putar(P1.mt.w2,0,3.2,900,'power2.out');shake(P1,.2,12);P1.sp.forEach((s,i)=>{pop(s,.25+i*.12,.25);hide(s,1.2+i*.1,.3);});
face(P1.b,'kaget',A(0,.6));cam(P1,A(0,1.6),690,1450,1.24,1.2,'power2.inOut');
// "Langsung lari menghampiri dan mengangkatnya?"
cam(P1,A(0,4.0),600,1440,1.2,.6,'power2.inOut');walk(P1.b,A(0,4.12),1.2,50);rot(P1.b.Larm,A(0,5.4),-70,.3);rot(P1.b.Rarm,A(0,5.4),-70,.3);
P1.up.forEach((u,i)=>{show(u,A(0,5.6)+i*.12,.2);tl.fromTo(u,{y:30},{y:-30,duration:.5,repeat:1,yoyo:true,ease:'sine.inOut',immediateRender:false},A(0,5.6)+i*.12);});
// "Jangan dulu."
pop(P1.stop,A(0,6.73),.36);hide(P1.up,A(0,6.75),.2);face(P1.b,'kaget',A(0,6.78));rot(P1.b.Larm,A(0,6.9),0,.3);rot(P1.b.Rarm,A(0,6.9),0,.3);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,640,1290,1.15);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);
// "Amankan dirimu dulu. Berhenti di tempat aman"
tl.fromTo(P2.car.g,{x:-700},{x:0,duration:1.5,ease:'power2.out',immediateRender:false},A(1,.9));putar(P2.car.w1,A(1,.9),1.5,540,'power2.out');putar(P2.car.w2,A(1,.9),1.5,540,'power2.out');
// "nyalakan lampu hazard"
pop(P2.hzI,A(1,3.37),.35);kedip(P2.car.hz,A(1,3.5),5,.5);kedip(P2.hzI,A(1,3.9),.01,.5);
face(P2.b,'senang',A(1,4.0));pop(P2.ok,A(1,4.21),.32);
// "dan pastikan lalu lintas di sekitar korban sudah berhenti"
slide(A(1,4.75),P2,P2b,'x',96);setCam(P2b,620,1440,1.12);idle(P2b.b,A(1,4.8));face(P2b.b,'cemas',A(1,4.8));
rot(P2b.b.Larm,A(1,5.2),115,.35);pop(P2b.stop,A(1,5.5),.32);
tl.fromTo(P2b.car.g,{x:0},{x:600,duration:1.6,ease:'power3.out',immediateRender:false},A(1,5.3));putar(P2b.car.w1,A(1,5.3),1.6,400,'power3.out');putar(P2b.car.w2,A(1,5.3),1.6,400,'power3.out');
pop(P2b.ok,A(1,7.66),.32);face(P2b.b,'senang',A(1,7.66));

/* ---- P3 ---- */
slide(T[2]-.28,P2b,P3,'x',96);setCam(P3,560,1280,1.2);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);idle(P3.r,T[2]);face(P3.r,'cemas',T[2]);
// "Lalu telepon 119"
telepon(P3.b,P3.ph,A(2,.2));pop(P3.bub.w,A(2,.72),.4,'0% 100%');ringOn(P3.bub,A(2,.9));
// "atau minta orang lain menelepon"
hide(P3.bub.w,A(2,2.2),.25);rot(P3.b.Larm,A(2,2.4),-100,.3);telepon(P3.r,P3.rph,A(2,3.0),'L');face(P3.r,'kaget',A(2,2.7));
// "Sebutkan lokasi dan jumlah korbannya"
rot(P3.b.Larm,A(2,4.2),0,.3);pop(P3.pin,A(2,5.08),.35);pop(P3.org,A(2,5.73),.35);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,640,1440,1.2);face(P4.b,'cemas',T[3]);
// "Dekati korban"
walk(P4.b,A(3,0),.8,110);
// "sapa"
berlututAnim(P4.b,A(3,.85));rot(P4.b.torso,A(3,.85),14,.3);
flashSeq(P4.rg.map(r=>(r.setAttribute('transform','translate(130,140)'),r)),A(3,1.25),.6,0);
// "dan tepuk bahunya"
rot(P4.b.Rarm,A(3,2.0),-62,.25);[0,1,2].forEach(i=>{rot(P4.b.Rfore,A(3,2.25)+i*.28,-30,.12);rot(P4.b.Rfore,A(3,2.39)+i*.28,-8,.12);});flashSeq(P4.tap,A(3,2.3),.4,1);
// "Lihat apakah dia merespons dan bernapas"
cam(P4,A(3,3.3),680,1420,1.2,.6);pop(P4.eye,A(3,4.42),.35);tl.to(P4.k.eyes,{sy:.6,duration:.2,onUpdate:P4.k.eyes.apply},A(3,4.6));
pop(P4.air,A(3,5.26),.35);breath(P4.k,A(3,4.9),2,.5);

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,640,1440,1.2);
// "Jangan pindahkan korban"
tl.fromTo(P5.h1,{x:-400},{x:0,duration:.35,ease:'power2.out',immediateRender:false},A(4,.05));tl.fromTo(P5.h2,{x:400},{x:0,duration:.35,ease:'power2.out',immediateRender:false},A(4,.05));
P5.up.forEach((u,i)=>show(u,A(4,.3)+i*.08,.2));pop(P5.no,A(4,.45),.32);
// "dan jangan sembarangan melepas helmnya"
slide(A(4,1.2),P5,P5b,'x',96);setCam(P5b,540,1240,1.25);
tl.to(P5b.hl,{y:-40,duration:.4,ease:'power1.inOut',yoyo:true,repeat:1},A(4,1.8));tl.to([P5b.hA,P5b.hB],{y:-40,duration:.4,ease:'power1.inOut',yoyo:true,repeat:1},A(4,1.8));pop(P5b.no,A(4,2.37),.32);
// "karena leher atau tulang belakangnya bisa cedera"
hide(P5b.no,A(4,3.3),.2);hide([P5b.hA,P5b.hB],A(4,3.3),.2);pop(P5b.bub.w,A(4,3.6),.4,'100% 100%');pop(P5b.sp,A(4,5.6),.3);shake(P5b,A(4,5.62),8);
// "Pindahkan hanya kalau ada bahaya, misalnya api"
slide(A(4,6.1),P5b,P5c,'x',96);setCam(P5c,600,1440,1.15);
P5c.fl.forEach((f,i)=>{pop(f,A(4,7.6)+i*.15,.3,'50% 100%');flicker(f,A(4,8.0)+i*.1);});pop(P5c.warn,A(4,7.69),.3);
P5c.ar.forEach((a,i)=>show(a,A(4,8.3)+i*.1,.2));tl.to(P5c.kw,{x:-70,duration:.9,ease:'power1.inOut'},A(4,8.4));

/* ---- P6 ---- */
slide(T[5]-.28,P5c,P6,'x',96);setCam(P6,580,1250,1.2);
// "Kalau ada luka berdarah"
P6.dr.forEach((d,i)=>tl.fromTo(d,{opacity:0,y:-40},{opacity:1,y:0,duration:.35,ease:'power1.in',immediateRender:false},A(5,.55)+i*.15));
// "tekan kuat dengan kain bersih"
show(P6.cl,A(5,1.3),.2);tl.fromTo(P6.cl,{y:-160},{y:0,duration:.3,ease:'power2.out',immediateRender:false},A(5,1.3));
show(P6.hand,A(5,1.65),.15);tl.fromTo(P6.hand,{y:-220},{y:0,duration:.3,ease:'power2.in',immediateRender:false},A(5,1.65));
tl.to([P6.hand,P6.cl],{y:10,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut'},A(5,1.96));P6.dn.forEach((d,i)=>show(d,A(5,1.96)+i*.1,.2));hide(P6.dr,A(5,2.3),.4);pop(P6.ok,A(5,2.83),.32);
// "Temani korban dan ajak dia bicara sampai bantuan datang"
slide(A(5,3.4),P6,P6b,'x',96);setCam(P6b,640,1440,1.15);berlutut(P6b.b);face(P6b.b,'senang',A(5,3.5));
tl.to(P6b.k.eyes,{sy:.6,duration:.01,onUpdate:P6b.k.eyes.apply},A(5,3.5));pop(P6b.hrt,A(5,4.04),.35);
P6b.rg.forEach(r=>r.setAttribute('transform','translate(130,140)'));flashSeq(P6b.rg,A(5,4.9),.6,1);
tl.to(P6b.amb,{x:-470,duration:1.1,ease:'power2.out'},A(5,5.7));tl.to(P6b.lamp,{attr:{fill:'#D9443A'},duration:.2,yoyo:true,repeat:9,ease:'none'},A(5,5.7));

/* ---- P7 ---- */
ponselRun(P7,P6b,3.2,[4.65,5.96,7.64,8.75]);
// "Pertolongan yang salah bisa memperparah cedera korban"
pop(P7.fig,A(6,.2),.35);P7.ups.forEach((u,i)=>show(u,A(6,.7)+i*.1,.2));pop(P7.noI,A(6,.96),.32);pop(P7.ex,A(6,2.23),.35);
// kembali ke jalan (sama dengan awal P1)
slide(A(6,9.72),P7,P7k,'x',96);setCam(P7k,620,1440,1.15);idle(P7k.b,A(6,9.72));face(P7k.b,'senang',A(6,9.72));
tl.to({},{duration:.01},DUR-.01);
