#!/bin/bash
# Cek profil suara edge-tts yang cocok untuk Bahasa Indonesia + buat contoh tiap suara
cd "$(dirname "$0")"; mkdir -p contoh-suara
export PATH="$HOME/.local/bin:$HOME/Library/Python/3.9/bin:$HOME/Library/Python/3.11/bin:$HOME/Library/Python/3.12/bin:$HOME/Library/Python/3.13/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if command -v edge-tts >/dev/null; then TTS="edge-tts"; else TTS="python3 -m edge_tts"; fi
echo "== Semua suara Indonesia, Melayu, dan Multilingual di edge-tts kamu =="
$TTS --list-voices | grep -E "^Name|^id-ID|^ms-MY|Multilingual" | tee daftar-suara.txt
CONTOH="Coba bayangin listriknya mati, terus nggak nyala-nyala sampai seminggu. Di jam pertama, kebanyakan orang langsung buka HP."
for V in $(grep -E "^(id-ID|ms-MY)" daftar-suara.txt | awk '{print $1}') \
         $(grep -E "Multilingual" daftar-suara.txt | awk '{print $1}'); do
  echo "contoh: $V"
  $TTS --voice "$V" --text "$CONTOH" --write-media "contoh-suara/$V.mp3" >/dev/null 2>&1 || echo "  (gagal: $V)"
done
echo; echo "SELESAI — dengarkan file di $(pwd)/contoh-suara lalu sebutkan nama suara yang dipilih"
open contoh-suara 2>/dev/null
