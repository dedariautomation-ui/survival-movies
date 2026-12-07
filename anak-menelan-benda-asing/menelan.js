/* ---------- perkakas episode: anak-menelan-benda-asing ---------- */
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

/* ================= EPISODE: ANAK MENELAN BENDA ASING ================= */
const ANAK={who:'anak',shirt:C.coral,skin:C.skin,pants:'#3A6EA5'},DARAH='#D9443A',BIRU='#4A90D9',TG='#F2B5A0';
const plus=(g,x,y,s=1,col=C.white)=>{R(x-12*s,y-36*s,24*s,72*s,col,5*s,g);R(x-36*s,y-12*s,72*s,24*s,col,5*s,g);};
const larang=(g,x,y,r)=>{CI(x,y,r,'none',g,{stroke:C.coral,'stroke-width':r*.16});LN(`M ${x-r*.68} ${y-r*.68} L ${x+r*.68} ${y+r*.68}`,C.coral,r*.16,g);};
const silang=(g,x,y,r=56)=>LN(`M ${x-r} ${y-r} L ${x+r} ${y+r}`,C.coral,9,g);
const ikonJam=(g,x,y,s=1)=>{CI(x,y,54*s,C.white,g,{stroke:C.ink,'stroke-width':7*s});LN(`M ${x} ${y-32*s} L ${x} ${y} L ${x+24*s} ${y+14*s}`,C.ink,7*s,g);CI(x,y,6*s,C.coral,g);};
const ikRS=(g,x,y,s=1)=>{R(x-56*s,y-44*s,112*s,90*s,C.white,8*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-56*s,y-44*s,112*s,30*s,DARAH,8*s,g);TX(x,y-20*s,'IGD',24*s,C.white,g,{'font-family':DIGI});plus(g,x,y+16*s,.36*s,DARAH);};
const ikGelas=(g,x,y,s=1)=>{PA(`M ${x-36*s} ${y-56*s} L ${x+36*s} ${y-56*s} L ${x+28*s} ${y+56*s} L ${x-28*s} ${y+56*s} Z`,'#E4F3F7',g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});PA(`M ${x-33*s} ${y-20*s} L ${x+33*s} ${y-20*s} L ${x+27*s} ${y+52*s} L ${x-27*s} ${y+52*s} Z`,'#7FC4DC',g);};
const ikBat=(g,x,y,s=1)=>{CI(x,y,40*s,'#C9D1D3',g,{stroke:C.ink,'stroke-width':4*s});CI(x,y,29*s,'none',g,{stroke:'#8E9A9C','stroke-width':3*s});LN(`M ${x-12*s} ${y} L ${x+12*s} ${y} M ${x} ${y-12*s} L ${x} ${y+12*s}`,C.ink,5*s,g);};
const ikKoin=(g,x,y,s=1)=>{CI(x,y,40*s,C.gold,g,{stroke:C.ink,'stroke-width':4*s});CI(x,y,27*s,'none',g,{stroke:'#C8912E','stroke-width':4*s});};
const ikMagnet=(g,x,y,s=1)=>{const b=G({transform:`translate(${x},${y}) scale(${s})`},g);PA('M -36 -44 L -36 6 a 36 36 0 0 0 72 0 L 36 -44 L 12 -44 L 12 6 a 12 12 0 0 1 -24 0 L -12 -44 Z',DARAH,b,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});R(-36,-44,24,20,C.white,0,b,{stroke:C.ink,'stroke-width':4});R(12,-44,24,20,C.white,0,b,{stroke:C.ink,'stroke-width':4});};
const ikKorek=(g,x,y,s=1)=>{CI(x-10*s,y,50*s,C.skin,g,{stroke:C.ink,'stroke-width':4*s});CI(x-30*s,y-16*s,5*s,C.ink,g);CI(x+4*s,y-16*s,5*s,C.ink,g);EL(x-12*s,y+18*s,20*s,17*s,'#7A2E2E',g);R(x-8*s,y+10*s,84*s,18*s,C.skin2,9*s,g,{stroke:C.ink,'stroke-width':4*s});};
const ikTg=(g,x,y,s=1)=>{R(x-30*s,y-72*s,60*s,144*s,TG,26*s,g,{stroke:C.ink,'stroke-width':4*s});R(x-14*s,y-60*s,28*s,120*s,'#E79A86',12*s,g);};
const sosok=(g,x,y,s=1,col=C.white)=>{CI(x,y-48*s,20*s,C.skin,g,{stroke:C.ink,'stroke-width':3*s});R(x-26*s,y-24*s,52*s,66*s,col,12*s,g,{stroke:C.ink,'stroke-width':3*s});};
const muka=(g,x,y,s=1,col=C.skin)=>{CI(x,y,46*s,col,g,{stroke:C.ink,'stroke-width':4*s});CI(x-16*s,y-10*s,5*s,C.ink,g);CI(x+16*s,y-10*s,5*s,C.ink,g);};
function main(sc,{bx=250,kx=680}={}){const p=sc.g;room(p,{wall:'#E4E9F2',floor:'#C9A77E'});windowAt(p,120,820);EL(640,GROUND+44,340,44,C.mint,p,{opacity:.8});
  [[830,0,C.gold],[880,0,BIRU],[856,-48,C.coral]].forEach(([x,dy,c])=>R(x-24,GROUND-48+dy,48,48,c,6,p,{stroke:C.ink,'stroke-width':3}));R(440,GROUND-34,100,34,'#3A4A5E',8,p);CI(466,GROUND-17,10,'#C9D1D3',p);R(492,GROUND-26,36,18,'#22303C',4,p);
  sc.k=character(p,kx,GROUND,.62,ANAK);sc.b=character(p,bx,GROUND,1.05,{who:sc.name});sc.hp=hpTangan(sc.b,'R');}
