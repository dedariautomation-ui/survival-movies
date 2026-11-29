/* ---------- perkakas episode: anak-hilang-di-keramaian ---------- */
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

/* ================= EPISODE: ANAK HILANG DI KERAMAIAN ================= */
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const ANAK={shirt:'#E8C547',pants:'#3A6EA5'};
function topi(ch,col){const h=ch.head.el;PA('M -78 -112 C -80 -192 80 -192 78 -112 Z',col,h);R(-20,-126,122,18,sh(col,.8),9,h);}
function anak(p,x,y,s=.62,who='anak'){const a=character(p,x,y,s,{...ANAK,who});a.head.sx=a.head.sy=1.22;a.head.apply();topi(a,'#D9443A');return a;}
function satpam(p,x,y,s,who='satpam'){const c=character(p,x,y,s,{who,shirt:'#2B3A55',pants:'#1E2B3A',skin:C.skin2});topi(c,'#1E2B3A');const t=c.torso.el;PA('M -34 -122 l 12 -6 l 12 6 l -2 16 l -10 8 l -10 -8 Z',C.gold,t);R(-60,-14,122,12,'#11161F',4,t);return c;}
const ikonAnak=(g,x,y,s=1)=>{PA(`M ${x-40*s} ${y+70*s} C ${x-40*s} ${y+4*s} ${x+40*s} ${y+4*s} ${x+40*s} ${y+70*s} Z`,'#E8C547',g);CI(x,y-20*s,30*s,C.skin,g);PA(`M ${x-30*s} ${y-26*s} C ${x-30*s} ${y-62*s} ${x+30*s} ${y-62*s} ${x+30*s} ${y-26*s} Z`,'#D9443A',g);R(x-6*s,y-32*s,46*s,8*s,'#B3261E',4*s,g);
  CI(x-10*s,y-16*s,3*s,C.ink,g);CI(x+10*s,y-16*s,3*s,C.ink,g);LN(`M ${x-7*s} ${y-6*s} C ${x-3*s} ${y-2*s} ${x+3*s} ${y-2*s} ${x+7*s} ${y-6*s}`,C.ink,2.5*s,g);};
const ikonSatpam=(g,x,y,s=1)=>{PA(`M ${x-44*s} ${y+70*s} C ${x-44*s} ${y+2*s} ${x+44*s} ${y+2*s} ${x+44*s} ${y+70*s} Z`,'#2B3A55',g);CI(x,y-22*s,30*s,C.skin2,g);PA(`M ${x-30*s} ${y-30*s} C ${x-30*s} ${y-66*s} ${x+30*s} ${y-66*s} ${x+30*s} ${y-30*s} Z`,'#1E2B3A',g);R(x-34*s,y-36*s,68*s,9*s,'#11161F',4*s,g);
  PA(`M ${x-22*s} ${y+30*s} l ${8*s} ${-4*s} l ${8*s} ${4*s} l ${-2*s} ${11*s} l ${-6*s} ${5*s} l ${-6*s} ${-5*s} Z`,C.gold,g);};
function mal(p,{toko=true}={}){R(-900,-900,3200,GROUND+900,'#E6E1EE',0,p);R(-900,870,3200,50,'#CFC8DC',0,p);
  if(toko)[[-80,'#E0714F','TOKO BAJU'],[700,'#3A6EA5','MAINAN']].forEach(([x,col,t],i)=>{R(x,1000,460,560,'#F6F3FA',10,p);R(x+24,1100,412,440,'#BFDDE3',8,p,{opacity:.8});R(x,1000,460,84,col,10,p);TX(x+230,1058,t,40,C.white,p,{'font-family':DIGI});
    if(i===0){R(x+90,1250,90,290,'#F4BC52',24,p,{opacity:.8});R(x+250,1270,100,270,'#8DD3C3',24,p,{opacity:.8});}else{CI(x+140,1440,60,'#F4BC52',p,{opacity:.8});R(x+250,1380,120,160,'#E58A9A',16,p,{opacity:.8});}});
  R(-900,GROUND-60,3200,1100,'#D5D9E0',0,p);R(-900,GROUND-68,3200,12,'#B9BECC',0,p);for(let x=-880;x<2300;x+=260)LN(`M ${x} ${GROUND-56} L ${x-120} ${GROUND+900}`,'#C3C8D2',4,p);}
