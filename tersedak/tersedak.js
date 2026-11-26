/* ---------- perkakas episode: tersedak ---------- */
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

/* ================= EPISODE: TERSEDAK ================= */
const BAKSO='#B08560',SHIRT2=C.coral;
function bowl(p,x,y,s=1){const g=G({transform:`translate(${x},${y}) scale(${s})`},p);PA('M -70 -30 C -66 30 66 30 70 -30 Z',C.white,g,{stroke:'#C9B68E','stroke-width':4});EL(0,-30,70,14,'#E8C98A',g);
  [[-26,-34],[8,-40],[34,-32]].forEach(([a,b])=>CI(a,b,17,BAKSO,g,{stroke:'#8E6442','stroke-width':3}));LN('M -44 -4 C -20 8 20 8 44 -4',C.coral,5,g);return g;}
function steamAt(p,x,y){return [0,1].map(i=>{const g=G({opacity:0},p);LN(`M ${x+i*26} ${y} c -14 -26 14 -46 0 -72`,C.steam,7,g);return g;});}
function pips(p,x,y){return [0,1,2,3,4].map(i=>CI(x+i*44,y,15,'#FFF8EA',p,{stroke:C.ink,'stroke-width':5,opacity:0}));}
const pipOn=(a,i,at)=>{tl.to(a[i],{attr:{fill:C.gold},duration:.08},at);tl.fromTo(a[i],{scale:1},{scale:1.35,transformOrigin:'50% 50%',duration:.12,yoyo:true,repeat:1,immediateRender:false},at);};
const pipsShow=(a,at)=>a.forEach((c,i)=>tl.to(c,{attr:{opacity:1},duration:.15},at+i*.04));
const pipsHide=(a,at)=>a.forEach(c=>tl.to(c,{attr:{opacity:0},duration:.2},at));

/* warung bakso; front=true → meja di depan tokoh (digambar terpisah lewat tableFront) */
function warung(p,{front=true}={}){const o={};room(p,'#F3E4C4',1660,'#B98A64');R(-900,-900,2900,150,'#E4D0A8',0,p);
  for(let r=0;r<3;r++)for(let c=0;c<30;c++)R(-300+c*60,1480+r*60,58,58,(r+c)%2?'#FFF8EA':'#EADFC8',3,p);
  R(150,560,380,150,C.coral,14,p);R(162,572,356,126,'none',10,p,{stroke:C.cream,'stroke-width':5});TX(340,668,'BAKSO',92,C.cream,p,{'font-weight':900});
  o.lamp=ceilLamp(p,640,430);
  // gerobak di kanan
  R(900,1100,330,560,'#3A7C8A',10,p);R(900,1100,330,40,'#2B5F6B',10,p);R(920,860,290,240,'#BFE3EE',6,p,{opacity:.7});R(920,860,290,240,'none',6,p,{stroke:'#2B5F6B','stroke-width':10});
  R(890,820,350,44,C.coral,10,p);[0,1,2,3].forEach(i=>CI(960+i*50,1060,20,BAKSO,p,{stroke:'#8E6442','stroke-width':3}));
  R(950,960,120,90,C.metal,10,p);o.steam=steamAt(p,990,950);
  // kalender + botol saus di rak
  R(590,640,150,190,C.wood,8,p);R(602,652,126,166,'#FFF8EA',4,p);R(602,652,126,40,C.teal,4,p);TX(665,770,'26',64,C.ink,p,{'font-family':DIGI});
  if(!front){R(-60,1380,330,26,C.wood,8,p);R(-40,1406,22,254,C.wood2,4,p);R(228,1406,22,254,C.wood2,4,p);bowl(p,100,1380,.9);}
  return o;}
function tableFront(p){const g=G({},p);R(180,1396,700,36,C.wood,10,g);R(200,1432,660,20,sh(C.wood,.8),0,g);R(214,1452,28,208,C.wood2,4,g);R(818,1452,28,208,C.wood2,4,g);
  bowl(g,360,1396);bowl(g,700,1396);R(500,1340,26,56,C.coral,8,g);R(540,1346,26,50,'#3A2A22',8,g);return g;}