const CAM=[540,1280,1.15];

/* ---- P1 ---- */
const P1=scene('main');main(P1);{const p=P1.g;P1.kn=iconCircle(p,560,1270,50,g=>ikKoin(g,560,1270,.8));P1.bt=iconCircle(p,810,1270,50,g=>ikBat(g,810,1270,.8));
  P1.kb=bubbleL(p,300,950,90,'#F3E2C0');ikKorek(P1.kb.inn,292,950,.95);P1.stop=stopPalm(p,300,950,.9);}
/* ---- P2: jangan paksa muntah; cek napas, batuk, tangis ---- */
const P2=scene('cek');main(P2);{const p=P2.g;P2.i1=iconCircle(p,300,960,88,g=>ikKorek(g,292,960,.9));P2.n1=noSign(p,300,960,94);
  P2.i2=iconCircle(p,540,960,88,g=>{ikTg(g,540,960,.9);ikKoin(g,540,952,.5);LN('M 600 920 L 600 990 M 584 970 L 600 992 L 616 970',C.coral,8,g);});
  P2.c=[iconCircle(p,300,960,80,g=>ikonAngin(g,280,960,1.1)),iconCircle(p,520,960,80,g=>{muka(g,500,960,.8);EL(500,976,10,8,'#7A2E2E',g);[-16,0,16].forEach(d=>LN(`M 548 ${960+d} l 22 ${d*.5}`,C.ink,5,g));}),
    iconCircle(p,740,960,80,g=>{muka(g,740,956,.85);EL(740,976,12,9,'#7A2E2E',g);[-22,22].forEach(d=>dropIcon(g,740+d,984,.22,BIRU));})];P2.ok=[300,520,740].map(x=>okSign(p,x+62,1024,26));}
/* ---- P3: tersedak, tidak bisa bersuara → pertolongan tersedak + 119 ---- */
const P3=scene('tersedak');main(P3);{const p=P3.g;pose(P3.k,{Larm:-20,Lfore:-150,Rarm:20,Rfore:150});P3.k.mouth.setAttribute('d',MOUTH.kaget);
  P3.ns=iconCircle(p,780,960,84,g=>{R(730,924,100,62,'#9FD3E8',22,g,{stroke:C.ink,'stroke-width':4});PA('M 750 982 L 740 1010 L 776 986 Z','#9FD3E8',g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});silang(g,780,960,54);});
  P3.ts=iconCircle(p,550,960,94,g=>{const b=G({transform:'rotate(40 540 970)'},g);sosok(b,540,972,1.05,C.coral);PALM(G({transform:'translate(606,930) rotate(-60) scale(.5)'},g),C.skin2);[[-1],[0],[1]].forEach(([i])=>LN(`M ${586+i*14} ${984+i*8} l -14 14`,C.ink,5,g));});
  P3.c=callBub(p,300,950,'119',100,true);}
