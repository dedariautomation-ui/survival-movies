# Adegan PEMBUKA (dengan intro Dedari Media setelah hook) dan PENUTUP "Siap Sebelum Terjadi". CSS/JS umum disalin dari video pertama.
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

CSS_DM = """
.dm{position:absolute;inset:0;z-index:50;background:radial-gradient(ellipse at 50% 45%,#1B2B52 0%,#0B1220 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:"Archivo",sans-serif;opacity:0}
.dm-mark{width:150px;height:150px;border:12px solid #ffb23e;border-radius:34px;transform:rotate(45deg);display:flex;align-items:center;justify-content:center;margin-bottom:64px}
.dm-mark i{width:54px;height:54px;background:#ffb23e;border-radius:14px}
.dm-n{color:#fff;font-weight:900;font-stretch:84%;font-size:200px;line-height:.9;letter-spacing:.04em}
.dm-m{color:#ffb23e;font-weight:800;font-size:66px;letter-spacing:.62em;margin:26px 0 0 .62em}
.dm-l{width:0;height:6px;background:#ffb23e;border-radius:3px;margin-top:34px}
.dm-s{color:#9fb0cf;font-weight:600;font-size:34px;letter-spacing:.2em;margin-top:26px;text-transform:uppercase}
"""
JS_DM = r"""
/* intro Dedari Media: t0..t1, menutup layar penuh */
function introDM(M,el,t0,t1){const d=el('dm','<div class="dm-mark"><i></i></div><div class="dm-n">DEDARI</div><div class="dm-m">MEDIA</div><div class="dm-l"></div><div class="dm-s">mempersembahkan</div>');
  M.fromTo(d,{opacity:0},{opacity:1,duration:.3,ease:'none',immediateRender:false},t0);
  M.fromTo(d.querySelector('.dm-mark'),{scale:0,rotation:-135},{scale:1,rotation:45,duration:.7,ease:'back.out(1.6)',immediateRender:false},t0+.15);
  M.fromTo(d.querySelector('.dm-mark i'),{scale:0},{scale:1,duration:.4,ease:'back.out(3)',immediateRender:false},t0+.6);
  M.fromTo(d.querySelector('.dm-n'),{opacity:0,y:60,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.5,ease:'power3.out',immediateRender:false},t0+.55);
  M.fromTo(d.querySelector('.dm-m'),{opacity:0,letterSpacing:'1.4em'},{opacity:1,letterSpacing:'.62em',duration:.6,ease:'power3.out',immediateRender:false},t0+.85);
  M.fromTo(d.querySelector('.dm-l'),{width:0},{width:520,duration:.5,ease:'power3.out',immediateRender:false},t0+1.05);
  M.fromTo(d.querySelector('.dm-s'),{opacity:0},{opacity:1,duration:.4,immediateRender:false},t0+1.3);
  M.to(d,{opacity:0,duration:.35,ease:'none'},t1-.35);M.set(d,{display:'none'},t1);}
"""
PEMBUKA = dict(id='a-pembuka', judul='Pembuka — Siap Sebelum Terjadi', perkakas_dari=('banjir', 'banjir.js'), mulai=.5, ekor=1.0, css=CSS_AB + CSS_DM,
    vo=['Waktu bencana besar datang, siapa yang paling banyak menyelamatkan korban?',
        ('Survei di Jepang setelah gempa Kobe, yang dikutip {BNPB|be en pe be}, menemukan jawabannya: sekitar {95 persen|sembilan puluh lima persen} selamat karena diri sendiri, keluarga, dan tetangga.', .5),
        ('Tim penolong? Kurang dari {2 persen|dua persen}.', .5),
        ('Jadi di video ini, kita siapkan *empat hal* yang jarang dipikirkan, sebelum benar-benar terjadi.', 3.9),
        ('Arus balik di pantai.', .5), ('Tsunami.', .28), ('Internet mati tiga hari.', .28), ('Dan tas siaga.', .28),
        ('Tonton sampai habis, karena di akhir ada *rencana keluarga* yang bisa kamu buat malam ini.', .55)],
    scene_js=JS_UMUM + r"""
const P1=scene('pembuka');{const p=P1.g;Object.assign(P1,livingRoom(P1));P1.b=character(p,250,1660,1.4,{who:'bapak'});}
P1.g.style.display='block';setCam(P1,330,1130,1.12);
rainOn(P1.rain,0,DURB);P1.curt.forEach((c,i)=>sway(c,i*.3,2.2,1.4+i*.2));idle(P1.b,0);face(P1.b,'cemas',0);
cam(P1,.2,560,1150,.98,V[1]-.2,'sine.inOut');
tl.to(P1.flash,{keyframes:{opacity:[0,.9,.1,.8,0]},duration:.5,ease:'none'},1.0);face(P1.b,'kaget',1.05);face(P1.b,'cemas',2.2);
cam(P1,V[1],700,1140,.95,V[2]-V[1],'sine.inOut');face(P1.b,'senang',wt(1,'95'));
""",
    extra_js=JS_DM + r"""
function LF_EXTRA(M,el){
  const pop=(d,at,o={})=>M.fromTo(d,{opacity:0,y:40,scale:.9,...o},{opacity:1,y:0,scale:1,duration:.5,ease:'back.out(1.7)',immediateRender:false},at);
  const s1=el('ab-stat','<div class="n">95%</div><div class="t">korban selamat karena diri sendiri, keluarga, dan tetangga</div><div class="src">Survei pascagempa Kobe 1995, dikutip BNPB</div>');
  pop(s1,wt(1,'95')-.15);M.to(s1,{opacity:0,x:60,duration:.3},V[2]-.2);
  const s2=el('ab-stat','<div class="n">&lt; 2%</div><div class="t">diselamatkan tim penolong</div><div class="src">Survei pascagempa Kobe 1995, dikutip BNPB</div>');
  pop(s2,wt(2,'kurang')-.1);
  const T0=V[3]-3.6;M.to(s2,{opacity:0,duration:.25},T0);
  introDM(M,el,T0,V[3]-.25);
  const dim=el('ab-dim');M.set(dim,{opacity:1},V[3]-.5);
  const big=el('ab-big','<div class="k">Mode Bertahan · Edisi Panjang</div><div class="j">Siap Sebelum<br>Terjadi</div><div class="s">4 hal yang jarang dipikirkan sampai terlambat</div>');
  M.fromTo(big,{opacity:0,scale:1.15,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},V[3]-.15);
  M.to(big,{opacity:0,y:-40,duration:.35,ease:'power2.in'},V[4]-.45);
  const hd=el('ab-head','Yang kita bahas');M.fromTo(hd,{opacity:0},{opacity:1,duration:.3,immediateRender:false},V[4]-.15);
  const tiles=el('ab-tiles');['Arus balik','Tsunami','Internet mati','Tas siaga'].forEach((t,i)=>{const d=el('ab-tile',`<b>${i+1}</b><span>${t}</span>`,tiles);pop(d,V[4+i]-.05);});
  M.to([hd,tiles,dim],{opacity:0,duration:.4},LF.dur-.75);
}""",
    sfx_extra=[['rain', 0, 'V3-3.6', .6], ['thunder', 1.0, .9], ['whoosh', 'W1_95-.3', .4, .8], ['thud', 'W1_95', .7], ['pop', 'W2kurang', .9],
               ['whoosh', 'V3-3.6', .7, 1.3], ['thud', 'V3-3.1', 1.1], ['ding', 'V3-2.75', 1.0], ['swish', 'V3-2.3', .6], ['whoosh', 'V3-.6', .5, 1.1], ['thud', 'V3-.1', 1],
               ['pop', 'V4', 1], ['pop', 'V5', 1], ['pop', 'V6', 1], ['pop', 'V7', 1], ['ding', 'V8+.2', .6]])