function ramai(p,list){return list.map(([x,col,sk],i)=>{const c=character(p,x,GROUND-34,.86,{who:'org'+i,shirt:col,pants:'#59606E',skin:sk?C.skin2:C.skin,});return c;});}
function awal(p){const o={};mal(p);o.org=ramai(p,[[90,'#A9A3C2',1],[700,'#9DB7A8',0],[900,'#C9A9A0',1]]);
  o.tag=G({opacity:0},p);SPARK(G({transform:'translate(150,1180)'},o.tag),.8);SPARK(G({transform:'translate(240,1240)'},o.tag),.5);return o;}

/* ---- P1 ---- */
const P1=scene('mal');{const p=P1.g;Object.assign(P1,awal(p));
  P1.gh=G({opacity:0},p);R(476,1300,100,360,'none',44,P1.gh,{stroke:C.coral,'stroke-width':7,'stroke-dasharray':'18 14'});
  P1.a=anak(p,526,GROUND,.62);P1.b=character(p,350,GROUND,1.2,{who:'bapak'});P1.stop=stopPalm(p,700,1110);}

/* ---- P2: tarik napas; lihat sekeliling; panggil namanya ---- */
const P2=scene('napas');{const p=P2.g;mal(p);P2.b=character(p,500,GROUND,1.25,{who:'bapak-p2'});
  P2.air=[0,1].map(i=>{const g=G({opacity:0},p);ikonAngin(g,640+i*10,1210,1,'#7FC4DC');return g;});
  P2.rgR=rings(p,640,1180,3,C.gold,1);P2.rgL=rings(p,360,1180,3,C.gold,-1);}
/* ---- 2b: anak masih di dekat situ, terhalang pandangan ---- */
const P2b=scene('terhalang');{const p=P2b.g;mal(p,{toko:false});P2b.a=anak(p,585,GROUND,.62,'anak-2b');
  const k=G({transform:'translate(-60,0)'},p);R(500,1260,270,400,'#F4BC52',18,k);R(500,1260,270,70,'#E0714F',18,k);[0,1,2,3].forEach(i=>R(516+i*64,1350,48,290,'#FFE9B0',10,k));[[540,1150,'#E0714F'],[620,1110,'#5AABB8'],[700,1160,'#8DD3C3']].forEach(([x,y,c])=>{LN(`M ${x} ${y+44} L ${x+((635-x)*.4)} 1262`,C.ink,3,k);EL(x,y,40,48,c,k);});
  P2b.b=character(p,230,GROUND,1.15,{who:'bapak-2b'});
  P2b.line=LN('M 300 1130 L 430 1300',C.coral,7,G({opacity:0},p),{'stroke-dasharray':'16 14'}).parentNode;P2b.eye=iconCircle(p,330,1000,84,g=>ikonMata(g,330,1000,.9));
  P2b.hrt=heartIcon(p,820,1200,1.3);}

