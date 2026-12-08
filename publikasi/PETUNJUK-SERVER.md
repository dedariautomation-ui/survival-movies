# Petunjuk untuk Claude Code di server: pasang publikasi otomatis

Dokumen ini ditujukan untuk Claude Code yang berjalan di server produksi Eka. Kerjakan langkah demi langkah dari atas.
Laporkan hasil setiap langkah ke Eka dalam bahasa Indonesia yang singkat, lalu lanjut ke langkah berikutnya.
Langkah bertanda **[EKA]** harus dikerjakan Eka sendiri. Pada langkah itu, berhenti, jelaskan apa yang harus Eka lakukan, lalu tunggu sampai Eka bilang selesai.

## Aturan yang tidak boleh dilanggar

1. **Jangan pernah memposting ke sosial media tanpa persetujuan Eka** di percakapan ini, untuk video dan tanggal yang spesifik.
   `unggah.py setujui` tanpa `--uji` adalah posting sungguhan ke publik.
2. **Jangan pernah meminta, menampilkan, atau menulis kunci rahasia** (BLOTATO_API_KEY, TELEGRAM_BOT_TOKEN, kunci LLM) di chat, di repo, atau di log.
   Eka yang memasukkannya sendiri ke `~/.hermes/.env`. Untuk mengecek apakah kunci sudah ada, pakai hanya `grep -c '^NAMA=' ~/.hermes/.env`.
3. **Jangan mengubah produksi harian.** Cron 06.00 WITA dan `~/.local/produksi-harian/jalankan.sh` tidak boleh disentuh.
   Kalau produksi perlu diubah, usulkan dulu ke Eka.
4. **Git:**
   - Jangan pernah rebase, force-push, `reset --hard`, atau menulis ulang riwayat.
   - Kalau `git pull` gagal karena riwayat bercabang, jalankan `git pull --no-rebase` (merge), lalu laporkan.
5. **Jangan memasang apa pun dengan `sudo`** tanpa izin Eka.
6. **Satu sumber cara pasang Hermes:** dokumentasi resmi https://hermesagent.com/docs. Jangan menebak perintah dari ingatan.

## Langkah 0: periksa keadaan server

```bash
cd ~/projects/survival-series
git status --short          # harus kosong; kalau tidak, laporkan dan tanya Eka sebelum lanjut
git pull --no-rebase        # ambil perubahan terbaru dari GitHub
grep -L "BERHENTI: vo-sfx.mp3" */build.py   # harus tidak menampilkan apa pun (semua build.py sudah ada pengaman)
python3 -c "import sys, zoneinfo; zoneinfo.ZoneInfo('Asia/Makassar'); print(sys.version)"   # butuh Python >= 3.9
ls ~/tiktok-survivals | tail -3            # folder hasil harian
```

Kalau `zoneinfo` gagal karena data zona waktu tidak ada, minta izin Eka untuk memasang paket `tzdata`.

Cek teks posting folder terbaru. Perintah ini hanya membaca, tidak mengubah status, dan tidak memanggil API:
```bash
python3 publikasi/unggah.py cek
```
- Folder lama mungkin hanya punya `<slug>.txt`, belum ada `<slug>.posting.json`. Itu wajar, karena `.posting.json` baru diwajibkan di langkah 12 `claude/CARA-PRODUKSI.md`.
- Kalau ada baris `TEKS BERMASALAH`, laporkan ke Eka.
- Mulai produksi berikutnya, pastikan `.posting.json` ikut dibuat.

## Langkah 1: Hermes Agent

```bash
command -v hermes && hermes --version
```

Kalau Hermes belum terpasang:
- Ikuti cara pasang di https://hermesagent.com/docs.
- Sebelum menjalankan skrip pemasang, jelaskan ke Eka perintah apa yang akan dijalankan.

**[EKA]** Jalankan `hermes setup` sendiri di terminal server. Ini interaktif dan berisi pilihan model AI serta kunci LLM, jadi Claude tidak boleh mengisinya.

Setelah Eka selesai, cek dengan `hermes doctor`.

## Langkah 2: Blotato

**[EKA]**
1. Masuk ke my.blotato.com. API butuh paket berbayar.
2. Hubungkan TikTok, YouTube, Instagram (harus akun Bisnis/Kreator), dan Facebook Page.
3. Buat kunci di Settings > API.
4. Simpan kuncinya sendiri di server:
   ```bash
   nano ~/.hermes/.env        # tambahkan baris: BLOTATO_API_KEY=...
   chmod 600 ~/.hermes/.env
   ```

Setelah Eka selesai, cek dengan perintah yang tidak menampilkan isi kunci:
```bash
grep -c '^BLOTATO_API_KEY=' ~/.hermes/.env     # harus 1
```

## Langkah 3: konfigurasi akun

```bash
mkdir -p ~/.config/mode-bertahan
[ -f ~/.config/mode-bertahan/publikasi.json ] || cp publikasi/config.contoh.json ~/.config/mode-bertahan/publikasi.json
set -a; . ~/.hermes/.env; set +a
python3 publikasi/unggah.py akun
```