PENUTUP = dict(id='z-penutup', judul='Penutup — Rencana Keluarga', perkakas_dari=('banjir', 'banjir.js'), mulai=.7, ekor=2.2, css=CSS_AB,
    vo=['Empat keadaan, satu pelajaran: yang paling menentukan itu apa yang sudah kamu siapkan *sebelum* kejadian.',
        ('Jadi malam ini, buat *rencana keluarga*. {BNPB|be en pe be} menganjurkan rencana ini dilatih secara berkala, misalnya setiap Hari Kesiapsiagaan Bencana, dua puluh enam April.', .5),
        ('Tentukan titik kumpul di luar rumah.', .45), ('Catat nomor penting di kertas, jangan cuma di HP.', .3), ('Siapkan tas siaga untuk tiga hari.', .3),
        ('Simpan uang tunai dan salinan dokumen.', .3), ('Dan latih jalur evakuasi bersama keluarga.', .3),
        ('Lalu simpan nomor ini di ponselmu.', .6),
        ('{112|Satu satu dua} untuk keadaan darurat, di daerah yang layanannya sudah aktif.', .35),
        ('{115|Satu satu lima} untuk Basarnas.', .3), ('{119|Satu satu sembilan} untuk ambulans.', .3),
        ('Tambahkan juga nomor {BPBD|be pe be de} di daerahmu.', .35),
        ('Kirim video ini ke grup keluarga, supaya satu rumah tahu harus berbuat apa. Sampai jumpa di *Mode Bertahan* berikutnya.', .7)],
    scene_js=JS_UMUM + r"""
const P1=scene('penutup');{const p=P1.g;Object.assign(P1,livingRoom(P1));P1.b=character(p,170,1660,1.4,{who:'bapak'});
  P1.bag=bagTSB(G({},p),520,1500,.62);P1.bag.o.setAttribute('opacity',0);}
P1.g.style.display='block';setCam(P1,560,1150,1.0);
rainOn(P1.rain,0,DURB);P1.curt.forEach((c,i)=>sway(c,i*.3,2.2,1.4+i*.2));idle(P1.b,0);face(P1.b,'senang',0);
cam(P1,.2,900,1140,.95,V[1]-.2,'sine.inOut');
tl.set(P1.bag.o,{opacity:1},V[4]);tl.fromTo(P1.bag.b,{y:-500},{y:0,duration:.6,ease:'bounce.out',immediateRender:false},V[4]);
rot(P1.b.Larm,V[4]+.1,-40,.4);rot(P1.b.Larm,V[4]+1.3,0,.5);
rot(P1.b.Rarm,V[7]+.2,-150,.4);rot(P1.b.Rfore,V[7]+.2,-50,.4);
rot(P1.b.Rarm,V[12],-160,.35);rot(P1.b.Rfore,V[12],-20,.35);tl.to(P1.b.Rfore,{r:-50,duration:.35,yoyo:true,repeat:9,ease:'sine.inOut',onUpdate:P1.b.Rfore.apply},V[12]+.4);
""",
    extra_js=r"""
function LF_EXTRA(M,el){
  const pop=(d,at)=>M.fromTo(d,{opacity:0,x:40},{opacity:1,x:0,duration:.45,ease:'power3.out',immediateRender:false},at);
  const chip=el('lf-chip','<b>PENUTUP</b><span>Rencana keluarga</span>');M.fromTo(chip,{opacity:0,x:-40},{opacity:1,x:0,duration:.4,immediateRender:false},.4);
  const p1=el('ab-panel','<h3>Rencana keluarga</h3><small>Buat malam ini, latih secara berkala</small>');
  const rows=['Titik kumpul di luar rumah','Nomor penting dicatat di kertas','Tas siaga untuk 3 hari','Uang tunai + salinan dokumen','Latihan jalur evakuasi'].map(t=>el('ab-row','<i></i><p>'+t+'</p>',p1));
  pop(p1,V[1]+.3);rows.forEach((r,i)=>{pop(r,V[2+i]);M.fromTo(r.querySelector('i'),{scale:0},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},V[2+i]+.25);});
  M.to(p1,{opacity:0,x:60,duration:.3},V[7]-.3);
  const p2=el('ab-panel','<h3>Simpan di ponselmu</h3><small>Nomor darurat Indonesia</small>');
  const nums=[['112','Darurat umum<small>di daerah yang layanannya sudah aktif</small>'],['115','Basarnas<small>pencarian dan pertolongan</small>'],['119','Ambulans<small>layanan darurat medis</small>'],['BPBD','Nomor BPBD daerahmu<small>cari dan simpan sekarang</small>']].map(([n,t])=>el('ab-num',`<b>${n}</b><p>${t}</p>`,p2));
  pop(p2,V[7]);[8,9,10,11].forEach((v,i)=>{pop(nums[i],V[v]);M.fromTo(nums[i].querySelector('b'),{scale:.6},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},V[v]);});
  M.to(p2,{opacity:0,x:60,duration:.3},V[12]-.3);
  const dim=el('ab-dim');M.to(dim,{opacity:1,duration:.5},V[12]-.2);M.to(chip,{opacity:0,duration:.3},V[12]-.2);
  const big=el('ab-big','<div class="k">Dedari Media · Mode Bertahan</div><div class="j" style="font-size:150px">Kirim ke<br>grup keluarga</div><div class="s">Satu rumah tahu harus berbuat apa</div>');
  M.fromTo(big,{opacity:0,scale:1.15,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.55,ease:'power3.out',immediateRender:false},V[12]);
}""",
    sfx_extra=[['rain', 0, 'DUR', .5], ['whoosh', 'V1+.2', .5, .8], ['thud', 'V4+.35', 1]] + [['pop', f'V{i}', .8] for i in range(2, 7)] + [['ding', f'V{i}+.25', .45] for i in range(2, 7)]
              + [['whoosh', 'V7-.2', .5, .8]] + [['pop', f'V{i}', 1] for i in range(8, 12)] + [['whoosh', 'V12-.3', .6, 1.2], ['thud', 'V12+.1', 1], ['ding', 'V12+.5', .8]])