/* ---- P3: lapor petugas keamanan; nama, usia, warna baju; pengeras suara ---- */
const P3=scene('lapor');{const p=P3.g;mal(p,{toko:false});R(560,1400,440,260,'#3A6EA5',14,p);R(560,1400,440,40,'#2E5A88',14,p);TX(700,1560,'INFORMASI',38,C.white,p,{'font-family':DIGI});
  P3.s=satpam(p,890,GROUND,1.12,'satpam-p3');P3.b=character(p,180,GROUND,1.15,{who:'bapak-p3'});
  P3.ic=[iconCircle(p,300,940,86,g=>{R(250,906,100,68,C.white,10,g,{stroke:C.ink,'stroke-width':5});R(250,906,100,22,C.coral,8,g);R(266,940,68,8,C.ink,4,g);R(266,956,44,6,'#C9D4D8',3,g);}),
    iconCircle(p,500,930,86,g=>{R(456,936,88,44,'#E58A9A',10,g,{stroke:C.ink,'stroke-width':5});R(456,950,88,10,C.white,0,g);[476,500,524].forEach(x=>{R(x-4,906,8,30,C.gold,3,g);FLAME(G({transform:`translate(${x},900) scale(.22)`},g),1);});}),
    iconCircle(p,700,940,86,g=>{PA('M 660 916 L 682 900 C 692 912 708 912 718 900 L 740 916 L 752 944 L 732 952 L 728 990 L 672 990 L 668 952 L 648 944 Z','#E8C547',g,{stroke:C.ink,'stroke-width':5,'stroke-linejoin':'round'});})];
  P3.toa=iconCircle(p,480,960,112,g=>{PA('M 420 940 L 470 940 L 530 900 L 530 1020 L 470 980 L 420 980 Z',C.coral,g,{stroke:C.ink,'stroke-width':6,'stroke-linejoin':'round'});[0,1].forEach(i=>LN(`M ${548+i*22} ${930-i*14} C ${562+i*26} 950 ${562+i*26} 970 ${548+i*22} ${990+i*14}`,C.ink,7,g));});
  P3.ht=G({opacity:0},P3.s.Rhand.el);R(-16,-50,32,70,'#11161F',6,P3.ht);R(4,-80,6,34,'#11161F',2,P3.ht);}

/* ---- P4: satu orang jaga titik terakhir; yang lain mencari bersama petugas ---- */
const P4=scene('titik');{const p=P4.g;mal(p);EL(400,GROUND+14,170,26,C.gold,p,{opacity:.55});
  P4.ghw=G({opacity:0},p);P4.gh=anak(P4.ghw,480,GROUND,.62,'anak-p4');
  P4.i=character(p,310,GROUND,1.1,{...ISTRI,who:'istri-p4'});P4.s=satpam(p,850,GROUND,1.1,'satpam-p4');P4.b=character(p,660,GROUND,1.15,{who:'bapak-p4'});
  P4.pin=iconCircle(p,400,950,84,g=>ikonPin(g,400,950,1));P4.ok=okSign(p,200,1120,50);P4.sp=G({opacity:0},p);SPARK(G({transform:'translate(540,1330)'},P4.sp),.5);SPARK(G({transform:'translate(430,1290)'},P4.sp),.35);}

/* ---- P5: tunjukkan foto terbaru ---- */
const P5=scene('foto');{const p=P5.g;R(-900,-900,3200,3500,'#E6E1EE',0,p);[[160,700,200],[930,1000,240],[200,1600,220]].forEach(([x,y,r])=>CI(x,y,r,'#EFEBF5',p));
  P5.ph=G({},p);R(-100,1380,520,150,C.teal,60,P5.ph);R(350,880,380,640,'#141A26',46,P5.ph);R(374,940,332,500,'#DCEFF5',14,P5.ph);R(374,940,332,500,'#BFDDE3',14,P5.ph,{opacity:.6});
  ikonAnak(P5.ph,540,1230,2.7);R(374,1420,332,20,'#DCEFF5',0,P5.ph);EL(360,1420,60,90,C.skin,P5.ph);
  P5.sp=[[760,930,.7],[330,860,.5]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});P5.ok=okSign(p,740,1130,60);}
/* ---- 5b: lapor polisi; tidak perlu menunggu 24 jam ---- */
const P5b=scene('polisi');{const p=P5b.g;langit(p);awan(p,200,820,1);R(240,1130,700,530,'#E8ECEC',0,p);R(210,1090,760,60,'#2B3A55',8,p);R(400,980,380,110,'#2B3A55',12,p);TX(590,1056,'POLISI',60,C.white,p,{'font-family':DIGI});
  R(500,1340,180,320,'#7A8FA8',8,p,{stroke:C.ink,'stroke-width':5});[[290,1260],[760,1260]].forEach(([x,y])=>R(x,y,130,130,'#BFDDE3',8,p,{stroke:C.white,'stroke-width':10}));
  P5b.b=character(p,150,GROUND+10,1.1,{who:'bapak-5b'});
  P5b.jam=iconCircle(p,330,1000,104,g=>{CI(330,1000,78,C.white,g,{stroke:C.ink,'stroke-width':7});TX(330,1022,'24',64,C.ink,g,{'font-family':DIGI});larang(g,330,1000,96);});}

