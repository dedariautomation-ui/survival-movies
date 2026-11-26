/* ---------- perkakas episode: angin kencang ---------- */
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

/* ================= EPISODE: ANGIN KENCANG & POHON TUMBANG ================= */
const STORM='#1B2536';
/* jalan kota saat badai: toko kokoh (kiri), pohon besar, baliho, tiang listrik */
function street(p){const o={};R(-1400,-900,4600,2600,'url(#skyRain)',0,p);
  o.clouds=G({},p);[[-700,430,1.3],[-150,380,1.5],[420,440,1.2],[950,370,1.5],[1500,430,1.3],[2050,390,1.4]].forEach(([x,y,s])=>[[0,0,70],[60,-24,56],[120,0,64],[60,22,60]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,'#74839A',o.clouds)));
  [[-1000,1380,240],[-90,1330,200],[190,1420,220],[980,1360,260],[1300,1430,200],[1960,1350,280]].forEach(([x,y,w],i)=>{R(x,y,w,1660-y,'#8FA0B4',0,p);[0,1].forEach(k=>R(x+30+k*90,y+40,50,50,i%2?'#B9C6D6':'#A9B6C6',4,p));});
  R(-1400,1660,4600,64,'#C9C2B4',0,p);R(-1400,1660,4600,10,'#B4AC9C',0,p);R(-1400,1724,4600,1600,'#5D6570',0,p);for(let i=0;i<16;i++)R(-1300+i*260,1900,130,16,'#E8E2D0',4,p);
  // toko kokoh
  R(-640,1120,460,540,'#E4D0A8',0,p);R(-640,1120,44,540,'#C9B68E',0,p);R(-224,1120,44,540,'#C9B68E',0,p);R(-664,1080,508,60,'#B4553A',8,p);TX(-410,1124,'TOKO',40,C.white,p,{'font-weight':800});
  R(-566,1374,152,286,C.wood2,6,p);R(-554,1386,128,274,'#2B3A52',4,p);o.sdoor=G({},p);R(-554,1386,128,274,C.wood,4,o.sdoor);CI(-446,1530,8,C.gold,o.sdoor);
  R(-380,1340,130,150,'#BFE3EE',6,p,{stroke:C.cream,'stroke-width':8});
  // pohon besar (poros di pangkal) + dahan lepas
  o.tree=J(G({},p),780,1664);R(-22,-380,44,380,C.wood2,10,o.tree.el);CI(0,-470,150,'#5C9C6A',o.tree.el);CI(-90,-400,100,'#6FAE78',o.tree.el);CI(90,-390,96,'#4C8458',o.tree.el);
  o.branch=G({},p);LN('M 770 1400 L 640 1330',C.wood2,18,o.branch);CI(610,1310,62,'#6FAE78',o.branch);CI(660,1290,44,'#5C9C6A',o.branch);
  // baliho
  o.bal=J(G({},p),1450,1664);R(-12,-520,24,520,'#5D6B78',4,o.bal.el);R(-150,-770,300,260,'#F3E4C4',8,o.bal.el,{stroke:'#5D6B78','stroke-width':10});R(-130,-750,260,124,C.coral,4,o.bal.el);TX(0,-672,'DISKON',46,C.white,o.bal.el,{'font-weight':800});TX(0,-566,'AKHIR TAHUN',26,C.ink,o.bal.el);
  // tiang listrik + kabel
  o.wire=LN('M 1730 1122 C 1500 1220 1200 1230 900 1150',C.ink,4,p);o.wire2=LN('M 1870 1122 C 2050 1210 2250 1210 2500 1130',C.ink,4,p);
  o.pole=J(G({},p),1800,1664);R(-10,-560,20,560,'#5D6B78',4,o.pole.el);R(-70,-542,140,14,'#5D6B78',4,o.pole.el);[-60,60].forEach(x=>CI(x,-546,7,C.ink,o.pole.el));
  return o;}
function windBox(p,y0=700,y1=1700,n=9){const g=G({opacity:0},p),mv=G({},g);for(let k=0;k<2;k++)for(let i=0;i<n;i++){const x=-2900+k*1700+((i*397)%1700),y=y0+((i*211)%(y1-y0));
    LN(`M ${x} ${y} c 50 -12 100 12 170 0`,'#FFFFFF',5,mv,{opacity:.55});if(i%2)EL(x+260,y+70,13,7,i%4===1?'#6FAE78':'#C9A27A',mv,{transform:`rotate(${i*37} ${x+260} ${y+70})`});}
  return {g,mv};}
