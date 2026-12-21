# Cara produksi satu episode (resep yang sudah teruji di Mac dan server)

Sejak 2026-11-29 produksi harian berjalan di server (`~/projects/survival-series`). Alat dan skrip di server ada di jalur yang sama dengan Mac (`~/.local/node/bin`, `~/.local/render-tools/`). Folder salinan hasil: server `~/tiktok-survivals/<tanggal>/`, Mac `~/Documents/tiktok-survivals/<tanggal>/`.

Semua perintah dijalankan dengan `export PATH="$HOME/.local/node/bin:$HOME/.local/render-tools/node_modules/ffmpeg-static:$PATH"`.
Templat = episode terbaru yang lengkap (`tanah-longsor/` atau `tersengat-listrik/`); baca `longsor.js`, `blocks.json`, `sfx.mjs`, `build.py` di sana sebelum menulis.

1. **Riset** 1–2 pencarian web: langkah resmi/umum + (kalau ada) satu fakta lokal Bali/Indonesia. Catat klaim yang tidak bersumber untuk laporan. Jangan mengarang angka.
2. **Naskah VO** 7 paragraf bahasa lisan (pola: 1 situasi + "…? Jangan dulu." · 2–6 langkah · 7 fakta + "Ingat urutannya: …"). Total ±50–60 detik. Hindari fragmen dramatis beruntun dan "bukan X, tapi Y".
3. **VO**: salin `buat-vo.sh` dari templat, ganti isi `L=( … )` dan judul, jalankan `bash buat-vo.sh` (edge-tts Thalita, +6%, +8Hz). Ukur jeda: `ffmpeg -i vo-0N.mp3 -af silencedetect=noise=-40dB:d=0.2 -f null -`.
4. **Timing**: paragraf 1 mulai 0,3. `T[k+1] = awal_k + akhir_ucapan_k + 0,45`; `DUR = T[6] + akhir_ucapan_7 + 1,2`.
5. **Adegan** `<slug>.js` = blok perkakas dari `gas-bocor/gas.js` (awal file sampai sebelum `/* dapur pagi`) + adegan baru + koreografi `A(k, detik)`. 7 panggung, tokoh bapak kaus teal, teks hanya diegetik, panggung 7 = layar ponsel (fakta, lalu 4 kartu urutan), terakhir kembali ke adegan awal (loop).
   - Pakai `svgOrigin` (bukan `transformOrigin`) untuk `gsap.set` pada scene yang masih tersembunyi.
   - Subjek penting di zona aman: layar x 65–888, y 288–1248. Konten layar ponsel di y dunia ≤ ~1110 (kamera 540,940,1.32) supaya tidak tertimpa caption.
6. **build.py**: salin dari templat; ganti nama file js, `DUR=`, judul. `python3 build.py --novo` untuk cek tanpa audio. Tanpa `--novo`, build.py berhenti kalau `vo-sfx.mp3` belum ada (index.html tidak disentuh); `index.html` hasil `--novo` bisu, jadi jangan di-commit sebelum `python3 build.py` biasa dijalankan ulang di langkah 10.
7. **Cek visual**: `cd ~/.local/render-tools && node snap.mjs <abs>/index.html <dir_cuplikan> t1 t2 …` (env `Q="clean=1&safe=1"` atau `Q="clean=1"`), lalu `python3 sheet.py <dir_cuplikan> <out.jpg>` dan LIHAT gambarnya. Perbaiki yang terpotong/tumpang tindih.
8. **SFX**: salin `sfx.mjs`, ganti `DUR` dan bagian `// --- event episode`, `node sfx.mjs`.
9. **Audio**: `~/.local/render-tools/mix-audio.sh <abs_ep> T1 T2 T3 T4 T5 T6 DUR`.
10. **Caption** `blocks.json`: 2–3 baris per blok, hanya kata penting, waktu kata = awal segmen + proporsi huruf; `end` ≥ kata terakhir + 0,5. Lalu `python3 build.py`.
11. **Render** (WAJIB di latar belakang, >5 menit, antre otomatis): `~/.local/render-tools/render-episode.sh <abs_ep> <slug>-<durasi>dtk_caption_viral.mp4 <folder_salinan>`.
    Skrip ini memverifikasi jumlah frame, panjang trek audio, level suara di awal/tengah/akhir, dan membuat `.cek-final.jpg`. LIHAT lembar kontak itu sebelum menyatakan selesai.
