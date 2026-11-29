#!/bin/bash
# VO "Anak Hilang di Keramaian" — Thalita ceria (rate +6%, pitch +8Hz)
cd "$(dirname "$0")"
VOICE="${1:-pt-BR-ThalitaMultilingualNeural}"; RATE="${2:-+6%}"; PITCH="${3:-+8Hz}"
export PATH="$HOME/.local/bin:$HOME/Library/Python/3.9/bin:$HOME/Library/Python/3.11/bin:$HOME/Library/Python/3.12/bin:$HOME/Library/Python/3.13/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
TTS=""
if command -v edge-tts >/dev/null; then TTS="edge-tts"
else
  for py in /opt/homebrew/bin/python3 /usr/local/bin/python3 python3; do
    if $py -c "import edge_tts" 2>/dev/null; then TTS="$py -m edge_tts"; break; fi
  done
fi
if [ -z "$TTS" ]; then
  echo "edge-tts tidak ketemu, memasang dulu..."
  python3 -m pip install --user -q edge-tts && TTS="python3 -m edge_tts" || { echo "Gagal memasang edge-tts"; exit 1; }
fi
echo "pakai: $TTS | suara: $VOICE rate $RATE pitch $PITCH"
L=(
"Lagi ramai-ramainya di mal, kamu menoleh sebentar, dan anakmu sudah tidak ada di sampingmu. Langsung berlari ke sana kemari? Jangan dulu."
"Tarik napas, lalu lihat sekeliling dan panggil namanya. Sering kali anak masih di dekat situ, hanya terhalang pandangan."
"Segera lapor ke petugas keamanan terdekat. Sebutkan nama, usia, dan warna bajunya, lalu minta diumumkan lewat pengeras suara."
"Kalau kalian berdua, satu orang tetap di tempat terakhir anak terlihat, karena anak bisa saja kembali ke sana. Yang lain mencari bersama petugas."
"Tunjukkan foto anak yang paling baru di ponselmu. Kalau belum ketemu juga, segera lapor polisi. Tidak perlu menunggu dua puluh empat jam."
"Supaya lain kali lebih siap, ajari anak untuk diam di tempat kalau terpisah, dan minta tolong ke petugas berseragam atau ibu yang membawa anak."
"Biasakan memotret anak sebelum masuk tempat ramai, supaya bajunya hari itu terekam. Ingat urutannya: tenang, lapor petugas, jaga titik terakhir, tunjukkan foto.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
