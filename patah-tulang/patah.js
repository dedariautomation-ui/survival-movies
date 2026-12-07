/* ---------- perkakas episode: patah-tulang ---------- */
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

/* ================= EPISODE: PATAH TULANG ================= */
const TEMAN={who:'teman',shirt:'#E8C547',skin:C.skin2,pants:'#5A6E8A'},DARAH='#D9443A',RUMPUT='#7DB36A';
const plus=(g,x,y,s=1,col=C.white)=>{R(x-12*s,y-36*s,24*s,72*s,col,5*s,g);R(x-36*s,y-12*s,72*s,24*s,col,5*s,g);};
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const ikBone=(g,x,y,s=1,rot_=0)=>{const b=G({transform:`translate(${x},${y}) rotate(${rot_}) scale(${s})`},g);[[-50,-10],[-50,10],[50,-10],[50,10]].forEach(([a,c])=>CI(a,c,13,C.white,b,{stroke:C.ink,'stroke-width':4}));R(-50,-9,100,18,C.white,5,b,{stroke:C.ink,'stroke-width':4});R(-56,-6,112,12,C.white,0,b);return b;};
const setengah=(g,x,y,s,rot_,dir)=>{const b=G({transform:`translate(${x},${y}) rotate(${rot_}) scale(${s})`},g);[-10,10].forEach(c=>CI(dir*46,c,13,C.white,b,{stroke:C.ink,'stroke-width':4}));R(dir>0?-6:-46,-9,52,18,C.white,5,b,{stroke:C.ink,'stroke-width':4});R(dir>0?20:-52,-6,32,12,C.white,0,b);};
const ikPatah=(g,x,y,s=1)=>{setengah(g,x-34*s,y+4*s,s,14,-1);setengah(g,x+34*s,y+4*s,s,-14,1);LN(`M ${x-4*s} ${y-36*s} l ${10*s} ${14*s} l ${-12*s} ${12*s} l ${10*s} ${14*s}`,DARAH,6*s,g);};
const ikRS=(g,x,y,s=1)=>{R(x-56*s,y-44*s,112*s,90*s,C.white,8*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-56*s,y-44*s,112*s,30*s,DARAH,8*s,g);TX(x,y-20*s,'IGD',24*s,C.white,g,{'font-family':DIGI});plus(g,x,y+16*s,.36*s,DARAH);};
const ikGelas=(g,x,y,s=1)=>{PA(`M ${x-36*s} ${y-56*s} L ${x+36*s} ${y-56*s} L ${x+28*s} ${y+56*s} L ${x-28*s} ${y+56*s} Z`,'#E4F3F7',g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});PA(`M ${x-33*s} ${y-20*s} L ${x+33*s} ${y-20*s} L ${x+27*s} ${y+52*s} L ${x-27*s} ${y+52*s} Z`,'#7FC4DC',g);};
const sosok=(g,x,y,s=1)=>{CI(x,y-48*s,20*s,C.skin,g,{stroke:C.ink,'stroke-width':3*s});R(x-24*s,y-24*s,48*s,58*s,C.teal,12*s,g);R(x-22*s,y+32*s,18*s,42*s,'#3A4A5E',6*s,g);R(x+4*s,y+32*s,18*s,42*s,'#3A4A5E',6*s,g);};
function bangku(p,x0,x1){R(x0+20,GROUND-150,18,150,C.wood2,4,p);R(x1-38,GROUND-150,18,150,C.wood2,4,p);R(x0,GROUND-176,x1-x0,34,C.wood,8,p,{stroke:C.wood2,'stroke-width':4});}
function lap(sc,{duduk=true,bx=250,kx=620,bidai=false}={}){const p=sc.g;langit(p,'url(#skyDay)',RUMPUT);awan(p,300,760,1);awan(p,820,840,.8);pohon(p,930,GROUND,1.4);
  LN('M 60 1660 L 60 1300 L 330 1300 L 330 1660',C.white,12,p);for(let i=1;i<5;i++)LN(`M ${60+i*54} 1300 L ${60+i*54} 1660`,C.white,3,p,{opacity:.6});for(let i=1;i<6;i++)LN(`M 60 ${1300+i*60} L 330 ${1300+i*60}`,C.white,3,p,{opacity:.6});
  bangku(p,440,860);sc.bola=G({},p);CI(540,GROUND-32,32,C.white,sc.bola,{stroke:C.ink,'stroke-width':5});[[0,0],[-16,-12],[16,-12],[0,18]].forEach(([a,b])=>CI(540+a,GROUND-32+b,7,C.ink,sc.bola));if(duduk)sc.bola.setAttribute('transform','translate(-150,0)');
  sc.b=character(p,bx,GROUND,1.05,{who:sc.name});sc.k=character(p,kx,GROUND,.95,TEMAN);const k=sc.k,f=k.Lfore.el;
  sc.dr=G({opacity:0},f);dropIcon(sc.dr,0,36,.4);sc.cl=G({opacity:0},f);R(-22,8,44,52,C.white,8,sc.cl,{stroke:'#9AB0B8','stroke-width':3});
  sc.bd=G({opacity:bidai?1:0},f);R(-28,-18,12,112,C.wood,4,sc.bd,{stroke:C.ink,'stroke-width':2});[0,58].forEach(y=>R(-30,y,50,14,'#F3F7F9',5,sc.bd,{stroke:'#9AB0B8','stroke-width':2}));
  sc.es=G({opacity:0},f);R(-24,16,48,44,'#9FD3E8',12,sc.es,{stroke:'#4A90D9','stroke-width':4});
  if(duduk){sit(k);pose(k,{Larm:-20,Lfore:-70});k.mouth.setAttribute('d',MOUTH.cemas);}}
