/* ---------- perkakas episode: hipotermia ---------- */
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



/* ================= EPISODE: HIPOTERMIA ================= */
lgrad('skyStorm','#56667C','#A7B3C1');lgrad('tentIn','#E7A15A','#F3C98E');
const GROUND=1660,WET='#4F79B0',DRY='#C9603F',BAGC='#6A5AA8';
const TEMAN={who:'teman',shirt:WET,skin:C.skin2},TEMAN2={who:'teman-k',shirt:DRY,skin:C.skin2};
/* berbaring: root diputar 90° di sekitar kaki, kepala ke kiri; up = naik di atas matras */
function lie(ch,up=0){ch.dir=-1;ch.root.r=-90;ch.root.y=-66-up;ch.root.apply();ch.sd.setAttribute('cx',ch.x-275*ch.scale);ch.sd.setAttribute('rx',320*ch.scale);}
function lieDown(ch,at,up=0,d=.9){ch.dir=-1;tl.to(ch.root,{r:-90,y:-66-up,duration:d,ease:'power1.inOut',onUpdate:ch.root.apply},at);
  tl.to(ch.sd,{attr:{cx:ch.x-275*ch.scale,rx:320*ch.scale},duration:d,ease:'power1.inOut'},at);}
function faint(ch){ch.eyes.sy=.06;ch.eyes.apply();ch.mouth.setAttribute('d',MOUTH.datar);}
const breath=(ch,at,n=4,d=.7)=>tl.to(ch.torso,{sx:1.07,duration:d,yoyo:true,repeat:n*2-1,ease:'sine.inOut',onUpdate:ch.torso.apply},at);
const kneel=ch=>sit(ch);
const shiver=(ch,at,dur,amp=5)=>tl.fromTo(ch.root,{x:0},{x:amp,duration:.05,yoyo:true,repeat:Math.round(dur/.05),ease:'none',onUpdate:ch.root.apply,immediateRender:false},at);
function pine(p,x,y,s=1,col='#3F6458'){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-12,-40,24,60,C.wood2,4,g);
  [[0,-60,110],[0,-140,90],[0,-210,66]].forEach(([dx,dy,w])=>PA(`M ${-w} ${dy+40} L 0 ${dy-80} L ${w} ${dy+40} Z`,col,g));return g;}
function tent(p,x,s=1){const g=G({transform:`translate(${x},${GROUND}) scale(${s})`},p);
  LN('M -200 0 L -260 0 M 200 0 L 260 0',C.ink,3,g);LN('M 0 -380 L -260 0 M 0 -380 L 260 0',C.ink,3,g,{opacity:.6});
  PA('M -210 0 L 0 -380 L 210 0 Z','#E58A3A',g);PA('M 0 -380 L 210 0 L 120 0 Z','#C9702B',g);
  const door=PA('M -70 0 L 0 -250 L 70 0 Z','#5A3A26',g);const glow=PA('M -70 0 L 0 -250 L 70 0 Z',C.flame,g,{opacity:0});
  R(-8,-410,16,40,C.ink,4,g);return {g,door,glow};}
