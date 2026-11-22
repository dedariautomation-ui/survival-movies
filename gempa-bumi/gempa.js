/* ---------- perkakas episode: gempa ---------- */
function bagTSB(par,x,y,s=1){const o=G({transform:`translate(${x},${y}) scale(${s})`},par),b=G({},o);
  PA('M -120 -150 C -120 -230 120 -230 120 -150','none',b,{stroke:'#B4553A','stroke-width':20});
  R(-160,-160,320,330,C.coral,56,b);R(-160,-160,320,70,'#C8603F',40,b);EL(0,-150,128,26,'#5A2A1F',b);
  R(-120,20,240,130,'#C8603F',30,b);R(-70,-40,140,52,C.gold,10,b);TX(0,-6,'TAS SIAGA',26,C.ink,b,{'font-weight':800});
  LN('M -120 85 L 120 85','#9E4A33',5,b);return {o,b};}
/* jongkok: paha memendek, kaki tetap utuh, telapak tetap di lantai */
const CRA=.3,CRY=128;
function crouch(ch){[ch.Lthigh,ch.Rthigh].forEach(j=>{j.sy=CRA;j.apply();});[ch.Lfoot,ch.Rfoot].forEach(j=>{j.sy=1/CRA;j.apply();});ch.root.y=CRY;ch.root.apply();}
const legJ=ch=>[ch.Lthigh,ch.Rthigh,ch.Lshin,ch.Rshin,ch.Lfoot,ch.Rfoot,ch.root];
function crouchTo(ch,at,d=.45){const up=()=>legJ(ch).forEach(j=>j.apply()),e='power2.inOut';
  tl.to([ch.Lthigh,ch.Rthigh],{sy:CRA,duration:d,ease:e,onUpdate:up},at);tl.to([ch.Lshin,ch.Rshin],{sy:1,duration:d,ease:e,onUpdate:up},at);
  tl.to([ch.Lfoot,ch.Rfoot],{sy:1/CRA,duration:d,ease:e,onUpdate:up},at);tl.to(ch.root,{y:CRY,duration:d,ease:e,onUpdate:up},at);}
function standUp(ch,at,d=.4){const up=()=>legJ(ch).forEach(j=>j.apply()),e='power2.out';
  tl.to(legJ(ch).slice(0,6),{sy:1,duration:d,ease:e,onUpdate:up},at);tl.to(ch.root,{y:0,duration:d,ease:e,onUpdate:up},at);}
const headGuard=(ch,at,d=.3)=>{rot(ch.Rarm,at,-150,d);rot(ch.Rfore,at,-60,d);rot(ch.Larm,at,150,d);rot(ch.Lfore,at,60,d);};
const armsDown=(ch,at,d=.3)=>['Rarm','Rfore','Larm','Lfore'].forEach(k=>rot(ch[k],at,0,d));
/* guncangan kamera berulang; amplitudo per segmen */
function quake(sc,at,dur,amp=10){const n=Math.max(1,Math.round(dur/.3));
  tl.to(sc.cam,{keyframes:{ox:[0,amp,-amp*.7,amp*.5,-amp*.9,amp*.3,0],oy:[0,-amp*.5,amp*.6,-amp*.4,amp*.3,-amp*.2,0]},duration:.3,repeat:n-1,ease:'none',onUpdate:sc.apply},at);}
/* goyang benda (grup tanpa transform) */
function jiggle(el,at,dur,amt,{period=.26,origin='50% 100%',prop='rotation'}={}){const n=Math.max(2,Math.round(dur/period)),arr=[0];
  for(let i=0;i<n;i++)arr.push((i%2?-1:1)*amt*(.65+.35*Math.abs(Math.sin(i*1.7+amt))));arr.push(0);
  tl.fromTo(el,{[prop]:0,transformOrigin:origin},{keyframes:{[prop]:arr},duration:dur,ease:'none',immediateRender:false},at);}
function swingJ(j,at,dur,amt,period=.5){const n=Math.max(2,Math.round(dur/period)),arr=[];for(let i=0;i<n;i++)arr.push((i%2?-1:1)*amt);arr.push(0);
  tl.to(j,{keyframes:{r:arr},duration:dur,ease:'none',onUpdate:j.apply},at);}
function drawOn(path,at,d=.5){const L=N('path',{d:path.getAttribute('d')},defsS).getTotalLength();path.setAttribute('stroke-dasharray',L);path.setAttribute('stroke-dashoffset',L);
  tl.to(path,{attr:{'stroke-dashoffset':0},duration:d,ease:'power2.out'},at);}
function dustFall(list,at,dur){list.forEach((d,i)=>{const t=at+(i*.37)%1.1;tl.fromTo(d,{y:0,opacity:0},{y:420+(i%3)*90,keyframes:{opacity:[0,.8,.8,0]},duration:1.6,repeat:Math.max(0,Math.floor((dur-(t-at))/1.6)-1),ease:'none',immediateRender:false},t);});}
const mkDust=(p,xs,y)=>xs.map(x=>G({},p,{})).map((g,i)=>{CI(xs[i],y+(i%4)*14,4+(i%3)*2,C.sand,g,{opacity:.9});return g;});
function lamp(p,x,cordTop,y){LN(`M${x} ${cordTop} L${x} ${y}`,C.ink,4,p);const lg=G({},p),j=J(lg,x,y);LN('M0 0 L0 0',C.ink,1,lg);
  PA('M -66 50 L -28 0 L 28 0 L 66 50 Z',C.gold,lg);CI(0,60,20,C.flame,lg);CI(0,70,200,'url(#warmG)',lg);return j;}