const windOn=(w,at,dur,fade=.5)=>{tl.to(w.g,{opacity:1,duration:fade},at);tl.fromTo(w.mv,{x:0},{x:1700,duration:1.15,repeat:Math.ceil(dur/1.15),ease:'none',immediateRender:false},at);};
const stormy=(sc,op=.26)=>{sc.dark=R(-1400,-900,4600,3600,STORM,0,sc.g,{opacity:op});sc.wind=windBox(sc.g);};
const wobble=(j,at,dur,amp)=>{const n=Math.max(2,Math.round(dur/.45)),arr=[];for(let i=0;i<n;i++)arr.push((i%2?-.5:1)*amp*(.7+.3*Math.sin(i*1.9)));arr.push(0);tl.to(j,{keyframes:{r:arr},duration:dur,ease:'sine.inOut',onUpdate:j.apply},at);};
/* bapak naik motor: grup w digeser; karakter duduk */
function rider(p,x){const w=G({},p),a=G({transform:`translate(${x},1660)`},w);LN('M 118 -80 L 92 -262',C.ink,14,a);LN('M 60 -264 L 124 -264',C.ink,12,a);
  const ch=character(w,x-24,1652,1.2,{who:'bapak-motor'});sit(ch);helmet(ch);pose(ch,{Rarm:-52,Rfore:-40,Larm:-40,Lfore:-52});
  const b=G({transform:`translate(${x},1660)`},w);R(-160,-186,270,124,C.coral,34,b);R(-104,-210,170,40,C.ink,18,b);R(96,-150,40,90,'#C8603F',14,b);
  [-124,128].forEach(cx=>{CI(cx,-44,46,C.ink,b);CI(cx,-44,20,C.metal,b);});CI(134,-206,17,C.flame,b);R(-176,-150,30,22,'#C8603F',8,b);return {w,ch};}
function car(p,x,y){const g=G({},p),mv=G({},g),c=G({transform:`translate(${x},${y})`},mv);EL(0,2,250,18,C.deep,c,{opacity:.2});
  PA('M -140 -150 L -96 -246 L 96 -246 L 150 -150 Z','#3F8F9C',c);PA('M -116 -154 L -82 -230 L -8 -230 L -8 -154 Z','#BFE3EE',c);PA('M 8 -154 L 8 -230 L 84 -230 L 124 -154 Z','#BFE3EE',c);
  CI(50,-182,27,C.skin,c);PA('M 24 -190 C 24 -222 76 -222 76 -190 C 60 -200 40 -200 24 -190 Z',C.ink,c);
  R(-236,-156,472,106,C.blue,34,c);R(-236,-90,472,16,'#4A98A6',0,c);[-136,136].forEach(cx=>{CI(cx,-48,48,C.ink,c);CI(cx,-48,20,C.metal,c);});R(-40,-124,30,10,C.metal,4,c);
  const haz=[R(216,-126,18,28,C.gold,5,c),R(-234,-126,18,28,C.gold,5,c)];CI(226,-84,10,C.flame,c);return {g,mv,haz};}

/* ============ PANGGUNG 1 — naik motor, angin kencang; berteduh di bawah pohon? jangan ============ */
const P1=scene('jalan');{const p=P1.g;Object.assign(P1,street(p));
  P1.to=G({opacity:0},p);LN('M 520 1500 C 580 1440 660 1440 720 1500',C.coral,10,P1.to,{'stroke-dasharray':'24 16'});PA('M 738 1520 L 696 1512 L 724 1480 Z',C.coral,P1.to);
  P1.r=rider(p,400);gsap.set(P1.r.w,{x:-300});
  P1.stop=G({opacity:0},G({transform:'translate(560,900)'},p));CI(0,0,86,C.coral,P1.stop);CI(0,0,74,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.9)'},P1.stop));
  stormy(P1,0);}

/* ============ PANGGUNG 2 — dahan patah, pohon tumbang; jauhi baliho & tiang listrik ============ */
const P2=scene('tumbang');{const p=P2.g;Object.assign(P2,street(p));P2.r=rider(p,400);
  P2.dust=[0,1,2].map(i=>{const g=G({opacity:0},p);CI(1080+i*90,1640,44,'#C9C2B4',g,{opacity:.85});CI(1120+i*90,1650,32,'#C9C2B4',g,{opacity:.85});return g;});
  P2.no1=noSign(p,1450,1020,170);P2.no2=noSign(p,1800,1300,150);stormy(P2);}

/* ============ PANGGUNG 3a — cari bangunan kokoh, masuk ============ */
const P3=scene('toko');{const p=P3.g;Object.assign(P3,street(p));
  P3.b=character(p,60,1660,1.4,{who:'bapak-p3'});helmet(P3.b);P3.ok=okSign(p,-316,1250,70);stormy(P3);}

