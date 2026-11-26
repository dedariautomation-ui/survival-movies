#!/bin/bash
# VO "Terseret Arus Balik" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi asyik berenang di pantai, tiba-tiba kamu terseret ke tengah laut. Refleks berenang sekuat tenaga ke pantai? Jangan."
"Itu arus balik. Melawannya cuma bikin tenaga habis. Tenang dulu, dan biarkan badan mengapung."
"Lalu berenang menyamping, sejajar garis pantai, sampai tarikan arusnya hilang."
"Kalau arusnya sudah nggak terasa, baru berenang ke pantai. Polanya seperti huruf L."
"Tenaga habis? Mengapung telentang, angkat satu tangan, dan teriak minta tolong ke penjaga pantai."
"Sebelum nyebur, kenali cirinya: air terlihat tenang dan lebih gelap di antara ombak, dengan buih yang hanyut ke tengah. Jangan berenang di situ."
"Arus balik sering terjadi di pantai wisata, termasuk di Bali. Ingat urutannya: jangan dilawan, mengapung, berenang menyamping, baru ke pantai."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