const PALM=(g,col=C.white)=>{R(-30,-8,60,60,col,18,g);[-27,-9,9,27].forEach((x,i)=>R(x-8,-60+(i===0||i===3?14:0),16,62,col,8,g));R(-58,4,18,46,col,9,g,{transform:'rotate(-32 -49 27)'});};
function bubble(p,cx,cy,r){const w=G({opacity:0},p);CI(cx-r*.7,cy+r*1.02,16,C.white,w);CI(cx-r*.95,cy+r*1.28,9,C.white,w);
  CI(cx,cy+8,r+6,C.deep,w,{opacity:.25});CI(cx,cy,r,C.white,w);const cid='bc'+(MID++),cp=N('clipPath',{id:cid},defsS);CI(cx,cy,r-8,'#fff',cp);
  const inn=G({'clip-path':`url(#${cid})`},w);R(cx-r,cy-r,2*r,2*r,'#F3E2C0',0,inn);R(cx-r,cy+r*.55,2*r,r,'#B98A64',0,inn);return {w,inn};}
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20251117);
function waves(p,x0,x1,y,col,amp=14,len=80){let d=`M ${x0} ${y}`;for(let x=x0;x<x1;x+=len)d+=` Q ${x+len/4} ${y-amp} ${x+len/2} ${y} T ${x+len} ${y}`;d+=` L ${x1} ${y+40} L ${x0} ${y+40} Z`;return PA(d,col,G({},p));}

/* kamar tidur malam — dipakai P1 & P7 agar akhir video kembali ke awal (loop) */
function bedroom(sc){const p=sc.g,o={};room(p,'#30466B',1660,'#5E4B43');R(-900,-900,2900,150,'#263A5A',0,p);
  // jendela malam
  R(190,620,230,270,C.cream,12,p);R(206,636,198,238,'#0C1628',6,p);o.moon=CI(350,700,30,C.cream,p);CI(338,692,26,'#0C1628',p);
  o.stars=stars(p,[[240,670,4],[290,730,3],[260,800,4],[380,790,3],[320,840,3]]);R(300,636,8,238,C.cream,0,p);R(206,750,198,8,C.cream,0,p);
  // TV dinding
  R(548,648,424,344,'#141A26',16,p);o.scr=R(564,664,392,312,'#0E1522',6,p);o.tvOn=G({opacity:0},p);
  {const cid='tv'+(MID++),cp=N('clipPath',{id:cid},defsS);R(564,664,392,312,'#fff',6,cp);o.tv=G({'clip-path':`url(#${cid})`},o.tvOn);R(564,664,392,312,'#16243A',6,o.tv);}
  o.glare=PA('M 600 664 L 680 664 L 600 760 Z',C.white,p,{opacity:.06});R(740,992,40,24,'#141A26',4,p);
  // pintu
  R(1030,1060,250,600,C.wood2,10,p);R(1050,1080,210,580,C.wood,8,p);CI(1080,1380,12,C.gold,p);
  // ranjang
  R(10,1170,44,490,C.wood2,12,p);R(10,1500,560,160,C.wood2,10,p);R(36,1420,540,86,C.cream,24,p);
  R(220,1406,356,100,'#4E7FA0',24,p);R(60,1376,150,60,C.white,26,p);
  // meja samping: gelas + jam digital
  R(610,1430,170,230,C.wood,10,p);R(624,1480,142,10,C.wood2,3,p);R(624,1560,142,10,C.wood2,3,p);
  o.glass=G({},p);R(636,1356,44,74,'#BFE3F0',8,o.glass,{opacity:.75});o.water=R(640,1384,36,42,'#7CC4D4',6,o.glass);
  R(696,1384,76,46,'#141A26',8,p);o.clock=TX(734,1417,'00:12',27,C.coral,p,{'font-family':DIGI});
  o.lamp=lamp(p,470,-900,560);
  o.crack=LN('M 1000 520 L 970 610 L 1000 660 L 955 760 L 985 820',C.deep,6,p,{opacity:.8});
  o.dust=mkDust(p,[150,260,380,470,560,690,800,900,990],360);
  return o;}

/* ============ PANGGUNG 1 — kamar tidur malam: lantai goyang ============ */
const P1=scene('goyang');{const p=P1.g;Object.assign(P1,bedroom(P1));
  P1.b=character(p,470,1700,1.4,{who:'bapak'});sit(P1.b);
  P1.stop=G({opacity:0},G({transform:'translate(970,1170)'},p));CI(0,0,92,C.coral,P1.stop);CI(0,0,80,'none',P1.stop,{stroke:C.white,'stroke-width':8});PALM(G({transform:'translate(0,4) scale(.95)'},P1.stop));
  P1.shake=R(-900,-900,2900,3500,'#0C1628',0,p,{opacity:0});}

/* ============ PANGGUNG 2 — ruang tengah: merunduk, buku & figura jatuh ============ */
const P2=scene('merunduk');{const p=P2.g;room(p,'#3B5479',1660,'#7A5E4C');R(-900,-900,2900,150,'#2F4566',0,p);
  EL(600,1700,420,60,'#C86545',p,{opacity:.55});
  P2.shelf=G({},p);R(20,880,300,780,C.wood2,10,P2.shelf);[1080,1280,1480].forEach(y=>R(34,y,272,14,C.wood,3,P2.shelf));
  [[50,1000,C.teal],[96,1010,C.gold],[140,995,C.coral],[200,1200,'#8DB86A'],[250,1210,C.cream],[60,1400,C.blue],[110,1410,C.coral]].forEach(([x,y,c])=>R(x,y,38,1080-y+(y>1300?400:y>1100?200:0),c,4,P2.shelf));
  const book=(x,y,w,h,c)=>{const g=G({},p);R(x,y,w,h,c,5,g);R(x+6,y+12,w-12,8,sh(c,.75),2,g);return g;};
  P2.books=[book(186,990,42,90,C.mint),book(232,1004,40,76,C.rust),book(150,1196,46,84,C.gold)];
  P2.frame=G({},p);LN('M 520 760 L 470 830 M 520 760 L 570 830',C.ink,3,P2.frame);R(430,830,180,140,C.wood,8,P2.frame);R(446,846,148,108,'#BFDDE3',4,P2.frame);
  PA('M 446 954 L 500 890 L 540 930 L 566 900 L 594 954 Z','#8DB86A',P2.frame);CI(560,876,12,C.gold,P2.frame);
  P2.plant=G({},p);R(880,1540,120,120,C.rust,18,P2.plant);['M 940 1540 C 900 1440 860 1420 830 1400','M 940 1540 C 950 1420 990 1380 1010 1360','M 940 1540 C 930 1450 930 1400 940 1340'].forEach(d=>LN(d,'#5C9C6A',16,P2.plant));
  P2.lamp=lamp(p,700,-900,520);
  P2.crack=LN('M 260 1680 L 380 1700 L 430 1690 L 560 1720',C.deep,6,p,{opacity:.7});
  P2.dust=mkDust(p,[120,300,420,560,700,820,940,1040],330);
  P2.b=character(p,640,1700,1.4,{who:'bapak-rnd'});}

