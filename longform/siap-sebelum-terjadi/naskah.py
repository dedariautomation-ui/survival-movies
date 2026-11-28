#!/usr/bin/env python3
"""Naskah + susunan bab "Siap Sebelum Terjadi" (long form 16:9). Jalankan: python3 naskah.py
Sumber tiap klaim: riset.md. Markup: *kata* sorot emas; {tampil|ucap} teks layar berbeda dari ucapan."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../tools'); import lf

def asli(ep, k, sorot=(), tampil=None):
    t = lf._old_lines(ep)[k]
    for a, b in (tampil or {}).items(): assert a in t, a; t = t.replace(a, '{%s|%s}' % (b, a))
    for w in sorot: assert w in t, w; t = t.replace(w, '*' + w + '*', 1)
    return t
K = lambda judul, *items, **kw: dict(kartu=(judul, list(items)), **kw)
Y = lambda n, s: '{%s|%s}' % (n, s)

B1 = dict(id='b1-arus', src='arus-balik-pantai', js='arus.js', no='BAB 1', judul='Arus Balik', sub='Terseret ke tengah laut',
    intro='Yang pertama: *arus balik* di pantai.',
    seg=[
    dict(vo=asli('arus-balik-pantai', 0, ['Jangan']), **K('Pilih pantai yang dijaga',
        ('Menurut data penjaga pantai Amerika, peluang tenggelam di pantai yang dijaga itu sangat kecil.', 'Pantai berpenjaga: risiko *jauh lebih kecil*'),
        ('Jadi berenanglah di pantai yang ada penjaganya.', 'Berenang di pantai yang *ada penjaganya*'))),
    dict(vo=asli('arus-balik-pantai', 1, ['arus balik', 'mengapung']), **K('Seberapa kuat?',
        ('Menurut badan cuaca Amerika, arus balik bisa lebih cepat dari perenang Olimpiade.', 'Bisa lebih cepat dari *perenang Olimpiade*'),
        ('Tapi arus ini tidak menarikmu ke bawah. Ia cuma membawamu menjauh dari pantai.', '*Tidak* menarik ke bawah'))),
    dict(vo=asli('arus-balik-pantai', 2, ['berenang menyamping']), **K('Bukan perenang kuat?',
        ('Kalau kamu bukan perenang kuat, cukup mengapung, dan lambaikan tangan minta tolong.', '*Mengapung* dan *lambaikan tangan*'))),
    dict(vo=asli('arus-balik-pantai', 3, ['huruf L'])),
    dict(vo=asli('arus-balik-pantai', 4, ['Mengapung telentang']), **K('Melihat orang terseret?',
        ('Melihat orang lain terseret? Jangan langsung terjun menolong.', '*Jangan terjun* tanpa alat apung'),
        ('Lempar benda yang bisa mengapung, lalu panggil penjaga pantai.', '*Lempar* benda terapung, panggil penjaga'))),
    dict(vo=asli('arus-balik-pantai', 5, ['lebih gelap', 'Jangan berenang di situ']), **K('Bendera merah',
        ('Dan kalau bendera merah berkibar di pantai, artinya jangan berenang dulu.', '*Bendera merah*: jangan berenang'))),
    dict(vo=asli('arus-balik-pantai', 6), **K('Di Bali',
        ('Di Bali, kasus wisatawan terseret arus dilaporkan di Kuta, Legian, sampai Canggu.', 'Dilaporkan di *Kuta*, *Legian*, *Canggu*'))),
    ])

B2 = dict(id='b2-tsunami', src='tsunami', js='tsunami.js', no='BAB 2', judul='Tsunami', sub='Gempa kuat saat di pantai',
    intro='Kedua: *tsunami*.',
    seg=[
    dict(vo=asli('tsunami', 0, ['Jangan'])),
    dict(vo=asli('tsunami', 1, ['Langsung bergerak'], {'dua puluh detik': '20 detik'}), **K('Pesan BMKG',
        ('BMKG juga berpesan: gempa kuat, atau lemah tapi lama, artinya segera evakuasi sendiri.', 'Gempa *kuat* atau *lama*: evakuasi sendiri'),
        ('Jangan tunggu perintah atau sirene.', '*Jangan tunggu* sirene'))),
    dict(vo=asli('tsunami', 2, ['Jangan mendekat'])),
    dict(vo=asli('tsunami', 3, ['Jalan kaki ke tempat tinggi']), **K('Berapa lama waktumu?', sisi='l',
        *[('Di selatan Bali, BPBD Badung menyebut waktu emasnya sekitar dua puluh menit. Bisa juga kurang.', 'Selatan Bali: sekitar *20 menit*, bisa kurang')])),
    dict(vo=asli('tsunami', 4, ['gedung yang kokoh']), **K('Contoh di Bali',
        ('Di Tanjung Benoa, beberapa hotel memang disiapkan sebagai tempat evakuasi ke atas.', 'Tanjung Benoa: hotel jadi *tempat evakuasi*'),
        ('Kawasan ini diakui UNESCO sebagai komunitas siaga tsunami pertama di Indonesia.', 'Diakui *UNESCO* sejak 2022'))),
    dict(vo=asli('tsunami', 5, ['Tetap di atas']), **K('Jangan buru-buru turun',
        ('Menurut BNPB, gelombang pertama belum tentu yang terbesar.', 'Gelombang pertama *belum tentu terbesar*'),
        ('Dan jarak antargelombang bisa berjam-jam.', 'Jeda antargelombang bisa *berjam-jam*'))),
    dict(vo=asli('tsunami', 6, [], {'dua puluh detik': '20 detik', 'dua puluh menit': '20 menit', 'dua puluh meter': '20 meter'}), **K('Sirene di Bali',
        ('Bali punya sembilan sirene tsunami, yang diuji rutin setiap tanggal dua puluh enam.', '*9 sirene*, diuji tiap tanggal *26*'),
        ('Tapi ingat, sirene itu cadangan. Tanda pertamamu tetap gempanya.', 'Tanda pertama tetap *gempanya*'))),
    ])

B3 = dict(id='b3-internet', src='internet-mati', js=None, no='BAB 3', judul='Internet Mati', sub='Tiga hari tanpa sinyal',
    intro='Ketiga: *internet mati*.',
    seg=[
    dict(vo='Sekarang bayangkan internet dan sinyal HP hilang, dan baru kembali *tiga hari* lagi.', **K('Bukan khayalan',
        ('Waktu listrik padam besar di Jawa tahun ' + Y('2019', 'dua ribu sembilan belas') + ', sekitar seperempat menara seluler ikut berhenti bekerja.', 'Jawa 2019: sekitar *seperempat* menara seluler mati'))),
    dict(vo='Jam pertama, WhatsApp cuma centang satu, telepon juga nggak nyambung. Makanya dari sekarang, sepakati *titik kumpul* sama keluarga.', **K('Kalau sinyal lemah',
        ('Kalau sinyal masih ada tapi lemah, kirim pesan teks saja.', 'Sinyal lemah: *pesan teks* saja'),
        ('Pesan teks lebih ringan buat jaringan daripada telepon.', 'Lebih ringan daripada *telepon*'))),
    dict(vo='Hari pertama, m-banking dan QRIS nggak bisa dipakai. Tenang, uangmu tetap tercatat di bank, cuma belum bisa diakses. Jadi pegang *uang tunai*.'),
    dict(vo='Hari kedua, peta digital dan ojek online nggak jalan. Yang punya peta kertas dan hafal jalan, dia yang nggak nyasar.', **K('Siapkan sekarang', sisi='l',
        *[('Selagi internet masih ada, unduh peta daerahmu, supaya bisa dibuka tanpa sinyal.', '*Unduh peta* untuk dipakai tanpa sinyal')])),
    dict(vo='Tanpa internet, kabar simpang siur gampang beredar. *Radio* jadi sumber info yang paling bisa dipegang.', **K('Pegang info resmi',
        ('Pegang informasi dari sumber resmi: radio, BMKG, dan BPBD.', 'Sumber resmi: *radio*, *BMKG*, *BPBD*'))),
    dict(vo='Hari ketiga, dokumen di cloud nggak bisa dibuka. Simpan salinan KTP dan KK di flashdisk, atau *cetak* sekalian.', **K('Soal nomor 112',
        ('Nomor darurat satu satu dua bisa dihubungi tanpa pulsa.', '*112* bisa tanpa pulsa'),
        ('Tapi tetap butuh sinyal, dan belum aktif di semua daerah.', 'Tetap butuh *sinyal*, belum di semua daerah'))),
    dict(vo='Indonesia pernah mengalami versi kecilnya. Juni ' + Y('2024', 'dua ribu dua puluh empat') + ', Pusat Data Nasional kena ransomware, dan layanan imigrasi terganggu sekitar empat hari. Kalau internet mati tiga hari, kamu paling kangen apa?', **K('Contoh lain',
        ('Contoh lainnya: tahun ' + Y('2021', 'dua ribu dua puluh satu') + ', kabel laut putus, dan internet di Jayapura terganggu lebih dari sebulan.', 'Jayapura 2021: terganggu *lebih dari sebulan*'))),
    ])

B4 = dict(id='b4-tas', src='tas-siaga', js=None, no='BAB 4', judul='Tas Siaga', sub='Lima menit untuk keluar rumah',
    intro='Keempat: *tas siaga*.',
    ov={'banjir': dict(zk=.78, dy=-70)},
    seg=[
    dict(vo='Kalau malam ini air naik, dan kamu harus keluar rumah dalam *lima menit*, apa yang kamu bawa?'),
    dict(vo='Pertama, siapkan satu tas yang tahan air. Isi dulu dokumen penting: KK, akta, ijazah, sertifikat. *Bungkus plastik* biar nggak basah.', **K('Cadangan digital',
        ('Simpan juga salinannya di flashdisk, atau di penyimpanan daring.', 'Salinan di *flashdisk* atau *daring*'))),
    dict(vo='Lalu air minum dan makanan ringan yang awet, cukup buat *tiga hari*.', **K('Berapa banyak air?',
        ('Patokan yang sering dipakai: dua liter per orang per hari.', '*2 liter* per orang per hari'),
        ('Jadi sekitar enam liter untuk tiga hari.', 'Sekitar *6 liter* untuk 3 hari'))),
    dict(vo='Obat pribadi, kotak ' + Y('P3K', 'pe tiga ka') + ', masker, dan alat mandi seadanya.', **K('Jangan lupa',
        ('Tambahkan kebutuhan khusus keluargamu: susu bayi, obat rutin orang tua, dan makanan hewan peliharaan.', 'Kebutuhan *bayi*, *lansia*, dan *hewan*'))),
    dict(vo='Senter, radio, dan *peluit*. Peluitnya kecil, tapi bisa bikin kamu cepat ditemukan tim penolong.', **K('Daftar resminya',
        ('Daftar tas siaga dari BNPB berisi sebelas jenis barang, untuk bekal sekitar tiga hari.', 'BNPB: *11 jenis barang*, bekal 3 hari'))),
    dict(vo='Baju ganti buat tiga hari, dan *uang tunai* pecahan kecil. Waktu darurat, susah cari kembalian.', **K('Rawat tasnya',
        ('Periksa isinya setahun sekali, dan ganti yang sudah kedaluwarsa.', 'Periksa *setahun sekali*'))),
    dict(vo='Akhir Oktober ' + Y('2026', 'dua ribu dua puluh enam') + ', BNPB meminta warga menyiapkan tas siaga untuk minimal tiga hari. Tas siagamu sudah siap, atau masih kosong di lemari?'),
    ])

exec(open(HERE + '/adegan.py').read())
URUTAN = ['a-pembuka', 'b1-arus', 'b2-tsunami', 'b3-internet', 'b4-tas', 'z-penutup']
if __name__ == '__main__':
    mau = sys.argv[1:] or URUTAN
    for cfg in (PEMBUKA, B1, B2, B3, B4, PENUTUP):
        if cfg['id'] in mau: (lf.rakit_bebas if 'scene_js' in cfg else lf.rakit_bab)(cfg, HERE)