/* ---- P6: ajari anak: diam di tempat; minta tolong petugas berseragam / ibu yang membawa anak ---- */
const P6=scene('ajari');{const p=P6.g;room(p);windowAt(p,-60,880);sofa(p,560,1000);frontSofa(p,560,1000);
  P6.a=anak(p,560,GROUND,.66,'anak-p6');P6.b=character(p,300,GROUND,1.15,{who:'bapak-p6'});berlutut(P6.b);
  P6.bub=bubbleL(p,640,1010,140,'#DCEFF5');{const g=P6.bub.inn;EL(640,1096,96,22,C.gold,g);ikonAnak(g,640,1020,1.15);CI(740,950,30,'#3F9A6B',g);LN('M 726 950 L 736 962 L 756 938',C.white,8,g);}
  P6.ic=[iconCircle(p,470,1000,104,g=>ikonSatpam(g,470,1004,1.15)),
    iconCircle(p,720,1000,104,g=>{PA('M 652 1080 C 652 1000 740 1000 740 1080 Z',C.coral,g);PA('M 664 986 C 656 930 732 930 730 990 L 734 1040 L 660 1040 Z',C.ink,g);CI(696,980,30,C.skin2,g);ikonAnak(g,760,1040,.55);})];}

/* ---- P7 ---- */
const P7=ponsel('ANAK HILANG');{const g=P7.intro;
  P7.kid=G({opacity:0},g);ikonAnak(P7.kid,540,900,2.2);
  P7.fr=G({opacity:0},g);[[410,740,1,1],[670,740,-1,1],[410,1070,1,-1],[670,1070,-1,-1]].forEach(([x,y,a,b])=>LN(`M ${x+a*44} ${y} L ${x} ${y} L ${x} ${y+b*44}`,C.white,9,P7.fr));
  P7.flash=R(330,660,420,460,C.white,0,g,{opacity:0});P7.ring=CI(540,1000,96,'none',g,{stroke:C.gold,'stroke-width':9,opacity:0});
  {const c=P7.cards[0];CI(c.cx,c.cy-8,46,C.skin,c.g);LN(`M ${c.cx-22} ${c.cy-18} q 8 -8 16 0 M ${c.cx+6} ${c.cy-18} q 8 -8 16 0`,C.ink,5,c.g);LN(`M ${c.cx-14} ${c.cy+10} C ${c.cx-5} ${c.cy+18} ${c.cx+5} ${c.cy+18} ${c.cx+14} ${c.cy+10}`,C.ink,5,c.g);ikonAngin(c.g,c.cx+40,c.cy+50,.5,'#4A90D9');}
  {const c=P7.cards[1];ikonSatpam(c.g,c.cx,c.cy,.95);}
  {const c=P7.cards[2];EL(c.cx,c.cy+58,60,12,C.gold,c.g);ikonPin(c.g,c.cx,c.cy,1);}
  {const c=P7.cards[3];R(c.cx-42,c.cy-66,84,140,'#141A26',12,c.g);R(c.cx-34,c.cy-52,68,104,'#BFDDE3',6,c.g);ikonAnak(c.g,c.cx,c.cy,.7);}}
const P7k=scene('mal-akhir');{const p=P7k.g;Object.assign(P7k,awal(p));P7k.a=anak(p,526,GROUND,.62);P7k.b=character(p,350,GROUND,1.2,{who:'bapak'});}