/* ============ PANGGUNG 3 — meja kokoh: berlindung; inset bantal ============ */
const P3=scene('berlindung');{const p=P3.g;room(p,'#3D5579',1660,'#6E5548');R(-900,-900,2900,150,'#30466B',0,p);
  R(980,620,240,300,C.cream,12,p);R(996,636,208,268,'#0C1628',6,p);stars(p,[[1040,690,4],[1120,760,3],[1170,700,3]]);
  P3.lamp=lamp(p,560,-900,560);
  R(290,1250,30,400,sh(C.wood2,.8),6,p);R(770,1250,30,400,sh(C.wood2,.8),6,p);
  P3.b=character(p,1080,1700,1.1,{who:'bapak-meja'});crouch(P3.b);pose(P3.b,{Rarm:-150,Rfore:-60,Larm:150,Lfore:60});
  P3.table=G({},p);R(200,1190,680,44,C.wood,10,P3.table);R(200,1222,680,14,C.wood2,4,P3.table);R(230,1234,34,456,C.wood2,8,P3.table);R(816,1234,34,456,C.wood2,8,P3.table);
  P3.vase=G({},p);PA('M 340 1190 C 320 1150 330 1110 352 1096 L 352 1080 L 372 1080 L 372 1096 C 394 1110 404 1150 384 1190 Z',C.teal,P3.vase);LN('M 362 1080 C 350 1040 330 1030 320 1010 M 362 1080 C 370 1040 392 1030 404 1012','#5C9C6A',6,P3.vase);
  P3.cup=G({},p);R(690,1140,50,50,C.cream,10,P3.cup);LN('M 740 1152 C 762 1152 762 1178 740 1178',C.cream,7,P3.cup);
  P3.booksT=G({},p);R(500,1160,120,30,C.coral,5,P3.booksT);R(510,1132,100,28,C.gold,5,P3.booksT);
  P3.dust=mkDust(p,[260,380,520,640,760,880],340);
  P3.bub=bubble(p,720,1235,132);P3.mini=character(P3.bub.inn,720,1335,.34,{who:'mini3'});crouch(P3.mini);
  P3.pillow=G({opacity:0},P3.bub.inn);R(660,1158,120,44,C.white,22,P3.pillow);R(660,1158,120,44,'none',22,P3.pillow,{stroke:'#C9D4D8','stroke-width':4});}

/* ============ PANGGUNG 4 — pegangan; jauhi jendela & lemari tinggi ============ */
const P4=scene('pegangan');{const p=P4.g;room(p,'#3E567B',1660,'#6E5548');R(-900,-900,2900,150,'#30466B',0,p);
  R(40,640,340,440,C.cream,12,p);R(58,658,304,404,'#132036',6,p);stars(p,[[110,720,4],[230,800,3],[300,700,4]]);
  P4.glass=G({},p);R(58,658,304,404,'#9FC4DA',6,P4.glass,{opacity:.18});PA('M 90 680 L 150 680 L 90 760 Z',C.white,P4.glass,{opacity:.25});
  R(202,658,14,404,C.cream,0,p);R(58,850,304,12,C.cream,0,p);
  P4.cracks=['M 140 760 L 180 800 L 172 850 L 214 890','M 180 800 L 240 780 L 300 820','M 172 850 L 110 900 L 90 980','M 214 890 L 280 960 L 330 1040','M 214 890 L 250 870'].map(d=>LN(d,C.white,4,p,{opacity:.9}));
  P4.shards=[[150,900],[240,940],[300,1000],[120,980],[200,1040]].map(([x,y],i)=>{const g=G({opacity:0},p);PA(`M ${x} ${y} l ${18+i*3} ${-26} l ${10} ${34} Z`,'#CFE6F0',g);return g;});
  P4.zoneW=G({opacity:0},p);EL(210,1660,240,40,'none',P4.zoneW,{stroke:C.coral,'stroke-width':8,'stroke-dasharray':'26 18'});
  P4.zoneL=G({opacity:0},p);EL(1030,1660,220,40,'none',P4.zoneL,{stroke:C.coral,'stroke-width':8,'stroke-dasharray':'26 18'});
  P4.ward=G({},p);R(880,640,300,1020,C.wood2,12,P4.ward);R(900,660,126,980,C.wood,8,P4.ward);R(1034,660,126,980,C.wood,8,P4.ward);CI(1014,1150,10,C.gold,P4.ward);CI(1046,1150,10,C.gold,P4.ward);
  P4.box=G({},P4.ward);R(930,560,170,80,C.sand,8,P4.box);R(930,590,170,10,'#C9B68E',0,P4.box);
  P4.warn=G({opacity:0},G({transform:'translate(1030,880)'},p));PA('M 0 -86 L 84 64 L -84 64 Z',C.gold,P4.warn,{stroke:C.ink,'stroke-width':8,'stroke-linejoin':'round'});R(-8,-40,16,62,C.ink,6,P4.warn);CI(0,42,9,C.ink,P4.warn);
  R(380,1280,26,400,sh(C.wood2,.8),6,p);R(730,1280,26,400,sh(C.wood2,.8),6,p);
  P4.b=character(p,560,1700,1.0,{who:'bapak-pgn'});crouch(P4.b);pose(P4.b,{Larm:150,Lfore:60,Rarm:-72,Rfore:-8});
  P4.table=G({},p);R(320,1240,500,40,C.wood,10,P4.table);R(320,1270,500,12,C.wood2,4,P4.table);R(340,1282,30,408,C.wood2,8,P4.table);R(766,1282,30,408,C.wood2,8,P4.table);
  P4.grip=G({},p);EL(781,1550,24,20,C.skin,P4.grip);[0,1,2].forEach(i=>R(758,1530+i*13,46,11,sh(C.skin,1.08),5,P4.grip));
  P4.grip2=[0,1].map(i=>PA(`M ${812+i*14} ${1520-i*10} A ${30+i*16} ${30+i*16} 0 0 1 ${812+i*14} ${1580+i*10}`,'none',p,{stroke:C.gold,'stroke-width':5,'stroke-linecap':'round',opacity:0}));
  P4.lamp=lamp(p,580,-900,600);
  P4.dust=mkDust(p,[100,250,400,560,700,860,1000,1120],380);}