/* ============ PANGGUNG 3b — di dalam: jauhi jendela kaca ============ */
const P3b=scene('dalam');{const p=P3b.g;room(p,'#F3E4C4',1660,'#B98A64');R(-900,-900,2900,150,'#E4D0A8',0,p);
  [0,1,2].forEach(r=>{R(40,1040+r*190,360,16,C.wood,4,p);[0,1,2,3].forEach(c=>R(60+c*84,1040+r*190-90+((r+c)%2)*20,62,90-((r+c)%2)*20,[C.coral,C.teal,C.gold,C.mint][(r+c)%4],8,p));});R(40,950,16,710,C.wood2,4,p);R(384,950,16,710,C.wood2,4,p);
  o3:{const cid='wc'+(MID++),cp=N('clipPath',{id:cid},defsS);R(620,780,380,540,'#fff',0,cp);R(600,760,420,580,C.cream,12,p);R(620,780,380,540,'#A7B4C6',0,p);
    const q=G({'clip-path':`url(#${cid})`},p);P3b.out=J(G({},q),930,1330);R(-14,-330,28,330,'#5A4A3A',6,P3b.out.el);CI(0,-380,120,'#6E8F78',P3b.out.el);CI(-70,-330,80,'#7C9C84',P3b.out.el);
    P3b.lv=G({},q);for(let i=0;i<8;i++){LN(`M ${300+((i*173)%400)} ${820+i*62} c 40 -10 80 10 130 0`,'#FFFFFF',5,P3b.lv,{opacity:.6});EL(260+((i*211)%400),850+i*58,12,7,'#6FAE78',P3b.lv);}
    P3b.hit=G({opacity:0},q);LN('M 1040 900 L 860 1010',C.wood2,18,P3b.hit);CI(850,1014,50,'#6FAE78',P3b.hit);}
  LN('M 810 780 L 810 1320',C.cream,10,p);
  P3b.crack=LN('M 852 1010 L 790 950 L 800 900 M 852 1010 L 760 1040 L 720 1010 M 852 1010 L 830 1100 L 780 1160 M 852 1010 L 900 940 M 852 1010 L 930 1080','#FFFFFF',6,p);
  P3b.b=character(p,700,1660,1.4,{who:'bapak-dalam'});
  P3b.no=noSign(p,810,1050,190);
  P3b.go=G({opacity:0},p);PA('M 560 800 L 420 800 L 420 764 L 350 830 L 420 896 L 420 860 L 560 860 Z','#3F9A6B',P3b.go,{stroke:C.white,'stroke-width':6,'stroke-linejoin':'round'});}

/* ============ PANGGUNG 4 — di rumah: tutup pintu & jendela; masukkan jemuran, pot, barang ringan ============ */
const P4=scene('rumah');{const p=P4.g;R(-1400,-900,4600,2600,'url(#skyRain)',0,p);[[-200,420,1.4],[400,380,1.5],[1000,440,1.3]].forEach(([x,y,s])=>[[0,0,70],[60,-24,56],[120,0,64],[60,22,60]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,'#74839A',p)));
  R(-1400,1660,4600,1000,'#9CC47A',0,p);R(-100,1650,1300,30,'#C9B68E',4,p);
  R(60,1040,640,620,'#F3E4C4',0,p);PA('M 10 1050 L 380 830 L 750 1050 Z','#B4553A',p);
  R(100,1290,170,370,C.wood2,6,p);R(112,1302,146,358,'#3A2E28',4,p);P4.door=G({},p);R(112,1302,146,358,C.wood,4,P4.door);CI(240,1490,9,C.gold,P4.door);gsap.set(P4.door,{scaleX:.14,svgOrigin:'112 1480'});
  R(330,1200,220,220,C.cream,8,p);R(344,1214,192,192,'#3A4A5E',4,p);
  P4.wl=G({},p);R(344,1214,96,192,'#7FB0C6',4,P4.wl,{stroke:C.cream,'stroke-width':6});gsap.set(P4.wl,{scaleX:.14,svgOrigin:'344 1310'});
  P4.wr=G({},p);R(440,1214,96,192,'#7FB0C6',4,P4.wr,{stroke:C.cream,'stroke-width':6});gsap.set(P4.wr,{scaleX:.14,svgOrigin:'536 1310'});
  // jemuran
  R(766,1180,14,480,C.wood2,4,p);R(966,1180,14,480,C.wood2,4,p);LN('M 773 1200 L 973 1200',C.ink,4,p);
  P4.cl=[[800,C.coral],[862,C.gold],[924,C.mint]].map(([x,c])=>{const g=G({},p),j=J(G({},g),x,1200);PA('M -26 0 L 26 0 L 34 30 L 22 34 L 22 96 L -22 96 L -22 34 L -34 30 Z',c,j.el);return {g,j,x};});
  // pot + kursi + ember
  P4.pots=[590,654].map((x,i)=>{const g=G({},p);PA(`M ${x-26} 1600 L ${x+26} 1600 L ${x+18} 1656 L ${x-18} 1656 Z`,'#C8603F',g);[-20,0,20].forEach(a=>EL(x,1562,10,40,i?'#6FAE78':'#5C9C6A',g,{transform:`rotate(${a} ${x} 1600)`}));return {g,x};});
  P4.chair=G({},p);R(826,1560,84,14,C.blue,5,P4.chair);R(826,1470,14,186,C.blue,5,P4.chair);R(896,1560,14,96,C.blue,5,P4.chair);R(826,1470,84,60,'#7FC6DD',8,P4.chair);
  P4.bucket=G({},p);PA('M 1010 1596 L 1078 1596 L 1068 1656 L 1020 1656 Z',C.gold,P4.bucket);LN('M 1014 1596 C 1014 1560 1074 1560 1074 1596',C.metal,5,P4.bucket);
  P4.b=character(p,430,1660,1.4,{who:'bapak-rumah'});
  P4.ok=okSign(p,640,1130,64);stormy(P4);}