/* ================= KOREOGRAFI ================= */
const T=[0,9.29,17.09,25.69,34.46,43.45,51.68,63.35];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const lirik=(ch,at,dx,r,d=.3)=>{tl.to(ch.eyes,{x:dx,duration:d,onUpdate:ch.eyes.apply},at);tl.to(ch.head,{r,duration:d,ease:'power2.inOut',onUpdate:ch.head.apply},at);};

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,540,1280,1.15);
face(P1.b,'senang',0);idle(P1.a,0);P1.org.forEach((o,i)=>idle(o,.2*i));
// "kamu menoleh sebentar"
pop(P1.tag,A(0,1.6),.3);lirik(P1.b,A(0,1.82),-12,-9);
walk(P1.a,A(0,2.2),1.3,700);hide(P1.a.place,A(0,3.1),.25);hide(P1.a.sd,A(0,3.1),.25);
// "dan anakmu sudah tidak ada di sampingmu"
hide(P1.tag,A(0,3.0),.2);lirik(P1.b,A(0,3.37),10,6);face(P1.b,'kaget',A(0,3.9));pop(P1.gh,A(0,4.03),.3);cam(P1,A(0,3.9),520,1290,1.25,.6,'power2.inOut');
lirik(P1.b,A(0,4.8),-10,-6,.2);lirik(P1.b,A(0,5.2),0,0,.2);
// "Langsung berlari ke sana kemari?"
cam(P1,A(0,5.5),540,1280,1.15,.5);walk(P1.b,A(0,5.59),.8,-100);walk(P1.b,A(0,6.45),1.0,200);face(P1.b,'cemas',A(0,5.6));
// "Jangan dulu."
pop(P1.stop,A(0,7.7),.36);face(P1.b,'kaget',A(0,7.75));

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,520,1250,1.25);face(P2.b,'cemas',T[1]);
// "Tarik napas"
breath(P2.b,A(1,.05),1,.5);P2.air.forEach((a,i)=>tl.fromTo(a,{opacity:0,x:0},{keyframes:{opacity:[0,1,0],x:[0,30,70]},duration:.9,ease:'none',immediateRender:false},A(1,.3)+i*.2));face(P2.b,'datar',A(1,.6));
// "lalu lihat sekeliling"
lirik(P2.b,A(1,1.42),-12,-9);lirik(P2.b,A(1,1.95),12,9);
// "dan panggil namanya"
lirik(P2.b,A(1,2.5),0,0);rot(P2.b.Larm,A(1,2.55),-28,.25);rot(P2.b.Lfore,A(1,2.55),-140,.25);rot(P2.b.Rarm,A(1,2.55),28,.25);rot(P2.b.Rfore,A(1,2.55),140,.25);face(P2.b,'kaget',A(1,2.7));
flashSeq(P2.rgR,A(1,2.8),.5,0);flashSeq(P2.rgL,A(1,2.8),.5,0);flashSeq(P2.rgR,A(1,3.3),.5,0);flashSeq(P2.rgL,A(1,3.3),.5,0);
// "Sering kali anak masih di dekat situ, hanya terhalang pandangan"
slide(A(1,3.62),P2,P2b,'x',96);setCam(P2b,540,1280,1.15);face(P2b.b,'cemas',A(1,3.7));idle(P2b.b,A(1,3.7));
pop(P2b.eye,A(1,4.47),.3);show(P2b.line,A(1,4.72),.3);hide([P2b.line,P2b.eye],A(1,5.9),.25);
walk(P2b.a,A(1,5.96),1.0,240);face(P2b.b,'senang',A(1,6.81));pop(P2b.hrt,A(1,6.95),.3);

