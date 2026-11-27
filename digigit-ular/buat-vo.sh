#!/bin/bash
# VO "Digigit Ular" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi mencabut rumput di kebun, tiba-tiba tangan dipatuk ular. Langsung panik dan lari? Jangan dulu."
"Tetap tenang, lalu duduk atau berbaring. Usahakan bagian yang digigit tidak digerakkan. Jauhi ularnya, jangan coba ditangkap."
"Lepas cincin, gelang, atau jam, dan longgarkan pakaian di dekat gigitan, karena bagian itu bisa membengkak."
"Pasang bidai dari kayu atau papan, supaya tangannya tidak bergerak. Ikatannya jangan kencang, darah harus tetap mengalir."
"Jangan disedot, jangan disayat, dan jangan diikat kencang. Rendam air garam atau ramuan juga tidak menolong."
"Segera bawa ke puskesmas atau rumah sakit, dan korban jangan banyak bergerak. Pengobatan paling ampuh adalah serum antibisa dari petugas kesehatan."
"Juni sampai September tahun ini, delapan belas king cobra dievakuasi di Tabanan. Ingat urutannya: tenang dan diam, lepas cincin, pasang bidai, segera ke puskesmas."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