/* ============ PANGGUNG 5 — di mobil: menepi di tempat terbuka, tetap di dalam ============ */
const P5=scene('mobil');{const p=P5.g;R(-1400,-900,4600,2600,'url(#skyRain)',0,p);[[-300,430,1.4],[300,380,1.5],[900,440,1.3],[1500,400,1.4]].forEach(([x,y,s])=>[[0,0,70],[60,-24,56],[120,0,64],[60,22,60]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,'#74839A',p)));
  PA('M -1400 1500 C -800 1380 -200 1450 300 1400 C 800 1360 1300 1440 2400 1400 L 2400 1700 L -1400 1700 Z','#7FA58A',p);
  R(-1400,1640,4600,180,'#9CC47A',0,p);R(-1400,1800,4600,1600,'#5D6570',0,p);R(-1400,1800,4600,12,'#C9C2B4',0,p);for(let i=0;i<16;i++)R(-1300+i*260,2040,130,16,'#E8E2D0',4,p);
  P5.trees=[[40,1],[1040,1.05],[-340,.9],[1420,.9]].map(([x,s])=>{const j=J(G({},G({transform:`translate(${x},1664) scale(${s})`},p)),0,0);R(-20,-360,40,360,C.wood2,10,j.el);CI(0,-450,140,'#5C9C6A',j.el);CI(-84,-384,94,'#6FAE78',j.el);CI(84,-374,90,'#4C8458',j.el);return j;});
  P5.br=G({},p);LN('M 1030 1380 L 920 1320',C.wood2,16,P5.br);CI(900,1304,52,'#6FAE78',P5.br);
  P5.zone=G({opacity:0},p);EL(540,1790,300,60,'none',P5.zone,{stroke:'#3F9A6B','stroke-width':9,'stroke-dasharray':'26 16'});
  P5.far=[[200,300],[790,890]].map(([a,b])=>{const g=G({opacity:0},p);LN(`M ${a} 1560 L ${b} 1560`,C.coral,8,g);PA(`M ${a-12} 1560 L ${a+18} 1542 L ${a+18} 1578 Z`,C.coral,g);PA(`M ${b+12} 1560 L ${b-18} 1542 L ${b-18} 1578 Z`,C.coral,g);return g;});
  P5.car=car(p,540,1990);gsap.set(P5.car.mv,{x:-1300});
  P5.ok=okSign(p,540,1560,64);stormy(P5);}

