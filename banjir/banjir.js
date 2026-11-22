/* ---------- perkakas episode: banjir ---------- */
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

/* ruang tamu pagi hujan — dipakai P1 & P7 agar akhir video kembali ke awal (loop) */
function livingRoom(sc){const p=sc.g,o={};room(p,'#E2D3B4',1660,'#A87D5C');R(-900,-900,2900,150,'#D2BF9A',0,p);
  // jendela hujan
  const wn=G({},p);R(60,560,340,360,C.cream,14,wn);R(78,578,304,324,'#6F84A0',6,wn);
  PA('M 78 820 C 150 790 230 800 300 780 L 382 790 L 382 902 L 78 902 Z','#5D7290',wn);
  o.rain=rainBox(wn,78,382,578,902,18,'#D5E4F2');o.flash=R(78,578,304,324,'#EAF2FF',6,wn,{opacity:0});
  R(224,578,12,324,C.cream,0,wn);R(78,734,304,10,C.cream,0,wn);
  o.curt=[[40,0],[420,1]].map(([x,f])=>{const g=G({},p);const j=J(g,x,540);R(f?-30:-50,0,80,420,C.coral,20,g);return j;});
  // jam dinding: pukul 6
  const ck=G({transform:'translate(650,690)'},p);CI(0,0,62,C.ink,ck);CI(0,0,50,C.cream,ck);
  const hh=G({},ck),hj=J(hh);R(-4,-28,8,32,C.ink,3,hh);hj.r=180;hj.apply();const mh=G({},ck);R(-3,-42,6,46,C.ink,3,mh);o.min=J(mh);CI(0,0,6,C.coral,ck);
  // sofa
  R(-60,1300,520,190,'#5F8FA8',40,p);R(-80,1430,560,130,'#6FA0B8',30,p);R(-80,1380,70,180,'#5F8FA8',26,p);R(410,1380,70,180,'#5F8FA8',26,p);
  R(-50,1560,18,100,C.ink,6,p);R(430,1560,18,100,C.ink,6,p);R(330,1360,110,70,C.gold,24,p);
  // TV di bufet
  R(430,1250,440,36,C.wood2,8,p);R(450,1286,400,374,C.wood,10,p);R(470,1310,170,330,C.wood2,8,p);R(660,1310,170,330,C.wood2,8,p);CI(622,1470,8,C.gold,p);CI(678,1470,8,C.gold,p);
  R(620,1218,60,34,'#141A26',4,p);R(460,900,380,320,'#141A26',16,p);o.scr=R(476,916,348,288,'#0E1522',6,p);o.tvOn=G({opacity:0},p);
  {const cid='tv'+(MID++),cp=N('clipPath',{id:cid},defsS);R(476,916,348,288,'#fff',6,cp);o.tv=G({'clip-path':`url(#${cid})`},o.tvOn);R(476,916,348,288,'#16243A',6,o.tv);}
  PA('M 500 916 L 580 916 L 500 1010 Z',C.white,p,{opacity:.06});
  // pintu depan (kanan)
  R(890,1040,260,620,C.wood2,10,p);R(908,1058,224,602,C.wood,8,p);CI(932,1360,12,C.gold,p);R(950,1100,140,120,'#8A5A3C',6,p);
  o.lamp=ceilLamp(p,230,420);
  return o;}