/* ---- P4: baterai kancing / magnet → langsung IGD ---- */
const P4=scene('baterai');main(P4);{const p=P4.g;P4.bt=iconCircle(p,290,960,88,g=>ikBat(g,290,960,1.4));P4.mg=iconCircle(p,490,960,88,g=>ikMagnet(g,490,966,1.1));P4.pn=panah(p,620,960,0,C.coral,.8);P4.rs=iconCircle(p,770,960,94,g=>ikRS(g,770,962,1.1));
  P4.sp=G({opacity:0},p);[[600,1330],[770,1350]].forEach(([x,y])=>SPARK(G({transform:`translate(${x},${y})`},P4.sp),.4));
  P4.tk=iconCircle(p,400,960,104,g=>{ikTg(g,400,960,1.2);ikBat(g,400,956,.62);P4.zz=G({},g);[[-1],[1]].forEach(([s])=>LN(`M ${400+s*44} 930 l ${s*16} 12 l ${-s*8} 14 l ${s*16} 12`,DARAH,6,P4.zz));});P4.jm=iconCircle(p,680,960,84,g=>ikonJam(g,680,960,1.1));}
/* ---- P5: di perjalanan — madu (anak >1 tahun, baterai kancing); selain itu jangan makan/minum ---- */
const P5=scene('jalan');{const p=P5.g;langit(p);awan(p,300,1150,1);awan(p,820,1230,.8);pohon(p,160,GROUND,1.2);pohon(p,960,GROUND,1.1);P5.d=jalan(p);P5.m=mobil(p,540,GROUND+70,1,BIRU);
  P5.an=iconCircle(p,280,960,90,g=>{sosok(g,280,950,.9,C.coral);TX(280,1026,'1 TAHUN +',19,C.ink,g,{'font-family':DIGI});});
  P5.md=iconCircle(p,530,950,100,g=>{R(470,930,76,80,'#F4A52E',16,g,{stroke:C.ink,'stroke-width':4});R(464,910,88,24,C.wood2,7,g,{stroke:C.ink,'stroke-width':4});R(482,950,52,34,C.white,6,g);dropIcon(g,508,968,.26,'#F4A52E');
    [0,1].forEach(i=>{EL(576+i*30,918,12,17,'#C9D1D3',g,{stroke:C.ink,'stroke-width':3});LN(`M ${576+i*30} 936 L ${576+i*30} 1006`,'#A9B5B3',7,g);});});
  P5.jm=iconCircle(p,780,960,90,g=>{ikonJam(g,780,946,.9);TX(780,1030,'10 MENIT',19,C.ink,g,{'font-family':DIGI});});
  P5.ic=[iconCircle(p,400,960,84,g=>{CI(400,960,44,C.white,g,{stroke:C.ink,'stroke-width':4});CI(400,960,27,'#F2E7C9',g);}),iconCircle(p,680,960,84,g=>ikGelas(g,680,960,.85))];P5.no=[400,680].map(x=>noSign(p,x,960,90));}