/* ============ PANGGUNG 6 — kabel listrik putus: jangan disentuh, jangan dilewati; lapor PLN 123 ============ */
const P6=scene('kabel');{const p=P6.g;Object.assign(P6,street(p));P6.bal.el.setAttribute('opacity',0);P6.wire.setAttribute('opacity',0);P6.pole.r=9;P6.pole.apply();
  P6.cab=LN('M 1728 1122 C 1690 1300 1560 1480 1500 1640',C.ink,6,p);EL(1480,1700,120,20,'#7FC6DD',p,{opacity:.7});
  P6.sp=[[1500,1640,1],[1470,1610,.6],[1532,1620,.7]].map(([x,y,s])=>{const g=G({opacity:0},p);SPARK(G({transform:`translate(${x},${y})`},g),s);return g;});
  P6.uturn=G({opacity:0},p);LN('M 1470 1300 C 1570 1300 1570 1190 1470 1190 L 1380 1190','#3F9A6B',14,P6.uturn);PA('M 1346 1190 L 1390 1162 L 1390 1218 Z','#3F9A6B',P6.uturn);
  P6.b=character(p,1040,1660,1.4,{who:'bapak-tel'});P6.ph=G({opacity:0},P6.b.Rhand.el);R(-20,-20,40,70,'#22303C',8,P6.ph);R(-15,-14,30,50,'#7FB8D6',4,P6.ph);
  P6.no=noSign(p,1500,1590,140);
  P6.bub=bubble(p,1440,770,150,'#16243A');{const q=P6.bub.inn;P6.lab=TX(1440,706,'LAPOR',22,C.mint,q,{'font-family':DIGI});
    P6.numG=G({opacity:0},q);P6.num=TX(1440,802,'PLN',84,C.white,P6.numG,{'font-family':DIGI});
    P6.rings=[0,1].map(i=>CI(1440,862,20,'none',q,{stroke:'#5FE07A','stroke-width':4,opacity:0}));CI(1440,862,22,'#3F9A6B',q);
    PA('M 1430 854 C 1434 868 1446 874 1452 870 L 1450 864 L 1444 864 C 1440 860 1436 856 1436 852 L 1436 846 L 1430 844 Z',C.white,q);}
  stormy(P6,.2);}

/* ============ PANGGUNG 7 — layar ponsel: musim hujan = musim pohon tumbang; urutan; lalu jalan (loop) ============ */
const P7=scene('ponsel');{const p=P7.g;R(-900,-900,3000,3500,'#EADBBE',0,p);[[200,500,160],[900,700,220],[150,1500,200],[950,1500,180]].forEach(([x,y,r])=>CI(x,y,r,'#F3E4C4',p,{opacity:.7}));
  R(296,520,488,920,'#141A26',60,p);const scr=G({},p);R(320,580,440,800,'#16243A',22,scr);R(470,548,140,14,'#2B3445',7,p);
  P7.head=TX(540,636,'MUSIM HUJAN',26,C.gold,scr,{'font-family':DIGI});
  P7.ill=G({},scr);[[0,0,56],[56,-20,46],[110,0,52],[56,18,48]].forEach(([dx,dy,r])=>CI(450+dx,740+dy,r,'#74839A',P7.ill));
  P7.rainI=G({},P7.ill);for(let i=0;i<9;i++)LN(`M ${410+i*30} ${820+(i%3)*18} l -10 40`,'#BFD8F0',5,P7.rainI);
  R(370,1076,340,10,'#4C8458',4,P7.ill);P7.tr=J(G({},P7.ill),520,1078);R(-12,-150,24,150,C.wood2,6,P7.tr.el);CI(0,-196,70,'#5C9C6A',P7.tr.el);CI(-42,-164,46,'#6FAE78',P7.tr.el);
  P7.wl=[0,1,2].map(i=>LN(`M 350 ${900+i*46} c 40 -10 80 10 130 0`,'#FFFFFF',5,G({opacity:0},P7.ill),{opacity:.7}).parentNode);
  P7.slots=[];P7.cards=[0,1,2,3].map(i=>{const cx=432+(i%2)*216,top=676+(i>>1)*226,s=G({opacity:0},scr);R(cx-96,top,192,210,'none',16,s,{stroke:'#3B4C6B','stroke-width':5,'stroke-dasharray':'16 12'});TX(cx,top+124,String(i+1),70,'#3B4C6B',s,{'font-family':DIGI});P7.slots.push(s);
    const g=G({opacity:0},scr),c=G({},g);R(cx-96,top,192,210,C.cream,16,c);R(cx-96,top+172,192,38,[C.gold,C.mint,'#9BD68B',C.coral][i],0,c);TX(cx,top+201,String(i+1),26,C.ink,c,{'font-family':DIGI});return {g:c,cx,cy:top+88};});
  const slash=(c,r=62)=>{CI(c.cx,c.cy,r,'none',c.g,{stroke:C.coral,'stroke-width':9});LN(`M ${c.cx-r*.7} ${c.cy-r*.7} L ${c.cx+r*.7} ${c.cy+r*.7}`,C.coral,9,c.g);};
  {const c=P7.cards[0],x=c.cx,y=c.cy;R(x-8,y-6,16,60,C.wood2,5,c.g);CI(x,y-26,38,'#5C9C6A',c.g);slash(c);}
  {const c=P7.cards[1],x=c.cx,y=c.cy;R(x-10,y-56,84,116,'#E4D0A8',6,c.g);R(x-16,y-66,96,20,'#B4553A',5,c.g);R(x+16,y+4,32,56,C.wood2,4,c.g);LN(`M ${x-80} ${y+30} L ${x-22} ${y+30} M ${x-22} ${y+30} l -20 -18 M ${x-22} ${y+30} l -20 18`,'#3F9A6B',11,c.g);}
  {const c=P7.cards[2],x=c.cx,y=c.cy;R(x-46,y-50,92,100,'#BFE3EE',6,c.g,{stroke:C.wood2,'stroke-width':8});LN(`M ${x} ${y} l -24 -26 M ${x} ${y} l 30 -14 M ${x} ${y} l -8 34 M ${x} ${y} l 26 24`,C.ink,4,c.g);slash(c);}
  {const c=P7.cards[3],x=c.cx,y=c.cy;LN(`M ${x-50} ${y-60} C ${x-40} ${y-10} ${x-10} ${y+20} ${x-4} ${y+50}`,C.ink,8,c.g);BOLT(G({transform:`translate(${x+34},${y+10})`},c.g),.5);slash(c);}
  P7.thumb=G({},p);EL(330,1300,70,120,C.skin,P7.thumb);R(150,1280,200,300,C.skin,80,P7.thumb);EL(760,1190,40,90,C.skin,P7.thumb);}
