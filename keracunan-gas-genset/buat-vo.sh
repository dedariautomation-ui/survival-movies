#!/bin/bash
# VO "Keracunan Gas Genset" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Listrik padam, lalu genset dinyalakan di dalam garasi. Tak lama, kepalamu pusing dan perutmu mual. Dibawa tidur saja? Jangan dulu."
"Asap genset mengandung karbon monoksida, gas beracun yang tidak berwarna dan tidak berbau. Gejalanya mirip masuk angin: pusing, mual, lemas, dan mengantuk."
"Segera keluar ke udara terbuka dan ajak semua orang di rumah, termasuk yang sedang tidur."
"Matikan genset hanya kalau bisa dilakukan dengan cepat dan aman. Jangan berlama-lama di dalam."
"Telepon satu satu sembilan atau pergi ke IGD, walaupun kamu sudah merasa lebih enak. Kalau ada yang tidak sadar, bawa dia keluar, lalu periksa napasnya."
"Letakkan genset di luar rumah, jauh dari pintu dan jendela. Jangan pernah menyalakannya di dalam rumah, garasi, atau dapur."
"Karbon monoksida disebut pembunuh senyap karena korbannya bisa tertidur tanpa sadar keracunan. Ingat urutannya: keluar ke udara segar, ajak semua orang, cari pertolongan, genset di luar rumah.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