/* latar gunung: langit badai, punggung gunung, pinus, jalur tanah, hujan */
function gunung(p,{rainN=44,tentX=null}={}){const o={};R(-900,-900,3200,2700,'url(#skyStorm)',0,p);
  PA('M -900 1300 L -300 820 L 100 1100 L 520 700 L 980 1080 L 1400 760 L 2300 1300 Z','#6E7F92',p);
  PA('M -900 1420 L -200 1080 L 300 1280 L 760 1000 L 1200 1260 L 2300 1420 Z','#596B7E',p);
  o.cloud=G({},p);[[100,640,260,90],[420,600,300,110],[820,650,280,96],[1150,620,240,90]].forEach(([x,y,rx,ry])=>EL(x,y,rx,ry,'#4A586B',o.cloud,{opacity:.9}));
  [[-120,1440,1.1],[60,1400,.9],[1020,1420,1.1],[1180,1460,.9]].forEach(([x,y,s])=>pine(p,x,y,s,'#40655A'));
  R(-900,GROUND-140,3200,140,'#5E7D4E',0,p);R(-900,GROUND,3200,1000,'#7A6A55',0,p);R(-900,GROUND,3200,14,'#665844',0,p);
  for(let i=0;i<16;i++)EL(-700+i*180,GROUND+70+(i%3)*40,36,14,'#8E7E66',p);
  if(tentX!=null)o.tent=tent(p,tentX,1);
  o.rain=rainBox(p,-300,1400,300,GROUND+40,rainN,'#D8E6F2');
  o.wind=[0,1,2].map(i=>LN(`M ${-100} ${1000+i*170} c 140 -40 260 40 400 0 c 80 -24 120 -60 90 -90`,'#EEF3F8',7,G({opacity:0},p),{opacity:.85}).parentNode);
  return o;}
const windOn=(sc,at,dur)=>sc.wind.forEach((w,i)=>tl.fromTo(w,{x:-200,opacity:0},{keyframes:{opacity:[0,1,1,0]},x:900,duration:1.8,repeat:Math.ceil(dur/2.4),repeatDelay:.6,ease:'none',immediateRender:false},at+i*.5));
function tentIn(p){R(-900,-900,3200,2700,'url(#tentIn)',0,p);PA('M 540 300 L -400 1660 L -900 1660 L -900 300 Z','#D98C45',p,{opacity:.6});PA('M 540 300 L 1500 1660 L 2000 1660 L 2000 300 Z','#D98C45',p,{opacity:.6});
  LN('M 540 300 L -400 1660 M 540 300 L 1500 1660',sh('#D98C45',.8),8,p);R(-900,GROUND,3200,1000,'#7C6650',0,p);R(-900,GROUND,3200,12,'#665340',0,p);
  const lamp=ceilLamp(p,540,820);return {lamp};}
function ransel(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);R(-70,-150,140,150,'#3A6EA5',26,g);R(-50,-70,100,58,'#2E5A88',14,g);R(-56,-160,112,30,'#2E5A88',14,g);return g;}
function shirtIcon(g,x,y,s=1,col=DRY){PA(`M ${x-30*s} ${y-50*s} L ${x-70*s} ${y-30*s} L ${x-56*s} ${y} L ${x-36*s} ${y-8*s} L ${x-36*s} ${y+50*s} L ${x+36*s} ${y+50*s} L ${x+36*s} ${y-8*s} L ${x+56*s} ${y} L ${x+70*s} ${y-30*s} L ${x+30*s} ${y-50*s} C ${x+20*s} ${y-36*s} ${x-20*s} ${y-36*s} ${x-30*s} ${y-50*s} Z`,col,g,{stroke:C.ink,'stroke-width':4*s,'stroke-linejoin':'round'});}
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
function sbag(p,x0,x1,yTop,col=BAGC){const g=G({},p);R(x0,yTop,x1-x0,GROUND-yTop+4,col,(GROUND-yTop)/2,g);R(x0+30,yTop+14,x1-x0-60,16,sh(col,1.25),8,g,{opacity:.7});
  LN(`M ${x0+40} ${(yTop+GROUND)/2+20} L ${x1-40} ${(yTop+GROUND)/2+20}`,sh(col,.75),6,g,{'stroke-dasharray':'10 12'});return g;}
/* topi kupluk di kepala yang berbaring (kepala di kiri) */
function beanie(p,hx,hy,s=1.1){const g=G({opacity:0},p);PA(`M ${hx-30*s} ${hy-84*s} A ${64*s} ${88*s} 0 0 0 ${hx-30*s} ${hy+84*s} Z`,C.coral,g);R(hx-40*s,hy-86*s,22*s,172*s,'#B8553B',10*s,g);CI(hx-100*s,hy,18*s,C.cream,g);return g;}
const MAT=(p,x0,x1)=>{const g=G({},p);R(x0,GROUND-34,x1-x0,38,'#3F9A6B',14,g);R(x0+10,GROUND-30,x1-x0-20,8,'#64BE8E',4,g);return g;};