/* ---- P6: koin tumpul → tetap dokter; tanda ke IGD ---- */
const P6=scene('igd');{const p=P6.g;R(-900,-900,3200,3500,'#DCE8F0',0,p);
  P6.g0=G({},p);P6.kn=G({opacity:0},P6.g0);ikKoin(P6.kn,370,1090,2);P6.pn=G({opacity:0},P6.g0);LN('M 370 1200 L 370 1290 M 346 1264 L 370 1292 L 394 1264',C.teal,12,P6.pn);
  P6.dr=G({opacity:0},P6.g0);CI(700,1120,104,C.white,P6.dr,{stroke:C.ink,'stroke-width':5});sosok(P6.dr,700,1126,1.5);plus(P6.dr,700,1146,.34,DARAH);P6.ok=okSign(P6.g0,790,1210,40);
  P6.h=G({opacity:0},p);R(250,820,580,124,DARAH,20,P6.h,{stroke:C.ink,'stroke-width':5});TX(540,868,'SEGERA KE',34,C.white,P6.h,{'font-family':DIGI});TX(540,926,'IGD',56,C.white,P6.h,{'font-family':DIGI});
  const k=(x,y,draw)=>{const g=G({opacity:0},G({transform:'translate(0,-40)'},p));CI(x,y+8,88,C.deep,g,{opacity:.2});CI(x,y,84,C.white,g,{stroke:C.coral,'stroke-width':8});draw(g);return g;};
  P6.k=[k(270,1110,g=>{ikTg(g,270,1110,.8);silang(g,270,1110,50);}),
    k(540,1110,g=>{PA('M 496 1090 C 512 1066 530 1074 540 1082 C 550 1074 568 1066 584 1090 C 568 1116 512 1116 496 1090 Z','#E58A8A',g,{stroke:C.ink,'stroke-width':4,'stroke-linejoin':'round'});[[-18,1134],[6,1150],[26,1130]].forEach(([d,y])=>dropIcon(g,540+d,y,.24,BIRU));}),
    k(810,1110,g=>{muka(g,810,1100,.9,'#B9CF9A');EL(810,1118,13,10,'#7A2E2E',g);[[-10,1150],[12,1160]].forEach(([d,y])=>dropIcon(g,810+d,y,.22,'#7FAE5A'));}),
    k(390,1330,g=>{sosok(g,390,1326,1.1,C.coral);LN('M 372 1330 l 10 -12 l 10 12 l 10 -12',DARAH,6,g);}),
    k(690,1330,g=>{LN('M 654 1366 L 722 1298',  '#8E9A9C',9,g);PA('M 722 1298 l 14 -26 l -26 14 Z','#8E9A9C',g);CI(650,1370,12,'#8E9A9C',g,{stroke:C.ink,'stroke-width':3});SPARK(G({transform:'translate(742,1280)'},g),.35);})];}
/* ---- P7 ---- */
const P7=ponsel('BENDA TERTELAN');{const g=P7.intro;P7.bx=G({opacity:0},g);R(390,790,170,220,C.white,12,P7.bx,{stroke:C.ink,'stroke-width':5});R(390,790,170,56,BIRU,12,P7.bx);[850+40,960].forEach(y=>ikBat(P7.bx,475,y+10,.6));ikBat(P7.bx,650,960,1.3);
  P7.dk=G({opacity:0},g);sosok(P7.dk,650,810,1);plus(P7.dk,650,822,.26,DARAH);
  {const c=P7.cards[0];ikKorek(c.g,c.cx-8,c.cy,.8);larang(c.g,c.cx,c.cy,70);}
  {const c=P7.cards[1];ikonAngin(c.g,c.cx-22,c.cy,1.3,BIRU);}
  {const c=P7.cards[2];ikBat(c.g,c.cx-44,c.cy+4,.8);ikRS(c.g,c.cx+40,c.cy+4,.7);}
  {const c=P7.cards[3];sosok(c.g,c.cx,c.cy+10,1.3);plus(c.g,c.cx,c.cy+28,.3,DARAH);}}
const P7k=scene('main-akhir');main(P7k);

/* ================= KOREOGRAFI ================= */
const T=[0, 7.8, 17.26, 23.93, 33.42, 43.48, 55.97, 66.86];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,...CAM);idle(P1.b,0);idle(P1.k,.2);
rot(P1.k.Larm,A(0,2.62)-.2,-30,.25);rot(P1.k.Lfore,A(0,2.62)-.2,-140,.25);face(P1.b,'kaget',A(0,2.62)+.1);rot(P1.k.Larm,A(0,3.08),0,.3);rot(P1.k.Lfore,A(0,3.08),0,.3);face(P1.k,'kaget',A(0,2.62)+.2);
pop(P1.kn,A(0,3.08),.3);pop(P1.bt,A(0,3.6),.3);
pop(P1.kb.w,A(0,4.9)-.2,.36);walk(P1.b,A(0,4.9),.8,60);
hide(P1.kb.w,A(0,6.2)-.25,.2);pop(P1.stop,A(0,6.2),.36);face(P1.b,'cemas',A(0,6.2)+.1);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,...CAM);idle(P2.b,T[1]);idle(P2.k,T[1]+.2);face(P2.b,'cemas',T[1]);
pop(P2.i1,A(1,0.0)+.1,.34);pop(P2.n1,A(1,0.48),.3);pop(P2.i2,A(1,2.19)-.2,.34);
hide([P2.i1,P2.n1,P2.i2],A(1,3.98)-.1,.25);face(P2.b,'datar',A(1,4.28));walk(P2.b,A(1,4.84),.8,110);rot(P2.b.head,A(1,4.84)+.6,10,.3);
[A(1,6.76),A(1,7.5),A(1,8.41)].forEach((t,i)=>{pop(P2.c[i],t-.1,.3);pop(P2.ok[i],t+.25,.25);});