/* ============ PANGGUNG 1 — ruang tamu: air masuk, mau angkat TV → tunggu ============ */
const P1=scene('masuk');{const p=P1.g;Object.assign(P1,livingRoom(P1));
  P1.b=character(p,190,1660,1.4,{who:'bapak'});sit(P1.b);P1.b.head.r=10;P1.b.head.apply();P1.b.eyes.sy=.08;P1.b.eyes.apply();
  P1.b.mouth.setAttribute('d','M -14 -42 C -5 -42 5 -42 14 -42');
  P1.puddle=EL(930,1668,10,7,'#7CC4D4',p,{opacity:0});
  P1.fl=flood(p,1660,{op:.7,amp:9});P1.fl.g.setAttribute('opacity',0);
  P1.sandal=G({},G({transform:'translate(820,1654)'},P1.fl.g));EL(0,0,46,13,C.coral,P1.sandal);R(-10,-14,20,14,'#B4553A',6,P1.sandal);
  P1.ripples=[0,1].map(i=>EL(440+i*140,1664,20,5,'#D6F0F5',p,{opacity:0}));
  P1.stop=G({opacity:0},G({transform:'translate(650,1060)'},p));CI(0,0,92,C.coral,P1.stop);CI(0,0,80,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.95)'},P1.stop));}

/* ============ PANGGUNG 2 — meteran: saklar turun, kipas berhenti; colokan → jangan ============ */
const P2=scene('listrik');{const p=P2.g;room(p,'#E6D8BA',1660,'#A87D5C');R(-900,-900,2900,150,'#D6C29C',0,p);
  P2.lamp=ceilLamp(p,330,430);
  P2.m=mcb(p,520,760);
  // kipas angin berdiri + kabel ke colokan
  R(282,1340,16,320,'#3A4A5E',6,p);EL(290,1656,70,14,'#3A4A5E',p);
  P2.blades=G({},p);[0,120,240].forEach(a=>EL(290,1285,24,48,'#9ED3EA',P2.blades,{transform:`rotate(${a} 290 1330)`}));
  CI(290,1330,96,'none',p,{stroke:C.metal,'stroke-width':6});LN('M 194 1330 L 386 1330 M 290 1234 L 290 1426',C.metal,3,p,{opacity:.6});CI(290,1330,16,C.ink,p);
  LN('M 290 1656 C 350 1664 400 1620 420 1520',C.ink,6,p);
  R(395,1446,72,84,C.cream,12,p);R(395,1446,72,84,'none',12,p,{stroke:'#C9B68E','stroke-width':4});R(410,1478,42,30,C.ink,6,p);
  P2.b=character(p,780,1660,1.4,{who:'bapak-mcb'});
  P2.wet=G({},p);PA('M 0 1648 C -30 1700 20 1760 -20 1830 C 10 1900 -30 1990 0 2100 L 2400 2100 L 2400 1648 Z','#5AABB8',P2.wet,{opacity:.62});
  {let d='M 0 1648';for(let x=0;x<2400;x+=100)d+=` Q ${x+25} 1640 ${x+50} 1648 T ${x+100} 1648`;P2.wetW=PA(d+' L 2400 1656 L 0 1656 Z','#8FD0DC',G({},P2.wet));}
  P2.ripple=EL(780,1664,20,5,'#D6F0F5',p,{opacity:0});
  P2.no=noSign(p,430,1488,92);P2.warn=warnTri(p,430,1310);
  P2.dim=R(-900,-900,2900,3500,'#0C1628',0,p,{opacity:0});}

/* ============ PANGGUNG 3 — barang penting → plastik → atas lemari ============ */
const P3=scene('barang');{const p=P3.g;room(p,'#D5E3D2',1660,'#A87D5C');R(-900,-900,2900,150,'#C3D4C0',0,p);
  // penggaris tinggi air
  R(52,1220,52,440,C.cream,6,p);for(let i=0;i<6;i++){const y=1660-i*72;LN(`M 52 ${y} L ${i%2?76:88} ${y}`,C.ink,4,p);if(i)TX(94,y+8,String(i*10),20,C.ink,p,{'text-anchor':'start'});}
  // meja + barang
  R(120,1380,450,30,C.wood,8,p);R(140,1410,24,250,C.wood2,6,p);R(526,1410,24,250,C.wood2,6,p);
  const it=(x,y,s,draw)=>{const w=G({},p),g=G({transform:`translate(${x},${y}) scale(${s})`},w);draw(g);return w;};
  P3.doc=it(220,1294,.55,g=>DOC(g,'DOKUMEN',C.teal));P3.pill=it(350,1346,.75,PILLS);P3.phone=it(470,1334,.72,PHONE);
  // lemari tinggi
  R(820,760,300,900,C.wood2,12,p);R(840,780,124,860,C.wood,8,p);R(976,780,124,860,C.wood,8,p);CI(952,1240,10,C.gold,p);CI(988,1240,10,C.gold,p);
  P3.arrow=LN('M 720 1120 C 760 900 860 760 960 690',C.teal,9,p,{'stroke-dasharray':'22 16',opacity:0});
  P3.head=G({opacity:0},p);PA('M 984 668 L 940 664 L 972 704 Z',C.teal,P3.head);
  P3.star=G({opacity:0},G({transform:'translate(1070,640)'},p));PA('M 0 -34 L 9 -9 L 34 0 L 9 9 L 0 34 L -9 9 L -34 0 L -9 -9 Z',C.gold,P3.star);
  P3.b=character(p,640,1660,1.25,{who:'bapak-brg'});pose(P3.b,{Larm:-22,Lfore:-55,Rarm:22,Rfore:55});
  // kantong plastik di tangan
  P3.bag=G({},p);R(570,1150,150,190,'#DDF2F8',26,P3.bag,{opacity:.55});
  const mini=(x,y,s,draw)=>{const g=G({opacity:0},P3.bag);draw(G({transform:`translate(${x},${y}) scale(${s})`},g));return g;};
  P3.mDoc=mini(620,1262,.4,g=>DOC(g,'DOKUMEN',C.teal));P3.mPill=mini(680,1300,.42,PILLS);P3.mPhone=mini(672,1230,.42,PHONE);
  R(570,1150,150,190,'#EAF8FC',26,P3.bag,{opacity:.3,stroke:'#8CC6DA','stroke-width':5});
  P3.zip=LN('M 584 1172 L 706 1172',C.coral,8,P3.bag);
  P3.fl=flood(p,1660,{op:.7,amp:9});}

/* ============ PANGGUNG 4 — gang: bawa tas siaga, keluarga, ketuk pintu lansia ============ */
const P4=scene('mengungsi');{const p=P4.g;R(-900,-900,3000,2600,'url(#skyRain)',0,p);
  // rumah kiri (rumah bapak) — pintu terbuka
  R(-260,900,780,760,'#E8C9A0',0,p);PA('M -300 910 L 130 640 L 560 910 Z','#B4553A',p);
  R(-160,1040,220,160,C.cream,10,p);R(-146,1054,192,132,'#6F84A0',6,p);
  R(230,1040,170,620,'#3A3030',6,p);R(398,1040,34,620,C.wood,4,p);
  // rumah kanan (nenek) — pintu tertutup
  R(560,920,720,740,'#CFE0D6',0,p);PA('M 520 930 L 920 700 L 1320 930 Z','#7A5236',p);R(1010,1060,200,150,C.cream,10,p);R(1024,1074,172,122,'#6F84A0',6,p);
  R(790,1040,160,620,'#2E2A2A',6,p);
  P4.nenek=character(p,870,1660,.98,{who:'nenek',shirt:C.mint,hair:'#D9D4CC',long:true,skin:'#C9875C'});
  pose(P4.nenek,{torso:9,head:-4});LN('M 0 0 L 6 196',C.wood2,10,P4.nenek.Lhand.el);
  P4.door=G({},p);R(790,1040,160,620,C.wood2,6,P4.door);R(806,1056,128,588,C.wood,6,P4.door);CI(930,1380,10,C.gold,P4.door);
  P4.knock=[0,1].map(i=>PA(`M ${770-i*14} ${1350-i*14} A ${30+i*18} ${30+i*18} 0 0 1 ${770-i*14} ${1410+i*14}`,'none',p,{stroke:C.ink,'stroke-width':5,'stroke-linecap':'round',opacity:0}));
  // keluarga keluar dari pintu
  P4.fam=G({opacity:0},p);P4.istri=character(P4.fam,300,1660,1.22,{who:'istri',shirt:C.coral,hair:'#4A3A30',long:true});P4.anak=character(P4.fam,370,1660,.78,{who:'anak',shirt:C.gold});
  P4.b=character(p,560,1660,1.3,{who:'bapak-ung'});P4.bagOn=G({opacity:0},P4.b.torso.el);bagTSB(P4.bagOn,96,-60,.42);
  P4.fl=flood(p,1640,{op:.7,amp:10});
  P4.rain=rainBox(p,-400,1500,0,1900,44,'#D5E4F2');}

/* ============ PANGGUNG 5 — jalan tergenang: tongkat, arus deras, 15 cm ============ */
const P5=scene('arus');{const p=P5.g;R(-900,-900,3200,2600,'url(#skyRain)',0,p);
  [[-300,980,260,'#9AA9B8'],[0,1060,220,'#A9B6C4'],[260,940,300,'#97A6B6'],[600,1020,240,'#A3B1C0'],[880,960,280,'#96A5B5'],[1180,1040,260,'#A9B6C4']].forEach(([x,y,w,c])=>{R(x,y,w,700,c,6,p);for(let r=0;r<4;r++)for(let k=0;k<2;k++)R(x+30+k*(w/2),y+40+r*110,w/2-60,60,'#C9D3DD',4,p,{opacity:.7});});
  R(-900,1500,3200,600,'#7A6F66',0,p);
  P5.hole=EL(470,1640,70,16,'#1E2B33',p);
  P5.b=character(p,100,1660,1.3,{who:'bapak-arus'});P5.bagOn=G({},P5.b.torso.el);bagTSB(P5.bagOn,96,-60,.42);
  P5.stick=LN('M 0 0 L 112 186',C.wood2,10,P5.b.Rhand.el);
  P5.ghW=G({opacity:0},p);CI(990,1370,300,'none',P5.ghW,{stroke:C.coral,'stroke-width':8,'stroke-dasharray':'26 18'});P5.gh=G({},P5.ghW);
  P5.ghost=character(P5.gh,990,1660,1.0,{who:'contoh',shirt:'#E8A07A',pants:'#5E6E80'});
  P5.fl=flood(p,1540,{op:.74,amp:10});
  // panah arus (tenang) + zona deras di kanan
  P5.flow=G({},p);for(let i=0;i<22;i++){const x=-500+i*110,y=1570+(i%3)*30;LN(`M ${x} ${y} L ${x+50} ${y}`,C.white,5,P5.flow,{opacity:.55});}
  {const cid='cz'+(MID++),cp=N('clipPath',{id:cid},defsS);R(740,1480,700,300,'#fff',0,cp);const z=G({'clip-path':`url(#${cid})`},p);
    P5.fast=G({},z);for(let i=0;i<16;i++){const x=300+i*90,y=1555+(i%4)*24;LN(`M ${x} ${y} L ${x+70} ${y} M ${x+52} ${y-12} L ${x+70} ${y} L ${x+52} ${y+12}`,C.white,6,P5.fast);}
    P5.bucket=G({},z);R(700,1500,70,60,C.coral,10,P5.bucket);R(696,1496,78,12,'#B4553A',6,P5.bucket);
    P5.branch=G({},z);LN('M 640 1556 L 780 1546 M 700 1552 L 730 1520 M 740 1549 L 770 1580',C.wood2,10,P5.branch);}
  P5.zone=G({opacity:0},p);EL(1020,1590,290,62,'none',P5.zone,{stroke:C.coral,'stroke-width':8,'stroke-dasharray':'26 18'});
  P5.ring=G({opacity:0},p);EL(470,1625,96,26,'none',P5.ring,{stroke:C.coral,'stroke-width':7,'stroke-dasharray':'18 12'});P5.holeTop=EL(470,1630,70,16,'#1E2B33',p,{opacity:0});
  P5.dim=G({opacity:0},p);LN('M 400 1540 L 400 1660 M 384 1540 L 416 1540 M 384 1660 L 416 1660',C.coral,6,P5.dim);R(430,1566,150,66,C.gold,12,P5.dim);TX(505,1612,'15 cm',34,C.ink,P5.dim,{'font-family':DIGI});
  P5.line=LN('M 230 1540 L 420 1540',C.coral,5,p,{'stroke-dasharray':'14 10',opacity:0});
  P5.rain=rainBox(p,-400,1600,0,1900,44,'#D5E4F2');}

/* ============ PANGGUNG 6 — setelah surut: jangan nyalakan, petugas cek, buang makanan ============ */
const P6=scene('surut');{const p=P6.g;room(p,'#E6DCC6',1660,'#A87D5C');R(-900,-900,2900,150,'#D6CBB2',0,p);
  R(-900,1470,2900,190,'#B59B76',0,p,{opacity:.5});{let d='M -900 1470';for(let x=-900;x<2000;x+=120)d+=` Q ${x+30} 1458 ${x+60} 1470 T ${x+120} 1470`;LN(d,'#8E6B52',6,p);}
  // jendela cerah
  R(560,600,320,300,C.cream,14,p);R(578,618,284,264,'#BFDDE3',6,p);P6.sun=CI(790,700,46,'#FFD877',p);R(712,618,14,264,C.cream,0,p);R(578,742,284,10,C.cream,0,p);
  P6.rays=G({},p);for(let i=0;i<5;i++)PA(`M ${600+i*60} 900 L ${520+i*90} 1660 L ${580+i*90} 1660 L ${630+i*60} 900 Z`,'#FFF3C8',P6.rays,{opacity:.22});
  P6.m=mcb(p,200,760);P6.m.knob.setAttribute('transform','translate(0,58)');P6.m.knobR.setAttribute('fill',C.coral);P6.m.digits.setAttribute('opacity',.08);
  // meja makanan basah + tempat sampah
  R(690,1390,280,28,C.wood,8,p);R(706,1418,22,242,C.wood2,6,p);R(932,1418,22,242,C.wood2,6,p);
  const food=(draw)=>{const w=G({},p);draw(w);return w;};
  P6.bread=food(w=>{PA('M 712 1390 C 712 1330 820 1330 820 1390 Z','#D99A55',w);[740,770,795].forEach(x=>LN(`M ${x} 1352 L ${x+8} 1340`,'#B4753A',4,w));});
  P6.noodle=food(w=>{R(836,1330,64,60,C.gold,8,w);R(836,1350,64,16,C.coral,0,w);});
  P6.rice=food(w=>{R(910,1320,52,70,C.white,10,w);R(910,1320,52,70,'none',10,w,{stroke:'#C9D4D8','stroke-width':3});});
  P6.drops=[[730,1330],[860,1318],[938,1306],[790,1324]].map(([x,y])=>PA(`M ${x} ${y-14} C ${x+8} ${y-2} ${x+8} ${y+6} ${x} ${y+6} C ${x-8} ${y+6} ${x-8} ${y-2} ${x} ${y-14} Z`,'#7CC4D4',p));
  R(1010,1450,110,210,'#5D7C8A',10,p);R(1024,1480,82,8,'#4C6A78',3,p);P6.lid=G({},p);R(1000,1430,130,24,'#4C6A78',8,P6.lid);
  [[300,1690,120],[620,1700,90],[860,1694,140]].forEach(([x,y,r])=>EL(x,y,r,14,'#8E6B52',p,{opacity:.6}));
  P6.b=character(p,520,1660,1.35,{who:'bapak-srt'});
  P6.pw=G({},p);P6.pet=character(P6.pw,-260,1660,1.35,{who:'petugas',shirt:'#F28C38',pants:'#34495E'});helmet(P6.pet);vest(P6.pet);
  P6.tester=G({},P6.pet.Rhand.el);R(-14,0,28,50,C.gold,6,P6.tester);P6.led=CI(0,14,7,'#3A4A5E',P6.tester);
  P6.no=noSign(p,P6.m.kx,P6.m.ky-20,96);P6.ok=okSign(p,P6.m.kx+110,P6.m.ky-170,52);
  P6.fl=flood(p,1615,{op:.66,amp:9});}

/* ============ PANGGUNG 7 — ruang tamu lagi: TV peta banjir Bali + urutan (loop ke P1) ============ */
const P7=scene('peta');{const p=P7.g;Object.assign(P7,livingRoom(P7));
  P7.b=character(p,190,1660,1.4,{who:'bapak'});sit(P7.b);
  const tv=P7.tv;R(476,916,348,46,'#0C1628',0,tv);P7.head=TX(650,948,'BANJIR BALI · SEP 2025',22,C.gold,tv,{'font-family':DIGI});
  P7.map=G({},tv);P7.mapIn=G({transform:'translate(650,1056) scale(.66)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  P7.dots=[];for(let i=0;i<60;i++){let x,y;const s=rnd();if(s<.6){x=0+rnd()*90;y=20+rnd()*60;}else if(s<.85){x=-190+rnd()*190;y=-30+rnd()*50;}else{x=60+rnd()*110;y=-50+rnd()*80;}
    P7.dots.push(PA(`M ${x} ${y-12} C ${x+8} ${y-2} ${x+8} ${y+6} ${x} ${y+6} C ${x-8} ${y+6} ${x-8} ${y-2} ${x} ${y-12} Z`,'#8FD8F0',P7.mapIn,{opacity:0,stroke:'#16243A','stroke-width':2}));}
  P7.cnt=TX(650,1184,'0',40,C.white,tv,{'font-family':DIGI});
  P7.cards=[0,1,2].map(i=>{const x=540+i*110,g=G({opacity:0},tv),c=G({},g);R(x-48,988,96,138,C.cream,14,c);R(x-48,1100,96,26,[C.gold,C.mint,C.coral][i],0,c);TX(x,1121,String(i+1),22,C.ink,c,{'font-family':DIGI});return {g:c,x};});
  {const c=P7.cards[0];BOLT(G({transform:`translate(${c.x},1042)`},c.g),.62);}
  {const c=P7.cards[1],g=c.g;R(c.x-30,1050,60,44,'#C9A27A',6,g);R(c.x-30,1050,60,12,'#B48A62',4,g);PA(`M ${c.x} 1000 L ${c.x+20} 1026 L ${c.x+8} 1026 L ${c.x+8} 1044 L ${c.x-8} 1044 L ${c.x-8} 1026 L ${c.x-20} 1026 Z`,C.teal,g);}
  {const c=P7.cards[2],m=character(c.g,c.x-8,1094,.17,{who:'ic3'});pose(m,{Lthigh:-18,Rthigh:18,Larm:20,Rarm:-20});const bg=G({},m.torso.el);bagTSB(bg,96,-60,.42);
    PA(`M ${c.x+22} 1030 L ${c.x+42} 1044 L ${c.x+22} 1058 Z`,C.coral,c.g);}}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.58,15.20,22.62,30.69,39.17,46.90,56.98];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1: hujan; air merembes dari pintu; bangun, mau angkat TV → tunggu ---- */
P1.g.style.display='block';tl.set(P1.g,{display:'block'},0);setCam(P1,360,1140,1.3);
rainOn(P1.rain,0,T[1]);P1.curt.forEach((c,i)=>sway(c,i*.3,2.2,1.4+i*.2));breathe(P1.b,0);
tl.to(P1.min,{r:40,duration:T[1],ease:'none',onUpdate:P1.min.apply},0);
tl.to(P1.flash,{keyframes:{opacity:[0,.9,.1,.8,0]},duration:.5,ease:'none'},A(0,.45));
// "pagi-pagi air sudah masuk ruang tamu"
tl.to(P1.puddle,{opacity:.85,attr:{rx:150,ry:16},duration:1.2,ease:'power1.out'},A(0,1.6));
tl.to(P1.fl.g,{opacity:1,duration:.6},A(0,2.4));tl.fromTo(P1.fl.g,{y:24},{y:-34,duration:T[1]-A(0,2.4),ease:'sine.out',immediateRender:false},A(0,2.4));
waveOn(P1.fl,A(0,2.4),T[1]-A(0,2.4),1.1);tl.to(P1.puddle,{opacity:0,duration:.4},A(0,3.2));
tl.to(P1.sandal,{x:-170,rotation:12,transformOrigin:'50% 50%',duration:T[1]-A(0,2.6),ease:'sine.inOut'},A(0,2.6));
cam(P1,A(0,1.5),470,1260,1.3,1.0,'power2.inOut');
// bangun kaget
tl.to(P1.b.eyes,{sx:1.25,sy:1.25,duration:.12,onUpdate:P1.b.eyes.apply},A(0,2.3));rot(P1.b.head,A(0,2.3),0,.25);face(P1.b,'kaget',A(0,2.3));
sway(P1.b.head,A(0,2.7),-3.4,1.9);tl.to(P1.b.eyes,{keyframes:[{sy:1,duration:3},{sy:.06,duration:.07},{sy:1,duration:.1}],repeat:1,ease:'none',onUpdate:P1.b.eyes.apply},A(0,2.7));
cam(P1,A(0,2.9),440,1190,1.36,1.0,'power2.inOut');
standUp(P1.b,A(0,3.2),.35);
// "Mau buru-buru angkat TV?"
walk(P1.b,A(0,4.0),1.0,(500-190)/1.4);P1.ripples.forEach((r,i)=>tl.fromTo(r,{opacity:.9,attr:{rx:16,ry:4}},{opacity:0,attr:{rx:80,ry:14},duration:.8,ease:'sine.out',immediateRender:false},A(0,4.25)+i*.4));
rot(P1.b.Rarm,A(0,5.0),-82,.3);rot(P1.b.Rfore,A(0,5.0),-28,.3);face(P1.b,'senang',A(0,5.0));cam(P1,A(0,4.6),560,1130,1.35,1.0,'power2.inOut');
// "Tunggu dulu."
pop(P1.stop,A(0,6.06),.38);face(P1.b,'kaget',A(0,6.1));rot(P1.b.Rarm,A(0,6.15),0,.25);rot(P1.b.Rfore,A(0,6.15),0,.25);
tl.to(P1.stop,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},A(0,6.5));face(P1.b,'cemas',A(0,6.6));

