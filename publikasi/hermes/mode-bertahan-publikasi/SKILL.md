---
name: mode-bertahan-publikasi
description: Kirim video harian seri Mode Bertahan ke Telegram Eka untuk dicek, lalu setelah disetujui unggah dan jadwalkan ke TikTok, YouTube Shorts, Instagram Reels, dan Facebook Reels lewat Blotato.
version: 1.0.0
author: Eka (Dedari)
platforms: [linux, macos]
metadata:
  hermes:
    tags: [Video, Sosial Media, Publikasi, Blotato]
    category: social-media
    requires_toolsets: [terminal]
required_environment_variables:
  - name: BLOTATO_API_KEY
    prompt: "Kunci API Blotato"
    help: "Buat di my.blotato.com, Settings > API (butuh paket berbayar)"
    required_for: "unggah dan jadwalkan posting"
---
# Publikasi harian Mode Bertahan

Skrip: `python3 ~/projects/survival-series/publikasi/unggah.py` (selanjutnya disebut UNGGAH).
Folder hasil harian: `~/tiktok-survivals/<tanggal>/` berisi MP4 dan `<slug>.posting.json` / `<slug>.txt`.

## When to Use
- Dipanggil cron pagi ("Langkah A") untuk mengirim video baru ke Telegram.
- Eka membalas dengan `/mode-bertahan-publikasi OK semua`, `OK 1,2,4`, `tahan semua`, `status`, atau bertanya video mana yang belum diunggah.

## Procedure

### Langkah A: kirim untuk persetujuan (cron)
1. Jalankan `UNGGAH siapkan`.
2. Kalau keluarannya `[SILENT]`, jawab persis `[SILENT]` dan berhenti.
3. Kalau tidak, jawaban akhir = keluaran skrip apa adanya, termasuk setiap baris `MEDIA:/jalur/video.mp4`
   (baris MEDIA jangan diubah, jangan dimasukkan ke blok kode). Jangan menambah ringkasan sendiri.

### Langkah B: Eka menyetujui
1. Tentukan folder: kalau Eka menyebut tanggal, pakai itu; kalau tidak, jalankan `UNGGAH tertunda` dan pakai folder terbaru yang masih menunggu.
   Kalau ada lebih dari satu folder menunggu dan Eka tidak menyebut tanggal, tanya dulu yang mana.
2. Terjemahkan balasan:
   - "OK semua" / "setuju semua" -> `UNGGAH setujui <folder>`
   - "OK 1,2,4" -> `UNGGAH setujui <folder> --hanya 1,2,4` (yang lain otomatis ditahan)
   - "tahan semua" / "jangan dulu" -> jangan jalankan apa pun, jawab bahwa semua ditahan.
   - Ragu maksud Eka -> TANYA, jangan menebak. Posting ke publik tidak bisa ditarik otomatis.
3. Kirim keluaran skrip ke Eka apa adanya, tambahkan satu kalimat ringkas (berapa dijadwalkan, ada yang gagal atau tidak).

### Langkah C: status
`UNGGAH status <folder>` lalu teruskan hasilnya. Tanda: 🕒 terjadwal, ✅ tayang (dengan tautan), ❌ gagal (dengan pesan).

## Pitfalls
- JANGAN PERNAH menjalankan `setujui` tanpa balasan persetujuan Eka di percakapan ini. Cron hanya boleh menjalankan Langkah A.
- Baris `⚠️ tidak pasti` berarti permintaan mungkin sudah diterima Blotato. Jangan diulang; minta Eka cek di dasbor Blotato.
- Jangan mengubah teks caption sendiri. Kalau teks bermasalah, laporkan agar diperbaiki di `<slug>.posting.json`.
- Jangan menampilkan atau menulis BLOTATO_API_KEY di mana pun.
- Komentar sematan TikTok/YouTube tidak bisa lewat API; ingatkan Eka menyematkan manual (teksnya ada di `<slug>.posting.json` kolom `komentar`).

## Verification
- Sesudah `setujui`, setiap video harus berstatus `dijadwalkan`. Kalau `sebagian`, sebutkan platform yang gagal.
- `publikasi-status.json` di folder tanggal mencatat semua id posting; jalankan `UNGGAH status` sekitar 1 jam setelah jam tayang terakhir.
