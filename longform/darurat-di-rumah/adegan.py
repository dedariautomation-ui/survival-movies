# Adegan PEMBUKA dan PENUTUP "Darurat di Rumah" (dibaca naskah.py lewat exec). CSS/JS umum disalin dari video pertama.
CSS_AB = '''
.ab-dim{position:absolute;inset:0;background:rgba(15,22,44,.78);z-index:25;opacity:0}
.ab-big{position:absolute;left:0;right:0;top:150px;z-index:27;text-align:center;font-family:"Archivo",sans-serif;opacity:0}
.ab-big .k{color:#ffb23e;font-weight:860;font-size:40px;letter-spacing:.28em;text-transform:uppercase}
.ab-big .j{color:#fff;font-weight:900;font-stretch:80%;font-size:168px;line-height:.98;text-transform:uppercase;letter-spacing:-.02em;margin-top:16px;text-shadow:0 12px 0 rgba(10,14,30,.4)}
.ab-big .s{color:#FFF3DC;font-weight:640;font-size:46px;margin-top:26px}
.ab-stat{position:absolute;right:110px;top:150px;width:720px;z-index:27;font-family:"Archivo",sans-serif;background:rgba(18,25,48,.94);border-radius:32px;padding:34px 44px 40px;border-top:8px solid #ffb23e;opacity:0;box-shadow:0 18px 50px rgba(10,14,30,.35)}
.ab-stat .n{color:#ffb23e;font-weight:900;font-stretch:84%;font-size:190px;line-height:1}
.ab-stat .t{color:#fff;font-weight:720;font-size:42px;line-height:1.2;margin-top:8px}
.ab-stat .src{color:#9fb0cf;font-weight:600;font-size:26px;margin-top:16px;letter-spacing:.04em}
.ab-tiles{position:absolute;left:90px;right:90px;top:290px;z-index:27;display:flex;gap:26px;justify-content:center}
.ab-tile{flex:1;background:#19223f;border-radius:28px;border-top:8px solid #ffb23e;padding:26px 20px 34px;text-align:center;font-family:"Archivo",sans-serif;opacity:0;box-shadow:0 18px 50px rgba(10,14,30,.35)}
.ab-tile b{display:block;color:#ffb23e;font-weight:900;font-size:190px;line-height:1;font-stretch:84%}
.ab-tile span{display:block;color:#fff;font-weight:840;font-size:50px;line-height:1.08;text-transform:uppercase;font-stretch:84%;margin-top:18px;min-height:112px}
.ab-head{position:absolute;left:0;right:0;top:160px;z-index:27;text-align:center;font-family:"Archivo",sans-serif;color:#ffb23e;font-weight:860;font-size:44px;letter-spacing:.22em;text-transform:uppercase;opacity:0}
.ab-panel{position:absolute;right:70px;top:120px;width:700px;z-index:27;font-family:"Archivo",sans-serif;background:rgba(18,25,48,.95);border-radius:32px;padding:32px 40px 36px;border-top:8px solid #ffb23e;opacity:0;box-shadow:0 18px 50px rgba(10,14,30,.35)}
.ab-panel h3{margin:0 0 6px;color:#ffb23e;font-weight:860;font-size:30px;letter-spacing:.12em;text-transform:uppercase}
.ab-panel small{display:block;color:#9fb0cf;font-weight:600;font-size:25px;margin-bottom:10px}
.ab-row{display:flex;align-items:center;gap:20px;margin-top:17px;opacity:0}
.ab-row i{flex:none;width:46px;height:46px;border-radius:13px;background:#3F9A6B;position:relative}
.ab-row i:after{content:"";position:absolute;left:15px;top:7px;width:12px;height:23px;border:solid #fff;border-width:0 6px 6px 0;transform:rotate(45deg)}
.ab-row p{margin:0;color:#fff;font-weight:720;font-size:38px;line-height:1.15;font-stretch:94%}
.ab-num{display:flex;align-items:center;gap:26px;margin-top:20px;opacity:0}
.ab-num b{flex:none;width:210px;text-align:center;background:#ffb23e;color:#19223f;font-weight:900;font-size:76px;border-radius:20px;padding:6px 0;font-stretch:88%}
.ab-num p{margin:0;color:#fff;font-weight:720;font-size:36px;line-height:1.15}
.ab-num p small{display:block;color:#9fb0cf;font-size:25px;font-weight:600;margin:4px 0 0}
'''
JS_UMUM = r'''
const wt=(i,w)=>{const x=WT[i].find(x=>x[0].toLowerCase().replace(/[^a-z0-9]/g,'').startsWith(w));if(!x)throw new Error('kata tak ketemu: '+w);return x[1];};
'''