const P7k=scene('jalan-akhir');{const p=P7k.g;Object.assign(P7k,street(p));P7k.r=rider(p,400);gsap.set(P7k.r.w,{x:-300});stormy(P7k,0);}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.80,13.46,18.85,25.71,32.83,40.93,50.65];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
const sparkAt=(g,at)=>tl.fromTo(g,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,1,0],scale:[.4,1.2,.6]},duration:.18,ease:'none',immediateRender:false},at);
const bob=(w,at,dur)=>tl.to(w,{keyframes:{y:[0,-4,0,-3,0]},duration:.5,repeat:Math.ceil(dur/.5)-1,ease:'none'},at);

/* ---- P1 ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,400,1250,1.15);face(P1.r.ch,'senang',0);
tl.fromTo(P1.r.w,{x:-300},{x:0,duration:1.3,ease:'power1.out',immediateRender:false},0);bob(P1.r.w,0,1.3);
// "langit mendadak gelap dan angin bertiup kencang"
tl.to(P1.dark,{attr:{opacity:.26},duration:1.0},A(0,1.42));tl.fromTo(P1.clouds,{x:-260},{x:0,duration:1.6,ease:'power1.out',immediateRender:false},A(0,1.2));
windOn(P1.wind,A(0,2.2),T[1]-A(0,2.2)+.4);sway(P1.tree,A(0,2.2),4,.7);face(P1.r.ch,'cemas',A(0,2.4));cam(P1,A(0,1.6),520,1220,1.1,1.2,'sine.inOut');
// "Mau berteduh di bawah pohon?"
pop(P1.to,A(0,4.5),.3);cam(P1,A(0,4.3),600,1230,1.15,.8,'power2.inOut');
// "Jangan."
pop(P1.stop,A(0,6.43),.36);face(P1.r.ch,'kaget',A(0,6.45));hide(P1.to,A(0,6.5),.2);

/* ---- P2 ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,640,1250,1.1);face(P2.r.ch,'cemas',T[1]);windOn(P2.wind,T[1]-.3,T[2]-T[1]+.6,.01);
wobble(P2.tree,T[1],1.5,5);
// "Dahan bisa patah"
tl.to(P2.branch,{rotation:-50,x:-90,y:310,svgOrigin:'700 1360',duration:.6,ease:'power2.in'},A(1,.2));shake(P2,A(1,.8),8);face(P2.r.ch,'kaget',A(1,.8));
// "pohonnya bisa tumbang"
rot(P2.tree,A(1,1.5),84,.75,'power2.in');shake(P2,A(1,2.25),16);
P2.dust.forEach((d,i)=>tl.fromTo(d,{opacity:0,y:0,scale:.6,transformOrigin:'50% 50%'},{keyframes:{opacity:[0,.9,0]},y:-110,scale:1.6,duration:1.2,ease:'sine.out',immediateRender:false},A(1,2.25)+i*.1));
// "Jauhi juga baliho dan tiang listrik"
cam(P2,A(1,2.9),1610,1180,1.0,.8,'power2.inOut');wobble(P2.bal,A(1,3.3),2.2,7);tl.to(P2.pole,{r:9,duration:.9,ease:'sine.inOut',onUpdate:P2.pole.apply},A(1,3.8));
tl.to(P2.wire2,{attr:{d:'M 1954 1130 C 2090 1230 2260 1220 2500 1130'},duration:.9},A(1,3.8));tl.to(P2.wire,{attr:{d:'M 1816 1110 C 1560 1230 1240 1240 900 1150'},duration:.9},A(1,3.8));
pop(P2.no1,A(1,3.74),.3);pop(P2.no2,A(1,4.5),.3);

/* ---- P3a ---- */
cut(T[2],P2,P3);setCam(P3,-250,1250,1.15);idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);windOn(P3.wind,T[2],3,.01);
walk(P3.b,A(2,.0),1.95,(-470-60)/1.4);cam(P3,A(2,.2),-340,1250,1.2,1.2,'sine.inOut');pop(P3.ok,A(2,.75),.3);
// "lalu masuk"
tl.to(P3.sdoor,{scaleX:.14,svgOrigin:'-554 1520',duration:.3,ease:'power2.out'},A(2,1.55));tl.to([P3.b.place,P3.b.sd],{opacity:0,duration:.25},A(2,2.0));