/* ---- P3 ---- */
slide(T[2]-.28,P2b,P3,'x',96);setCam(P3,540,1280,1.15);face(P3.b,'cemas',T[2]);idle(P3.s,T[2]);
// "Segera lapor ke petugas keamanan terdekat"
walk(P3.b,A(2,.1),1.5,240);rot(P3.b.Larm,A(2,1.7),-60,.3);rot(P3.b.Lfore,A(2,1.7),-40,.3);face(P3.s,'kaget',A(2,1.9));
// "Sebutkan nama, usia, dan warna bajunya"
[3.4,3.96,5.25].forEach((s,i)=>pop(P3.ic[i],A(2,s),.35));face(P3.s,'senang',A(2,3.5));
// "lalu minta diumumkan lewat pengeras suara"
hide(P3.ic,A(2,5.95),.2);rot(P3.b.Larm,A(2,6.0),0,.3);rot(P3.b.Lfore,A(2,6.0),0,.3);rot(P3.s.Rarm,A(2,6.26),-150,.3);rot(P3.s.Rfore,A(2,6.26),-70,.3);show(P3.ht,A(2,6.35),.15);
pop(P3.toa,A(2,6.55),.38);jiggle(P3.toa,A(2,7.0),1.3,4,{origin:'50% 50%'});

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,540,1280,1.12);idle(P4.i,T[3]);face(P4.i,'cemas',T[3]);face(P4.b,'cemas',T[3]);
// "satu orang tetap di tempat terakhir anak terlihat"
pop(P4.ok,A(3,1.93),.32);pop(P4.pin,A(3,2.63),.35);
// "karena anak bisa saja kembali ke sana"
show(P4.ghw,A(3,4.38),.4);tl.to(P4.ghw,{opacity:.45,duration:.01},A(3,4.8));pop(P4.sp,A(3,4.5),.3);hide([P4.ghw,P4.sp],A(3,5.9),.3);
// "Yang lain mencari bersama petugas"
walk(P4.b,A(3,6.4),1.9,330);walk(P4.s,A(3,6.4),1.9,330);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,540,1210,1.15);
// "Tunjukkan foto anak yang paling baru di ponselmu"
tl.fromTo(P5.ph,{y:500},{y:0,duration:.5,ease:'back.out(1.4)',immediateRender:false},T[4]-.05);P5.sp.forEach((s,i)=>pop(s,A(4,.64)+i*.15,.3));pop(P5.ok,A(4,1.92),.32);
// "Kalau belum ketemu juga, segera lapor polisi"
slide(A(4,3.2),P5,P5b,'x',96);setCam(P5b,560,1270,1.12);face(P5b.b,'cemas',A(4,3.2));walk(P5b.b,A(4,4.3),1.5,230);
// "Tidak perlu menunggu 24 jam"
pop(P5b.jam,A(4,6.74),.38);

/* ---- P6 ---- */
slide(T[5]-.28,P5b,P6,'x',96);setCam(P6,540,1270,1.15);idle(P6.a,T[5]);face(P6.b,'senang',T[5]);
// "ajari anak untuk diam di tempat kalau terpisah"
rot(P6.b.Larm,A(5,1.6),-70,.3);rot(P6.b.Lfore,A(5,1.6),-60,.3);pop(P6.bub.w,A(5,1.86),.4,'0% 100%');
// "dan minta tolong ke petugas berseragam atau ibu yang membawa anak"
hide(P6.bub.w,A(5,4.4),.25);pop(P6.ic[0],A(5,5.45),.35);pop(P6.ic[1],A(5,6.71),.35);face(P6.a,'senang',A(5,7.0));

/* ---- P7 ---- */
ponselRun(P7,P6,4.95,[6.49,7.17,8.34,9.58]);
// "Biasakan memotret anak sebelum masuk tempat ramai, supaya bajunya hari itu terekam"
pop(P7.kid,A(6,.1),.35);show(P7.fr,A(6,.4),.15);tl.fromTo(P7.flash,{opacity:0},{keyframes:{opacity:[0,.9,0]},duration:.3,ease:'none',immediateRender:false},A(6,.62));
tl.fromTo(P7.ring,{opacity:0},{keyframes:{opacity:[0,1,1,0]},duration:1.3,ease:'none',immediateRender:false},A(6,3.4));
// kembali ke mal (sama dengan awal P1)
slide(A(6,10.57),P7,P7k,'x',96);setCam(P7k,540,1280,1.15);face(P7k.b,'senang',A(6,10.57));idle(P7k.a,A(6,10.57));
tl.to({},{duration:.01},DUR-.01);