PEMBUKA = dict(id='a-pembuka', judul='Pembuka — Darurat di Rumah', perkakas_dari=('banjir', 'banjir.js'), mulai=.5, ekor=1.0, css=CSS_AB,
    vo=['Rumah itu tempat paling aman. Tapi justru di rumah, keadaan darurat sering datang tanpa aba-aba.',
        ('Sepanjang {2025|dua ribu dua puluh lima}, pemadam kebakaran Denpasar saja menangani {190|seratus sembilan puluh} kebakaran.', .5),
        ('Dan menurut badan siaga bencana Amerika, api bisa mengancam nyawa hanya dalam {2 menit|dua menit}.', .45),
        ('Di video ini, kita bahas *lima keadaan darurat* sehari-hari, lengkap dengan langkahnya, satu per satu.', .6),
        ('Gas bocor.', .5), ('Kebakaran rumah.', .28), ('Gempa bumi.', .28), ('Tersedak.', .28), ('Dan digigit anjing.', .28),
        ('Tonton sampai habis, karena di akhir ada daftar barang dan nomor yang sebaiknya ada di *setiap rumah*.', .55)],
    scene_js=JS_UMUM + r"""
const P1=scene('pembuka');{const p=P1.g;Object.assign(P1,livingRoom(P1));P1.b=character(p,190,1660,1.4,{who:'bapak'});sit(P1.b);
  P1.smoke=[0,1,2].map(i=>CI(650+i*26,880-i*30,26+i*8,'#8E8E94',p,{opacity:0}));}
P1.g.style.display='block';setCam(P1,330,1130,1.12);
P1.curt.forEach((c,i)=>sway(c,i*.3,1.2,1.8+i*.2));breathe(P1.b,0);face(P1.b,'senang',0);
cam(P1,.2,560,1150,.98,V[1]-.2,'sine.inOut');
face(P1.b,'kaget',wt(0,'justru'));tl.to(P1.flash,{keyframes:{opacity:[0,.9,.1,.8,0]},duration:.5,ease:'none'},wt(0,'justru'));
standUp(P1.b,wt(0,'justru')+.3);face(P1.b,'cemas',V[1]);
cam(P1,V[1],700,1140,.95,V[3]-V[1],'sine.inOut');
""",
    extra_js=r"""
function LF_EXTRA(M,el){
  const pop=(d,at,o={})=>M.fromTo(d,{opacity:0,y:40,scale:.9,...o},{opacity:1,y:0,scale:1,duration:.5,ease:'back.out(1.7)',immediateRender:false},at);
  const s1=el('ab-stat','<div class="n">190</div><div class="t">kebakaran ditangani pemadam Denpasar sepanjang 2025</div><div class="src">Data Damkarmat Kota Denpasar, Desember 2025</div>');
  pop(s1,wt(1,'190')-.15);M.to(s1,{opacity:0,x:60,duration:.3},V[2]-.25);
  const s2=el('ab-stat','<div class="n" style="font-size:150px">2 MENIT</div><div class="t">api sudah bisa mengancam nyawa</div><div class="src">Ready.gov, badan siaga bencana Amerika Serikat</div>');
  pop(s2,wt(2,'2')-.15);M.to(s2,{opacity:0,x:60,duration:.3},V[3]-.3);
  const dim=el('ab-dim');M.to(dim,{opacity:1,duration:.5},V[3]-.25);
  const big=el('ab-big','<div class="k">Mode Bertahan · Edisi Panjang</div><div class="j">Darurat<br>di Rumah</div><div class="s">5 keadaan darurat sehari-hari, langkah demi langkah</div>');
  M.fromTo(big,{opacity:0,scale:1.15,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},V[3]);
  M.to(big,{opacity:0,y:-40,duration:.35,ease:'power2.in'},V[4]-.45);
  const hd=el('ab-head','Yang kita bahas');M.fromTo(hd,{opacity:0},{opacity:1,duration:.3,immediateRender:false},V[4]-.15);
  const tiles=el('ab-tiles');['Gas bocor','Kebakaran rumah','Gempa bumi','Tersedak','Digigit anjing'].forEach((t,i)=>{const d=el('ab-tile',`<b>${i+1}</b><span>${t}</span>`,tiles);pop(d,V[4+i]-.05);});
  M.to([hd,tiles,dim],{opacity:0,duration:.4},LF.dur-.75);
}""",
    sfx_extra=[['thunder', 'W0justru', .8], ['pop', 'W0justru+.3', .8], ['whoosh', 'W1_190-.3', .4, .8], ['thud', 'W1_190', .7], ['crackle', 'V1+.4', 6, .5],
               ['whoosh', 'W2_2-.3', .4, .8], ['thud', 'W2_2', .7], ['whoosh', 'V3-.3', .6, 1.2], ['thud', 'V3+.1', 1],
               ['pop', 'V4', 1], ['pop', 'V5', 1], ['pop', 'V6', 1], ['pop', 'V7', 1], ['pop', 'V8', 1], ['ding', 'V9+.2', .6]])