/* ---- P2: saklar utama turun; kipas berhenti; kaki basah → jangan pegang colokan ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,600,1180,1.32);
idle(P2.b,T[1]);face(P2.b,'datar',T[1]);
const fanSpin=A(1,1.45)-T[1];tl.fromTo(P2.blades,{rotation:0,svgOrigin:'290 1330'},{rotation:360*Math.round(fanSpin/.25),svgOrigin:'290 1330',duration:Math.round(fanSpin/.25)*.25,ease:'none',immediateRender:false},T[1]);
tl.to(P2.blades,{rotation:'+=420',svgOrigin:'290 1330',duration:1.4,ease:'power2.out'},T[1]+Math.round(fanSpin/.25)*.25);
tl.to(P2.m.disk,{rotation:720,transformOrigin:'50% 50%',duration:A(1,1.45)-T[1],ease:'none'},T[1]);
// "matikan listrik dari meteran"
cam(P2,A(1,.5),640,1010,1.7,.8,'power2.inOut');rot(P2.b.Larm,A(1,.85),135,.35);rot(P2.b.Lfore,A(1,.85),14,.35);
knobOff(P2.m,A(1,1.4));tl.to([P2.lamp.glow,P2.lamp.bulb],{opacity:0,duration:.08},A(1,1.45));tl.to(P2.dim,{opacity:.26,duration:.15},A(1,1.45));
face(P2.b,'senang',A(1,1.7));rot(P2.b.Larm,A(1,2.0),0,.35);rot(P2.b.Lfore,A(1,2.0),0,.35);
// "selagi lantai masih kering" — air mendekat dari kanan
tl.fromTo(P2.wet,{x:1300},{x:860,duration:A(1,4.3)-T[1],ease:'none',immediateRender:false},T[1]);tl.to(P2.wet,{x:-60,duration:.9,ease:'power1.in'},A(1,4.3));
tl.fromTo(P2.wetW,{x:0},{x:-100,duration:1,repeat:Math.ceil((T[2]-T[1])/1),ease:'none',immediateRender:false},T[1]);
cam(P2,A(1,2.3),640,1260,1.28,1.0,'power2.inOut');
// "Kalau kaki sudah basah"
cam(P2,A(1,4.2),600,1430,1.6,.9,'power2.inOut');tl.fromTo(P2.ripple,{opacity:.9,attr:{rx:16,ry:4}},{opacity:0,attr:{rx:90,ry:16},duration:.8,repeat:1,ease:'sine.out',immediateRender:false},A(1,5.0));face(P2.b,'cemas',A(1,5.0));
// "jangan pegang colokan"
tl.to(P2.b.torso,{r:-12,duration:.35,ease:'power2.inOut',onUpdate:P2.b.torso.apply},A(1,5.7));rot(P2.b.Larm,A(1,5.75),40,.35);
pop(P2.warn,A(1,6.0),.3);pop(P2.no,A(1,6.3),.32);face(P2.b,'kaget',A(1,6.35));
rot(P2.b.Larm,A(1,6.55),-10,.2);tl.to(P2.b.torso,{r:0,duration:.25,onUpdate:P2.b.torso.apply},A(1,6.55));

/* ---- P3: barang penting ke plastik → ke atas lemari; air terus naik ---- */
cut(T[2],P2,P3);setCam(P3,560,1250,1.32);
idle(P3.b,T[2]);face(P3.b,'datar',T[2]);
tl.fromTo(P3.fl.g,{y:-20},{y:-150,duration:T[3]-T[2],ease:'none',immediateRender:false},T[2]);waveOn(P3.fl,T[2],T[3]-T[2],1.1);
// "naikkan barang penting ke tempat tinggi"
cam(P3,A(2,.25),880,940,1.45,.9,'power2.inOut');show(P3.arrow,A(2,.9),.3);tl.fromTo(P3.arrow,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':-76},duration:.5,repeat:5,ease:'none',immediateRender:false},A(2,.9));
pop(P3.head,A(2,1.3),.25);pop(P3.star,A(2,1.95),.3);tl.to(P3.star,{rotation:90,transformOrigin:'50% 50%',duration:.6,yoyo:true,repeat:1},A(2,2.2));
// "Dokumen, obat, dan ponsel"
cam(P3,A(2,2.45),470,1290,1.6,.6,'power2.inOut');
[[P3.doc,P3.mDoc,2.78,400,-40],[P3.pill,P3.mPill,3.66,330,-46],[P3.phone,P3.mPhone,4.52,202,-104]].forEach(([it,mi,s,dx,dy])=>{
  tl.to(it,{keyframes:[{x:dx*.5,y:dy-150,duration:.25,ease:'power1.out'},{x:dx,y:dy,scale:.6,duration:.25,ease:'power1.in'}],transformOrigin:'50% 50%'},A(2,s));
  tl.set(it,{opacity:0},A(2,s)+.5);tl.fromTo(mi,{opacity:0,scale:.4,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.22,ease:'back.out(2)',immediateRender:false},A(2,s)+.48);
  tl.fromTo(P3.bag,{scaleY:1},{keyframes:{scaleY:[1,.94,1.03,1]},transformOrigin:'50% 100%',duration:.3,ease:'none',immediateRender:false},A(2,s)+.5);});
// "masukkan ke plastik biar nggak basah"
drawOn(P3.zip,A(2,5.45),.35);face(P3.b,'senang',A(2,5.5));
cam(P3,A(2,5.6),720,1060,1.24,.8,'power2.inOut');walk(P3.b,A(2,5.6),.6,120);tl.to(P3.bag,{x:150,duration:.6,ease:'none'},A(2,5.6));
rot(P3.b.Rarm,A(2,6.15),-150,.4);rot(P3.b.Rfore,A(2,6.15),-20,.4);rot(P3.b.Larm,A(2,6.15),150,.4);rot(P3.b.Lfore,A(2,6.15),20,.4);
tl.to(P3.bag,{x:325,y:-580,duration:.6,ease:'power2.inOut'},A(2,6.15));
rot(P3.b.Rarm,A(2,6.9),0,.3);rot(P3.b.Rfore,A(2,6.9),0,.3);rot(P3.b.Larm,A(2,6.9),0,.3);rot(P3.b.Lfore,A(2,6.9),0,.3);

/* ---- P4: tas siaga di punggung, keluarga keluar, ketuk pintu nenek ---- */
slide(T[3]-.28,P3,P4,'y',72);setCam(P4,430,1250,1.25);
idle(P4.b,T[3]);face(P4.b,'cemas',T[3]);idle(P4.nenek,T[3]);rainOn(P4.rain,T[3],T[4]-T[3]);
tl.fromTo(P4.fl.g,{y:0},{y:-46,duration:A(3,1.3)-T[3],ease:'sine.out',immediateRender:false},T[3]);waveOn(P4.fl,T[3],T[4]-T[3],1.0);
// "bawa tas siaga"
pop(P4.bagOn,A(3,1.84),.3);face(P4.b,'senang',A(3,2.0));
// "ajak keluarga mengungsi"
idle(P4.istri,A(3,2.3));idle(P4.anak,A(3,2.3));show(P4.fam,A(3,2.4),.25);cam(P4,A(3,2.3),330,1260,1.22,.9,'power2.inOut');
walk(P4.istri,A(3,2.45),1.2,-200);walk(P4.anak,A(3,2.45),1.2,-190);face(P4.istri,'senang',A(3,2.6));face(P4.anak,'senang',A(3,2.6));
// "Ketuk juga pintu tetangga"
cam(P4,A(3,3.5),700,1250,1.28,1.0,'power2.inOut');walk(P4.b,A(3,3.4),.8,(650-560)/1.3);
rot(P4.b.Rarm,A(3,4.4),-75,.2);rot(P4.b.Rfore,A(3,4.4),-50,.2);
tl.to(P4.b.Rfore,{keyframes:{r:[-50,-25,-50,-25,-50,-25,-50]},duration:.9,ease:'none',onUpdate:P4.b.Rfore.apply},A(3,4.6));
P4.knock.forEach((k,i)=>tl.fromTo(k,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.3,repeat:2,ease:'none',immediateRender:false},A(3,4.7)+i*.08));
rot(P4.b.Rarm,A(3,5.6),0,.25);rot(P4.b.Rfore,A(3,5.6),0,.25);
// "apalagi yang sudah lansia"
tl.to(P4.door,{scaleX:.12,transformOrigin:'100% 50%',duration:.4,ease:'power2.out'},A(3,5.95));face(P4.nenek,'senang',A(3,6.2));
cam(P4,A(3,6.0),760,1280,1.38,.9,'power2.inOut');rot(P4.b.Rarm,A(3,6.6),-62,.3);rot(P4.b.Rfore,A(3,6.6),-10,.3);
walk(P4.nenek,A(3,7.0),.7,-55);