/* ============ PANGGUNG 5 — apartemen: kompor mati, tas siaga, tangga (bukan lift) ============ */
const P5=scene('keluar');{const p=P5.g;room(p,'#D9C29A',1660,'#8E6B52');R(-900,-900,2900,150,'#C9B08A',0,p);
  for(let y=1180;y<1300;y+=40)R(-200,y,620,3,'#C9B68E',0,p);
  P5.shelf=G({},p);R(-20,900,330,22,C.wood2,6,P5.shelf);[[0,C.gold],[70,C.coral],[140,C.teal],[220,C.cream]].forEach(([x,c])=>R(x,820,52,80,c,8,P5.shelf));
  R(-200,1300,620,40,C.cream,8,p);R(-190,1340,600,320,'#5D7C8A',0,p);R(-160,1370,250,260,'#6C8D9B',10,p);
  R(130,1288,140,14,C.ink,5,p);
  P5.flame=G({},p);[170,200,230].forEach((x,i)=>PA(`M ${x} 1288 C ${x-14} 1268 ${x-6} 1248 ${x} 1236 C ${x+6} 1248 ${x+14} 1268 ${x} 1288 Z`,i===1?'#6FB6FF':'#3E8EE8',P5.flame));
  R(120,1236,160,30,'#3A4A5E',12,p);LN('M 280 1250 L 360 1240',C.ink,10,p);
  P5.steam=[0,1,2].map(i=>{const g=G({},p);LN(`M ${170+i*30} 1220 C ${160+i*30} 1190 ${185+i*30} 1170 ${172+i*30} 1140`,C.steam,6,g,{opacity:.8});return g;});
  P5.knob=G({},G({transform:'translate(300,1372)'},p));CI(0,0,26,C.ink,P5.knob);R(-4,-24,8,22,C.cream,3,P5.knob);
  R(620,1080,80,14,C.metal,5,p);P5.bagHang=G({},p);bagTSB(P5.bagHang,660,1270,.5);
  // lift
  R(740,980,300,680,'#9AA6A8',10,p);P5.liftL=G({},p);R(760,1000,128,660,C.metal,4,P5.liftL);P5.liftR=G({},p);R(892,1000,128,660,C.metal,4,P5.liftR);
  R(752,900,276,64,C.ink,10,p);TX(890,946,'LIFT',40,C.cream,p,{'font-family':"'Rubik',sans-serif",'font-weight':800});
  R(1056,1220,46,110,C.ink,8,p);P5.lup=PA('M 1079 1238 L 1093 1262 L 1065 1262 Z',C.gold,p);P5.ldn=PA('M 1079 1310 L 1093 1286 L 1065 1286 Z',C.gold,p);
  P5.noLift=G({opacity:0},p);CI(890,1320,170,'none',P5.noLift,{stroke:C.coral,'stroke-width':22});LN('M 770 1200 L 1010 1440',C.coral,26,P5.noLift);
  // tangga turun + papan arah
  R(1140,960,250,100,'#3F9A6B',12,p);TX(1265,1024,'TANGGA ↓',38,C.white,p,{'font-family':"'Rubik',sans-serif",'font-weight':800});
  R(1140,1660,900,600,'#6A4F3E',0,p);for(let i=0;i<9;i++)R(1140+i*90,1660+i*50,90,600,i%2?'#9C7A5E':'#8E6B52',0,p);
  LN('M 1150 1460 L 1980 1920',C.ink,10,p);[0,1,2,3,4,5,6,7,8].forEach(i=>LN(`M ${1150+i*92} ${1460+i*51} L ${1150+i*92} ${1660+i*51}`,C.ink,5,p));
  P5.wrap=G({},p);P5.b=character(P5.wrap,430,1700,1.4,{who:'bapak-out'});
  P5.bagOn=G({opacity:0},P5.b.torso.el);bagTSB(P5.bagOn,96,-60,.42);
  P5.dust=mkDust(p,[100,300,500,700,900,1100],300);}

