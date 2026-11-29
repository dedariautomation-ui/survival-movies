/* ---------- perkakas episode: desak-desakan-kerumunan ---------- */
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

/* ================= EPISODE: DESAK-DESAKAN DI KERUMUNAN ================= */
const WARNA=['#6A5AA8','#C86545','#3A6EA5','#8A6FB0','#4E8A7A','#B7586C','#59606E','#A8823A'];
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const ikonParu=(g,x,y,s=1,col='#E58A9A')=>{LN(`M ${x} ${y-70*s} L ${x} ${y-24*s} M ${x} ${y-24*s} L ${x-22*s} ${y-6*s} M ${x} ${y-24*s} L ${x+22*s} ${y-6*s}`,C.ink,9*s,g);
  PA(`M ${x-12*s} ${y-30*s} C ${x-70*s} ${y-40*s} ${x-78*s} ${y+50*s} ${x-60*s} ${y+64*s} C ${x-40*s} ${y+72*s} ${x-12*s} ${y+50*s} ${x-12*s} ${y+30*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s});
  PA(`M ${x+12*s} ${y-30*s} C ${x+70*s} ${y-40*s} ${x+78*s} ${y+50*s} ${x+60*s} ${y+64*s} C ${x+40*s} ${y+72*s} ${x+12*s} ${y+50*s} ${x+12*s} ${y+30*s} Z`,col,g,{stroke:C.ink,'stroke-width':5*s});};
/* penonton tampak belakang: titik asal = kaki */
function bust(p,x,y,s=1,col='#6A5AA8',skin=C.skin,hair=C.ink){const g=G({},p);R(x-66*s,y-366*s,132*s,900*s,col,40*s,g);R(x-66*s,y-366*s,132*s,60*s,sh(col,1.12),30*s,g);R(x-16*s,y-392*s,32*s,40*s,skin,10*s,g);CI(x,y-444*s,74*s,hair,g);EL(x-72*s,y-436*s,12*s,18*s,skin,g);EL(x+72*s,y-436*s,12*s,18*s,skin,g);return g;}
function panggung(p){R(-900,-900,3200,3500,'url(#skyNight)',0,p);const o={};
  R(60,860,960,330,'#1A1F35',14,p);R(60,860,960,26,'#3B4C6B',0,p);TX(540,985,'KONSER',80,'#F4BC52',p,{'font-family':DIGI,opacity:.9});R(-900,1170,3200,60,'#3A2A4A',0,p);
  o.beams=[[220,'#E0714F',-14],[540,'#8DD3C3',0],[860,'#F4BC52',14]].map(([x,c,r])=>PA(`M ${x-16} 860 L ${x+16} 860 L ${x+150} 1700 L ${x-150} 1700 Z`,c,p,{opacity:.14,transform:`rotate(${r} ${x} 860)`}));
  [220,540,860].forEach(x=>CI(x,872,20,C.white,p,{opacity:.9}));R(-900,1230,3200,2400,'#23263A',0,p);return o;}
const sorot=(o,at,dur)=>o.beams.forEach((b,i)=>tl.fromTo(b,{opacity:.08},{opacity:.3,duration:.5+i*.13,yoyo:true,repeat:Math.ceil(dur/(.5+i*.13)),ease:'sine.inOut',immediateRender:false},at));
const lompat=(g,at,dur,amp=10,per=.46)=>tl.fromTo(g,{y:0},{y:-amp,duration:per/2,yoyo:true,repeat:Math.max(1,Math.round(dur/(per/2))|1),ease:'sine.inOut',immediateRender:false},at);
function kerumunan(p,{front=true}={}){const o=panggung(p);o.back=G({},p);[-40,110,250,400,540,690,830,980,1120].forEach((x,i)=>bust(o.back,x,GROUND-90+(i%2)*14,.78,sh(WARNA[(i+3)%8],.7),i%3?C.skin:C.skin2));
  o.L=G({},p);bust(o.L,150,GROUND+50,1.05,WARNA[2],C.skin2);bust(o.L,355,GROUND+30,1.08,WARNA[0],C.skin);
  o.R=G({},p);bust(o.R,930,GROUND+50,1.05,WARNA[4],C.skin);bust(o.R,725,GROUND+30,1.08,WARNA[1],C.skin2);
  o.mid=G({},p);o.front=G({},p);if(front)[70,300,540,780,1010].forEach((x,i)=>bust(o.front,x,GROUND+360+(i%2)*20,1.18,sh(WARNA[(i+5)%8],.85),i%2?C.skin2:C.skin));return o;}
const himpit=(o,at,dx,d=.6,ease='power2.inOut')=>{tl.to(o.L,{x:dx,duration:d,ease},at);tl.to(o.R,{x:-dx,duration:d,ease},at);};
/* kuda-kuda petinju: lengan bawah di depan dada (lapisan di torso) */
function kudaKuda(ch){const g=G({opacity:0},ch.torso.el);[-1,1].forEach(s=>{LN(`M ${s*56} -52 L ${s*30} -124`,C.skin,30,g);CI(s*28,-132,22,sh(C.skin,1.05),g);});return g;}
const pasang=(ch,g,at)=>{tl.to([ch.Lfore.el,ch.Rfore.el],{opacity:0,duration:.12},at);show(g,at,.15);};
function awal(p){const o=kerumunan(p);tl.set([o.L],{x:-70},0);tl.set([o.R],{x:70},0);return o;}

/* ---- P1 ---- */
const P1=scene('konser');{const p=P1.g;Object.assign(P1,awal(p));P1.b=character(P1.mid,540,GROUND,1.15,{who:'bapak'});
  P1.ar=[panah(p,330,1330,0,C.gold,.9),panah(p,750,1330,180,C.gold,.9)];P1.stop=stopPalm(p,720,1080);}

/* ---- P2: terlalu padat → segera keluar; jangan menunggu sampai terjepit ---- */
const P2=scene('keluar');{const p=P2.g;panggung(p);P2.cr=G({},p);[-60,70,200,330,460].forEach((x,i)=>bust(P2.cr,x,GROUND-60+(i%2)*16,.8,sh(WARNA[(i+2)%8],.7),i%2?C.skin:C.skin2));
  R(780,1180,200,480,'#11161F',10,p);R(800,1210,160,450,'#3F9A6B',6,p,{opacity:.35});R(770,1080,220,84,'#2E8B57',12,p);TX(880,1138,'KELUAR',42,C.white,p,{'font-family':DIGI});
  P2.cr2=G({},p);[20,190,360].forEach((x,i)=>bust(P2.cr2,x,GROUND+60,1.02,WARNA[(i*3+1)%8],i%2?C.skin2:C.skin));
  P2.b=character(p,440,GROUND+20,1.12,{who:'bapak-p2'});
  P2.ar=[0,1,2].map(i=>panah(p,560+i*80,1380,0,C.mint,.8));
  P2.padat=iconCircle(p,330,1010,100,g=>{for(let i=0;i<12;i++)CI(276+(i%4)*36,964+Math.floor(i/4)*40,16,WARNA[i%8],g);excl(g,392,1056,.45);});
  P2.jepit=iconCircle(p,480,1040,112,g=>{R(404,980,44,130,'#59606E',8,g);R(512,980,44,130,'#59606E',8,g);ikonOrang(g,480,1050,1,C.teal);larang(g,480,1040,98);});}

/* ---- P3: tangan di depan dada seperti petinju; ruang untuk bernapas ---- */
const P3=scene('tangan');{const p=P3.g;Object.assign(P3,kerumunan(p));P3.b=character(P3.mid,540,GROUND,1.15,{who:'bapak-p3'});P3.kk=kudaKuda(P3.b);
  P3.ruang=EL(540,1370,150,70,'none',p,{stroke:C.gold,'stroke-width':8,'stroke-dasharray':'18 14',opacity:0});
  P3.sar=iconCircle(p,760,1090,84,g=>{PA('M 720 1090 C 716 1040 800 1036 800 1086 C 812 1090 812 1116 796 1120 L 790 1140 L 734 1140 Z',C.coral,g,{stroke:C.ink,'stroke-width':5});R(730,1134,64,20,C.white,6,g,{stroke:C.ink,'stroke-width':4});});
  P3.paru=iconCircle(p,320,1090,84,g=>ikonParu(g,320,1094,.85));}

/* ---- P4: kaki menapak; ikuti arus; jangan melawan arus / mendorong ---- */
const P4=scene('arus');{const p=P4.g;Object.assign(P4,kerumunan(p,{front:false}));P4.kaki=EL(540,GROUND+12,150,26,C.gold,P4.mid,{opacity:0});
  P4.b=character(P4.mid,540,GROUND,1.15,{who:'bapak-p4'});P4.kk=kudaKuda(P4.b);
  P4.flow=[0,1,2,3].map(i=>panah(p,260+i*190,1790,0,C.mint,1.1));P4.lawan=panah(p,290,1150,180,C.coral,1.4);P4.no=noSign(p,290,1150,110);
  P4.warn=G({opacity:0},p);excl(P4.warn,290,1130,1.2);}

/* ---- P5: tampak atas — bergeser diagonal ke tepi; jauhi tembok, pagar, tiang ---- */
const P5=scene('tepi');{const p=P5.g;R(-900,-900,3200,3500,'#23263A',0,p);R(120,880,60,720,'#7A5236',6,p);for(let y=900;y<1580;y+=60)LN(`M 120 ${y} L 180 ${y}`,'#5A3A26',4,p);
  R(180,1560,640,26,'#A9B5B3',8,p);for(let x=200;x<820;x+=80)CI(x,1573,18,'#7C8A8C',p);CI(600,1010,54,'#8E9A9C',p,{stroke:'#5E6B6D','stroke-width':8});
  P5.dots=G({},p);for(let r=0;r<8;r++)for(let c=0;c<8;c++){const x=230+c*66+(rnd()-.5)*22,y=940+r*76+(rnd()-.5)*22;if(Math.hypot(x-600,y-1010)<84||Math.hypot(x-470,y-1290)<50)continue;if(c>6&&rnd()<.6)continue;CI(x,y,27,WARNA[(r*3+c)%8],P5.dots,{opacity:.9});CI(x,y,13,C.ink,P5.dots,{opacity:.55});}
  P5.path=LN('M 470 1290 L 560 1230 L 650 1180 L 740 1120 L 850 1060',C.mint,9,p,{'stroke-dasharray':'20 16',opacity:0});
  P5.me=J(G({},p),470,1290);CI(0,0,40,'none',P5.me.el,{stroke:C.gold,'stroke-width':7});CI(0,0,28,C.teal,P5.me.el);CI(0,0,14,C.ink,P5.me.el);
  P5.ok=okSign(p,850,950,50);
  P5.w=[iconCircle(p,250,1000,70,g=>excl(g,250,1000,.7)),iconCircle(p,330,1480,70,g=>excl(g,330,1480,.7)),iconCircle(p,690,960,70,g=>excl(g,690,960,.7))];
  P5.hl=[R(112,872,76,736,'none',10,p,{stroke:C.coral,'stroke-width':8,opacity:0}),R(172,1552,656,42,'none',12,p,{stroke:C.coral,'stroke-width':8,opacity:0}),CI(600,1010,68,'none',p,{stroke:C.coral,'stroke-width':8,opacity:0})];}

/* ---- P6: terjatuh → segera bangun ---- */
function lantai(p){const o=panggung(p);o.back=G({},p);[-40,110,250,400,540,690,830,980,1120].forEach((x,i)=>bust(o.back,x,GROUND-90+(i%2)*14,.78,sh(WARNA[(i+3)%8],.7),i%3?C.skin:C.skin2));R(-900,GROUND,3200,2000,'#2E3248',0,p);return o;}
const P6=scene('jatuh');{const p=P6.g;lantai(p);P6.b=character(p,760,GROUND+30,1.1,{who:'bapak-p6'});lie(P6.b,0);P6.b.mouth.setAttribute('d',MOUTH.cemas);
  P6.up=[0,1].map(i=>panah(p,330+i*420,1300,-90,C.mint,1));P6.sp=G({opacity:0},p);SPARK(G({transform:'translate(420,1560)'},P6.sp),.6);SPARK(G({transform:'translate(520,1500)'},P6.sp),.4);}
/* ---- 6b: meringkuk miring, lindungi kepala ---- */
const P6b=scene('meringkuk');{const p=P6b.g;lantai(p);P6b.b=character(p,760,GROUND+30,1.15,{who:'bapak-6b'});lie(P6b.b,0);P6b.b.mouth.setAttribute('d',MOUTH.cemas);
  P6b.pelindung=G({opacity:0},p);PA('M 250 1560 C 250 1380 520 1380 520 1560',  'none',P6b.pelindung,{stroke:C.gold,'stroke-width':9,'stroke-dasharray':'18 14'});
  P6b.kaki=[0,1,2].map(i=>{const g=G({},p);R(-200+i*90,GROUND-520,70,560,sh(WARNA[i+2],.8),30,g);return g;});P6b.kaki2=[0,1].map(i=>{const g=G({},p);R(880+i*110,GROUND-520,70,540,sh(WARNA[i+5],.8),30,g);PA(`M ${870+i*110} ${GROUND+34} L ${870+i*110} ${GROUND+6} C ${880+i*110} ${GROUND-10} ${940+i*110} ${GROUND-10} ${960+i*110} ${GROUND+34} Z`,'#11161F',g);return g;});
  P6b.ok=okSign(p,640,1240,56);}
/* ---- 6c: lihat orang jatuh → bantu berdiri ---- */
const P6c=scene('bantu');{const p=P6c.g;lantai(p);P6c.r=character(p,680,GROUND+30,1.1,{...REKAN,who:'rekan-6c'});sit(P6c.r);P6c.b=character(p,400,GROUND+30,1.15,{who:'bapak-6c'});
  P6c.hrt=heartIcon(p,540,1090,1.6);P6c.up=panah(p,820,1300,-90,C.mint,1);}

/* ---- P7 ---- */
const P7=ponsel('DESAK-DESAKAN');{const g=P7.intro;
  P7.paru=G({opacity:0},g);ikonParu(P7.paru,540,900,1.9);P7.bl=[R(330,760,70,280,'#59606E',12,g,{opacity:0}),R(680,760,70,280,'#59606E',12,g,{opacity:0})];P7.ex=G({opacity:0},g);excl(P7.ex,540,1085,.6);
  {const c=P7.cards[0];R(c.cx-20,c.cy-56,70,116,'#3F9A6B',6,c.g);R(c.cx-10,c.cy-46,50,106,'#16243A',4,c.g);LN(`M ${c.cx-70} ${c.cy} L ${c.cx+10} ${c.cy} M ${c.cx-14} ${c.cy-22} L ${c.cx+12} ${c.cy} L ${c.cx-14} ${c.cy+22}`,C.gold,11,c.g);}
  {const c=P7.cards[1];PA(`M ${c.cx-50} ${c.cy+70} C ${c.cx-50} ${c.cy-4} ${c.cx+50} ${c.cy-4} ${c.cx+50} ${c.cy+70} Z`,C.teal,c.g);CI(c.cx,c.cy-30,30,C.skin,c.g);[-1,1].forEach(s=>{LN(`M ${c.cx+s*40} ${c.cy+56} L ${c.cx+s*18} ${c.cy+22}`,C.skin,16,c.g);CI(c.cx+s*16,c.cy+18,12,sh(C.skin,1.05),c.g);});}
  {const c=P7.cards[2];[-36,0,36].forEach(dy=>LN(`M ${c.cx-56} ${c.cy+dy} L ${c.cx+46} ${c.cy+dy} M ${c.cx+22} ${c.cy+dy-16} L ${c.cx+48} ${c.cy+dy} L ${c.cx+22} ${c.cy+dy+16}`,'#3F9A6B',10,c.g));}
  {const c=P7.cards[3];for(let i=0;i<9;i++)CI(c.cx-56+(i%3)*30,c.cy-20+Math.floor(i/3)*30,11,WARNA[i%8],c.g);CI(c.cx-26,c.cy+10,12,C.teal,c.g,{stroke:C.gold,'stroke-width':4});LN(`M ${c.cx-10} ${c.cy} L ${c.cx+60} ${c.cy-48} M ${c.cx+34} ${c.cy-52} L ${c.cx+62} ${c.cy-50} L ${c.cx+54} ${c.cy-24}`,'#3F9A6B',9,c.g);}}
const P7k=scene('konser-akhir');{const p=P7k.g;Object.assign(P7k,kerumunan(p));tl.set(P7k.L,{x:-70},0);tl.set(P7k.R,{x:70},0);P7k.b=character(P7k.mid,540,GROUND,1.15,{who:'bapak'});}

/* ================= KOREOGRAFI ================= */
const T=[0,10.33,17.15,22.96,31.07,40.31,50.75,61.74];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,540,1260,1.12);
face(P1.b,'senang',0);sorot(P1,0,T[1]);lompat(P1.back,0,T[1],12,.46);lompat(P1.front,0,A(0,2.8),10,.46);lompat(P1.mid,0,A(0,1.5),8,.46);
// "penonton makin padat"
himpit(P1,A(0,1.57),0,.8);face(P1.b,'cemas',A(0,2.31));
// "badanmu terdorong dari segala arah"
himpit(P1,A(0,2.88),26,.3);P1.ar.forEach((a,i)=>{show(a,A(0,2.9)+i*.15,.2);tl.fromTo(a,{x:i?40:-40},{x:0,duration:.35,repeat:3,yoyo:true,ease:'sine.inOut',immediateRender:false},A(0,2.9)+i*.15);});
tl.to(P1.b.root,{keyframes:{x:[0,16,-14,12,-12,8,0]},duration:1.8,ease:'sine.inOut',onUpdate:P1.b.root.apply},A(0,3.0));
// "dan mulai susah bergerak"
hide(P1.ar,A(0,4.7),.2);himpit(P1,A(0,4.89),34,.4);cam(P1,A(0,4.6),540,1250,1.22,.8,'power2.inOut');shiver(P1.b,A(0,5.19),.9,3);
// "Balas mendorong supaya dapat ruang?"
rot(P1.b.Larm,A(0,6.6),75,.25);rot(P1.b.Rarm,A(0,6.6),-75,.25);himpit(P1,A(0,6.75),6,.25,'power2.out');himpit(P1,A(0,7.4),34,.5);rot(P1.b.Larm,A(0,7.6),0,.3);rot(P1.b.Rarm,A(0,7.6),0,.3);
// "Jangan dulu."
pop(P1.stop,A(0,8.73),.36);face(P1.b,'kaget',A(0,8.78));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,540,1280,1.12);face(P2.b,'cemas',T[1]);lompat(P2.cr,T[1],T[2]-T[1],10,.46);
// "Begitu terasa terlalu padat"
pop(P2.padat,A(1,.8),.35);
// "segera keluar selagi masih bisa bergerak"
P2.ar.forEach((a,i)=>show(a,A(1,1.88)+i*.1,.2));walk(P2.b,A(1,2.26),1.7,260);hide(P2.padat,A(1,2.2),.25);
// "Jangan menunggu sampai terjepit"
hide(P2.ar,A(1,4.3),.2);pop(P2.jepit,A(1,4.93),.38);

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,540,1230,1.3);face(P3.b,'cemas',T[2]);sorot(P3,T[2],T[3]-T[2]);tl.set(P3.L,{x:30},0);tl.set(P3.R,{x:-30},0);
// "Angkat kedua tangan di depan dada seperti petinju"
pasang(P3.b,P3.kk,A(2,.38));tl.fromTo(P3.kk,{y:50},{y:0,duration:.3,ease:'back.out(2)',immediateRender:false},A(2,.38));pop(P3.sar,A(2,2.2),.35);
// "supaya dadamu punya ruang untuk bernapas"
tl.fromTo(P3.ruang,{opacity:0},{keyframes:{opacity:[0,1,.5,1,.5,1]},duration:2.2,ease:'none',immediateRender:false},A(2,3.28));pop(P3.paru,A(2,4.43),.35);breath(P3.b,A(2,4.3),1,.5);face(P3.b,'datar',A(2,4.4));

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1330,1.1);face(P4.b,'datar',T[3]);tl.set(P4.L,{x:20},0);tl.set(P4.R,{x:-20},0);tl.set([P4.b.Lfore.el,P4.b.Rfore.el],{opacity:0},0);tl.set(P4.kk,{opacity:1},0);
// "Jaga kaki tetap menapak"
tl.fromTo(P4.kaki,{opacity:0},{keyframes:{opacity:[0,.8,.4,.8]},duration:1.2,ease:'none',immediateRender:false},A(3,.31));
// "dan ikuti arus kerumunan"
P4.flow.forEach((f,i)=>{show(f,A(3,1.78)+i*.08,.2);tl.fromTo(f,{x:-60},{x:60,duration:.8,repeat:1,ease:'sine.inOut',immediateRender:false},A(3,1.78)+i*.08);});
tl.to([P4.L,P4.R,P4.back],{x:'+=70',duration:1.6,ease:'sine.inOut'},A(3,1.8));tl.to(P4.mid,{x:70,duration:1.6,ease:'sine.inOut'},A(3,1.8));
// "Jangan melawan arus"
hide(P4.flow,A(3,3.4),.2);show(P4.lawan,A(3,3.59),.2);tl.set(P4.lawan,{x:70},0);tl.set(P4.no,{x:70},0);tl.set(P4.warn,{x:70},0);pop(P4.no,A(3,3.97),.32);
// "dan jangan mendorong"
hide([P4.lawan,P4.no],A(3,4.7),.2);tl.to(P4.kk,{opacity:0,duration:.1},A(3,4.8));tl.to([P4.b.Lfore.el,P4.b.Rfore.el],{opacity:1,duration:.1},A(3,4.8));rot(P4.b.Larm,A(3,4.86),80,.25);rot(P4.b.Rarm,A(3,4.86),-80,.25);pop(P4.no,A(3,5.24),.32);shake(P4,A(3,5.3),8);
// "karena itu membuat makin padat"
hide(P4.no,A(3,6.0),.2);rot(P4.b.Larm,A(3,6.0),0,.3);rot(P4.b.Rarm,A(3,6.0),0,.3);tl.to(P4.L,{x:'+=40',duration:.6,ease:'power2.in'},A(3,6.43));tl.to(P4.R,{x:'-=40',duration:.6,ease:'power2.in'},A(3,6.43));pop(P4.warn,A(3,7.05),.32);face(P4.b,'cemas',A(3,6.6));

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,540,1240,1.15);
// "Saat arus melonggar"
tl.to(P5.dots,{scale:1.03,svgOrigin:'480 1240',duration:.7,yoyo:true,repeat:1,ease:'sine.inOut'},A(4,.3));
// "bergeser sedikit demi sedikit ke arah tepi"
show(P5.path,A(4,1.64),.3);[[90,-60],[180,-110],[270,-170],[380,-230]].forEach(([x,y],i)=>tl.to(P5.me,{x,y,duration:.32,ease:'power2.out',onUpdate:P5.me.apply},A(4,1.75)+i*.5));pop(P5.ok,A(4,3.68),.32);
// "Jauhi tembok, pagar, dan tiang"
[4.72,5.41,6.37].forEach((s,i)=>{pop(P5.w[i],A(4,s),.3);tl.fromTo(P5.hl[i],{opacity:0},{keyframes:{opacity:[0,1,.3,1]},duration:.7,ease:'none',immediateRender:false},A(4,s));});
// "karena di situ orang bisa terjepit"
tl.to(P5.dots,{x:-34,duration:.7,ease:'power2.in'},A(4,7.42));shake(P5,A(4,8.1),10);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,540,1440,1.12);
// "Kalau terjatuh"
pop(P6.sp,A(5,.3),.3);hide(P6.sp,A(5,1.0),.3);shake(P6,A(5,.1),10);
// "segera bangun"
P6.up.forEach((u,i)=>{show(u,A(5,1.27)+i*.1,.2);hide(u,A(5,2.3),.2);});tl.to(P6.b.root,{r:0,y:0,duration:.7,ease:'back.out(1.3)',onUpdate:P6.b.root.apply},A(5,1.3));tl.to(P6.b.sd,{attr:{cx:760,rx:79},duration:.7},A(5,1.3));face(P6.b,'datar',A(5,1.9));
// "Kalau tidak bisa, meringkuk miring dan lindungi kepala dengan kedua tangan"
slide(A(5,2.4),P6,P6b,'x',96);setCam(P6b,480,1480,1.15);
[['Lthigh',-112],['Rthigh',-104],['Lshin',124],['Rshin',118]].forEach(([k,v])=>rot(P6b.b[k],A(5,3.76),v,.5));
rot(P6b.b.Larm,A(5,4.81),-150,.4);rot(P6b.b.Lfore,A(5,4.81),-50,.4);rot(P6b.b.Rarm,A(5,4.81),-160,.4);rot(P6b.b.Rfore,A(5,4.81),-40,.4);show(P6b.pelindung,A(5,5.28),.3);
[...P6b.kaki,...P6b.kaki2].forEach((k,i)=>tl.fromTo(k,{x:0},{x:(i%2?-1:1)*26,duration:.3,yoyo:true,repeat:11,ease:'sine.inOut',immediateRender:false},A(5,2.7)+i*.07));pop(P6b.ok,A(5,5.97),.32);
// "Lihat orang jatuh? Bantu dia berdiri."
slide(A(5,6.75),P6b,P6c,'x',96);setCam(P6c,540,1330,1.12);face(P6c.r,'cemas',A(5,6.8));face(P6c.b,'kaget',A(5,7.03));
rot(P6c.b.Larm,A(5,8.5),-70,.3);rot(P6c.r.Rarm,A(5,8.6),70,.3);standUp(P6c.r,A(5,8.9),.45);show(P6c.up,A(5,8.8),.2);hide(P6c.up,A(5,9.6),.2);face(P6c.r,'senang',A(5,9.37));face(P6c.b,'senang',A(5,9.37));pop(P6c.hrt,A(5,9.4),.32);

/* ---- P7 ---- */
ponselRun(P7,P6c,4.65,[6.17,7.23,8.27,9.3]);
// "Bahaya terbesar di kerumunan padat adalah sesak napas karena dada tertekan"
pop(P7.paru,A(6,.3),.4);tl.to(P7.bl,{opacity:1,duration:.2},A(6,2.4));tl.fromTo(P7.bl[0],{x:-60},{x:44,duration:.9,ease:'power2.inOut',immediateRender:false},A(6,2.54));tl.fromTo(P7.bl[1],{x:60},{x:-44,duration:.9,ease:'power2.inOut',immediateRender:false},A(6,2.54));
tl.to(P7.paru,{scaleX:.72,transformOrigin:'50% 50%',duration:.7,ease:'power2.inOut'},A(6,2.9));pop(P7.ex,A(6,3.67),.32);
// kembali ke konser (sama dengan awal P1)
slide(A(6,9.89),P7,P7k,'x',96);setCam(P7k,540,1260,1.12);face(P7k.b,'senang',A(6,9.89));sorot(P7k,A(6,9.89),2);lompat(P7k.back,A(6,9.89),2,12,.46);lompat(P7k.front,A(6,9.89),2,10,.46);
tl.to({},{duration:.01},DUR-.01);