const toNeck=(ch,at,d=.25)=>{rot(ch.Larm,at,-60,d);rot(ch.Lfore,at,-133,d);rot(ch.Rarm,at,60,d);rot(ch.Rfore,at,133,d);};
const neckPose=ch=>pose(ch,{Larm:-60,Lfore:-133,Rarm:60,Rfore:133});
const lean=(ch,at,a=40,d=.4)=>{rot(ch.torso,at,a,d);rot(ch.head,at,-a*.6,d);};
const friend=(p,x,who)=>character(p,x,1660,1.4,{who,shirt:SHIRT2,pants:'#5D6B78',hair:'#3A2A22',skin:C.skin2});
function cough(p,x,y){return [0,1,2].map(i=>LN(`M ${x+i*26} ${y-22-i*8} C ${x+16+i*26} ${y-10} ${x+16+i*26} ${y+10} ${x+i*26} ${y+22+i*8}`,C.cream,8,G({opacity:0},p),{stroke:'#8E9A9C'}).parentNode);}
const coughAt=(a,at)=>a.forEach((g,i)=>tl.fromTo(g,{opacity:0,x:0},{keyframes:{opacity:[0,1,0]},x:40,duration:.4,ease:'none',immediateRender:false},at+i*.05));
/* diagram: punggung (sasaran di antara tulang belikat) */
function backDiagram(q,cx,cy){R(cx-70,cy-70,140,170,SHIRT2,40,q);CI(cx,cy-100,44,C.skin2,q);PA(`M ${cx-46} ${cy-112} C ${cx-46} ${cy-160} ${cx+46} ${cy-160} ${cx+46} ${cy-112} Z`,'#3A2A22',q);
  [-1,1].forEach(s=>PA(`M ${cx+s*14} ${cy-44} L ${cx+s*52} ${cy-54} L ${cx+s*44} ${cy+14} Z`,'none',q,{stroke:sh(SHIRT2,.7),'stroke-width':5,'stroke-linejoin':'round'}));
  const t=G({},q);CI(cx,cy-18,22,'none',t,{stroke:C.gold,'stroke-width':7});CI(cx,cy-18,7,C.gold,t);return t;}
/* diagram: perut (kepalan sedikit di atas pusar, arah ke dalam-atas) */
function bellyDiagram(q,cx,cy){R(cx-70,cy-90,140,190,SHIRT2,40,q);CI(cx,cy+50,6,sh(SHIRT2,.6),q);const f=G({},q);CI(cx,cy+14,26,C.skin,f,{stroke:sh(C.skin,.8),'stroke-width':4});[-12,0,12].forEach(d=>LN(`M ${cx+d} ${cy+2} l 0 14`,sh(C.skin,.75),4,f));
  const a=G({},q);LN(`M ${cx+86} ${cy+30} C ${cx+60} ${cy+30} ${cx+50} ${cy+6} ${cx+50} ${cy-40} M ${cx+50} ${cy-40} l -16 20 M ${cx+50} ${cy-40} l 16 20`,C.gold,9,a);return {f,a};}