/* ============ PANGGUNG 6 — subuh: tanah lapang; pantai → tempat tinggi ============ */
const P6=scene('lapangan');{const p=P6.g;R(-900,-900,4200,2400,'url(#skyDawn)',0,p);
  P6.sun=CI(760,1250,90,'#FFD877',G({},p));
  P6.clouds=[[200,560,1],[900,480,.8],[1700,600,1.1],[2300,520,.9]].map(([x,y,s])=>{const g=G({},p);[[0,0,60],[50,-20,48],[100,0,56]].forEach(([dx,dy,r])=>CI(x+dx*s,y+dy*s,r*s,C.white,g,{opacity:.85}));return g;});
  P6.birds=[[300,760],[360,720],[420,780]].map(([x,y])=>{const g=G({},p);LN(`M ${x-18} ${y-8} Q ${x-8} ${y-14} ${x} ${y} Q ${x+8} ${y-14} ${x+18} ${y-8}`,C.ink,4,g);return g;});
  // bukit & pantai (kanan)
  PA('M 1880 1660 L 2120 1180 C 2220 980 2300 860 2360 840 C 2440 860 2560 1020 2680 1200 L 2900 1660 Z','#6FA06A',p);
  PA('M 2160 1660 L 2300 1300 C 2340 1200 2380 1180 2420 1220 L 2600 1660 Z','#5C8D5A',p);
  P6.flag=G({},p);LN('M 2360 840 L 2360 700',C.ink,6,G({},p));PA('M 2362 704 L 2450 726 L 2362 750 Z',C.coral,P6.flag);
  R(1260,1250,700,500,'#5AABB8',0,p);P6.waveA=waves(p,1100,2200,1270,'#7CC4D4',12,70);P6.waveB=waves(p,1100,2200,1330,'#9FD6E0',10,90);
  PA('M 1500 1660 C 1560 1500 1700 1460 1900 1480 L 1960 1660 Z',C.sand,p);
  {const h=G({transform:'translate(1700,1480)'},p);R(-70,-90,140,90,C.cream,6,h);PA('M -86 -86 L 0 -150 L 86 -86 Z',C.rust,h);R(-18,-56,36,56,C.wood2,4,h);}
  P6.path=LN('M 1770 1460 C 1900 1400 1990 1300 2080 1200 C 2160 1110 2240 960 2330 860',C.white,8,p,{'stroke-dasharray':'22 16',opacity:0});
  P6.arrow=G({opacity:0},p);PA('M 2330 820 L 2370 880 L 2296 872 Z',C.white,P6.arrow);
  P6.miniW=G({},p);P6.mini=character(P6.miniW,1760,1480,.32,{who:'mini6'});P6.miniBag=G({},P6.mini.torso.el);bagTSB(P6.miniBag,96,-60,.42);
  // tanah lapang (kiri)
  R(-900,1250,2160,500,'#9CC47A',0,p);R(-900,1660,4200,800,'#86B064',0,p);
  for(let i=0;i<14;i++){const x=-120+i*95,y=1300+(i*37)%320;LN(`M ${x} ${y} l -6 -18 M ${x} ${y} l 6 -20`,'#6F9C50',4,p);}
  P6.trees=[[1000,1340],[1150,1310]].map(([x,y])=>{const g=G({},p);R(x-12,y-160,24,160,C.wood2,6,g);CI(x,y-200,80,'#5C9C6A',g);CI(x-40,y-170,56,'#6FAE78',g);return g;});
  P6.nb=[character(p,960,1420,.62,{who:'tetangga1',shirt:C.coral,hair:'#4A3A30'}),character(p,1060,1440,.6,{who:'tetangga22',shirt:C.gold,long:true})];
  // tiang listrik + kabel
  P6.pole=G({},p);R(110,520,36,1140,C.wood2,8,P6.pole);R(40,600,180,20,C.wood2,6,P6.pole);[60,200].forEach(x=>CI(x,594,8,C.metal,P6.pole));
  P6.wires=G({},p);LN('M 60 594 Q -300 700 -700 600 M 200 594 Q 520 720 900 640 M 60 594 Q 330 760 900 700',C.ink,3,P6.wires);
  P6.sparks=[[70,580],[200,578]].map(([x,y])=>{const g=G({opacity:0},p);PA(`M ${x} ${y-30} L ${x+8} ${y-8} L ${x+30} ${y} L ${x+8} ${y+8} L ${x} ${y+30} L ${x-8} ${y+8} L ${x-30} ${y} L ${x-8} ${y-8} Z`,'#FFF3A0',g);return g;});
  // tembok bata retak
  P6.wall=G({},p);R(250,1330,320,330,'#C86545',6,P6.wall);for(let r=0;r<6;r++)for(let c=0;c<5;c++)R(250+c*64+(r%2?32:0)-((r%2&&c===4)?32:0),1330+r*55,62,53,'none',2,P6.wall,{stroke:'#9E4A33','stroke-width':4});
  P6.wcrack=LN('M 410 1330 L 390 1400 L 430 1460 L 400 1540 L 440 1660',C.ink,6,p);
  P6.bricks=[[300,1330],[470,1330],[520,1385]].map(([x,y])=>{const g=G({opacity:0},p);R(x,y,58,48,'#C86545',4,g);return g;});
  P6.b=character(p,430,1720,1.35,{who:'bapak-lap'});P6.bagOn=G({},P6.b.torso.el);bagTSB(P6.bagOn,96,-60,.42);}

/* ============ PANGGUNG 7 — kamar lagi: TV peta Bali 547 gempa + 3 kata ============ */
const P7=scene('peta');{const p=P7.g;Object.assign(P7,bedroom(P7));
  P7.b=character(p,470,1700,1.4,{who:'bapak'});sit(P7.b);P7.crack.setAttribute('opacity',0);
  const tv=P7.tv;R(564,664,392,52,'#0C1628',0,tv);P7.head=TX(760,700,'GEMPA BALI 2025',26,C.gold,tv,{'font-family':DIGI});
  P7.map=G({},tv);P7.mapIn=G({transform:'translate(760,820) scale(.78)'},P7.map);
  PA('M -200 -40 C -150 -70 -60 -70 0 -70 C 70 -72 130 -80 170 -60 C 200 -45 205 -10 185 15 C 160 40 110 45 80 60 C 60 70 50 85 55 100 C 50 120 10 125 0 108 C -5 95 20 80 10 70 C -40 50 -120 30 -200 -20 Z','#5C9C6A',P7.mapIn,{stroke:C.mint,'stroke-width':4});
  PA('M -20 -40 C 20 -60 60 -50 90 -30 C 60 -20 20 -20 -20 -40 Z','#4C8458',P7.mapIn);
  P7.dots=[];for(let i=0;i<64;i++){let x,y;const side=rnd();if(side<.45){x=-210+rnd()*420;y=-130+rnd()*50;}else if(side<.85){x=-220+rnd()*440;y=40+rnd()*110;}else{x=-200+rnd()*400;y=-60+rnd()*110;}
    P7.dots.push(CI(x,y,4+rnd()*5,C.coral,P7.mapIn,{opacity:0}));}
  P7.cnt=TX(760,962,'0',46,C.white,tv,{'font-family':DIGI});
  P7.cards=[0,1,2].map(i=>{const x=640+i*120,g=G({opacity:0},tv),c=G({},g);R(x-52,762,104,140,C.cream,14,c);R(x-52,872,104,30,[C.gold,C.mint,C.coral][i],0,c);TX(x,896,String(i+1),24,C.ink,c,{'font-family':DIGI});return {g:c,x};});
  {const c0=P7.cards[0],m=character(c0.g,c0.x,866,.2,{who:'ic1'});crouch(m);pose(m,{Rarm:-150,Rfore:-60,Larm:150,Lfore:60});}
  {const c1=P7.cards[1];R(c1.x-46,786,92,10,C.wood,3,c1.g);R(c1.x-42,796,8,72,C.wood2,2,c1.g);R(c1.x+34,796,8,72,C.wood2,2,c1.g);const m=character(c1.g,c1.x,866,.15,{who:'ic2'});crouch(m);pose(m,{Rarm:-150,Rfore:-60,Larm:150,Lfore:60});}
  {const c2=P7.cards[2];R(c2.x+4,780,20,92,C.wood2,4,c2.g);EL(c2.x+14,826,22,18,C.skin,c2.g);[0,1,2].forEach(k=>R(c2.x-10,808+k*12,44,10,sh(C.skin,1.08),5,c2.g));R(c2.x-44,820,40,22,C.skin,10,c2.g);}}