const CAM=[540,1280,1.15];

/* ---- P1 ---- */
const P1=scene('lapangan');lap(P1,{duduk:false,kx:660});{const p=P1.g;
  P1.zz=[[500,1440],[540,1490],[480,1510]].map(([x,y])=>LN(`M ${x} ${y} l 16 -20 l 12 20 l 16 -20`,DARAH,7,G({opacity:0},p)).parentNode);
  P1.kb=bubbleL(p,300,950,90,'#F3E2C0');ikPatah(P1.kb.inn,300,944,1.05);[-1,1].forEach(s=>LN(`M ${300+s*30} 1000 L ${300+s*70} 1000 M ${300+s*54} 986 L ${300+s*72} 1000 L ${300+s*54} 1014`,C.ink,6,P1.kb.inn));
  P1.stop=stopPalm(p,300,950,.9);}
/* ---- P2: jangan diluruskan/diurut; berhenti bergerak ---- */
const P2=scene('diam');lap(P2);{const p=P2.g;P2.i1=iconCircle(p,430,960,88,g=>ikPatah(g,430,956,1));P2.n1=noSign(p,430,960,94);
  P2.i2=iconCircle(p,650,960,88,g=>{dropIcon(g,620,960,.9);BOLT(G({transform:'translate(684,960)'},g),.6);});P2.stop=stopPalm(p,540,960,.9);}
/* ---- P3: luka berdarah ---- */
const P3=scene('luka');lap(P3,{bx:400});{const p=P3.g;P3.dr.setAttribute('opacity',1);
  P3.kn=iconCircle(p,280,960,88,g=>{R(232,920,96,80,C.white,10,g,{stroke:'#9AB0B8','stroke-width':4});LN('M 246 946 L 314 946 M 246 972 L 314 972','#C9D4D8',5,g);SPARK(G({transform:'translate(336,912)'},g),.4);});P3.ok=okSign(p,360,1040,40);
  P3.tj=iconCircle(p,700,960,92,g=>{R(636,950,128,44,C.skin2,22,g,{stroke:C.ink,'stroke-width':4});ikBone(g,708,926,.6,-50);dropIcon(g,668,1004,.3);});P3.no=noSign(p,700,960,98);}