1. Tunjukkan daftar akun ke Eka. Tanyakan akun mana yang dipakai untuk tiap platform kalau ada lebih dari satu.
2. Isi `accountId` (dan `pageId` untuk Facebook) di `~/.config/mode-bertahan/publikasi.json`.
3. Tanyakan juga ke Eka apakah pengaturan bawaan berikut sudah sesuai:
   - jam posting: 08.00, 12.30, 17.00, 20.00, 22.00 WITA;
   - label konten AI di TikTok/IG/FB: aktif;
   - notifikasi subscriber YouTube: aktif.

File config ini ada di luar repo. Jangan di-commit.

## Langkah 4: Telegram

**[EKA]**
1. Di Telegram, buka @BotFather, kirim `/newbot`, dan simpan token bot-nya.
2. Buka @userinfobot untuk mengetahui id Telegram Eka.
3. Di server, jalankan `hermes gateway setup` dan pilih Telegram. Token dan id diisi sendiri oleh Eka.
4. Kirim `/sethome` ke bot baru itu.

Setelah Eka selesai:
```bash
hermes gateway install      # supaya gateway tetap menyala setelah restart (tanpa sudo)
hermes gateway status
```

Minta Eka mengirim "halo" ke bot, lalu pastikan bot membalas.

## Langkah 5: pasang skill

```bash
mkdir -p ~/.hermes/skills/social-media
ln -sfn ~/projects/survival-series/publikasi/hermes/mode-bertahan-publikasi ~/.hermes/skills/social-media/mode-bertahan-publikasi
hermes skills list | grep mode-bertahan
```

Skill dipasang sebagai symlink, jadi otomatis ikut terbarui setiap kali repo di-`git pull`.

## Langkah 6: jadwal pengecekan

```bash
hermes cron create "*/30 7-18 * * *" --timezone Asia/Makassar --skill mode-bertahan-publikasi \
  --deliver telegram --name mode-bertahan-cek \
  "Jalankan Langkah A skill mode-bertahan-publikasi. Jangan pernah menjalankan setujui dari cron."
hermes cron list
```

- Jadwal ini mengecek tiap 30 menit antara 07.00 dan 18.30 WITA.
- `unggah.py siapkan` baru mengirim kalau produksi hari itu sudah selesai: 5 video sudah ada, atau folder tidak berubah selama 60 menit. Selain itu jawabannya `[SILENT]`, yang berarti tidak ada pesan yang dikirim.
- Kalau `--skill` atau `--timezone` ditolak oleh versi Hermes yang terpasang, cek sintaksnya di dokumentasi resmi. Jangan menebak.

## Langkah 7: uji coba bertahap

1. **Uji kering**, tanpa mengirim apa pun:
   ```bash
   set -a; . ~/.hermes/.env; set +a
   python3 publikasi/unggah.py setujui <folder-terbaru> --uji | head -80
   ```
   Tunjukkan isi posting satu video ke Eka: caption, judul YouTube, dan jadwal.
2. **Uji Telegram:** `hermes cron run mode-bertahan-cek`.
   - Eka harus menerima ringkasan dan video di Telegram.
   - Kalau folder hari ini sudah pernah dikirim, tanyakan dulu ke Eka apakah boleh memakai `--paksa`.
3. **Uji posting satu video.** Langkah ini hanya boleh dilakukan atas balasan Eka di Telegram: `/mode-bertahan-publikasi OK 1`.
   - Setelah jam tayangnya lewat, cek dengan `python3 publikasi/unggah.py status`.
   - Minta Eka memastikan video itu tampil benar di keempat platform.
4. Kalau ada platform yang gagal, baca pesan errornya dan jelaskan ke Eka. Kalau statusnya `⚠️ tidak pasti`, jangan kirim ulang sebelum Eka mengecek dasbor Blotato.

## Langkah 8: laporan akhir ke Eka

Laporkan daftar centang berikut, beserta apa pun yang masih tertunda:

- [ ] repo sudah di-pull, semua `build.py` sudah ada pengaman
- [ ] Hermes terpasang dan `hermes doctor` bersih
- [ ] BLOTATO_API_KEY ada di `~/.hermes/.env` (tanpa menampilkan isinya)
- [ ] `publikasi.json` sudah berisi 4 akun dan Page Facebook
- [ ] bot Telegram membalas, gateway terpasang sebagai service
- [ ] skill `mode-bertahan-publikasi` terdaftar
- [ ] cron `mode-bertahan-cek` aktif
- [ ] uji kering, uji Telegram, dan uji 1 video berhasil

## Pemeliharaan

- **Kalau server bermasalah:**
  - Cek log Hermes dengan `hermes cron status`, `hermes gateway status`, dan `hermes doctor`.
  - Video yang belum diunggah bisa dicek dengan `python3 publikasi/unggah.py tertunda`.
- **Kalau `unggah.py` diubah,** jalankan `python3 -m py_compile publikasi/unggah.py` dan uji `--uji` sebelum commit.
- **Kalau mengubah file di repo,** commit dengan pesan berbahasa Indonesia, lalu push ke `main` seperti produksi harian.