/* ================= KOREOGRAFI — beat = A(k, detik dalam paragraf k), k = 0..6 ================= */
const T=[0,7.35,13.11,20.57,27.31,34.49,41.75,50.51];
const OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;

/* ---- P1: tengah malam, lampu berayun, lari ke pintu → STOP ---- */
tl.set(P1.g,{display:'block'},0);setCam(P1,560,1120,1.3);
idle(P1.b,0);P1.stars.forEach((s,i)=>tl.to(s,{opacity:.25,duration:.7+i*.13,yoyo:true,repeat:-1,ease:'sine.inOut'},i*.2));
quake(P1,A(0,1.0),.6,4);quake(P1,A(0,1.6),A(0,6.6)-A(0,1.6),11);
face(P1.b,'kaget',A(0,1.1));
swingJ(P1.lamp,A(0,1.0),T[1]-A(0,1.0),16,.55);
jiggle(P1.glass,A(0,1.2),T[1]-A(0,1.2)-.3,28,{period:.3,prop:'x'});jiggle(P1.water,A(0,1.2),T[1]-A(0,1.2)-.3,6,{period:.26,origin:'50% 100%'});
drawOn(P1.crack,A(0,2.0),.6);dustFall(P1.dust,A(0,1.4),T[1]-A(0,1.4));
cam(P1,A(0,1.1),520,1150,1.45,1.6,'power2.inOut');
// "Refleks kamu lari keluar?"
standUp(P1.b,A(0,3.95),.35);rot(P1.b.Rarm,A(0,4.0),-40,.25);rot(P1.b.Larm,A(0,4.0),40,.25);
walk(P1.b,A(0,4.3),1.0,200);cam(P1,A(0,4.3),800,1170,1.45,1.3,'power2.inOut');
// "Tahan dulu."
pop(P1.stop,A(0,5.85),.38);face(P1.b,'cemas',A(0,5.9));rot(P1.b.Rarm,A(0,5.9),-95,.25);rot(P1.b.Rfore,A(0,5.9),-30,.25);rot(P1.b.Larm,A(0,6.0),0,.25);
tl.to(P1.stop,{scale:1.08,transformOrigin:'50% 50%',duration:.25,yoyo:true,repeat:2,ease:'sine.inOut'},A(0,6.3));

/* ---- P2: merunduk — buku & figura jatuh ---- */
slide(T[1]-.28,P1,P2,'x',96);setCam(P2,560,1180,1.3);
idle(P2.b,T[1]);face(P2.b,'cemas',T[1]);quake(P2,T[1]+.45,T[2]-T[1]-.6,10);
swingJ(P2.lamp,T[1],T[2]-T[1],14,.5);jiggle(P2.plant,T[1],T[2]-T[1],6);jiggle(P2.shelf,T[1],T[2]-T[1],1.6,{period:.3});
jiggle(P2.frame,T[1],A(1,3.0)-T[1],8,{origin:'50% 0%',period:.34});dustFall(P2.dust,T[1],T[2]-T[1]);
// "merunduk"
crouchTo(P2.b,A(1,1.35),.4);cam(P2,A(1,1.3),620,1340,1.6,1.0,'power2.inOut');face(P2.b,'datar',A(1,1.5));
headGuard(P2.b,A(1,2.3));
[[0,1.7,-70,-30],[1,2.2,80,40],[2,2.8,-90,-20]].forEach(([i,s,r,dx])=>{const bk=P2.books[i],fy=[570,580,380][i];
  tl.to(bk,{keyframes:[{rotation:r*.2,duration:.12},{x:dx,y:fy,rotation:r,duration:.55,ease:'bounce.out'}],transformOrigin:'50% 100%'},A(1,s));});
tl.to(P2.frame,{y:640,rotation:22,transformOrigin:'50% 0%',duration:.42,ease:'power2.in'},A(1,3.2));tl.to(P2.frame,{rotation:84,duration:.25,ease:'bounce.out'},A(1,3.62));
drawOn(P2.crack,A(1,3.7),.5);face(P2.b,'kaget',A(1,3.65));

/* ---- P3: berlindung di bawah meja; inset bantal ---- */
cut(T[2],P2,P3);setCam(P3,800,1400,1.35);
idle(P3.b,T[2]);face(P3.b,'cemas',T[2]);quake(P3,T[2]+.05,T[3]-T[2]-.1,9);
swingJ(P3.lamp,T[2],T[3]-T[2],12,.5);dustFall(P3.dust,T[2],T[3]-T[2]);
jiggle(P3.table,T[2],T[3]-T[2],7,{prop:'x',period:.3});jiggle(P3.cup,T[2],T[3]-T[2],10,{prop:'x',period:.24});jiggle(P3.booksT,T[2],T[3]-T[2],5,{period:.28});
jiggle(P3.vase,T[2],A(2,1.4)-T[2],10,{period:.24});
// "berlindung di bawah meja"
{const dx=-600;tl.to(P3.b.root,{x:dx/1.1,duration:1.1,ease:'power1.inOut',onUpdate:P3.b.root.apply},A(2,.3));tl.to(P3.b.sd,{x:dx,duration:1.1,ease:'power1.inOut'},A(2,.3));
  tl.fromTo(P3.b.torso,{r:0},{keyframes:{r:[0,5,-5,5,0]},duration:1.1,ease:'none',onUpdate:P3.b.torso.apply,immediateRender:false},A(2,.3));}
