#!/usr/bin/env python3
"""Naskah + susunan bab "Darurat di Rumah" (long form 16:9). Jalankan: python3 naskah.py
Sumber tiap klaim: riset.md. Markup: *kata* sorot emas; {tampil|ucap} teks layar berbeda dari ucapan."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../tools'); import lf

def asli(ep, k, sorot=(), tampil=None):
    t = lf._old_lines(ep)[k]
    for a, b in (tampil or {}).items(): assert a in t, a; t = t.replace(a, '{%s|%s}' % (b, a))
    for w in sorot: assert w in t, w; t = t.replace(w, '*' + w + '*', 1)
    return t
K = lambda judul, *items, **kw: dict(kartu=(judul, list(items)), **kw)
Y25, Y26 = '{2025|dua ribu dua puluh lima}', '{2026|dua ribu dua puluh enam}'

B1 = dict(id='b1-gas', src='gas-bocor', js='gas.js', no='BAB 1', judul='Gas Bocor', sub='Dapur tiba-tiba bau gas',
    intro='Yang pertama: *gas bocor*.',
    ganti=[("show(P3.cloth,A(2,4.5),.2);", "")],     # "kibaskan kain" tidak ada di sumber resmi: kainnya tidak ditampilkan
    seg=[
    dict(vo=asli('gas-bocor', 0, ['Jangan dulu'])),
    dict(vo=asli('gas-bocor', 1, ['Percikan kecil']), **K('Soal bau gas',
        ('Elpiji sebenarnya tidak berbau. Baunya sengaja ditambahkan, supaya kebocoran cepat ketahuan.', 'Bau gas itu *sengaja ditambahkan*'),
        ('Tapi menurut Kementerian ESDM, bau itu bisa tidak tercium kalau kamu sedang pilek.', 'Sedang *pilek*? Bisa tidak tercium'))),
    dict(vo='Lalu buka semua *pintu dan jendela* lebar-lebar, biar gasnya keluar. Gas elpiji lebih berat dari udara, jadi mengumpul di dekat lantai.'),
    dict(vo='Kemudian pastikan kompor mati, *lepas regulator* dari tabung, dan bawa tabungnya ke luar rumah, ke tempat terbuka yang jauh dari api.'),
    dict(vo=asli('gas-bocor', 4, ['air sabun', 'Jangan pakai korek api']), **K('Cegah dari awal', sisi='l',
        *[('Pertamina menganjurkan memeriksa karet hitam di mulut tabung.', 'Periksa *karet* di mulut tabung'),
          ('Periksa juga selangnya secara berkala.', 'Periksa *selang* secara berkala')])),
    dict(vo=asli('gas-bocor', 5, ['Jangan pakai tabung itu dulu'], {'seratus tiga puluh lima': '135'})),
    dict(vo=f'Desember {Y25}, gas bocor memicu kebakaran di sebuah hotel di Ubud. Ingat urutannya: *jangan nyalakan apa pun*, *buka jendela*, *lepas regulator*.'),
    ])

B2 = dict(id='b2-kebakaran', src='kebakaran-rumah', js='kebakaran.js', no='BAB 2', judul='Kebakaran', sub='Stopkontak mulai berasap',
    intro='Kedua: *kebakaran rumah*.',
    ganti=[("P6.num=TX(760,772,'113',88,", "P6.num=TX(760,772,'112',88,"),
           ("P6.num.textContent=o.v>.5?'112':'113';", "P6.num.textContent=o.v>.5?'DAMKAR':'112';P6.num.setAttribute('font-size',o.v>.5?46:88);P6.num.setAttribute('y',o.v>.5?760:772);"),
           ("TX(x+38,y+18,'113',44,C.coral,c.g", "TX(x+38,y+18,'112',44,C.coral,c.g")],
    seg=[
    dict(vo=asli('kebakaran-rumah', 0, ['Jangan dulu']), **K('Waktumu sedikit',
        ('Menurut badan siaga bencana Amerika, api bisa mengancam nyawa hanya dalam dua menit.', 'Api bisa mengancam nyawa dalam *2 menit*'))),
    dict(vo=asli('kebakaran-rumah', 1, ['Matikan dulu listriknya'])),
    dict(vo='Kalau apinya masih kecil dan listrik sudah mati, semprot pakai *APAR*. Kalau api membesar, *jangan dilawan*, langsung keluar.', shift=0, **K('Cara pakai APAR',
        ('Cara pakainya: tarik pin pengamannya.', '*Tarik* pin pengaman'),
        ('Arahkan ke pangkal api.', '*Arahkan* ke pangkal api'),
        ('Tekan tuasnya.', '*Tekan* tuasnya'),
        ('Lalu sapukan ke kiri dan ke kanan.', '*Sapukan* kiri dan kanan'))),
    dict(vo=asli('kebakaran-rumah', 3, ['merunduk', 'kain basah']), **K('Kalau baju terbakar', sisi='l',
        *[('Kalau bajumu yang terbakar, jangan lari.', 'Jangan *lari*'),
          ('Berhenti, jatuhkan badan, lalu berguling.', '*Berhenti*, *jatuhkan badan*, *berguling*')])),
    dict(vo=asli('kebakaran-rumah', 4, ['raba dulu', 'tutup lagi pintunya'])),
    dict(vo='Sudah di luar, telepon {112|seratus dua belas}, atau nomor damkar di daerahmu. *Jangan masuk lagi*, biarpun mau ambil sertifikat.'),
    dict(vo=asli('kebakaran-rumah', 6, [], {'dua ribu dua puluh lima': '2025', 'seratus sembilan puluh': '190'}), **K('Penyebab terbanyak',
        ('Di Jakarta, dinas pemadam mencatat sekitar enam puluh lima persen kebakaran terkait kabel listrik.', 'Jakarta: sekitar *65%* terkait kabel listrik'),
        ('Jadi pakai kabel berstandar SNI, dan jangan dibiarkan terkelupas.', 'Pakai kabel *ber-SNI*'))),
    ])

B3 = dict(id='b3-gempa', src='gempa-bumi', js='gempa.js', no='BAB 3', judul='Gempa Bumi', sub='Lantai tiba-tiba bergoyang',
    intro='Ketiga: *gempa bumi*.',
    ov={'peta': dict(zk=.8)},
    seg=[
    dict(vo=asli('gempa-bumi', 0, ['Tahan dulu'])),
    dict(vo=asli('gempa-bumi', 1, ['merunduk']), **K('Lagi di tempat tidur?',
        ('Kalau gempanya datang waktu kamu di tempat tidur, tetap di situ.', '*Tetap* di tempat tidur'),
        ('Telungkup, dan lindungi kepala pakai bantal.', '*Telungkup*, kepala ditutup bantal'))),
    dict(vo=asli('gempa-bumi', 2, ['berlindung di bawah meja']), **K('Mitos gempa',
        ('Berdiri di kusen pintu, atau teori segitiga kehidupan?', None),
        ('Dua-duanya sudah dibantah oleh ShakeOut, organisasi latihan gempa internasional.', 'Kusen pintu dan segitiga kehidupan: *mitos*'))),
    dict(vo=asli('gempa-bumi', 3, ['Pegangan kaki mejanya']), **K('Siapkan dari sekarang',
        ('BMKG menganjurkan lemari dipaku atau diikat ke dinding.', '*Ikat lemari* ke dinding'),
        ('Dan barang berat ditaruh di rak paling bawah.', 'Barang berat di *rak bawah*'))),
    dict(vo=asli('gempa-bumi', 4, ['Jangan pakai lift'])),
    dict(vo=asli('gempa-bumi', 5, ['tanah lapang', 'tempat tinggi'])),
    dict(vo=f'Sepanjang {Y25}, Bali diguncang lebih dari lima ratus gempa. Ingat tiga kata ini: *merunduk*, *berlindung*, *berpegangan*.'),
    ])

B4 = dict(id='b4-tersedak', src='tersedak', js='tersedak.js', no='BAB 4', judul='Tersedak', sub='Teman memegangi lehernya',
    intro='Keempat: *tersedak*.',
    seg=[
    dict(vo=asli('tersedak', 0, ['Jangan'])),
    dict(vo=asli('tersedak', 1, ['suruh batuk terus'])),
    dict(vo=asli('tersedak', 2, ['Tepuk punggungnya lima kali'])),
    dict(vo=asli('tersedak', 3, ['hentakkan ke dalam dan ke atas']), **K('Panduan terbaru',
        ('Urutan ini sesuai panduan terbaru Asosiasi Jantung Amerika tahun ' + Y25 + ': tepukan punggung dulu, baru hentakan perut.', 'Panduan AHA 2025: *punggung dulu*, baru perut'))),
    dict(vo=asli('tersedak', 4, ['Ulangi bergantian']), **K('Kalau kamu sendirian',
        ('Kalau kamu yang tersedak dan sedang sendirian, tekan perutmu ke sandaran kursi yang kokoh, lalu hentakkan.', 'Sendirian? Pakai *sandaran kursi*'))),
    dict(vo=asli('tersedak', 5, ['mulai pijat jantung'], {'seratus sembilan belas': '119'})),
    dict(vo=asli('tersedak', 6, ['caranya berbeda'], {'satu satu sembilan': '119'})),
    ])

B5 = dict(id='b5-anjing', src='digigit-anjing', js='anjing.js', no='BAB 5', judul='Digigit Anjing', sub='Luka kecil, risikonya besar',
    intro='Kelima: *digigit anjing*.',
    ganti=[("'BALI · JAN–AGU 2026'", "'BALI · S.D. AGU 2026'")],
    seg=[
    dict(vo=asli('digigit-anjing', 0, ['Jangan']), **K('Kenapa serius',
        ('Karena menurut WHO, rabies hampir selalu berakibat fatal begitu gejalanya muncul.', 'Rabies bergejala: *hampir selalu fatal*'),
        ('Dan hampir semua kasus pada manusia berasal dari anjing.', 'Hampir semua kasus dari *anjing*'))),
    dict(vo=asli('digigit-anjing', 1, ['lima belas menit'])),
    dict(vo=asli('digigit-anjing', 2, ['antiseptik'], {'tujuh puluh persen': '70 persen'}), **K('Bukan cuma gigitan',
        ('Menurut WHO, jilatan di kulit yang sedang luka juga termasuk berisiko.', '*Jilatan* di kulit yang luka juga berisiko'))),
    dict(vo=asli('digigit-anjing', 3, ['Jangan tunggu sampai muncul gejala'])),
    dict(vo=asli('digigit-anjing', 4, ['Anjingnya jangan dibunuh'], {'empat belas hari': '14 hari'})),
    dict(vo=asli('digigit-anjing', 5, ['Jangan berhenti di tengah jalan']), **K('Jadwal vaksin',
        ('Di Indonesia jadwalnya hari ke nol, hari ke tujuh, dan hari ke dua puluh satu.', 'Hari ke-*0*, ke-*7*, ke-*21*'),
        ('Ikuti sampai dokter bilang selesai.', 'Ikuti sampai *dokter bilang selesai*'))),
    dict(vo=f'Sampai Agustus {Y26}, Bali mencatat lebih dari empat puluh lima ribu kasus gigitan, dan tujuh orang meninggal. Ingat urutannya: *cuci lima belas menit*, *antiseptik*, *ke puskesmas*, *laporkan anjingnya*.'),
    ])

exec(open(HERE + '/adegan.py').read())
URUTAN = ['a-pembuka', 'b1-gas', 'b2-kebakaran', 'b3-gempa', 'b4-tersedak', 'b5-anjing', 'z-penutup']
if __name__ == '__main__':
    mau = sys.argv[1:] or URUTAN
    for cfg in (PEMBUKA, B1, B2, B3, B4, B5, PENUTUP):
        if cfg['id'] in mau: (lf.rakit_bebas if 'scene_js' in cfg else lf.rakit_bab)(cfg, HERE)