/* ============ PANGGUNG 1 — mendaki, hujan angin; teman menggigil, pelo, linglung; terus jalan? jangan dulu ============ */
const P1=scene('jalur');{const p=P1.g;Object.assign(P1,gunung(p));
  P1.b=character(p,280,GROUND,1.25,{who:'bapak'});
  P1.t=character(p,720,GROUND,1.25,TEMAN);
  P1.shv=[[600,1260,1],[840,1260,-1]].map(([x,y,d])=>{const g=G({opacity:0},p);[0,1].forEach(i=>LN(`M ${x-d*i*22} ${y-40} C ${x-d*(16+i*22)} ${y-14} ${x-d*(16+i*22)} ${y+14} ${x-d*i*22} ${y+40}`,C.white,6,g));return g;});
  P1.pelo=bubble(p,500,960,72,C.white);LN('M 452 960 c 12 -24 24 24 36 0 c 12 -24 24 24 36 0 c 12 -24 24 24 36 0',C.ink,7,P1.pelo.inn);
  P1.q=swirlQ(p,720,930);
  P1.stop=G({opacity:0},G({transform:'translate(500,1160)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ PANGGUNG 2 — tanda hipotermia; bawa ke tempat terlindung: tenda ============ */
const P2=scene('ke-tenda');{const p=P2.g;Object.assign(P2,gunung(p,{tentX:900}));
  P2.b=character(p,220,GROUND,1.2,{who:'bapak-p2'});P2.t=character(p,440,GROUND,1.2,{...TEMAN,who:'teman-p2'});
  P2.th=thermo(p,700,1030,1.1);P2.dn=[chev(p,790,980,false,'#9FD3E8'),chev(p,790,1030,false,'#9FD3E8')];
  P2.ok=okSign(p,900,1160,58);}

/* ============ PANGGUNG 3 — ganti baju basah dengan baju kering ============ */
const P3=scene('ganti');{const p=P3.g;Object.assign(P3,tentIn(p));
  P3.b=character(p,270,GROUND,1.25,{who:'bapak-p3'});P3.sh=G({opacity:0},P3.b.Rhand.el);shirtIcon(P3.sh,30,30,.8);
  P3.tw=character(p,700,GROUND,1.25,{...TEMAN,who:'teman-p3'});P3.twG=P3.tw.place;
  P3.td=character(p,700,GROUND,1.25,{...TEMAN2,who:'teman-p3k'});P3.td.place.setAttribute('opacity',0);P3.td.sd.setAttribute('opacity',0);
  P3.drops=[0,1,2,3].map(i=>CI(620+i*50,1380,8,'#9FD3E8',p,{opacity:0}));
  P3.sp=[[600,1150,.7],[820,1220,.55]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});}
/* ---- 3b: alas tebal; jangan kena tanah dingin ---- */
const P3b=scene('alas');{const p=P3b.g;Object.assign(P3b,tentIn(p));
  P3b.cold=[300,460,620,780].map((x,i)=>chev(p,x,GROUND+70,true,'#BFE3F2'));
  P3b.b=character(p,640,GROUND,1.15,{who:'bapak-p3b'});kneel(P3b.b);
  P3b.matG=G({},p);MAT(P3b.matG,300,960);P3b.matG.setAttribute('transform','translate(-700,0)');
  P3b.t=character(p,880,GROUND,1.1,{...TEMAN2,who:'teman-p3b'});
  P3b.no=noSign(p,560,1300,110);P3b.ok=okSign(p,560,1260,60);}

/* ============ PANGGUNG 4 — bungkus sleeping bag, tutup kepala & leher; kompres dada & leher; peluk ============ */
const P4=scene('bungkus');{const p=P4.g;Object.assign(P4,tentIn(p));MAT(p,260,960);
  P4.b=character(p,700,GROUND,1.2,{who:'bapak-p4'});kneel(P4.b);
  P4.t=character(p,900,GROUND,1.1,{...TEMAN2,who:'teman-p4'});lie(P4.t,30);
  P4.bag=G({opacity:0},p);sbag(P4.bag,455,940,1470);
  P4.hat=beanie(p,390,1597);P4.scarf=G({opacity:0},p);R(452,1500,34,150,'#F4BC52',14,P4.scarf);
  P4.pads=[[490,1490],[600,1484]].map(([x,y])=>{const g=G({opacity:0},p);CI(x,y+40,90,'url(#warmG)',g);R(x-34,y-14,68,40,'#F28C38',12,g,{stroke:C.white,'stroke-width':4});return g;});
  P4.heart=heartIcon(p,660,1120,1.2);P4.warm=[0,1].map(i=>CI(640,1500,80,'none',p,{stroke:C.flame,'stroke-width':6,opacity:0}));}

/* ============ PANGGUNG 5 — sadar penuh & bisa menelan: minuman hangat manis; jangan gosok, jangan alkohol ============ */
const P5=scene('minum');{const p=P5.g;Object.assign(P5,tentIn(p));
  P5.b=character(p,300,GROUND,1.2,{who:'bapak-p5'});
  P5.t=character(p,720,GROUND,1.15,{...TEMAN2,who:'teman-p5'});sit(P5.t);P5.bag=sbag(p,560,900,1470);
  P5.hat=G({},P5.t.head.el);PA('M -80 -112 C -84 -196 84 -196 80 -112 Z',C.coral,P5.hat);R(-86,-124,172,24,'#B8553B',10,P5.hat);CI(0,-196,18,C.cream,P5.hat);
  P5.cup=G({opacity:0},P5.b.Rhand.el);mug(G({transform:'translate(0,20)'},P5.cup),1);
  P5.steam=[0,1].map(i=>LN(`M ${-10+i*20} 0 c 14 -20 -14 -40 0 -60`,C.white,5,G({opacity:0},P5.cup)).parentNode);
  P5.sp=[[560,1150,.6],[610,1215,.45]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});
  P5.rubG=G({opacity:0},p);{const g=G({transform:'translate(330,1010)'},P5.rubG);CI(0,0,96,C.white,g,{opacity:.95});P5.rh1=J(G({},g),-20,-6);PALM(G({transform:'rotate(80) scale(.7)'},P5.rh1.el),C.skin2);P5.rh2=J(G({},g),20,10);PALM(G({transform:'rotate(-100) scale(.7)'},P5.rh2.el),C.skin);}
  P5.no1=noSign(p,330,1010,96);
  P5.alkG=G({opacity:0},p);{const g=G({transform:'translate(650,1010)'},P5.alkG);CI(0,0,96,C.white,g,{opacity:.95});R(-22,-30,44,90,'#3E6B3A',10,g);R(-10,-62,20,36,'#3E6B3A',4,g);R(-22,0,44,30,C.cream,2,g);
    PA('M 34 -10 L 74 -10 L 66 30 L 42 30 Z','#F2E7C9',g,{stroke:C.ink,'stroke-width':4});R(46,4,16,24,'#C98A3A',2,g);}
  P5.no2=noSign(p,650,1010,96);}

/* ============ PANGGUNG 6 — ajak bicara; telepon 115 Basarnas; tidak sadar & tidak bernapas: pijat jantung ============ */
const P6=scene('telepon');{const p=P6.g;Object.assign(P6,tentIn(p));MAT(p,260,960);
  P6.b=character(p,700,GROUND,1.2,{who:'bapak-tel'});kneel(P6.b);P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.t=character(p,900,GROUND,1.1,{...TEMAN2,who:'teman-p6'});lie(P6.t,30);sbag(p,455,940,1470);beanie(p,390,1597).setAttribute('opacity',1);
  P6.talk=rings(p,590,1300,3,C.white,-1);
  P6.bub=bubble(p,420,1000,150,'#16243A');{const g=P6.bub.inn;R(330,890,180,230,'#22303C',20,g);R(345,910,150,190,'#2E8B57',10,g);
    TX(420,1010,'115',64,C.white,g,{'font-family':DIGI});TX(420,1062,'BASARNAS',22,C.cream,g,{'font-family':DIGI});CI(420,950,16,C.white,g);
    P6.bRings=[0,1].map(i=>CI(420,1000,80,'none',g,{stroke:'#5FE07A','stroke-width':5,opacity:0}));}}
const P6b=scene('pijat');{const p=P6b.g;Object.assign(P6b,tentIn(p));MAT(p,260,960);
  P6b.b=character(p,580,GROUND,1.2,{who:'bapak-cpr'});kneel(P6b.b);
  P6b.t=character(p,900,GROUND,1.1,{...TEMAN2,who:'teman-p6b'});lie(P6b.t,30);faint(P6b.t);
  P6b.heart=heartIcon(p,780,1220,1.3);}

/* ============ PANGGUNG 7 — layar ponsel: di bawah 35°C; empat urutan; lalu jalur (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#D9E2EA',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#E8EEF3',p,{opacity:.8}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'HIPOTERMIA',28,C.gold,scr,{'font-family':DIGI});
  P7.intro=G({},scr);
  P7.th=thermo(P7.intro,430,860,1.25);
  P7.num=G({opacity:0},P7.intro);TX(630,850,'< 35',62,'#9FD3E8',P7.num,{'font-family':DIGI});TX(630,920,'°C',44,'#9FD3E8',P7.num,{'font-family':DIGI});
  P7.flakes=[[600,1010],[680,1050]].map(([x,y])=>{const g=G({opacity:0},P7.intro);[0,60,120].forEach(a=>LN(`M ${x-22} ${y} L ${x+22} ${y}`,C.white,5,g,{transform:`rotate(${a} ${x} ${y})`}));return g;});
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.mint,C.gold,'#9FD3E8',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;PA(`M ${x-70} ${y+56} L ${x} ${y-60} L ${x+70} ${y+56} Z`,'#E58A3A',c.g);PA(`M ${x-24} ${y+56} L ${x} ${y-10} L ${x+24} ${y+56} Z`,'#5A3A26',c.g);
    [[-60,-50],[60,-30]].forEach(([dx,dy])=>LN(`M ${x+dx-14} ${y+dy-14} l 10 30`,'#7FB8D6',5,c.g));}
  {const c=P7.cards[1],x=c.cx,y=c.cy;shirtIcon(c.g,x,y+6,.95);SPARK(G({transform:`translate(${x+56},${y-50})`},c.g),.4);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-66,y-24,150,64,BAGC,32,c.g);CI(x-62,y+8,30,C.skin2,c.g);PA(`M ${x-80} ${y-14} A 30 34 0 0 0 ${x-80} ${y+30} Z`,C.coral,c.g);CI(x+40,y-40,26,'url(#warmG)',c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-30,y-62,60,112,'#22303C',12,c.g);R(x-24,y-52,48,84,'#2E8B57',6,c.g);TX(x,y-2,'115',24,C.white,c.g,{'font-family':DIGI});
    [0,1].forEach(i=>LN(`M ${x+42+i*16} ${y-30-i*8} C ${x+56+i*18} ${y-10} ${x+56+i*18} ${y+10} ${x+42+i*16} ${y+30+i*8}`,C.coral,5,c.g));}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('jalur-akhir');{const p=P7k.g;Object.assign(P7k,gunung(p));P7k.b=character(p,280,GROUND,1.25,{who:'bapak'});P7k.t=character(p,720,GROUND,1.25,TEMAN);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,11.00,18.15,25.15,33.46,41.87,52.45,63.27];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,540,1250,1.2);rainOn(P1.rain,0,T[1]+.5);windOn(P1,0,T[1]);
idle(P1.b,0);face(P1.b,'datar',0);idle(P1.t,0);face(P1.t,'datar',0);
// "turun hujan dan angin kencang"
tl.to(P1.cloud,{x:60,duration:3,ease:'sine.inOut'},A(0,1.3));face(P1.b,'cemas',A(0,1.6));
// "Temanmu menggigil hebat"
cam(P1,A(0,3.3),640,1240,1.35,.7,'power2.inOut');face(P1.t,'cemas',A(0,3.4));shiver(P1.t,A(0,3.5),6.2,5);
P1.shv.forEach((g,i)=>tl.fromTo(g,{opacity:0},{keyframes:{opacity:[0,1,1,0]},duration:1.2,repeat:1,ease:'none',immediateRender:false},A(0,3.6)+i*.2));
// "bicaranya pelo"
pop(P1.pelo.w,A(0,5.0),.35,'100% 100%');hide(P1.pelo.w,A(0,6.0),.25);
// "dan mulai linglung"
pop(P1.q.g,A(0,6.15),.35);spin(P1.q.s,A(0,6.15),1.4);tl.to(P1.t.eyes,{sx:.6,sy:.6,duration:.2,onUpdate:P1.t.eyes.apply},A(0,6.2));
// "Biarkan dia terus jalan?"
hide(P1.q.g,A(0,7.5),.3);cam(P1,A(0,7.5),560,1260,1.15,.6,'power2.inOut');walk(P1.t,A(0,7.7),1.2,120);
// "Jangan dulu."
pop(P1.stop,A(0,9.43),.36);face(P1.b,'kaget',A(0,9.45));rot(P1.b.Larm,A(0,9.4),150,.3);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,520,1250,1.2);rainOn(P2.rain,T[1]-.3,T[2]-T[1]+.6);windOn(P2,T[1],T[2]-T[1]);
idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);face(P2.t,'cemas',T[1]);shiver(P2.t,T[1],2.2,4);
// "Itu tanda hipotermia"
pop(P2.th.g,A(1,.2),.35);mercDown(P2.th,A(1,.5),40,1.1);P2.dn.forEach((c,i)=>tl.fromTo(c,{opacity:0,y:-10},{opacity:1,y:20,duration:.6,repeat:1,ease:'sine.out',immediateRender:false},A(1,.6)+i*.2));
// "Segera bawa dia ke tempat yang terlindung"
hide([P2.th.g,...P2.dn],A(1,2.0),.25);rot(P2.b.Rarm,A(1,2.1),-60,.35);
walk(P2.b,A(1,2.3),2.6,240/1.2);walk(P2.t,A(1,2.3),2.6,250/1.2);cam(P2,A(1,2.3),700,1300,1.15,2.6,'sine.inOut');
// "misalnya ke tenda"
tl.to(P2.tent.glow,{attr:{opacity:.85},duration:.4},A(1,5.4));pop(P2.ok,A(1,5.6),.32);face(P2.b,'senang',A(1,5.6));

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,500,1280,1.15);idle(P3.b,T[2]);face(P3.b,'datar',T[2]);idle(P3.tw,T[2]);face(P3.tw,'cemas',T[2]);shiver(P3.tw,T[2],1.6,4);
P3.drops.forEach((d,i)=>tl.fromTo(d,{attr:{cy:1360},opacity:1},{attr:{cy:1640},opacity:0,duration:.6,repeat:2,ease:'power1.in',immediateRender:false},T[2]+.1+i*.15));
// "Ganti pakaiannya yang basah dengan baju kering"
rot(P3.b.Rarm,A(2,.8),-70,.35);pop(P3.sh,A(2,.9),.3);
hide(P3.twG,A(2,1.7),.35);tl.set(P3.tw.sd,{opacity:0},A(2,1.9));tl.to([P3.td.place,P3.td.sd],{attr:{opacity:1},duration:.35},A(2,1.7));hide(P3.sh,A(2,1.75),.2);rot(P3.b.Rarm,A(2,1.9),0,.3);
idle(P3.td,A(2,1.7));face(P3.td,'senang',A(2,2.1));P3.sp.forEach((s,i)=>pop(s,A(2,2.0)+i*.15,.3));face(P3.b,'senang',A(2,2.1));
// "Beri alas tebal" (3b)
slide(A(2,2.85),P3,P3b,'x',96);setCam(P3b,600,1380,1.15);idle(P3b.b,A(2,3.0));face(P3b.b,'datar',A(2,3.0));
tl.fromTo(P3b.matG,{x:-700},{x:0,duration:.5,ease:'back.out(1.3)',immediateRender:false},A(2,3.2));
lieDown(P3b.t,A(2,3.75),30,.8);
// "supaya tubuhnya tidak kena tanah yang dingin"
P3b.cold.forEach((c,i)=>tl.fromTo(c,{opacity:0,y:30},{keyframes:{opacity:[0,1,1,0]},y:-10,duration:.9,repeat:1,ease:'none',immediateRender:false},A(2,4.6)+i*.1));
pop(P3b.ok,A(2,5.6),.32);face(P3b.b,'senang',A(2,5.6));

/* ---- P4 ---- */
cut(T[3],P3b,P4);setCam(P4,560,1440,1.3);idle(P4.b,T[3]);face(P4.b,'datar',T[3]);face(P4.t,'cemas',T[3]);breath(P4.t,T[3],5,.8);
// "Bungkus dengan sleeping bag atau selimut"
tl.set(P4.bag,{opacity:1},A(3,.3));tl.fromTo(P4.bag,{scaleX:0,svgOrigin:'940 1560'},{scaleX:1,svgOrigin:'940 1560',duration:.7,ease:'power2.out',immediateRender:false},A(3,.3));
// "tutup kepala dan lehernya"
pop(P4.hat,A(3,2.5),.32);pop(P4.scarf,A(3,3.1),.3);
// "Hangatkan dada dan leher dengan kompres hangat"
cam(P4,A(3,4.3),540,1480,1.5,.6,'power2.inOut');P4.pads.forEach((g,i)=>pop(g,A(3,4.6)+i*.35,.32));face(P4.t,'datar',A(3,5.6));
// "atau peluk dia"
cam(P4,A(3,6.8),560,1400,1.25,.5,'power2.inOut');rot(P4.b.Rarm,A(3,6.9),-50,.35);rot(P4.b.Larm,A(3,6.9),30,.35);pop(P4.heart,A(3,7.0),.32);
P4.warm.forEach((r,i)=>tl.fromTo(r,{attr:{r:60},opacity:.9},{attr:{r:200},opacity:0,duration:.9,ease:'sine.out',immediateRender:false},A(3,7.0)+i*.35));face(P4.t,'senang',A(3,7.3));

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,520,1320,1.1);idle(P5.b,T[4]);face(P5.b,'datar',T[4]);face(P5.t,'datar',T[4]);sway(P5.t.head,T[4],-3,1.8);
// "Kalau dia sadar penuh dan bisa menelan"
blink(P5.t,A(4,.5));face(P5.t,'senang',A(4,1.0));
// "beri minuman hangat yang manis"
rot(P5.b.Rarm,A(4,2.4),-62,.4);rot(P5.b.Rfore,A(4,2.4),-20,.4);pop(P5.cup,A(4,2.5),.3);P5.steam.forEach((s,i)=>drift(s,A(4,2.7)+i*.4,{y:-50,dur:1.4,peak:.9}));
P5.sp.forEach((s,i)=>pop(s,A(4,3.2)+i*.15,.3));
// "Jangan gosok tangan dan kakinya"
pop(P5.rubG,A(4,4.5),.32);tl.to(P5.rh1,{x:10,duration:.15,yoyo:true,repeat:5,ease:'sine.inOut',onUpdate:P5.rh1.apply},A(4,4.8));tl.to(P5.rh2,{x:-10,duration:.15,yoyo:true,repeat:5,ease:'sine.inOut',onUpdate:P5.rh2.apply},A(4,4.8));
pop(P5.no1,A(4,5.5),.3);
// "dan jangan beri alkohol"
pop(P5.alkG,A(4,6.6),.32);pop(P5.no2,A(4,7.3),.3);

/* ---- P6 ---- */
cut(T[5],P5,P6);setCam(P6,560,1400,1.25);idle(P6.b,T[5]);face(P6.b,'senang',T[5]);face(P6.t,'datar',T[5]);breath(P6.t,T[5],4,.8);
// "Ajak dia terus bicara"
flashSeq(P6.talk,A(5,.2),.5,1);blink(P6.t,A(5,.9));
// "segera minta pertolongan, telepon 115, Basarnas"
rot(P6.b.Rarm,A(5,1.8),-160,.35);rot(P6.b.Rfore,A(5,1.8),-50,.35);show(P6.ph,A(5,1.9),.15);face(P6.b,'cemas',A(5,1.9));cam(P6,A(5,1.8),540,1330,1.15,.5,'power2.inOut');
pop(P6.bub.w,A(5,2.1),.4,'0% 100%');P6.bRings.forEach((r,i)=>tl.fromTo(r,{attr:{r:80},opacity:.9},{attr:{r:150},opacity:0,duration:.9,repeat:2,ease:'sine.out',immediateRender:false},A(5,3.5)+i*.45));
// "Kalau dia tidak sadar dan tidak bernapas, mulai pijat jantung"
slide(A(5,6.1),P6,P6b,'x',96);setCam(P6b,560,1400,1.25);face(P6b.b,'cemas',A(5,6.2));
rot(P6b.b.Larm,A(5,8.4),-16,.3);rot(P6b.b.Rarm,A(5,8.4),16,.3);
tl.to(P6b.b.root,{y:66,duration:.27,yoyo:true,repeat:5,ease:'sine.inOut',onUpdate:P6b.b.root.apply},A(5,8.8));
tl.to(P6b.t.torso,{sx:.93,duration:.27,yoyo:true,repeat:5,ease:'sine.inOut',onUpdate:P6b.t.torso.apply},A(5,8.8));
pop(P6b.heart,A(5,8.8),.3);tl.to(P6b.heart,{scale:1.15,svgOrigin:'0 0',duration:.27,yoyo:true,repeat:3},A(5,9.15));

/* ---- P7 ---- */
cut(T[6],P6b,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
// "Hipotermia terjadi saat suhu tubuh turun di bawah 35 derajat"
pop(P7.th.g,A(6,.4),.35);mercDown(P7.th,A(6,1.2),45,1.4);pop(P7.num,A(6,2.6),.38);P7.flakes.forEach((f,i)=>pop(f,A(6,3.2)+i*.2,.3));
// "Ingat urutannya"
hide(P7.intro,A(6,4.3),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'HIPOTERMIA';}},A(6,4.5));}
P7.slots.forEach((g,i)=>pop(g,A(6,4.6)+i*.09,.3));
[5.73,6.63,7.56,8.54].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke jalur (sama dengan awal P1)
slide(A(6,9.75),P7,P7k,'x',96);setCam(P7k,540,1250,1.2);idle(P7k.b,A(6,9.75));face(P7k.b,'datar',A(6,9.75));idle(P7k.t,A(6,9.75));face(P7k.t,'datar',A(6,9.75));rainOn(P7k.rain,A(6,9.75),3);windOn(P7k,A(6,9.75),2);
tl.to({},{duration:.01},DUR-.01);