cam(P3,A(2,.3),540,1420,1.45,1.2,'power2.inOut');
tl.to(P3.vase,{keyframes:[{rotation:-40,duration:.2},{x:-150,y:470,rotation:-95,duration:.55,ease:'bounce.out'}],transformOrigin:'50% 100%'},A(2,1.5));face(P3.b,'kaget',A(2,1.6));
face(P3.b,'datar',A(2,2.3));
// "Kalau nggak ada meja" → inset
pop(P3.bub.w,A(2,2.8),.4,'20% 90%');idle(P3.mini,A(2,2.8));
headGuard(P3.mini,A(2,4.24),.3);
tl.fromTo(P3.pillow,{y:-150,opacity:0},{y:0,opacity:1,duration:.4,ease:'back.out(1.8)',immediateRender:false},A(2,6.5));face(P3.mini,'senang',A(2,6.7));

/* ---- P4: pegangan kaki meja; jendela retak, lemari oleng ---- */
cut(T[3],P3,P4);setCam(P4,700,1480,1.9);
idle(P4.b,T[3]);face(P4.b,'datar',T[3]);quake(P4,T[3]+.05,A(3,6.1)-T[3],9);
swingJ(P4.lamp,T[3],T[4]-T[3]-.5,12,.5);dustFall(P4.dust,T[3],T[4]-T[3]-.6);
jiggle(P4.table,T[3],A(3,6.1)-T[3],6,{prop:'x',period:.3});jiggle(P4.grip,T[3],A(3,6.1)-T[3],6,{prop:'x',period:.3});
tl.to(P4.b.root,{keyframes:{x:[0,6,-6,6,-6,5,-5,0]},duration:A(3,6.1)-T[3],ease:'none',onUpdate:P4.b.root.apply},T[3]);
P4.grip2.forEach((g,i)=>tl.fromTo(g,{opacity:0},{keyframes:{opacity:[0,1,0]},duration:.6,repeat:3,ease:'none',immediateRender:false},A(3,.1)+i*.2));
tl.to(P4.grip,{scale:.92,transformOrigin:'50% 50%',duration:.15,yoyo:true,repeat:5},A(3,.0));
// "Jauhi jendela, kaca"
cam(P4,A(3,2.9),250,900,1.6,.9,'power2.inOut');
P4.cracks.forEach((c,i)=>drawOn(c,A(3,3.65)+i*.08,.35));pop(P4.zoneW,A(3,3.8),.3);
P4.shards.forEach((s,i)=>{tl.set(s,{opacity:1},A(3,4.45)+i*.05);tl.to(s,{y:700-i*40,rotation:(i%2?1:-1)*120,transformOrigin:'50% 50%',duration:.7,ease:'power2.in'},A(3,4.45)+i*.05);tl.to(s,{opacity:0,duration:.1},A(3,5.1)+i*.05);});
tl.to(P4.glass,{opacity:0,duration:.2},A(3,4.45));
// "dan lemari tinggi"
cam(P4,A(3,5.0),1030,1040,1.45,.8,'power2.inOut');
jiggle(P4.ward,A(3,5.15),1.1,4.5,{period:.36,origin:'50% 100%'});pop(P4.warn,A(3,5.4),.35);pop(P4.zoneL,A(3,5.5),.3);
tl.to(P4.box,{keyframes:[{x:40,rotation:12,duration:.25},{x:160,y:1060,rotation:110,duration:.6,ease:'power2.in'}],transformOrigin:'50% 100%'},A(3,5.6));
cam(P4,A(3,6.2),640,1200,1.25,.7,'power2.inOut');face(P4.b,'cemas',A(3,6.0));

/* ---- P5: kompor mati, ambil tas, lewat tangga — bukan lift ---- */
slide(T[4]-.28,P4,P5,'y',72);setCam(P5,380,1200,1.4);
idle(P5.b,T[4]);face(P5.b,'cemas',T[4]);quake(P5,T[4]+.45,.6,4);jiggle(P5.shelf,T[4],.9,2,{period:.3});
flicker(P5.flame,T[4]);P5.steam.forEach((s,i)=>drift(s,T[4]+i*.4,{y:-120,dur:1.6,peak:.7}));
tl.to([P5.lup,P5.ldn],{opacity:.2,duration:.4,yoyo:true,repeat:-1,ease:'steps(1)'},T[4]);
face(P5.b,'datar',A(4,0.9));
// "Matikan kompor"
rot(P5.b.Larm,A(4,1.55),62,.3);rot(P5.b.Lfore,A(4,1.55),18,.3);cam(P5,A(4,1.4),330,1240,1.55,.7,'power2.inOut');
tl.to(P5.knob,{rotation:-90,transformOrigin:'50% 50%',duration:.25,ease:'back.out(2)'},A(4,1.85));
tl.to(P5.flame,{opacity:0,duration:.18},A(4,1.95));P5.steam.forEach(s=>tl.to(s,{display:'none',duration:0},A(4,2.75)));
rot(P5.b.Larm,A(4,2.3),0,.3);rot(P5.b.Lfore,A(4,2.3),0,.3);
// "ambil tas siaga"
cam(P5,A(4,2.6),540,1220,1.45,.7,'power2.inOut');rot(P5.b.Rarm,A(4,2.77),-80,.25);
tl.to(P5.bagHang,{x:-80,y:40,scale:.4,opacity:0,transformOrigin:'50% 50%',duration:.35,ease:'power2.in'},A(4,2.95));
pop(P5.bagOn,A(4,3.25),.3);rot(P5.b.Rarm,A(4,3.3),0,.25);face(P5.b,'senang',A(4,3.35));
// "keluar pelan-pelan"
walk(P5.b,A(4,3.87),1.5,(860-430)/1.4);cam(P5,A(4,3.9),860,1230,1.4,1.4,'power2.inOut');
// "Jangan pakai lift"
pop(P5.noLift,A(4,5.55),.32);face(P5.b,'datar',A(4,5.6));
tl.to(P5.b.head,{keyframes:{r:[0,-10,10,-10,8,0]},duration:.7,ease:'none',onUpdate:P5.b.head.apply},A(4,5.65));
walk(P5.b,A(4,6.35),.95,(1260-860)/1.4);tl.to(P5.wrap,{y:150,duration:.75,ease:'power1.in'},A(4,6.55));cam(P5,A(4,6.3),1060,1280,1.4,.9,'power2.inOut');

