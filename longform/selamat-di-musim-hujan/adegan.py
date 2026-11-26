# Adegan baru: PEMBUKA dan PENUTUP (dibaca oleh naskah.py lewat exec). Memakai mesin + perkakas banjir.js (livingRoom, rainBox, bagTSB).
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
PEMBUKA = dict(id='a-pembuka', judul='Pembuka — Selamat di Musim Hujan', perkakas_dari=('banjir', 'banjir.js'), mulai=.5, ekor=1.0, css=CSS_AB,
    vo=['Musim hujan datang lagi. Di Bali, BMKG memperkirakan puncaknya {Februari 2027|Februari dua ribu dua puluh tujuh}.',
        ('Dan menurut BNPB, dari tiga ribu lebih bencana di Indonesia sepanjang {2025|dua ribu dua puluh lima}, {99 persen|sembilan puluh sembilan persen} dipicu cuaca: banjir, longsor, dan angin kencang.', .5),
        ('Di video ini, kita bahas *lima keadaan darurat* yang paling mungkin kamu alami musim ini, lengkap dengan langkahnya, satu per satu.', .6),
        ('Banjir.', .5), ('Tanah longsor.', .28), ('Angin kencang.', .28), ('Listrik padam.', .28), ('Dan tersengat listrik.', .28),
        ('Tonton sampai habis, karena di akhir ada *daftar siaga* yang bisa langsung kamu siapkan malam ini.', .55)],
    scene_js=JS_UMUM + r'''
const P1=scene('pembuka');{const p=P1.g;Object.assign(P1,livingRoom(P1));P1.b=character(p,250,1660,1.4,{who:'bapak'});
  P1.fl=flood(p,1660,{op:.7,amp:9});P1.fl.g.setAttribute('opacity',0);}
P1.g.style.display='block';setCam(P1,330,1130,1.12);
rainOn(P1.rain,0,DURB);P1.curt.forEach((c,i)=>sway(c,i*.3,2.2,1.4+i*.2));idle(P1.b,0);face(P1.b,'datar',0);
pose(P1.b,{head:-8});
cam(P1,.2,560,1150,.98,V[1]-.2,'sine.inOut');
tl.to(P1.flash,{keyframes:{opacity:[0,.9,.1,.8,0]},duration:.5,ease:'none'},1.0);face(P1.b,'kaget',1.05);face(P1.b,'cemas',2.2);
tl.to(P1.flash,{keyframes:{opacity:[0,.8,.1,.6,0]},duration:.5,ease:'none'},V[1]+2.2);
tl.to(P1.fl.g,{opacity:1,duration:.8},V[1]+3);tl.fromTo(P1.fl.g,{y:24},{y:-30,duration:8,ease:'sine.out',immediateRender:false},V[1]+3);waveOn(P1.fl,V[1]+3,DURB,1.1);
cam(P1,V[1],700,1140,.95,V[2]-V[1],'sine.inOut');
''',
    extra_js=r'''
function LF_EXTRA(M,el){
  const pop=(d,at,o={})=>M.fromTo(d,{opacity:0,y:40,scale:.9,...o},{opacity:1,y:0,scale:1,duration:.5,ease:'back.out(1.7)',immediateRender:false},at);
  // 1) prakiraan BMKG
  const s1=el('ab-stat','<div class="t" style="margin-top:0;color:#ffb23e;font-size:30px;letter-spacing:.12em;font-weight:860">PUNCAK MUSIM HUJAN · BALI</div><div class="n" style="font-size:118px;margin-top:10px">FEB 2027</div><div class="src">Prakiraan BMKG Wilayah III, Oktober 2026</div>');
  pop(s1,wt(0,'bmkg')-.1);M.to(s1,{opacity:0,x:60,duration:.3},V[1]-.25);
  // 2) 99 persen
  const s2=el('ab-stat','<div class="n">99%</div><div class="t">dari 3.176 bencana di Indonesia sepanjang 2025 dipicu cuaca</div><div class="src">Data BNPB, Desember 2025</div>');
  pop(s2,wt(1,'99')-.15);M.to(s2,{opacity:0,x:60,duration:.3},V[2]-.3);
  // 3) judul
  const dim=el('ab-dim');M.to(dim,{opacity:1,duration:.5},V[2]-.25);
  const big=el('ab-big','<div class="k">Mode Bertahan · Edisi Panjang</div><div class="j">Selamat di<br>Musim Hujan</div><div class="s">5 keadaan darurat, langkah demi langkah</div>');
  M.fromTo(big,{opacity:0,scale:1.15,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},V[2]);
  M.to(big,{opacity:0,y:-40,duration:.35,ease:'power2.in'},V[3]-.45);
  // 4) lima bab
  const hd=el('ab-head','Yang kita bahas');M.fromTo(hd,{opacity:0},{opacity:1,duration:.3,immediateRender:false},V[3]-.15);
  const tiles=el('ab-tiles');['Banjir','Tanah longsor','Angin kencang','Listrik padam','Tersengat listrik'].forEach((t,i)=>{const d=el('ab-tile',`<b>${i+1}</b><span>${t}</span>`,tiles);pop(d,V[3+i]-.05);});
  M.to([hd,tiles,dim],{opacity:0,duration:.4},LF.dur-.75);
}''',
    sfx_extra=[['rain', 0, 'DUR', .6], ['thunder', 1.0, .9], ['thunder', 'V1+2.2', .7], ['stream', 'V1+3', 8, .35],
               ['pop', 'W0bmkg', .8], ['whoosh', 'W1_99-.3', .4, .8], ['thud', 'W1_99', .7], ['whoosh', 'V2-.3', .6, 1.2], ['thud', 'V2+.1', 1],
               ['pop', 'V3', 1], ['pop', 'V4', 1], ['pop', 'V5', 1], ['pop', 'V6', 1], ['pop', 'V7', 1], ['ding', 'V8+.2', .6]])

