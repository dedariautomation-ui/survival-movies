#!/bin/bash
# VO "Heatstroke" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Siang terik, tetanggamu mendadak pusing, mual, dan keringatnya bercucuran. Dibiarkan tetap di bawah matahari? Jangan dulu."
"Itu tanda kepanasan. Ajak dia pindah ke tempat yang teduh, lalu lepaskan jaket atau pakaian yang tidak perlu."
"Kalau dia sadar dan bisa menelan, beri air minum yang cukup, atau oralit."
"Lalu dinginkan kulitnya. Semprot atau seka dengan air sejuk, sambil terus dikipasi."
"Biasanya dalam tiga puluh menit dia mulai membaik. Kalau belum, segera minta bantuan medis."
"Tapi kalau kulitnya panas dan kering, dia bingung, kejang, atau pingsan, itu heatstroke. Segera telepon satu satu sembilan. Sambil menunggu, terus dinginkan, dan jangan beri minum."
"Saat heatstroke, suhu tubuh bisa naik sampai empat puluh satu derajat dalam sepuluh sampai lima belas menit. Ingat urutannya: ke tempat teduh, beri minum, dinginkan, darurat telepon satu satu sembilan."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