/* ---- P4: bidai (gambar dekat) ---- */
const P4=scene('bidai');{const p=P4.g;R(-900,-900,3200,3500,'#F3E2C0',0,p);
  P4.pp=G({opacity:0},p);R(230,1264,660,34,C.wood,8,P4.pp,{stroke:C.ink,'stroke-width':4});[300,420,540,660,780].forEach(x=>LN(`M ${x} 1282 l 40 0`,C.wood2,3,P4.pp));
  P4.al=G({opacity:0},p);R(240,1246,640,20,'#9FD3E8',10,P4.al,{stroke:'#6FB3CF','stroke-width':3});
  R(236,820,112,400,C.skin2,50,p,{stroke:C.ink,'stroke-width':5});R(230,800,124,190,'#E8C547',36,p,{stroke:C.ink,'stroke-width':5});
  PA('M 290 1150 L 530 1168 L 770 1146 C 800 1146 800 1240 770 1240 L 530 1256 L 290 1250 C 240 1250 240 1150 290 1150 Z',C.skin2,p,{stroke:C.ink,'stroke-width':5,'stroke-linejoin':'round'});EL(832,1193,62,48,C.skin2,p,{stroke:C.ink,'stroke-width':5});
  P4.zz=G({},p);EL(530,1210,62,72,DARAH,P4.zz,{opacity:.2});LN('M 520 1146 l 20 26 l -24 24 l 22 26 l -22 24',DARAH,8,P4.zz);
  P4.s1=G({opacity:0},p);CI(292,1200,78,'none',P4.s1,{stroke:C.teal,'stroke-width':8,'stroke-dasharray':'16 10'});P4.s2=G({opacity:0},p);CI(782,1194,78,'none',P4.s2,{stroke:C.teal,'stroke-width':8,'stroke-dasharray':'16 10'});
  P4.pj=G({opacity:0},p);LN('M 236 1362 L 884 1362 M 262 1338 L 236 1362 L 262 1386 M 858 1338 L 884 1362 L 858 1386',C.teal,10,P4.pj);
  P4.ik=[390,680,836].map(x=>{const g=G({opacity:0},p);R(x-16,1136,32,170,'#F3F7F9',8,g,{stroke:C.ink,'stroke-width':4});CI(x,1140,11,'#F3F7F9',g,{stroke:C.ink,'stroke-width':4});return g;});
  P4.kc=iconCircle(p,640,950,84,g=>PA('M 590 912 L 690 912 L 656 950 L 690 988 L 590 988 L 624 950 Z','#F3F7F9',g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'}));P4.no=noSign(p,640,950,90);P4.ok=okSign(p,820,1030,44);}
/* ---- P5: kompres es; jangan makan/minum ---- */
const P5=scene('kompres');lap(P5,{bidai:true,bx:400});{const p=P5.g;P5.ie=iconCircle(p,280,960,88,g=>[[254,940],[304,950],[276,988]].forEach(([x,y])=>R(x-22,y-22,44,44,'#BFE3F0',8,g,{stroke:'#4A90D9','stroke-width':4,transform:`rotate(12 ${x} ${y})`})));
  P5.ic=[iconCircle(p,280,960,80,g=>{CI(280,960,42,C.white,g,{stroke:C.ink,'stroke-width':4});CI(280,960,26,'#F2E7C9',g);}),iconCircle(p,470,940,80,g=>ikGelas(g,470,940,.8))];P5.no=[[280,960],[470,940]].map(([x,y])=>noSign(p,x,y,86));
  P5.rs=iconCircle(p,760,960,90,g=>ikRS(g,760,962,1.05));}
/* ---- P6: IGD / 119 ---- */
const P6=scene('igd');{const p=P6.g;R(-900,-900,3200,3500,'#DCE8F0',0,p);
  P6.h1=G({},p);R(250,820,580,124,C.teal,20,P6.h1,{stroke:C.ink,'stroke-width':5});TX(540,868,'SEGERA KE',34,C.white,P6.h1,{'font-family':DIGI});TX(540,926,'IGD',56,C.white,P6.h1,{'font-family':DIGI});
  P6.h2=G({opacity:0},p);R(250,820,580,124,DARAH,20,P6.h2,{stroke:C.ink,'stroke-width':5});TX(540,868,'TELEPON',34,C.white,P6.h2,{'font-family':DIGI});TX(540,926,'119',56,C.white,P6.h2,{'font-family':DIGI});
  const k=(x,y,draw)=>{const g=G({opacity:0},G({transform:'translate(0,-40)'},p));CI(x,y+8,88,C.deep,g,{opacity:.2});CI(x,y,84,C.white,g,{stroke:C.coral,'stroke-width':8});draw(g);return g;};
  P6.k=[k(270,1110,g=>{sosok(g,270,1110,1);CI(270,1085,17,'none',g,{stroke:DARAH,'stroke-width':7});}),
    k(540,1110,g=>{sosok(g,540,1110,1);LN('M 540 1092 L 540 1140',DARAH,10,g);}),
    k(810,1110,g=>{sosok(g,810,1110,1);R(786,1140,22,26,DARAH,6,g);}),
    k(390,1330,g=>{R(326,1320,128,44,C.skin2,22,g,{stroke:C.ink,'stroke-width':4});ikBone(g,398,1296,.6,-50);dropIcon(g,358,1374,.3);}),
    k(690,1330,g=>[[-34,6],[0,-16],[34,10]].forEach(([a,b])=>dropIcon(g,690+a,1330+b,.6)))];}
/* ---- P7 ---- */
const P7=ponsel('PATAH TULANG');{const g=P7.intro;P7.in=G({opacity:0},g);R(400,850,280,64,C.skin2,32,P7.in,{stroke:C.ink,'stroke-width':4});R(386,914,308,24,C.wood,6,P7.in,{stroke:C.ink,'stroke-width':3});[450,630].forEach(x=>R(x-10,842,20,102,'#F3F7F9',6,P7.in,{stroke:C.ink,'stroke-width':3}));
  P7.ok=G({opacity:0},g);CI(660,1010,50,'#3F9A6B',P7.ok,{stroke:C.white,'stroke-width':6});LN('M 638 1010 L 654 1028 L 684 992',C.white,11,P7.ok);
  {const c=P7.cards[0];ikPatah(c.g,c.cx,c.cy,.9);larang(c.g,c.cx,c.cy,70);}
  {const c=P7.cards[1];dropIcon(c.g,c.cx-36,c.cy,.8);R(c.cx+2,c.cy-30,60,60,C.white,8,c.g,{stroke:'#9AB0B8','stroke-width':4});}
  {const c=P7.cards[2];R(c.cx-66,c.cy-26,132,40,C.skin2,20,c.g,{stroke:C.ink,'stroke-width':3});R(c.cx-74,c.cy+14,148,16,C.wood,5,c.g,{stroke:C.ink,'stroke-width':3});[-36,36].forEach(d=>R(c.cx+d-8,c.cy-32,16,68,'#F3F7F9',5,c.g,{stroke:C.ink,'stroke-width':3}));}
  {const c=P7.cards[3];ikRS(c.g,c.cx,c.cy+4,1.05);}}
const P7k=scene('lapangan-akhir');lap(P7k,{duduk:false,kx:660});

/* ================= KOREOGRAFI ================= */
const T=[0, 9.2, 16.89, 24.38, 33.47, 41.61, 51.41, 62.34];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,...CAM);idle(P1.b,0);
tl.to(P1.bola,{x:-40,duration:.3,ease:'power2.out'},.25);
berlututAnim(P1.k,A(0,0.51),.3);shake(P1,A(0,0.51)+.25,10);tl.to(P1.bola,{x:-150,duration:.8,ease:'power2.out'},A(0,0.51));face(P1.k,'kaget',A(0,0.51));face(P1.b,'kaget',A(0,0.51)+.2);
rot(P1.k.Larm,A(0,1.99),-20,.3);rot(P1.k.Lfore,A(0,1.99),-70,.3);face(P1.k,'cemas',A(0,1.99));flashSeq(P1.zz,A(0,2.51),.5,2);
pop(P1.kb.w,A(0,4.79)-.2,.36);walk(P1.b,A(0,6.09),1,70);
hide(P1.kb.w,A(0,7.62)-.25,.2);pop(P1.stop,A(0,7.62),.36);face(P1.b,'cemas',A(0,7.62)+.1);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,...CAM);idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);shiver(P2.k,T[1],(A(1,6.18))-T[1],3);
pop(P2.i1,A(1,0.0)+.1,.34);pop(P2.n1,A(1,0.91),.3);pop(P2.i2,A(1,3.11),.34);tl.to(P2.i2,{scale:1.06,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1},A(1,4.14));
hide([P2.i1,P2.n1,P2.i2],A(1,5.65)-.15,.25);rot(P2.b.Rarm,A(1,5.65),-60,.3);pop(P2.stop,A(1,6.18),.36);face(P2.k,'datar',A(1,6.71));

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,...CAM);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);
tl.to(P3.dr,{scale:1.3,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:3},A(2,1.05));
rot(P3.b.Rarm,A(2,1.83),-75,.3);pop(P3.kn,A(2,2.49)-.2,.34);show(P3.cl,A(2,2.49),.2);hide(P3.dr,A(2,2.49),.2);pop(P3.ok,A(2,3.59),.34);
hide([P3.kn,P3.ok],A(2,5.03)-.15,.2);rot(P3.b.Rarm,A(2,5.03),0,.3);pop(P3.tj,A(2,5.03),.34);pop(P3.no,A(2,5.42),.34);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1130,1.12);tl.to(P4.zz,{opacity:.4,duration:.3,yoyo:true,repeat:3},T[3]+.1);
tl.fromTo(P4.pp,{y:260,opacity:0},{y:0,opacity:1,duration:.5,ease:'back.out(1.4)',immediateRender:false},A(3,0.95)-.3);show(P4.al,A(3,2.85),.3);
show(P4.pj,A(3,3.6),.3);pop(P4.s1,A(3,5.01)-.2,.3);pop(P4.s2,A(3,5.53)-.1,.3);tl.to(P4.zz,{opacity:.4,duration:.2,yoyo:true,repeat:3},A(3,6.38));
hide([P4.pj,P4.s1,P4.s2],A(3,6.91)-.1,.25);P4.ik.forEach((g,i)=>pop(g,A(3,7.16)+i*.14,.3));pop(P4.kc,A(3,7.4),.34);pop(P4.no,A(3,7.77),.3);pop(P4.ok,A(3,8.21),.3);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,...CAM);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);
pop(P5.ie,A(4,0.82)-.2,.34);rot(P5.b.Rarm,A(4,0.0),-75,.3);show(P5.es,A(4,1.2),.25);face(P5.k,'datar',A(4,2.33));
hide(P5.ie,A(4,3.8)-.15,.2);rot(P5.b.Rarm,A(4,3.8),0,.3);[A(4,4.44),A(4,5.02)].forEach((t,i)=>{pop(P5.ic[i],t-.1,.3);pop(P5.no[i],t+.15,.3);});pop(P5.rs,A(4,7.14)-.3,.34);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,540,1240,1.12);tl.to(P6.h1,{scale:1.05,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1},A(5,1.29));hide(P6.h1,A(5,2.01),.15);pop(P6.h2,A(5,2.01),.34);
[A(5,4.3),A(5,4.88),A(5,5.92),A(5,7.17)-.3,A(5,9.05)-.5].forEach((t,i)=>{pop(P6.k[i],t,.34);tl.to(P6.k[i],{scale:1.06,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1},t+.4);});

/* ---- P7 ---- */
ponselRun(P7,P6,4.13-.25,[5.36,6.7,8.03,9.02]);
pop(P7.in,A(6,.1),.4);pop(P7.ok,A(6,1.99),.34);
// kembali ke awal
slide(A(6,9.73+.1),P7,P7k,'x',96);setCam(P7k,...CAM);
tl.to({},{duration:.01},DUR-.01);
