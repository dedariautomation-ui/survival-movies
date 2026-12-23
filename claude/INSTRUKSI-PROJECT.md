# Instruksi Proyek — Seri "Mode Bertahan"

> Draf awal dari Claude. Silakan ubah, tambah, atau hapus bagian mana pun.
> Claude akan membaca file ini setiap kali mulai kerja di folder survival-series.

## Tentang seri
- Video edukatif pendek tentang bertahan dalam kondisi darurat sehari-hari.
- Gaya: kartun panggung, format vertikal 9:16.
- Platform: TikTok / YouTube Shorts / Reels.

## Episode yang sudah ada
- internet-mati
- listrik-padam
- tas-siaga
- gempa-bumi
- banjir
- gas-bocor
- kebakaran-rumah
- tanah-longsor
- tersengat-listrik
- tsunami
- angin-kencang
- arus-balik-pantai
- digigit-anjing
- tersedak
- gunung-meletus
- tersambar-petir
- minyak-goreng-terbakar
- luka-bakar
- digigit-ular
- mobil-terendam-banjir
- terjebak-lift
- rem-blong
- pingsan
- mimisan-dan-luka-berdarah
- sengatan-ubur-ubur
- heatstroke
- tersesat-di-gunung
- hipotermia
- keracunan-makanan
- kecelakaan-motor
- ban-pecah-di-tol
- kebakaran-hutan-dan-asap
- anak-hilang-di-keramaian
- desak-desakan-kerumunan
- hp-hilang
- penipuan-online
- kartu-atm-tertelan
- air-pam-mati
- demam-berdarah
- tenggelam
- kapal-tenggelam
- serangan-jantung
- stroke
- kejang
- patah-tulang
- asma-kambuh
- alergi-berat
- anak-menelan-benda-asing
- keracunan-gas-genset
- bahan-kimia-kena-mata
- kebakaran-di-gedung-tinggi
- pinjol-ilegal
- data-pribadi-bocor
- dibegal-di-jalan
- disengat-tawon
- anak-terkunci-di-mobil
- anak-menelan-obat
- keseleo-dan-terkilir
- rekening-dibobol
- tertusuk-paku
- gigi-copot
- kesetrum-saat-banjir
- gula-darah-turun
- jatuh-dari-tangga
- kemasukan-benda-di-telinga
- mata-kelilipan
- digigit-lipan
- serangan-panik
- salah-transfer
- dompet-hilang
- mobil-terbakar-di-jalan
- diare-dan-dehidrasi
- kabel-listrik-putus
- ular-masuk-rumah
- digigit-kucing
- anak-demam-tinggi
- disengat-kalajengking
- terkunci-di-kamar-mandi
- hp-jatuh-ke-air
- korsleting-listrik
- pohon-tumbang-di-jalan
- kram-saat-berenang
- paspor-hilang
- motor-mogok-di-jalan-sepi
- digigit-monyet
- jari-terjepit-pintu
- kehabisan-bensin-di-jalan
- terkunci-di-luar-rumah
- lansia-jatuh-di-kamar-mandi
- kepala-terbentur
- sakit-gigi-tengah-malam
- mabuk-laut
- rumah-kemalingan
- kebakaran-sampah-dan-ilalang
- tertelan-duri-ikan
- cincin-tersangkut-di-jari
- mengantuk-saat-menyetir
- kabut-tebal-saat-berkendara
- akun-whatsapp-dibajak
- kecopetan-di-tempat-umum
- kaca-pecah-di-lantai
- lem-super-menempel-di-kulit
- asam-lambung-kambuh
- menerobos-genangan-dengan-motor
- atap-bocor-saat-hujan-deras
- rem-motor-mendadak-los
- tersiram-air-panas-di-dapur
- bisul-pecah
- kelelawar-masuk-rumah
- anak-tersengat-stopkontak
- terjebak-macet-berjam-jam
- koper-hilang-di-bandara
- ketinggalan-pesawat
- gendang-telinga-sakit-di-pesawat
- kulit-terbakar-matahari
- alergi-kosmetik
- lintah-menempel-di-kulit
- terinjak-bulu-babi
- terpeleset-di-lantai-basah
- kaca-depan-mobil-retak
- tersesat-di-kota-hp-mati
- kulkas-mati-makanan-terancam-basi
- sandal-tersangkut-di-eskalator
- terjebak-di-toilet-umum
- kena-gas-air-mata
- tabrak-lari
- kuku-copot
- sakit-punggung-mendadak
- aki-mobil-tekor
- keracunan-singkong
- ulat-bulu-menempel-di-kulit
- mobil-mogok-di-perlintasan-kereta
- mata-terkena-cabai
- jari-teriris-pisau
(Daftar lengkap dan antrean topik: `claude/DAFTAR-TOPIK.md`; resep produksi: `claude/CARA-PRODUKSI.md`.)
(Semua folder episode ada di dalam ~/Movies/survival-series.)

## Standar produksi
- Voice over: edge-tts suara Thalita, nada ceria.
- SFX di momen penting.
- Caption hanya untuk kata-kata penting.
- Hasil akhir: MP4 siap upload.

## Struktur folder
- Setiap episode punya folder sendiri bernama topiknya, misalnya `listrik-padam/`
- Isi khas per episode: `index.html` (animasi), `buat-vo.sh`, `vo-01.mp3` dst., dan MP4 hasil render (`<topik>-<durasi>_caption_viral.mp4`)
- (Tambahkan aturan penamaan file, folder aset, dll.)

## Aturan kerja untuk Claude
- (Contoh: selalu tanya dulu sebelum menimpa file render lama.)
- (Contoh: durasi maksimal per episode.)

## Kerja dari tablet (Termux)
- Repo ini di-clone dari GitHub; file audio (`*.mp3`, `*.wav`) tidak ikut, buat ulang dengan `bash buat-vo.sh` dan `node sfx.mjs`.
- Di Termux bisa: menyunting naskah, kode adegan (`<topik>.js`), `blocks.json`, membuat VO, dan menjalankan `python3 build.py`.
- Mencampur VO+SFX jadi `vo-sfx.mp3` butuh `mix-audio.sh` (ada di server/Mac, belum di repo), jadi di Termux `python3 build.py` akan berhenti dengan pesan "vo-sfx.mp3 tidak ada" dan `index.html` tetap aman. Untuk cek adegan pakai `python3 build.py --novo`, tapi hasilnya bisu: jangan commit/push `index.html` hasil `--novo` (`git checkout -- <topik>/index.html` untuk mengembalikannya).
- Render MP4 butuh Chrome headless (puppeteer), jadi dilakukan di server atau Mac, bukan di Termux.

## Catatan lain
- Produksi harian 5 video berjalan otomatis di server (cron 06.00 WITA, `~/.local/produksi-harian/jalankan.sh`). Hasil: `~/tiktok-survivals/<tanggal>/` di server; Eka mengunduhnya sendiri.
- Publikasi ke TikTok/YouTube/IG/FB lewat Hermes + Blotato dengan persetujuan Eka di Telegram: lihat `publikasi/README.md`; pemasangan di server: `publikasi/PETUNJUK-SERVER.md`. Jangan pernah menjalankan `publikasi/unggah.py setujui` tanpa persetujuan Eka.
- Server membuat commit sendiri lalu mendorongnya ke GitHub (`github.com/dedariautomation-ui/survival-movies`, privat). Sebelum menyunting di Mac, tarik dulu: `git pull vps main`; di tablet: `git pull`.
