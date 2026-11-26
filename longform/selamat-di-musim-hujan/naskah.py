#!/usr/bin/env python3
"""Naskah + susunan bab "Selamat di Musim Hujan" (long form 16:9).
Jalankan:  python3 naskah.py            -> VO (cache), build/*.html, build/*.json, sfx
Markup: *kata* = sorot emas di subtitle; {tampil|ucap} = teks layar berbeda dari ucapan.
Sumber tiap klaim: riset.md. Paragraf asli episode pendek dipakai apa adanya (v=None) supaya koreografi lama tetap sinkron;
paragraf yang diubah (teks ditulis di sini) otomatis diskalakan waktunya.
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../tools'); import lf

def asli(ep, k, sorot=(), tampil=None):
    t = lf._old_lines(ep)[k]
    for a, b in (tampil or {}).items(): assert a in t, a; t = t.replace(a, '{%s|%s}' % (b, a))
    for w in sorot: assert w in t, w; t = t.replace(w, '*' + w + '*', 1)
    return t

K = lambda judul, *items, **kw: dict(kartu=(judul, list(items)), **kw)

# ------------------------------------------------------------------ BAB 1: BANJIR
B1 = dict(id='b1-banjir', src='banjir', js='banjir.js', no='BAB 1', judul='Banjir', sub='Air mulai masuk rumah',
    intro='Yang pertama: *banjir*.',
    ov={'listrik': dict(zk=.82, dy=-40), 'peta': dict(zk=.8)},
    seg=[
    dict(vo=asli('banjir', 0, ['Tunggu dulu'])),
    dict(vo=asli('banjir', 1, ['matikan listrik', 'jangan pegang colokan']), **K('Anjuran PLN',
        ('PLN menganjurkan urutan ini: matikan MCB.', 'Matikan *MCB*'),
        ('Cabut semua colokan.', 'Cabut semua *colokan*'),
        ('Lalu naikkan alat elektronik ke tempat yang lebih tinggi.', 'Naikkan *alat elektronik*'))),
    dict(vo=asli('banjir', 2, ['tempat tinggi', 'plastik'])),
    dict(vo=asli('banjir', 3, ['tas siaga', 'mengungsi'])),
    dict(vo=asli('banjir', 4, ['hindari arus deras'], {'lima belas senti': '15 cm'}), shift=40, **K('Jangan terobos',
        ('Mobil juga sama.', None),
        ('Menurut badan cuaca Amerika, air deras setinggi tiga puluh senti sudah cukup untuk menghanyutkan kebanyakan mobil.', '*30 cm* air deras bisa menghanyutkan mobil'),
        ('Jadi kalau jalan di depanmu tergenang deras, putar balik.', 'Genangan deras? *Putar balik*'))),
    dict(vo=asli('banjir', 5, ['jangan langsung nyalakan listrik', 'buang makanan']), **K('Setelah air surut',
        ('Air banjir itu kotor. Di dalamnya bisa ada kuman leptospirosis dari kencing tikus.', 'Waspada *leptospirosis*'),
        ('Waktu bersih-bersih, pakai sepatu bot dan sarung tangan karet.', '*Sepatu bot* dan *sarung tangan* karet'),
        ('Selesai itu, cuci tangan dan kaki pakai sabun.', 'Cuci tangan dan kaki pakai *sabun*'))),
    dict(vo='September {2025|dua ribu dua puluh lima}, banjir di Bali merendam lebih dari seratus titik. Ingat urutannya: *matikan listrik*, *naikkan barang*, lalu *mengungsi*.'),
    ])

# ------------------------------------------------------------------ BAB 2: TANAH LONGSOR
HAL = dict(x0=-880, x1=1600)
B2 = dict(id='b2-longsor', src='tanah-longsor', js='longsor.js', no='BAB 2', judul='Tanah Longsor', sub='Kenali tandanya sebelum terlambat',
    intro='Kedua: *tanah longsor*.',
    ov={**{n: dict(HAL) for n in ['halaman', 'tanda', 'mengungsi', 'gemuruh', 'setelah', 'halaman-akhir']}, 'retakan': dict(HAL, zk=.85, dy=-90)},
    seg=[
    dict(vo=asli('tanah-longsor', 0, ['retakan'])),
    dict(vo=asli('tanah-longsor', 1, ['tapal kuda', 'Jangan didekati']), **K('Kenapa bisa longsor',
        ('Pemicu utamanya hujan deras yang lama, terutama di lereng yang terjal.', 'Pemicu: *hujan deras* di lereng terjal'),
        ('Air meresap lewat retakan itu. Karena itu, waktu cuaca cerah, retakan sebaiknya ditutup dengan tanah liat.', 'Cuaca cerah: *tutup retakan* dengan tanah liat'))),
    dict(vo='Tanda lainnya: *pohon* dan *tiang listrik* mendadak miring, dan muncul rembesan air keruh bercampur lumpur.', **K('Tanda di dalam rumah',
        ('Di dalam rumah juga ada tandanya.', None),
        ('Pintu atau jendela mendadak susah dibuka.', 'Pintu atau jendela mendadak *macet*'),
        ('Dan muncul retakan baru di dinding atau lantai.', '*Retakan baru* di dinding dan lantai'))),
    dict(vo=asli('tanah-longsor', 3, ['mengungsi lebih awal']), **K('Cek risiko rumahmu',
        ('Mau tahu daerahmu rawan atau tidak? Cek di inaRISK, aplikasi gratis dari BNPB.', 'Aplikasi *inaRISK* dari BNPB'))),
    dict(vo=asli('tanah-longsor', 4, ['gemuruh', 'lari menjauh']), **K('Seberapa jauh?',
        ('Seberapa jauh? Menurut pakar longsor Profesor Dwikorita Karnawati, jarak aman minimal dua kali tinggi lereng.', 'Jarak aman minimal *2 kali tinggi lereng*'),
        ('Dan jangan lari searah turunnya tanah.', 'Jangan lari *searah* longsoran'))),
    dict(vo=asli('tanah-longsor', 5, ['jangan buru-buru kembali'], {'seratus dua belas': '112'}), **K('Soal nomor 112',
        ('Catatan penting: layanan satu satu dua belum aktif di semua daerah.', '*112* belum aktif di semua daerah'),
        ('Jadi simpan juga nomor BPBD di tempatmu.', 'Simpan nomor *BPBD* setempat'))),
    dict(vo='Malam {1 November 2026|satu November dua ribu dua puluh enam}, longsor menerjang penginapan glamping di Pelaga, Badung, dan dua tamu hilang. Ingat tandanya: *retakan*, *pohon miring*, *air keruh*, *gemuruh*.'),
    ])

# ------------------------------------------------------------------ BAB 3: ANGIN KENCANG
B3 = dict(id='b3-angin', src='angin-kencang', js='angin.js', no='BAB 3', judul='Angin Kencang', sub='Saat langit mendadak gelap',
    intro='Ketiga: *angin kencang*.',
    seg=[
    dict(vo=asli('angin-kencang', 0, ['Jangan']), **K('Tanda dari langit',
        ('Sebenarnya tandanya bisa dibaca.', None),
        ('Awan menjulang yang berubah gelap.', 'Awan menjulang berubah *gelap*'),
        ('Udara mendadak terasa dingin, dan ranting bergoyang cepat.', 'Udara mendadak *dingin*, ranting bergoyang'))),
    dict(vo=asli('angin-kencang', 1, ['baliho', 'tiang listrik'])),
    dict(vo=asli('angin-kencang', 2, ['bangunan yang kokoh', 'jauhi jendela kaca']), **K('Berapa lama?',
        ('Kabar baiknya, menurut BMKG, puting beliung biasanya berlangsung kurang dari sepuluh menit.', 'Puting beliung: biasanya *kurang dari 10 menit*'),
        ('Jadi tunggu di dalam sampai benar-benar reda.', '*Tunggu* di dalam sampai reda'))),
    dict(vo=asli('angin-kencang', 3, ['tutup pintu dan jendela']), **K('Sebelum angin datang',
        ('Sebelum musim angin, BMKG menganjurkan periksa pohon yang terlalu rimbun atau sudah rapuh.', 'Periksa *pohon* rimbun atau rapuh'),
        ('Periksa juga atap dari bahan ringan.', 'Periksa *atap* dari bahan ringan'))),
    dict(vo='Kalau lagi nyetir mobil, menepi jauh dari pohon, baliho, dan kabel listrik. Nggak ada bangunan kokoh di dekatmu? Tetap *di dalam mobil* sampai angin reda.'),
    dict(vo=asli('angin-kencang', 5, ['Jangan disentuh'], {'satu dua tiga': '123'})),
    dict(vo=asli('angin-kencang', 6)),
    ])

# ------------------------------------------------------------------ BAB 4: LISTRIK PADAM
B4 = dict(id='b4-padam', src='listrik-padam', js=None, no='BAB 4', judul='Listrik Padam', sub='Kalau gelapnya berhari-hari',
    intro='Keempat: *listrik padam*.',
    seg=[
    dict(vo='Pohon tumbang menimpa kabel, lalu listrik padam. Sekarang bayangkan kalau padamnya sampai *seminggu*.'),
    dict(vo='Di jam pertama, kebanyakan orang langsung main HP. Padahal baterainya harus dihemat. Pakai seperlunya, simpan dayanya buat *keadaan darurat*.'),
    dict(vo='Hari pertama, kulkas mulai nggak dingin. *Jangan sering dibuka*, dan masak duluan makanan yang gampang basi.', **K('Aturan kulkas',
        ('Menurut badan kesehatan Amerika, CDC, kulkas yang tetap tertutup menjaga makanan aman sekitar empat jam.', 'Kulkas tertutup: sekitar *4 jam*'),
        ('Freezer yang penuh, sampai empat puluh delapan jam.', 'Freezer penuh: sekitar *48 jam*'),
        ('Ragu sama makanannya? Jangan dicicipi. Buang saja.', 'Ragu? *Jangan dicicipi*'))),
    dict(vo='Masuk hari kedua, ATM dan pembayaran digital bisa ikut mati. Yang masih bisa belanja cuma yang pegang *uang tunai*.', **K('Pernah terjadi', sisi='l',
        *[('Ini pernah terjadi. Waktu listrik padam besar di Jawa, Agustus {2019|dua ribu sembilan belas}, ATM dan pembayaran elektronik ikut terganggu.', 'Jawa, *Agustus 2019*: ATM ikut terganggu'),
          ('Jadi selalu simpan uang tunai di rumah.', 'Simpan *uang tunai* di rumah')])),
    dict(vo='Hari ketiga, pompa air ikut berhenti dan keran kering. Harusnya dari jam pertama kamu sudah *menampung air*.'),
    dict(vo='Hari keempat sampai ketujuh, yang bertahan itu yang *kenal sama tetangganya*.', **K('Aman saat gelap',
        ('Pakai genset? Nyalakan hanya di luar rumah, jauh dari pintu dan jendela, karena gas buangnya beracun.', 'Genset hanya *di luar rumah*'),
        ('Cabut juga alat elektronik, supaya tidak rusak waktu listrik kembali menyala.', '*Cabut* alat elektronik'))),
    dict(vo='Uni Eropa mendorong warganya siap bertahan sendiri minimal {72 jam|tujuh puluh dua jam}. Kalau kamu, kira-kira kuat sampai *hari ke berapa*?'),
    ])

# ------------------------------------------------------------------ BAB 5: TERSENGAT LISTRIK
B5 = dict(id='b5-tersengat', src='tersengat-listrik', js='tersengat.js', no='BAB 5', judul='Tersengat Listrik', sub='Menolong tanpa ikut jadi korban',
    intro='Kelima: *tersengat listrik*.',
    seg=[
    dict(vo=asli('tersengat-listrik', 0, ['Jangan sentuh dulu'])),
    dict(vo=asli('tersengat-listrik', 1, ['kamu ikut kesetrum'])),
    dict(vo=asli('tersengat-listrik', 2, ['Putus dulu arusnya']), **K('Pengaman otomatis',
        ('Ada alat yang memutus arus otomatis begitu terjadi kebocoran listrik.', 'Memutus arus saat ada *kebocoran*'),
        ('Namanya GPAS. Di toko listrik biasa disebut ELCB.', 'Namanya *GPAS*, atau *ELCB*'))),
    dict(vo=asli('tersengat-listrik', 3, ['benda kering', 'Jangan pakai logam'])),
    dict(vo=asli('tersengat-listrik', 4, ['kakimu kering'])),
    dict(vo=asli('tersengat-listrik', 5, ['jangan tinggalkan dia sendirian'], {'seratus sembilan belas': '119'}), **K('Sambil menunggu ambulans',
        ('Kalau korban tidak bernapas dan tidak bergerak, mulai pijat jantung kalau kamu sudah terlatih.', 'Tidak bernapas? Mulai *pijat jantung*'),
        ('Kalau ada luka bakar, tutup dengan kain bersih.', 'Luka bakar: tutup *kain bersih*'))),
    dict(vo=asli('tersengat-listrik', 6, ['diperiksa dokter'], {'satu satu sembilan': '119'}), **K('Kenapa tetap ke dokter?',
        ('Kenapa tetap ke dokter? Sengatan listrik bisa mengganggu irama jantung, dan gejalanya tidak selalu langsung terlihat.', 'Bisa mengganggu *irama jantung*'))),
    ])

# ------------------------------------------------------------------ PEMBUKA & PENUTUP (adegan baru)
exec(open(HERE + '/adegan.py').read())

URUTAN = ['a-pembuka', 'b1-banjir', 'b2-longsor', 'b3-angin', 'b4-padam', 'b5-tersengat', 'z-penutup']
if __name__ == '__main__':
    mau = sys.argv[1:] or URUTAN
    for cfg in (PEMBUKA, B1, B2, B3, B4, B5, PENUTUP):
        if cfg['id'] in mau:
            (lf.rakit_bebas if 'scene_js' in cfg else lf.rakit_bab)(cfg, HERE)