/* ============ P1 — makan bakso, teman tersedak; korek pakai jari? jangan ============ */
const P1=scene('warung');{const p=P1.g;Object.assign(P1,warung(p));
  P1.b=character(p,360,1660,1.4,{who:'bapak'});P1.t=friend(p,700,'teman');P1.tb=tableFront(p);P1.st=steamAt(p,350,1350).concat(steamAt(p,690,1350));
  P1.bub=bubble(p,470,800,140,'#F3E4C4');{const q=P1.bub.inn;EL(430,800,62,74,C.skin2,q);EL(430,812,34,40,'#5A2A1F',q);EL(430,834,22,14,C.coral,q);
    P1.fing=G({},q);R(470,796,130,30,C.skin,15,P1.fing);R(560,780,90,70,C.skin,24,P1.fing);}
  P1.no=noSign(p,470,800,120);
  P1.stop=G({opacity:0},G({transform:'translate(530,1010)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));}

/* ============ P2 — masih bisa batuk: suruh batuk terus ============ */
const P2=scene('batuk');{const p=P2.g;Object.assign(P2,warung(p));
  P2.b=character(p,360,1660,1.4,{who:'bapak-p2'});P2.t=friend(p,700,'teman-p2');neckPose(P2.t);P2.tb=tableFront(p);
  P2.cg=cough(p,800,1150);P2.ok=okSign(p,900,1010,56);
  P2.bub=bubble(p,480,800,140,'#F3E4C4');{const q=P2.bub.inn;[0,1,2].forEach(i=>LN(`M 380 ${760+i*40} L 470 ${760+i*40}`,'#7FC6DD',9,q));P2.ball=CI(500,800,24,BAKSO,q,{stroke:'#8E6442','stroke-width':4});
    P2.arr=LN('M 380 800 L 440 800','#7FC6DD',9,q);}}

/* ============ P3 — tidak bisa bicara/batuk: condongkan, 5 tepukan punggung ============ */
function sideSetup(P,who){const p=P.g;Object.assign(P,warung(p,{front:false}));P.b=character(p,400,1660,1.4,{who:'bapak-'+who});P.t=friend(p,600,'teman-'+who);neckPose(P.t);
  P.sp=G({opacity:0},p);SPARK(G({transform:'translate(668,1196)'},P.sp),1.1);P.pips=pips(p,450,860);}
const strike=(P,at,i)=>{tl.to(P.b.Rarm,{keyframes:{r:[-40,-98,-40]},duration:.28,ease:'power2.inOut',onUpdate:P.b.Rarm.apply},at-.12);
  tl.fromTo(P.sp,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0],scale:[.4,1.2,.7]},duration:.2,ease:'none',immediateRender:false},at);
  tl.to(P.t.root,{keyframes:{x:[0,8,0]},duration:.2,ease:'none',onUpdate:P.t.root.apply},at);if(i!=null)pipOn(P.pips,i,at);};
const P3=scene('punggung');{sideSetup(P3,'p3');const p=P3.g;
  P3.mute=G({opacity:0},p);R(700,900,120,84,C.white,24,P3.mute);PA('M 720 980 L 716 1016 L 752 982 Z',C.white,P3.mute);LN('M 728 942 L 792 942',C.ink,7,P3.mute);LN('M 716 912 L 804 972',C.coral,9,P3.mute);
  P3.bub=bubble(p,800,900,150,'#F3E4C4');P3.tg=backDiagram(P3.bub.inn,800,930);}

/* ============ P4 — peluk dari belakang, kepalan di atas pusar, hentak ke dalam-atas 5x ============ */
const P4=scene('heimlich');{const p=P4.g;Object.assign(P4,warung(p,{front:false}));
  P4.b=character(p,490,1660,1.4,{who:'bapak-p4'});pose(P4.b,{Rarm:-35,Larm:20});P4.t=friend(p,600,'teman-p4');neckPose(P4.t);
  P4.grip=G({opacity:0},p);R(430,1276,170,46,C.teal,22,P4.grip);R(560,1278,70,42,C.skin,20,P4.grip);CI(628,1300,27,C.skin,P4.grip,{stroke:sh(C.skin,.8),'stroke-width':4});EL(654,1302,20,24,sh(C.skin,.92),P4.grip);
  P4.pips=pips(p,470,860);
  P4.bub=bubble(p,800,960,150,'#F3E4C4');P4.d=bellyDiagram(P4.bub.inn,780,950);}

/* ============ P5 — ulangi bergantian sampai makanan keluar ============ */
const P5=scene('ulangi');{sideSetup(P5,'p5');const p=P5.g;
  P5.cyc=bubble(p,760,900,150,'#F3E4C4');{const q=G({transform:'translate(-40,0)'},P5.cyc.inn);R(700,860,70,84,SHIRT2,20,q);CI(735,878,9,C.gold,q);R(832,860,70,84,SHIRT2,20,q);CI(867,906,12,C.skin,q);
    P5.rot=G({},q);LN('M 760 836 C 790 806 820 806 846 832 M 846 832 l -22 -2 M 846 832 l 0 -22',C.teal,8,P5.rot);LN('M 846 968 C 816 998 786 998 760 972 M 760 972 l 22 2 M 760 972 l 0 22',C.teal,8,P5.rot);}
  P5.ball=CI(790,1240,22,BAKSO,p,{stroke:'#8E6442','stroke-width':4,opacity:0});P5.ok=okSign(p,820,1010,64);}

/* ============ P6 — tidak sadar: baringkan, telepon 119, pijat jantung ============ */
const P6=scene('rjp');{const p=P6.g;Object.assign(P6,warung(p,{front:false}));
  P6.b=character(p,650,1660,1.4,{who:'bapak-p6'});sit(P6.b);[P6.b.Lshin,P6.b.Rshin].forEach(j=>{j.sy=.3/.35;j.apply();});P6.b.root.y=131;P6.b.root.apply();P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.lay=G({transform:'translate(400,1612) rotate(90)'},p);P6.t=friend(P6.lay,0,0,'teman-p6');P6.t.place.setAttribute('transform','translate(0,0) scale(1.15)');P6.t.sd.setAttribute('opacity',0);
  P6.t.eyes.sy=.08;P6.t.eyes.apply();EL(720,1700,360,22,C.deep,p,{opacity:.14});
  P6.bub=bubble(p,800,720,150,'#16243A');{const q=G({transform:'translate(470,-100)'},P6.bub.inn);TX(330,756,'AMBULANS',22,C.mint,q,{'font-family':DIGI});P6.numG=G({opacity:0},q);TX(330,852,'119',88,C.white,P6.numG,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(330,910,20,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(330,910,22,'#3F9A6B',q);}
  P6.rjp=bubble(p,800,740,150,'#F3E4C4');{const q=G({transform:'translate(450,-120)'},P6.rjp.inn);R(250,850,200,150,SHIRT2,40,q);P6.heart=G({},q);PA('M 350 950 C 300 910 310 870 350 892 C 390 870 400 910 350 950 Z','#C8401F',P6.heart);
    P6.hands=G({},q);EL(350,800,46,26,C.skin,P6.hands,{stroke:sh(C.skin,.8),'stroke-width':4});EL(350,782,40,22,sh(C.skin,1.06),P6.hands,{stroke:sh(C.skin,.8),'stroke-width':4});R(332,700,36,84,C.teal,12,P6.hands);}
  P6.ok=okSign(p,960,1470,46);}

/* ============ P7 — ponsel: bayi & ibu hamil berbeda; urutan; lalu warung (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'BAYI & IBU HAMIL',26,C.gold,scr,{'font-family':DIGI});
  P7.ill=G({},scr);P7.baby=G({opacity:0},P7.ill);{const g=G({},P7.baby);R(376,790,130,170,'#BFE3EE',60,g);CI(441,770,48,C.skin2,g);CI(426,766,5,C.ink,g);CI(456,766,5,C.ink,g);LN('M 430 786 C 438 794 446 794 452 786',C.ink,4,g);PA('M 420 730 C 436 716 452 720 458 732',C.ink,g);P7.babyIn=g;}
  P7.preg=G({opacity:0},P7.ill);{const g=G({},P7.preg);CI(640,740,40,C.skin2,g);PA('M 600 740 C 596 690 684 690 680 744 C 690 800 668 800 664 760 Z','#3A2A22',g);PA('M 606 800 C 600 860 604 930 612 980 L 676 980 C 700 940 716 900 690 860 C 680 830 672 810 668 800 Z','#E58A9A',g);P7.pregIn=g;}
  P7.neq=G({opacity:0},P7.ill);TX(540,1080,'CARA BERBEDA',36,C.coral,P7.neq,{'font-family':DIGI});LN('M 500 880 L 580 880 M 500 912 L 580 912 M 566 858 L 514 934',C.gold,9,P7.neq);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#F0A58E',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  {const c=P7.cards[0],x=c.cx,y=c.cy;CI(x-36,y,40,C.skin2,c.g);EL(x-16,y+14,10,13,'#5A2A1F',c.g);[0,1,2].forEach(i=>LN(`M ${x+16+i*22} ${y-14-i*6} C ${x+28+i*22} ${y} ${x+28+i*22} ${y+20} ${x+16+i*22} ${y+34+i*6}`,'#8E9A9C',7,c.g));}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x-46,y-50,92,116,SHIRT2,26,c.g);CI(x,y-12,16,'none',c.g,{stroke:C.gold,'stroke-width':6});EL(x+52,y-12,24,18,C.skin,c.g);LN(`M ${x+84} ${y-34} l 14 -10 M ${x+88} ${y-12} l 16 0 M ${x+84} ${y+10} l 14 10`,C.ink,5,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-46,y-50,92,116,SHIRT2,26,c.g);CI(x,y+44,5,sh(SHIRT2,.6),c.g);CI(x,y+12,20,C.skin,c.g,{stroke:sh(C.skin,.8),'stroke-width':4});LN(`M ${x+72} ${y+24} C ${x+56} ${y+24} ${x+52} ${y} ${x+52} ${y-30} M ${x+52} ${y-30} l -12 16 M ${x+52} ${y-30} l 12 16`,C.gold,8,c.g);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;R(x-74,y-62,60,120,'#22303C',12,c.g);R(x-67,y-50,46,86,'#7FB8D6',6,c.g);TX(x+36,y+18,'119',44,C.coral,c.g,{'font-family':DIGI});}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('warung-akhir');{const p=P7k.g;Object.assign(P7k,warung(p));P7k.b=character(p,360,1660,1.4,{who:'bapak'});P7k.t=friend(p,700,'teman');P7k.tb=tableFront(p);P7k.st=steamAt(p,350,1350).concat(steamAt(p,690,1350));}

/* ================= KOREOGRAFI ================= */
const T=[0,8.26,15.07,22.79,30.99,36.98,43.85,55.57];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const steamOn=(a,at)=>a.forEach((s,i)=>drift(s,at+i*.6,{y:-70,dur:2.2,peak:.8}));
const choke=(ch,at,n=3)=>tl.to(ch.torso,{keyframes:{r:Array.from({length:n*2+1},(_,i)=>i%2?5:0)},duration:n*.34,ease:'sine.inOut',onUpdate:ch.torso.apply},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,530,1130,1.25);
[P1.b,P1.t].forEach(c=>{idle(c,0);face(c,'senang',0);});steamOn(P1.st,0);steamOn(P1.steam,.3);
rot(P1.t.Rarm,A(0,.1),70,.3);rot(P1.t.Rfore,A(0,.1),110,.3);rot(P1.b.Larm,A(0,.3),-50,.3);rot(P1.b.Lfore,A(0,.3),-100,.3);
// "teman kamu tiba-tiba tersedak dan memegangi lehernya"
face(P1.t,'kaget',A(0,1.6));shake(P1,A(0,1.65),8);cam(P1,A(0,1.6),640,1120,1.55,.6,'power2.inOut');toNeck(P1.t,A(0,2.4));choke(P1.t,A(0,2.7),4);
face(P1.b,'kaget',A(0,2.0));rot(P1.b.Larm,A(0,2.0),0,.3);rot(P1.b.Lfore,A(0,2.0),0,.3);
// "Mau korek mulutnya pakai jari?"
cam(P1,A(0,4.5),540,1040,1.3,.6,'power2.inOut');pop(P1.bub.w,A(0,4.72),.35,'0% 100%');tl.fromTo(P1.fing,{x:140},{x:0,duration:.6,ease:'power2.out',immediateRender:false},A(0,5.1));
pop(P1.no,A(0,6.3),.3);
// "Jangan."
hide([P1.bub.w,P1.no],A(0,6.85),.15);pop(P1.stop,A(0,6.94),.36);choke(P1.t,A(0,6.9),3);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,560,1110,1.3);[P2.b,P2.t].forEach(c=>idle(c,T[1]));face(P2.b,'cemas',T[1]);face(P2.t,'kaget',T[1]);
// "suruh batuk terus yang kuat"
rot(P2.b.Rarm,A(1,1.5),-120,.3);rot(P2.b.Rfore,A(1,1.5),-40,.3);
[1.75,2.3,2.85,3.9,4.6,5.3].forEach(s=>{tl.to(P2.t.head,{keyframes:{r:[0,16,0]},duration:.3,ease:'power2.out',onUpdate:P2.t.head.apply},A(1,s));tl.to(P2.t.torso,{keyframes:{r:[0,9,0]},duration:.3,ease:'power2.out',onUpdate:P2.t.torso.apply},A(1,s));coughAt(P2.cg,A(1,s)+.05);});
cam(P2,A(1,1.6),660,1110,1.45,.6,'power2.inOut');rot(P2.b.Rarm,A(1,3.3),0,.3);rot(P2.b.Rfore,A(1,3.3),0,.3);
// "Batuk itu cara paling ampuh mengeluarkan makanan"
cam(P2,A(1,3.5),580,1040,1.3,.6,'power2.inOut');pop(P2.bub.w,A(1,3.65),.35,'0% 100%');
tl.fromTo(P2.ball,{attr:{cx:470}},{attr:{cx:640},duration:.9,ease:'power2.in',repeat:1,repeatDelay:.3,immediateRender:false},A(1,4.3));pop(P2.ok,A(1,5.5),.3);

/* ---- P3 ---- */
cut(T[2],P2,P3);setCam(P3,560,1110,1.3);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);face(P3.t,'kaget',T[2]);tl.to(P3.t.eyes,{sx:1.25,sy:1.25,duration:.1,onUpdate:P3.t.eyes.apply},T[2]);
pop(P3.mute,A(2,.4),.3);choke(P3.t,A(2,.5),3);
// "condongkan badannya ke depan"
hide(P3.mute,A(2,2.1),.2);rot(P3.b.Rarm,A(2,2.2),-70,.3);lean(P3.t,A(2,2.4),40,.5);rot(P3.b.Rarm,A(2,3.0),-40,.3);
// "Tepuk punggungnya lima kali"
cam(P3,A(2,3.8),600,1130,1.4,.4,'power2.inOut');pipsShow(P3.pips,A(2,3.9));[4.2,4.56,4.92,5.28,5.64].forEach((s,i)=>strike(P3,A(2,s),i));
// "di antara tulang belikat"
pipsHide(P3.pips,A(2,5.95));cam(P3,A(2,5.9),640,1080,1.3,.5,'power2.inOut');pop(P3.bub.w,A(2,6.0),.35,'0% 100%');tl.fromTo(P3.tg,{scale:1},{scale:1.5,transformOrigin:'50% 50%',duration:.3,yoyo:true,repeat:3,immediateRender:false},A(2,6.4));

/* ---- P4 ---- */
cut(T[3],P3,P4);setCam(P4,570,1110,1.3);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);face(P4.t,'kaget',T[3]);choke(P4.t,A(3,.2),3);
// "Peluk dari belakang"
tl.fromTo(P4.grip,{opacity:0,x:-120},{opacity:1,x:0,duration:.4,ease:'power2.out',immediateRender:false},A(3,1.7));rot(P4.t.torso,A(3,1.9),10,.3);
// "kepalkan tangan sedikit di atas pusar"
cam(P4,A(3,2.7),660,1150,1.35,.5,'power2.inOut');pop(P4.bub.w,A(3,2.95),.35,'0% 100%');gsap.set(P4.d.a,{opacity:0});
tl.fromTo(P4.d.f,{scale:1},{scale:1.25,transformOrigin:'50% 50%',duration:.3,yoyo:true,repeat:3,immediateRender:false},A(3,3.4));
// "lalu hentakkan ke dalam dan ke atas, lima kali"
tl.to(P4.d.a,{opacity:1,duration:.2},A(3,4.96));tl.to(P4.d.a,{y:-14,duration:.3,yoyo:true,repeat:5,ease:'sine.inOut'},A(3,5.1));
cam(P4,A(3,4.9),600,1130,1.35,.5,'power2.inOut');pipsShow(P4.pips,A(3,5.0));
[5.3,5.75,6.2,6.65,7.2].forEach((s,i)=>{tl.to(P4.grip,{keyframes:{x:[0,-10,0],y:[0,-22,0]},duration:.26,ease:'power2.out'},A(3,s));tl.to(P4.t.root,{keyframes:{y:[0,-12,0]},duration:.26,ease:'power2.out',onUpdate:P4.t.root.apply},A(3,s));pipOn(P4.pips,i,A(3,s));});