PENUTUP = dict(id='z-penutup', judul='Penutup — Rumah Siaga', perkakas_dari=('banjir', 'banjir.js'), mulai=.7, ekor=2.2, css=CSS_AB,
    vo=['Lima keadaan darurat, satu kesamaan: beberapa menit pertama itu yang *paling menentukan*.',
        ('Jadi siapkan rumahmu dari sekarang. Ini daftar yang dianjurkan {BMKG|be em ka ge}.', .5),
        ('Satu alat pemadam api ringan, dan pelajari cara pakainya.', .45), ('Kotak {P3K|pe tiga ka}.', .3), ('Senter dan radio.', .3),
        ('Air dan makanan cadangan.', .3), ('Dan lemari tinggi yang sudah diikat ke dinding.', .3),
        ('Lalu simpan nomor ini di ponselmu.', .6),
        ('{112|Satu satu dua} untuk keadaan darurat, di daerah yang layanannya sudah aktif.', .35),
        ('{119|Satu satu sembilan} untuk ambulans.', .3), ('{135|Satu tiga lima} untuk Pertamina.', .3),
        ('Tambahkan juga nomor damkar dan puskesmas terdekat.', .35),
        ('Kirim video ini ke grup keluarga, supaya satu rumah tahu harus berbuat apa. Sampai jumpa di *Mode Bertahan* berikutnya.', .7)],
    scene_js=JS_UMUM + r"""
const P1=scene('penutup');{const p=P1.g;Object.assign(P1,livingRoom(P1));P1.b=character(p,170,1660,1.4,{who:'bapak'});
  P1.apar=G({opacity:0},p);const a=G({},G({transform:'translate(560,1660) scale(1.25)'},P1.apar));P1.aparIn=a;R(-34,-190,68,190,'#D8402E',22,a);R(-14,-222,28,36,'#2B2B30',6,a);R(-40,-232,60,14,'#2B2B30',6,a);LN('M 14 -214 C 60 -214 66 -160 60 -110','#2B2B30',9,a);R(-24,-130,48,54,'#FFFDF5',6,a);TX(0,-94,'APAR',15,'#D8402E',a,{'font-weight':800});}
P1.g.style.display='block';setCam(P1,560,1150,1.0);
P1.curt.forEach((c,i)=>sway(c,i*.3,1.2,1.8+i*.2));idle(P1.b,0);face(P1.b,'senang',0);
cam(P1,.2,900,1140,.95,V[1]-.2,'sine.inOut');
tl.set(P1.apar,{opacity:1},V[2]);tl.fromTo(P1.aparIn,{y:-500},{y:0,duration:.6,ease:'bounce.out',immediateRender:false},V[2]);
rot(P1.b.Larm,V[2]+.1,-40,.4);rot(P1.b.Larm,V[2]+1.4,0,.5);
rot(P1.b.Rarm,V[7]+.2,-150,.4);rot(P1.b.Rfore,V[7]+.2,-50,.4);
rot(P1.b.Rarm,V[12],-160,.35);rot(P1.b.Rfore,V[12],-20,.35);tl.to(P1.b.Rfore,{r:-50,duration:.35,yoyo:true,repeat:9,ease:'sine.inOut',onUpdate:P1.b.Rfore.apply},V[12]+.4);
""",
    extra_js=r"""
function LF_EXTRA(M,el){
  const pop=(d,at)=>M.fromTo(d,{opacity:0,x:40},{opacity:1,x:0,duration:.45,ease:'power3.out',immediateRender:false},at);
  const chip=el('lf-chip','<b>PENUTUP</b><span>Rumah siaga</span>');M.fromTo(chip,{opacity:0,x:-40},{opacity:1,x:0,duration:.4,immediateRender:false},.4);
  const p1=el('ab-panel','<h3>Siapkan di rumah</h3><small>Disarikan dari anjuran BMKG</small>');
  const rows=['APAR kecil + tahu cara pakainya','Kotak P3K','Senter dan radio','Air dan makanan cadangan','Lemari tinggi diikat ke dinding'].map(t=>el('ab-row','<i></i><p>'+t+'</p>',p1));
  pop(p1,V[1]+.3);rows.forEach((r,i)=>{pop(r,V[2+i]);M.fromTo(r.querySelector('i'),{scale:0},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},V[2+i]+.25);});
  M.to(p1,{opacity:0,x:60,duration:.3},V[7]-.3);
  const p2=el('ab-panel','<h3>Simpan di ponselmu</h3><small>Nomor darurat Indonesia</small>');
  const nums=[['112','Darurat umum<small>di daerah yang layanannya sudah aktif</small>'],['119','Ambulans<small>layanan darurat medis</small>'],['135','Pertamina<small>kebocoran dan keluhan elpiji</small>'],['+','Damkar dan puskesmas terdekat<small>cari dan simpan sekarang</small>']].map(([n,t])=>el('ab-num',`<b>${n}</b><p>${t}</p>`,p2));
  pop(p2,V[7]);[8,9,10,11].forEach((v,i)=>{pop(nums[i],V[v]);M.fromTo(nums[i].querySelector('b'),{scale:.6},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},V[v]);});
  M.to(p2,{opacity:0,x:60,duration:.3},V[12]-.3);
  const dim=el('ab-dim');M.to(dim,{opacity:1,duration:.5},V[12]-.2);M.to(chip,{opacity:0,duration:.3},V[12]-.2);
  const big=el('ab-big','<div class="k">Mode Bertahan</div><div class="j" style="font-size:150px">Kirim ke<br>grup keluarga</div><div class="s">Satu rumah tahu harus berbuat apa</div>');
  M.fromTo(big,{opacity:0,scale:1.15,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},V[12]);
}""",
    sfx_extra=[['whoosh', 'V1+.2', .5, .8], ['thud', 'V2+.35', 1]] + [['pop', f'V{i}', .8] for i in range(2, 7)] + [['ding', f'V{i}+.25', .45] for i in range(2, 7)]
              + [['whoosh', 'V7-.2', .5, .8]] + [['pop', f'V{i}', 1] for i in range(8, 12)] + [['whoosh', 'V12-.3', .6, 1.2], ['thud', 'V12+.1', 1], ['ding', 'V12+.5', .8]])