/* ---- P3b ---- */
slide(A(2,2.3),P3,P3b,'x',96);setCam(P3b,640,1200,1.2);idle(P3b.b,A(2,2.5));face(P3b.b,'datar',A(2,2.5));
tl.fromTo(P3b.lv,{x:-300},{x:500,duration:1.0,repeat:3,ease:'none',immediateRender:false},A(2,2.3));wobble(P3b.out,A(2,2.4),1.3,9);
// "jauhi jendela kaca"
tl.set(P3b.hit,{opacity:1},A(2,3.55));tl.fromTo(P3b.hit,{x:200,y:-120},{x:0,y:0,duration:.18,ease:'power2.in',immediateRender:false},A(2,3.55));
drawOn(P3b.crack,A(2,3.72),.25);shake(P3b,A(2,3.72),12);face(P3b.b,'kaget',A(2,3.75));
walk(P3b.b,A(2,3.95),.78,(380-700)/1.4);cam(P3b,A(2,3.9),560,1200,1.15,.7,'power2.inOut');pop(P3b.no,A(2,4.15),.3);pop(P3b.go,A(2,4.3),.3,'100% 50%');

/* ---- P4 ---- */
cut(T[3],P3b,P4);setCam(P4,540,1290,1.05);idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);windOn(P4.wind,T[3],T[4]-T[3]+.3,.01);
P4.cl.forEach((c,i)=>wobble(c.j,T[3]+i*.1,3.4,-24));
// "tutup pintu dan jendela"
rot(P4.b.Larm,A(3,1.3),150,.25);rot(P4.b.Rarm,A(3,1.3),-150,.25);
tl.to(P4.wl,{scaleX:1,svgOrigin:'344 1310',duration:.25,ease:'power2.in'},A(3,1.5));tl.to(P4.wr,{scaleX:1,svgOrigin:'536 1310',duration:.25,ease:'power2.in'},A(3,1.85));
rot(P4.b.Larm,A(3,2.2),0,.3);rot(P4.b.Rarm,A(3,2.2),0,.3);
// "Masukkan jemuran, pot, dan barang ringan di teras"
rot(P4.b.Rarm,A(3,3.2),-95,.3);
P4.cl.forEach((c,i)=>tl.to(c.g,{x:190-c.x,y:230,scale:.4,opacity:0,svgOrigin:`${c.x} 1250`,duration:.55,ease:'power2.in'},A(3,3.3)+i*.2));
P4.pots.forEach((q,i)=>{tl.to(q.g,{keyframes:{y:[0,-70,0]},duration:.5,ease:'sine.inOut'},A(3,4.5)+i*.14);tl.to(q.g,{x:190-q.x,duration:.5,ease:'power1.in'},A(3,4.5)+i*.14);tl.to(q.g,{opacity:0,duration:.12},A(3,4.92)+i*.14);});
[[P4.chair,868],[P4.bucket,1044]].forEach(([g,x],i)=>{tl.to(g,{x:190-x,duration:.7,ease:'power2.in'},A(3,5.05)+i*.25);tl.to(g,{opacity:0,duration:.12},A(3,5.68)+i*.25);});
rot(P4.b.Rarm,A(3,5.9),0,.3);tl.to(P4.door,{scaleX:1,svgOrigin:'112 1480',duration:.3,ease:'power2.in'},A(3,6.05));pop(P4.ok,A(3,6.25),.3);face(P4.b,'senang',A(3,6.3));

