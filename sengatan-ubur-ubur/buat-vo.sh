#!/bin/bash
# VO "Sengatan Ubur-ubur" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi asyik main air di pantai, kakimu tiba-tiba perih seperti tersengat. Ubur-ubur! Langsung disiram air minum? Jangan dulu."
"Pertama, keluar dari air dengan tenang, supaya tidak tersengat lagi. Lalu panggil penjaga pantai."
"Bilas bagian yang tersengat dengan air laut, jangan air tawar. Jangan digosok, dan jangan digaruk."
"Ada tentakel yang masih menempel? Jangan dipegang dengan tangan kosong. Angkat pelan-pelan pakai pinset, atau pinggiran kartu."
"Lalu rendam di air panas yang masih nyaman di kulit, sekitar tiga puluh menit. Jangan dikompres es, dan jangan dikencingi."
"Kalau muncul sesak napas, nyeri dada, bengkak parah, atau pusing mau pingsan, segera telepon seratus dua belas."
"Juli lalu, ubur-ubur blue bottle terdampar di Pantai Sanur. Yang sudah mati pun masih bisa menyengat. Ingat urutannya: keluar dari air, bilas air laut, angkat tentakel, rendam air panas."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