/* ---- P5: jalan tergenang — cek lubang pakai tongkat, hindari arus, 15 cm ---- */
cut(T[4],P4,P5);setCam(P5,360,1260,1.3);
idle(P5.b,T[4]);face(P5.b,'datar',T[4]);rainOn(P5.rain,T[4],T[5]-T[4]);waveOn(P5.fl,T[4],T[5]-T[4],.9);
tl.fromTo(P5.flow,{x:0},{x:110,duration:1.2,repeat:Math.ceil((T[5]-T[4])/1.2),ease:'none',immediateRender:false},T[4]);
tl.fromTo(P5.fast,{x:0},{x:180,duration:.4,repeat:Math.ceil((T[5]-T[4])/.4),ease:'none',immediateRender:false},T[4]);
tl.fromTo(P5.bucket,{x:0,rotation:0},{x:720,rotation:200,transformOrigin:'50% 50%',duration:1.3,repeat:5,ease:'none',immediateRender:false},T[4]+.2);
tl.fromTo(P5.branch,{x:-80},{x:760,duration:1.1,repeat:6,ease:'none',immediateRender:false},T[4]+.7);
// "Waktu lewat jalan yang tergenang" — jalan pelan, tongkat mengecek
walk(P5.b,A(4,.2),1.15,160);tl.to(P5.b.Rarm,{keyframes:{r:[0,-12,0,-12,0]},duration:1.2,ease:'sine.inOut',onUpdate:P5.b.Rarm.apply},A(4,.2));
rot(P5.b.Rarm,A(4,1.4),-6,.25);show(P5.holeTop,A(4,1.55),.25);pop(P5.ring,A(4,1.6),.3);face(P5.b,'kaget',A(4,1.6));rot(P5.b.Rarm,A(4,1.95),0,.25);
// "hindari arus deras"
cam(P5,A(4,2.0),820,1300,1.3,.9,'power2.inOut');pop(P5.zone,A(4,2.6),.3);face(P5.b,'cemas',A(4,2.4));
// "Air mengalir setinggi lima belas senti"
cam(P5,A(4,3.6),400,1600,1.7,.8,'power2.inOut');show(P5.line,A(4,4.4),.3);pop(P5.dim,A(4,5.04),.35);
tl.to(P5.line,{opacity:.3,duration:.25,yoyo:true,repeat:3},A(4,5.4));
// "bisa menjatuhkan orang dewasa"
cam(P5,A(4,6.2),930,1300,1.32,.7,'power2.inOut');show(P5.ghW,A(4,6.3),.25);idle(P5.ghost,A(4,6.3));face(P5.ghost,'kaget',A(4,6.6));
tl.to(P5.gh,{rotation:78,x:150,transformOrigin:'50% 100%',duration:.6,ease:'power2.in'},A(4,6.75));hide(P5.ghW,A(4,7.6),.3);

