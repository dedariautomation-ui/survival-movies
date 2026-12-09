#!/bin/bash
# VO "Kram saat Berenang" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang berenang, lalu betismu tiba-tiba kram dan terasa kaku. Panik dan meronta supaya cepat ke tepi? Jangan."
"Tetap tenang dan tarik napas dalam. Balikkan badan, lalu mengapung telentang supaya wajahmu tetap di atas air."
"Berhenti menendang. Kalau betis yang kram, tarik ujung jari kaki ke arah tulang kering secara perlahan."
"Kalau ada orang di dekatmu, angkat satu tangan dan berteriak minta tolong. Jangan menyelam untuk memijat kaki."
"Setelah kramnya mereda, berenang pelan-pelan ke tepi. Lalu istirahat, dan jangan langsung berenang lagi."
"Sebelum berenang, lakukan pemanasan dan peregangan, cukupi minum, dan jangan makan terlalu banyak."
"Kram bisa dipicu otot yang terlalu lelah, kurang pemanasan, atau kurang cairan. Ingat urutannya: tenang, mengapung, regangkan, lalu minta tolong.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