/* ---- P3 ---- */
slide(T[2]-.28,P2,P3,'x',96);setCam(P3,...CAM);idle(P3.b,T[2]);face(P3.b,'kaget',T[2]);shiver(P3.k,T[2],T[3]-T[2]-.4,3);
pop(P3.ns,A(2,1.8)-.5,.34);pop(P3.ts,A(2,3.37)-.2,.36);tl.to(P3.ts,{scale:1.06,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:3},A(2,4.07));
telepon(P3.b,P3.hp,A(2,4.77),'R');pop(P3.c.w,A(2,5.21),.36);ringOn(P3.c,A(2,5.21)+.3);

/* ---- P4 ---- */
slide(T[3]-.28,P3,P4,'x',96);setCam(P4,...CAM);idle(P4.b,T[3]);idle(P4.k,T[3]+.2);face(P4.b,'cemas',T[3]);
pop(P4.bt,A(3,0.98)-.1,.34);pop(P4.mg,A(3,2.01)-.1,.34);show(P4.pn,A(3,2.65),.2);pop(P4.rs,A(3,3.27)-.2,.36);
face(P4.k,'senang',A(3,4.13));show(P4.sp,A(3,4.51),.25);hide(P4.sp,A(3,5.71),.2);
hide([P4.bt,P4.mg,P4.pn,P4.rs],A(3,5.71)-.15,.2);pop(P4.tk,A(3,5.71)+.1,.36);tl.fromTo(P4.zz,{opacity:0},{opacity:1,duration:.2,yoyo:true,repeat:7,immediateRender:false},A(3,6.84));pop(P4.jm,A(3,8.35),.34);

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,...CAM);putar(P5.m.w1,T[4],T[5]-T[4],2880);putar(P5.m.w2,T[4],T[5]-T[4],2880);
tl.fromTo(P5.d,{x:0},{x:-220,duration:.45,repeat:Math.ceil((T[5]-T[4])/.45),ease:'none',immediateRender:false},T[4]);tl.fromTo(P5.m.b,{y:0},{y:-5,duration:.3,yoyo:true,repeat:Math.ceil((T[5]-T[4])/.3),ease:'sine.inOut',immediateRender:false},T[4]);
pop(P5.an,A(4,1.28),.34);pop(P5.md,A(4,4.52)-.2,.36);pop(P5.jm,A(4,5.46),.34);
hide([P5.an,P5.md,P5.jm],A(4,6.93)-.15,.25);[A(4,8.62),A(4,9.25)].forEach((t,i)=>{pop(P5.ic[i],t-.25,.3);pop(P5.no[i],t,.3);});

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,540,1240,1.12);pop(P6.kn,T[5]+.1,.36);show(P6.pn,A(5,2.17),.25);pop(P6.dr,A(5,3.77)-.2,.36);pop(P6.ok,A(5,4.46),.3);
hide(P6.g0,A(5,5.21)-.2,.2);pop(P6.h,A(5,5.21),.34);
[A(5,6.5),A(5,8.65)-.3,A(5,9.34),A(5,10.04),A(5,11.71)-.4].forEach((t,i)=>{pop(P6.k[i],t,.34);tl.to(P6.k[i],{scale:1.06,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1},t+.4);});

/* ---- P7 ---- */
ponselRun(P7,P6,3.5-.25,[4.71,6.04,7.06,8.71]);
pop(P7.bx,A(6,.1),.4);pop(P7.dk,A(6,1.86),.34);
// kembali ke awal
slide(A(6,9.69+.1),P7,P7k,'x',96);setCam(P7k,...CAM);
tl.to({},{duration:.01},DUR-.01);