/* ---- P5 ---- */
slide(T[4]-.28,P4,P5,'x',96);setCam(P5,600,1120,1.3);idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);face(P5.t,'kaget',T[4]);pose(P5.t,{torso:40,head:-24});
pop(P5.cyc.w,A(4,.2),.35,'0% 100%');tl.to(P5.rot,{rotation:360,svgOrigin:'803 902',duration:1.6,repeat:1,ease:'none'},A(4,.4));
[1.6,2.0,2.4,3.0,3.4].forEach(s=>strike(P5,A(4,s)));
// "sampai makanannya keluar"
hide(P5.cyc.w,A(4,3.9),.2);tl.set(P5.ball,{attr:{opacity:1}},A(4,4.3));tl.to(P5.ball,{keyframes:{attr:[{cx:860,cy:1190},{cx:960,cy:1420},{cx:1000,cy:1640},{cx:1030,cy:1580},{cx:1060,cy:1640}]},duration:1.0,ease:'none'},A(4,4.3));
lean(P5.t,A(4,4.6),0,.5);['Larm','Lfore','Rarm','Rfore'].forEach(k=>rot(P5.t[k],A(4,4.7),0,.4));face(P5.t,'senang',A(4,4.8));tl.to(P5.t.eyes,{sx:1,sy:1,duration:.1,onUpdate:P5.t.eyes.apply},A(4,4.8));face(P5.b,'senang',A(4,4.9));pop(P5.ok,A(4,4.9),.3);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,700,1280,1.12);face(P6.b,'kaget',T[5]);face(P6.t,'datar',T[5]);
// "baringkan"
pop(P6.ok,A(5,1.95),.3);
// "telepon ambulans di 119"
cam(P6,A(5,2.5),640,1120,1.25,.6,'power2.inOut');rot(P6.b.Rarm,A(5,2.7),-168,.35);rot(P6.b.Rfore,A(5,2.7),-48,.35);show(P6.ph,A(5,2.8),.15);
pop(P6.bub.w,A(5,2.9),.35,'0% 100%');pop(P6.numG,A(5,3.6),.3);
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:20},opacity:.9},{attr:{r:60},opacity:0,duration:.8,repeat:1,ease:'sine.out',immediateRender:false},A(5,3.2)+i*.4));
// "dan mulai pijat jantung"
hide(P6.bub.w,A(5,4.75),.2);rot(P6.b.Rarm,A(5,4.75),0,.3);rot(P6.b.Rfore,A(5,4.75),0,.3);hide(P6.ph,A(5,4.75),.1);hide(P6.ok,A(5,4.7),.2);
pop(P6.rjp.w,A(5,4.95),.35,'0% 100%');tl.fromTo(P6.hands,{y:0},{y:26,duration:.27,yoyo:true,repeat:5,ease:'power2.inOut',immediateRender:false},A(5,5.2));
tl.fromTo(P6.heart,{scale:1},{scale:1.2,transformOrigin:'50% 50%',duration:.27,yoyo:true,repeat:5,immediateRender:false},A(5,5.2));
tl.fromTo(P6.b.root,{y:131},{y:149,duration:.27,yoyo:true,repeat:5,ease:'power2.inOut',onUpdate:P6.b.root.apply,immediateRender:false},A(5,5.2));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:7,ease:'sine.inOut'},T[6]);
tl.set(P7.baby,{opacity:1},A(6,.3));pop(P7.babyIn,A(6,.3),.35);tl.set(P7.preg,{opacity:1},A(6,1.0));pop(P7.pregIn,A(6,1.0),.35);pop(P7.neq,A(6,1.75),.35);
tl.to(P7.neq,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:3},A(6,2.7));
hide(P7.ill,A(6,4.25),.25);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'BAYI & IBU HAMIL';}},A(6,4.5));}
P7.slots.forEach((g,i)=>pop(g,A(6,4.6)+i*.09,.3));
[5.74,6.70,7.74,8.57].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
slide(A(6,10.7),P7,P7k,'x',96);setCam(P7k,530,1130,1.25);[P7k.b,P7k.t].forEach(c=>{idle(c,A(6,10.7));face(c,'senang',A(6,10.7));});
tl.to({},{duration:.01},DUR-.01);
