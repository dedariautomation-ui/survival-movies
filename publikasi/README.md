# Publikasi otomatis (Hermes + Blotato)

Pemasangan oleh Claude Code di server: ikuti `publikasi/PETUNJUK-SERVER.md`. Cek baca-saja kapan saja: `python3 publikasi/unggah.py cek`.

Alur harian:

1. **06.00 WITA**: server memproduksi 5 video seperti biasa.
2. **07.00–18.30 WITA, tiap 30 menit**: Hermes menjalankan `unggah.py siapkan`. Kalau produksi hari itu sudah selesai (5 video, atau folder tidak berubah 60 menit), video dan teksnya dikirim ke Telegram Eka.
3. Eka membalas:
   - `/mode-bertahan-publikasi OK semua`
   - `/mode-bertahan-publikasi OK 1,2,4` (video lain ditahan)
   - `/mode-bertahan-publikasi tahan semua`
4. Hermes menjalankan `unggah.py setujui`. Video diunggah sekali ke Blotato, lalu dijadwalkan ke TikTok, YouTube Shorts, IG Reels, dan FB Reels. Jamnya ada di `jam_posting` (WITA): 08.00, 12.30, 17.00, 20.00, 22.00. Jam yang sudah lewat diganti jadwal susulan dengan jeda 90 menit.
5. `/mode-bertahan-publikasi status`: Hermes melaporkan tautan posting atau pesan errornya.

Tanpa persetujuan Eka, tidak ada yang diposting. Status per folder disimpan di `~/tiktok-survivals/<tanggal>/publikasi-status.json`, jadi menjalankan ulang `setujui` tidak membuat posting ganda.

## Pemasangan di server (sekali saja)

1. **Blotato** (paket berbayar):
   - Hubungkan TikTok, YouTube, Instagram (akun Bisnis/Kreator), dan Facebook Page.
   - Buat kunci di Settings > API.
2. **Kunci API**: simpan di `~/.hermes/.env` server, jangan di repo dan jangan lewat chat:
   ```
   echo 'BLOTATO_API_KEY=...' >> ~/.hermes/.env && chmod 600 ~/.hermes/.env
   ```
3. **Config**:
   ```
   mkdir -p ~/.config/mode-bertahan
   cp ~/projects/survival-series/publikasi/config.contoh.json ~/.config/mode-bertahan/publikasi.json
   set -a; . ~/.hermes/.env; set +a
   python3 ~/projects/survival-series/publikasi/unggah.py akun
   ```
   Salin `accountId` dan `pageId` dari keluaran perintah `akun` ke bagian `"akun"` di `publikasi.json`.
4. **Telegram untuk Hermes**:
   - Buat bot di @BotFather dan cari id Telegram Eka lewat @userinfobot.
   - Jalankan `hermes gateway setup` (pilih Telegram), atau isi `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_ALLOWED_USERS` di `~/.hermes/.env`.
   - Kirim `/sethome` ke bot.
   - Jalankan `hermes gateway install` supaya gateway selalu menyala.
5. **Skill**: symlink supaya ikut terbarui saat `git pull`.
   ```
   mkdir -p ~/.hermes/skills/social-media
   ln -s ~/projects/survival-series/publikasi/hermes/mode-bertahan-publikasi ~/.hermes/skills/social-media/mode-bertahan-publikasi
   hermes skills list | grep mode-bertahan
   ```
6. **Jadwal pengecekan**:
   ```
   hermes cron create "*/30 7-18 * * *" --timezone Asia/Makassar --skill mode-bertahan-publikasi \
     --deliver telegram --name mode-bertahan-cek \
     "Jalankan Langkah A skill mode-bertahan-publikasi. Jangan pernah menjalankan setujui dari cron."
   ```
7. **Uji coba pertama**:
   - Jalankan `unggah.py setujui <folder> --uji`. Perintah ini hanya mencetak isi posting, tanpa mengirim apa pun.
   - Lalu setujui **satu** video saja (`--hanya 1`) dan cek hasilnya di keempat platform sebelum mempercayakan semuanya.

## Teks posting

`unggah.py` membaca `<slug>.posting.json` di folder hasil harian (lihat langkah 12 `claude/CARA-PRODUKSI.md`):

```json
{
  "tiktok": "hook + 2-3 kalimat + 6 hashtag (juga dipakai IG dan FB kalau kolomnya tidak ada)",
  "youtube_judul": "maks 100 karakter; #shorts ditambahkan otomatis kalau belum ada",
  "youtube_deskripsi": "poin-poin",
  "instagram": "opsional",
  "facebook": "opsional",
  "komentar": "komentar sematan (otomatis jadi komentar pertama di IG/FB; TikTok/YouTube disematkan manual)"
}
```

Kalau file JSON tidak ada, `unggah.py` mencoba membaca `<slug>.txt`. Bagian-bagiannya ditandai dengan judul yang memuat kata TikTok, Shorts/YouTube (`Judul:` dan `Deskripsi:`), dan Komentar.

## Arti tanda di laporan

| Tanda | Arti |
|---|---|
| ✅ | Terjadwal atau sudah tayang |
| 🕒 | Menunggu jam tayang |
| ❌ | Gagal. Perbaiki penyebabnya, lalu `setujui` lagi; posting yang gagal akan dicoba ulang. |
| ⚠️ tidak pasti | Server tidak memberi jawaban jelas, jadi posting itu tidak diulang otomatis. Cek di dasbor Blotato. Kalau memang tidak ada, jalankan `setujui <folder> --hanya N --ulang`. |

## Pengaturan yang perlu Eka putuskan (di `publikasi.json`)

- `isAiGenerated` TikTok/IG/FB: default `true`. Ini label konten AI, wajib diisi di TikTok.
- `containsSyntheticMedia` YouTube: default `false`. Label ini untuk konten yang tampak nyata, sedangkan video kartun tidak wajib.
- `shouldNotifySubscribers` YouTube: default `true`.
- Jam posting dan zona waktu.