PENUTUP = dict(id='z-penutup', judul='Penutup — Daftar Siaga', perkakas_dari=('banjir', 'banjir.js'), mulai=.7, ekor=2.2, css=CSS_AB,
    vo=['Lima keadaan darurat, satu benang merah: yang selamat biasanya yang sudah *siap sebelum kejadian*.',
        ('Jadi malam ini, siapkan *tas siaga*. Menurut BNPB, isinya untuk kira-kira tiga hari.', .5),
        ('Air minum dan makanan tahan lama.', .45), ('Obat dan kotak {P3K|pe tiga ka}.', .3), ('Senter, radio atau ponsel, dan peluit.', .3),
        ('Pakaian, masker, dan perlengkapan mandi.', .3), ('Surat penting dalam plastik kedap air, dan uang tunai.', .3),
        ('Lalu simpan tiga nomor ini di ponselmu.', .6),
        ('{112|Satu satu dua} untuk keadaan darurat, di daerah yang layanannya sudah aktif.', .35),
        ('{119|Satu satu sembilan} untuk ambulans.', .3), ('{123|Satu dua tiga} untuk {PLN|pe el en}.', .3),
        ('Tambahkan juga nomor {BPBD|be pe be de} di daerahmu.', .35),
        ('Kirim video ini ke grup keluarga, supaya satu rumah tahu harus berbuat apa. Sampai jumpa di *Mode Bertahan* berikutnya.', .7)],
    scene_js=JS_UMUM + r'''
const P1=scene('penutup');{const p=P1.g;Object.assign(P1,livingRoom(P1));P1.b=character(p,170,1660,1.4,{who:'bapak'});
  P1.bag=bagTSB(p,520,1500,.62);P1.bag.o.setAttribute('opacity',0);}
P1.g.style.display='block';setCam(P1,560,1150,1.0);
rainOn(P1.rain,0,DURB);P1.curt.forEach((c,i)=>sway(c,i*.3,2.2,1.4+i*.2));idle(P1.b,0);face(P1.b,'senang',0);
cam(P1,.2,900,1140,.95,V[1]-.2,'sine.inOut');
tl.set(P1.bag.o,{opacity:1},V[1]+.9);tl.fromTo(P1.bag.b,{y:-500},{y:0,duration:.6,ease:'bounce.out',immediateRender:false},V[1]+.9);
rot(P1.b.Larm,V[1]+1.0,-40,.4);rot(P1.b.Larm,V[1]+2.2,0,.5);
[2,3,4,5,6].forEach(i=>tl.to(P1.bag.b,{scale:1.06,transformOrigin:'50% 100%',duration:.14,yoyo:true,repeat:1},V[i]+.1));
rot(P1.b.Rarm,V[7]+.2,-150,.4);rot(P1.b.Rfore,V[7]+.2,-50,.4);
rot(P1.b.Rarm,V[12],-160,.35);rot(P1.b.Rfore,V[12],-20,.35);tl.to(P1.b.Rfore,{r:-50,duration:.35,yoyo:true,repeat:9,ease:'sine.inOut',onUpdate:P1.b.Rfore.apply},V[12]+.4);
''',
    extra_js=r'''
function LF_EXTRA(M,el){
  const pop=(d,at)=>M.fromTo(d,{opacity:0,x:40},{opacity:1,x:0,duration:.45,ease:'power3.out',immediateRender:false},at);
  const chip=el('lf-chip','<b>PENUTUP</b><span>Daftar siaga</span>');M.fromTo(chip,{opacity:0,x:-40},{opacity:1,x:0,duration:.4,immediateRender:false},.4);
  // tas siaga
  const p1=el('ab-panel','<h3>Tas siaga bencana</h3><small>Bekal kira-kira 3 hari · daftar BNPB</small>');
  const rows=['Air minum + makanan tahan lama','Obat + kotak P3K','Senter, radio/ponsel, peluit','Pakaian, masker, alat mandi','Surat penting (plastik kedap air) + uang tunai'].map(t=>el('ab-row','<i></i><p>'+t+'</p>',p1));
  pop(p1,V[1]+.3);rows.forEach((r,i)=>{pop(r,V[2+i]);M.fromTo(r.querySelector('i'),{scale:0},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},V[2+i]+.25);});
  M.to(p1,{opacity:0,x:60,duration:.3},V[7]-.3);
  // nomor darurat
  const p2=el('ab-panel','<h3>Simpan di ponselmu</h3><small>Nomor darurat Indonesia</small>');
  const nums=[['112','Darurat umum<small>di daerah yang layanannya sudah aktif</small>'],['119','Ambulans<small>layanan darurat medis</small>'],['123','PLN<small>kabel putus, gangguan listrik</small>'],['BPBD','Nomor BPBD daerahmu<small>cari dan simpan sekarang</small>']].map(([n,t])=>el('ab-num',`<b>${n}</b><p>${t}</p>`,p2));
  pop(p2,V[7]);[8,9,10,11].forEach((v,i)=>{pop(nums[i],V[v]);M.fromTo(nums[i].querySelector('b'),{scale:.6},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},V[v]);});
  M.to(p2,{opacity:0,x:60,duration:.3},V[12]-.3);
  // kartu akhir
  const dim=el('ab-dim');M.to(dim,{opacity:1,duration:.5},V[12]-.2);M.to(chip,{opacity:0,duration:.3},V[12]-.2);
  const big=el('ab-big','<div class="k">Mode Bertahan</div><div class="j" style="font-size:150px">Kirim ke<br>grup keluarga</div><div class="s">Satu rumah tahu harus berbuat apa</div>');
  M.fromTo(big,{opacity:0,scale:1.15,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},V[12]);
}''',
    sfx_extra=[['rain', 0, 'DUR', .5], ['whoosh', 'V1+.2', .5, .8], ['thud', 'V1+1.35', 1], ['zip', 'V1+1.6', .35, .6]] + [['pop', f'V{i}', .8] for i in range(2, 7)] + [['ding', f'V{i}+.25', .45] for i in range(2, 7)]
              + [['whoosh', 'V7-.2', .5, .8]] + [['pop', f'V{i}', 1] for i in range(8, 12)] + [['whoosh', 'V12-.3', .6, 1.2], ['thud', 'V12+.1', 1], ['ding', 'V12+.5', .8]])