/* ---- P6: subuh di tanah lapang; pantai → naik ke tempat tinggi ---- */
slide(T[5]-.28,P5,P6,'x',96);setCam(P6,470,1170,1.45);
idle(P6.b,T[5]);face(P6.b,'senang',T[5]);P6.nb.forEach((n,i)=>idle(n,T[5]+i*.4));
tl.fromTo(P6.sun,{y:0},{y:-170,duration:T[6]-T[5],ease:'sine.out',immediateRender:false},T[5]);
P6.clouds.forEach((c,i)=>tl.fromTo(c,{x:0},{x:60+i*20,duration:T[6]-T[5],ease:'none',immediateRender:false},T[5]));
P6.birds.forEach((b,i)=>{tl.fromTo(b,{x:0,y:0},{x:900,y:-120-i*20,duration:5.5,ease:'none',immediateRender:false},T[5]+i*.15);tl.to(b,{scaleY:.4,transformOrigin:'50% 50%',duration:.18,yoyo:true,repeat:-1},T[5]);});
P6.trees.forEach((t,i)=>tl.fromTo(t,{rotation:-2,transformOrigin:'50% 100%'},{rotation:2,duration:1.3+i*.3,yoyo:true,repeat:-1,ease:'sine.inOut',immediateRender:false},T[5]));
tl.fromTo(P6.waveA,{x:0},{x:-70,duration:1.1,repeat:-1,ease:'none',immediateRender:false},T[5]);tl.fromTo(P6.waveB,{x:0},{x:90,duration:1.5,repeat:-1,ease:'none',immediateRender:false},T[5]);
// "Cari tanah lapang"
walk(P6.b,A(5,.25),1.2,(690-430)/1.35);cam(P6,A(5,.3),470,1110,1.22,1.4,'power2.inOut');
// "jauh dari tiang listrik dan tembok"
jiggle(P6.pole,A(5,1.6),2.2,2.2,{period:.4});jiggle(P6.wires,A(5,1.6),2.2,6,{prop:'y',period:.35});
P6.sparks.forEach((s,i)=>[0,.35].forEach(d=>{const t=A(5,1.95)+i*.18+d;tl.fromTo(s,{scale:.3,opacity:0,transformOrigin:'50% 50%'},{keyframes:{scale:[.3,1.3,.6],opacity:[0,1,0]},duration:.3,ease:'none',immediateRender:false},t);}));
jiggle(P6.wall,A(5,2.5),.9,1.4,{period:.22});drawOn(P6.wcrack,A(5,2.85),.35);
P6.bricks.forEach((b,i)=>{tl.set(b,{opacity:1},A(5,2.95)+i*.1);tl.to(b,{y:300-i*40,rotation:(i%2?1:-1)*70,transformOrigin:'50% 50%',duration:.5,ease:'bounce.out'},A(5,2.95)+i*.1);});
face(P6.b,'kaget',A(5,2.0));face(P6.b,'senang',A(5,3.0));
// "Rumah dekat pantai?"
cam(P6,A(5,3.5),1880,1180,1.25,.9,'power2.inOut');
// "Langsung naik ke tempat tinggi"
show(P6.path,A(5,5.1),.3);tl.fromTo(P6.path,{attr:{'stroke-dashoffset':0}},{attr:{'stroke-dashoffset':-76},duration:.5,repeat:-1,ease:'none',immediateRender:false},A(5,5.1));show(P6.arrow,A(5,5.9),.2);
walk(P6.mini,A(5,5.3),1.9,(2300-1760)/.32);tl.to(P6.miniW,{y:-600,duration:1.9,ease:'none'},A(5,5.3));
cam(P6,A(5,5.4),2160,1040,1.3,1.4,'power2.inOut');tl.to(P6.flag,{scaleX:.8,transformOrigin:'0% 50%',duration:.3,yoyo:true,repeat:-1,ease:'sine.inOut'},T[5]);
face(P6.mini,'senang',A(5,6.9));

/* ---- P7: TV peta Bali → 3 kata → kamar tenang (loop ke P1) ---- */
cut(T[6],P6,P7);setCam(P7,760,900,1.9);
idle(P7.b,T[6]);face(P7.b,'senang',T[6]);P7.stars.forEach((s,i)=>tl.to(s,{opacity:.25,duration:.7+i*.13,yoyo:true,repeat:-1,ease:'sine.inOut'},T[6]+i*.2));
tl.set(P7.tvOn,{opacity:1},T[6]);tl.fromTo(P7.tv,{scaleY:.02,transformOrigin:'50% 50%'},{scaleY:1,duration:.25,ease:'power2.out',immediateRender:false},T[6]);
// "Bali diguncang lebih dari lima ratus gempa"
P7.dots.forEach((d,i)=>{const t=A(6,.6)+i*(2.3/P7.dots.length);tl.fromTo(d,{opacity:0,attr:{r:1}},{opacity:.9,attr:{r:+d.getAttribute('r')},duration:.18,ease:'back.out(3)',immediateRender:false},t);});
count(P7.cnt,A(6,.6),0,547,2.3,v=>Math.round(v).toLocaleString('id-ID'),'power1.inOut');
tl.fromTo(P7.cnt,{scale:1},{scale:1.25,transformOrigin:'50% 50%',duration:.18,yoyo:true,repeat:1,immediateRender:false},A(6,2.95));
tl.to(P7.map,{keyframes:{x:[0,3,-3,2,0]},duration:.4,repeat:4,ease:'none'},A(6,.6));
// "Ingat tiga kata ini"
hide([P7.map,P7.cnt],A(6,3.5),.3);{const o={v:0};tl.to(o,{v:1,duration:.05,onUpdate(){P7.head.textContent=o.v>.5?'INGAT 3 KATA':'GEMPA BALI 2025';}},A(6,3.6));}
[5.0,5.75,6.6].forEach((s,i)=>{tl.set(P7.cards[i].g.parentNode,{opacity:1},A(6,s));pop(P7.cards[i].g,A(6,s),.38);});
// kembali ke kamar tenang
cam(P7,A(6,7.3),560,1120,1.3,1.3,'power2.inOut');
tl.to(P7.tvOn,{opacity:0,duration:.3},T[7]-.55);
tl.to({},{duration:.01},DUR-.01);