/* ---- P5 ---- */
cut(T[4],P4,P5);setCam(P5,540,1400,.9);windOn(P5.wind,T[4],T[5]-T[4]+.3,.01);P5.trees.forEach((t,i)=>sway(t,T[4]+i*.2,i%2?-5:5,.7));
tl.fromTo(P5.car.mv,{x:-1300},{x:-260,duration:1.6,ease:'power1.out',immediateRender:false},A(4,.0));
// "menepi di tempat terbuka yang jauh dari pohon"
tl.to(P5.car.haz[0],{attr:{fill:'#FFF3A0'},duration:.2,yoyo:true,repeat:5},A(4,1.5));
tl.to(P5.car.mv,{x:0,y:-150,duration:1.2,ease:'power2.inOut'},A(4,1.75));pop(P5.zone,A(4,2.6),.3);P5.far.forEach((g,i)=>pop(g,A(4,3.2)+i*.2,.3));
// "Tetap di dalam mobil sampai angin reda"
cam(P5,A(4,4.3),560,1640,1.2,.8,'power2.inOut');P5.car.haz.forEach(h=>tl.to(h,{attr:{fill:'#FFF3A0'},duration:.25,yoyo:true,repeat:9},A(4,4.4)));
tl.to(P5.car.mv,{keyframes:{rotation:[0,1.2,-1,1.2,-.8,0]},svgOrigin:'540 1990',duration:1.6,ease:'sine.inOut'},A(4,4.6));
tl.to(P5.br,{rotation:40,x:-60,y:330,svgOrigin:'960 1340',duration:.5,ease:'power2.in'},A(4,5.1));pop(P5.ok,A(4,5.7),.3);

/* ---- P6 ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,1300,1250,1.1);idle(P6.b,T[5]);face(P6.b,'datar',T[5]);windOn(P6.wind,T[5]-.3,T[6]-T[5]+.6,.01);
walk(P6.b,A(5,.0),1.17,(1230-1040)/1.4);
[.5,.9,1.3,1.7,2.3,2.9,3.6,4.3].forEach((s,i)=>sparkAt(P6.sp[i%3],A(5,s)));face(P6.b,'kaget',A(5,1.2));cam(P6,A(5,1.0),1420,1300,1.25,.8,'power2.inOut');
// "Jangan disentuh"
pop(P6.no,A(5,2.45),.3);
// "jangan dilewati"
pop(P6.uturn,A(5,3.73),.3);walk(P6.b,A(5,3.9),.78,-60/1.4);
// "Laporkan ke PLN di 123"
hide([P6.uturn,P6.no],A(5,5.0),.25);cam(P6,A(5,5.0),1330,1060,1.3,.7,'power2.inOut');rot(P6.b.Rarm,A(5,5.2),-168,.35);rot(P6.b.Rfore,A(5,5.2),-48,.35);show(P6.ph,A(5,5.3),.15);
pop(P6.bub.w,A(5,5.35),.4,'0% 100%');pop(P6.numG,A(5,5.9),.3);
{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){const b=o.v>.5;P6.num.textContent=b?'123':'PLN';P6.lab.textContent=b?'MEMANGGIL':'LAPOR';}},A(5,6.66));}
tl.fromTo(P6.numG,{scale:.6},{scale:1,transformOrigin:'50% 50%',duration:.3,ease:'back.out(3)',immediateRender:false},A(5,6.7));
P6.rings.forEach((r,i)=>tl.fromTo(r,{attr:{r:20},opacity:.9},{attr:{r:64},opacity:0,duration:.9,repeat:1,ease:'sine.out',immediateRender:false},A(5,6.0)+i*.45));

/* ---- P7 ---- */
cut(T[6],P6,P7);setCam(P7,540,940,1.32);tl.to(P7.thumb,{y:-6,duration:1.4,yoyo:true,repeat:6,ease:'sine.inOut'},T[6]);
tl.fromTo(P7.rainI,{y:0},{y:36,duration:.4,repeat:6,ease:'none',immediateRender:false},T[6]);
P7.wl.forEach((w,i)=>tl.fromTo(w,{opacity:0,x:0},{keyframes:{opacity:[0,1,0]},x:160,duration:.6,repeat:2,ease:'none',immediateRender:false},A(6,.9)+i*.12));
wobble(P7.tr,A(6,.6),.9,8);rot(P7.tr,A(6,1.5),82,.6,'power2.in');
// "Ingat urutannya"
hide(P7.ill,A(6,2.7),.2);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'MUSIM HUJAN';}},A(6,2.9));}
P7.slots.forEach((g,i)=>pop(g,A(6,3.0)+i*.09,.3));
[4.17,5.20,6.31,7.39].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));tl.set(P7.slots[i],{opacity:0,immediateRender:false},A(6,s)+.02);pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke jalan (sama dengan awal P1)
slide(A(6,8.78),P7,P7k,'x',96);setCam(P7k,400,1250,1.15);face(P7k.r.ch,'senang',A(6,8.78));
tl.to({},{duration:.01},DUR-.01);