12. **Teks posting** `<slug>.txt` di folder salinan: TikTok (hook pertanyaan, 2–3 kalimat, 6 hashtag termasuk #ModeBertahan), Shorts (judul ≤100 karakter + #shorts, deskripsi poin), komentar yang disematkan. Jangan masukkan fakta yang belum bersumber.
    Tulis juga `<slug>.posting.json` di folder salinan (dibaca `publikasi/unggah.py` untuk unggah otomatis), kunci: `tiktok`, `youtube_judul`, `youtube_deskripsi`, `komentar` (opsional `instagram`, `facebook`; kalau tidak ada dipakai teks `tiktok`). Isinya sama dengan `<slug>.txt`, tanpa label/judul bagian. Contoh di `publikasi/README.md`.
13. Perbarui `claude/DAFTAR-TOPIK.md` dan daftar episode di `claude/INSTRUKSI-PROJECT.md`, lalu `git add -A && git commit` (tanpa push).

Pelajaran: jangan pakai `-shortest` saat encode; jalur file harus absolut; scratchpad bisa terhapus antar hari.
MP4 tidak masuk git (`.gitignore` mengabaikan `*.mp4`); MP4 jadi tetap ada di folder episode dan di folder salinan (server `~/tiktok-survivals/<tanggal>/`, Mac `~/Documents/tiktok-survivals/<tanggal>/`).
Jangan pernah menulis ulang riwayat git (filter-branch, rebase, reset --hard) dan jangan menghapus file dari folder kerja lewat git.

## Alat bantu (sejak 2026-12-01, opsional)
Di server ada `~/.local/render-tools/bantu/` (salinan kerja di `/tmp/mb/`, yang bisa terhapus): `mkvo.sh` (buat `buat-vo.sh` + VO + cetak waktu tiap kata), `prep.py` (isi waktu kata otomatis ke adegan, SFX, dan `blocks.json`), `go.sh` (prep + SFX + mix + build + lembar cuplikan).
Sumber ditulis di `/tmp/mb/<slug>/{scene.js,sfx.js,blocks.txt}` dengan penanda `@k:kata` (jadi `A(k,detik)`), `#k:kata` (angka detik), `#END` (akhir ucapan paragraf 7); contoh lima episode ada di `bantu/contoh-*`. Skrip memakai jalur `/tmp/mb`, jadi salin dulu isi `bantu/` ke sana.
Hasilnya tetap file episode biasa dengan angka literal (`<nama>.js`, `sfx.mjs`, `blocks.json`, `build.py`), jadi bisa disunting tangan seperti episode lain.
Pelajaran: jangan pakai penanda yang diawali `#E` selain `#END` (pernah merusak kode warna seperti `#E6D5AC`); benda penting taruh di atas y dunia ±1560 karena caption menutupi area lantai.
Pelajaran 2026-12-05: `bantu/umum.js` (sisipkan dengan `//#include umum.js` setelah `bank-tools.js`) berisi ikon IGD, `muka`, `lari`, `dokter`, `denyutS`. Jangan memberi nama properti `.g` pada objek panggung (`P3.g=[…]` menimpa grup panggung sehingga panggung kosong). Penanda `@k:kata-T[1]` terbaca salah (tanda hubung + huruf dianggap bagian kata); tulis `@k:kata+0-T[1]`. Kalau `mkvo.sh` melaporkan mode `global` untuk paragraf 7, ukur jeda dengan `silencedetect` lalu pakai angka literal di adegan dan betulkan `blocks.json` (contoh: `bantu/patch-keseleo.py`).
Tambahan 2026-12-12: `bantu/umum3.js` berisi `tanganBesar` (telapak close-up), `keranB`/`airAlir`/`busa`, `larangI`+`larangOn` (ikon + tanda larang), `sembunyi`/`muncul` (tokoh), ikon puskesmas, kunci, damkar, es, sabun, botol. Jangan pakai `long:true` untuk tokoh menghadap depan berbaju gelap: rambutnya terlihat seperti janggut.
Tambahan 2026-12-13: `bantu/umum4.js` berisi `kepalaI` (ikon kepala dengan ekspresi, mata tutup/silang, benjol) dan `kasurI`. Munculkan ikon pertama panggung gelap/terang saat transisi (`T[k]-.12`), supaya panggung tidak kosong di awal.
Tambahan 2026-12-14: `bantu/umum5.js` berisi kendaraan untuk episode jalan raya (`supir`, `hazardI`, `atas` + `mobilAtas` = tampak atas, `ikonP`, `speedo` + `jarum`). Nomor kata berulang (`#2`) wajib dicek di `blocks.txt`: peringatan "urutan" dari `prep.py` berarti caption menumpuk sampai akhir video. Garis hitam kecil di tepi bawah cuplikan `snap.mjs` adalah artefak ukuran kecil, tidak ada di render.
Tambahan 2026-12-20: `bantu/umum6.js` berisi perlengkapan bandara (`koperI`, `pesawatI`, `tiketI`, `lupI`, `kalender`) dan `konter(sc, label, warna)` = pengganti `loket()` yang papannya masuk zona aman. Label kecil di tiket (<20 px) tidak terbaca di ponsel: andalkan ikon dan caption.
Tambahan 2026-12-22: `prep.py` membaca `/tmp/mb/<slug>/fix.json` (opsional) untuk mengoreksi waktu kata, misalnya `{"6":{"ingat":4.85,"tenang":5.94,"_end":9.4}}` (kunci paragraf mulai 0). Pakai kalau paragraf terbaca mode `global`: ukur jeda dengan `silencedetect`, lalu isi waktu kata penting paragraf 7. `bantu/tojson.py <slug>` (dijalankan di folder salinan) membuat `<slug>.posting.json` dari `<slug>.txt`. Dengan kamera `[540,1235,1.15]` (CAMD) zona aman kira-kira x dunia 240–950 dan y dunia 820–1650; ikon di x < 300 terpotong di kiri. Dengan `gsap` pada grup yang punya atribut `transform` (mis. `mobil().o`), animasi `x` menimpa posisi: bungkus dulu dengan `G({},p)`. Gerakan grup sebaiknya pakai `fromTo(..., immediateRender:false)`.