/* ---- P6: air surut — jangan nyalakan, petugas cek, buang makanan basah ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,470,1150,1.3);
idle(P6.b,T[5]);face(P6.b,'senang',T[5]);idle(P6.pet,T[5]);
tl.fromTo(P6.fl.g,{y:0,opacity:1},{y:70,opacity:0,duration:1.3,ease:'power1.in',immediateRender:false},T[5]+.1);waveOn(P6.fl,T[5],1.6,1);
tl.fromTo(P6.rays,{opacity:0},{opacity:1,duration:.8,immediateRender:false},A(5,.5));tl.to(P6.sun,{attr:{r:56},duration:1,yoyo:true,repeat:5,ease:'sine.inOut'},T[5]);
// "jangan langsung nyalakan listrik"
cam(P6,A(5,1.3),380,1080,1.55,.8,'power2.inOut');rot(P6.b.Larm,A(5,1.55),128,.35);rot(P6.b.Lfore,A(5,1.55),14,.35);
pop(P6.no,A(5,2.3),.32);face(P6.b,'kaget',A(5,2.35));rot(P6.b.Larm,A(5,2.65),0,.25);rot(P6.b.Lfore,A(5,2.65),0,.25);face(P6.b,'datar',A(5,3.0));
// "Minta petugas cek dulu"
cam(P6,A(5,3.3),300,1150,1.33,.9,'power2.inOut');hide(P6.no,A(5,3.4),.3);walk(P6.pet,A(5,3.4),1.1,(90+260)/1.35);
rot(P6.pet.Rarm,A(5,4.5),-135,.35);rot(P6.pet.Rfore,A(5,4.5),-10,.35);
tl.to(P6.led,{attr:{fill:'#5FE07A'},duration:.05,yoyo:true,repeat:5},A(5,4.85));pop(P6.ok,A(5,5.0),.32);face(P6.b,'senang',A(5,5.0));
rot(P6.pet.Rarm,A(5,5.6),0,.3);rot(P6.pet.Rfore,A(5,5.6),0,.3);
// "dan buang makanan yang kena air banjir"
cam(P6,A(5,5.25),810,1310,1.45,.8,'power2.inOut');walk(P6.b,A(5,5.1),.5,(590-520)/1.35);
[[P6.bread,5.75,300,0],[P6.noodle,6.15,190,-6],[P6.rice,6.55,120,-14]].forEach(([f,s,dx,dy])=>{
  tl.to(f,{keyframes:[{x:dx*.5,y:dy-170,rotation:-60,duration:.22,ease:'power1.out'},{x:dx,y:dy+70,rotation:-140,duration:.22,ease:'power1.in'}],transformOrigin:'50% 50%'},A(5,s));tl.set(f,{opacity:0},A(5,s)+.44);
  tl.to(P6.lid,{rotation:-24,transformOrigin:'0% 100%',duration:.1,yoyo:true,repeat:1},A(5,s)+.38);rot(P6.b.Rarm,A(5,s)-.1,-60,.15);rot(P6.b.Rarm,A(5,s)+.12,0,.18);});
P6.drops.forEach(d=>tl.to(d,{opacity:0,duration:.2},A(5,6.0)));

/* ---- P7: TV peta banjir Bali → urutan 3 langkah → ruang tamu tenang (loop ke P1) ---- */
cut(T[6],P6,P7);setCam(P7,650,1060,2.0);
breathe(P7.b,T[6]);face(P7.b,'senang',T[6]);rainOn(P7.rain,T[6],T[7]-T[6]);P7.curt.forEach((c,i)=>sway(c,T[6]+i*.3,2.2,1.4+i*.2));
tl.set(P7.tvOn,{opacity:1},T[6]);tl.fromTo(P7.tv,{scaleY:.02,transformOrigin:'50% 50%'},{scaleY:1,duration:.25,ease:'power2.out',immediateRender:false},T[6]);
// "banjir di Bali merendam lebih dari seratus titik"
P7.dots.forEach((d,i)=>{const t=A(6,1.2)+i*(2.5/P7.dots.length);tl.fromTo(d,{opacity:0,y:-30},{opacity:.95,y:0,duration:.22,ease:'bounce.out',immediateRender:false},t);});
count(P7.cnt,A(6,1.2),0,120,2.5,v=>String(Math.round(v)),'power1.inOut');
tl.fromTo(P7.cnt,{scale:1},{scale:1.25,transformOrigin:'50% 50%',duration:.18,yoyo:true,repeat:1,immediateRender:false},A(6,3.75));
// "Ingat urutannya"
hide([P7.map,P7.cnt],A(6,4.2),.3);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT URUTANNYA':'BANJIR BALI · SEP 2025';}},A(6,4.3));}
[5.64,6.78,7.8].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke ruang tamu, bapak tertidur lagi
cam(P7,A(6,8.75),360,1140,1.3,1.0,'power2.inOut');blink(P7.b,A(6,8.9));
rot(P7.b.head,A(6,9.25),10,.5);tl.to(P7.b.eyes,{sy:.08,duration:.3,onUpdate:P7.b.eyes.apply},A(6,9.3));tl.to(P7.b.mouth,{attr:{d:MOUTH.datar},duration:.2},A(6,9.3));
tl.to(P7.tvOn,{opacity:0,duration:.3},T[7]-.55);
tl.to({},{duration:.01},DUR-.01);
