#!/bin/bash
# VO "Hipotermia" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi mendaki, turun hujan dan angin kencang. Temanmu menggigil hebat, bicaranya pelo, dan mulai linglung. Biarkan dia terus jalan? Jangan dulu."
"Itu tanda hipotermia. Segera bawa dia ke tempat yang terlindung dari angin dan hujan, misalnya ke tenda."
"Ganti pakaiannya yang basah dengan baju kering. Beri alas tebal, supaya tubuhnya tidak kena tanah yang dingin."
"Bungkus dengan sleeping bag atau selimut, tutup kepala dan lehernya. Hangatkan dada dan leher dengan kompres hangat, atau peluk dia."
"Kalau dia sadar penuh dan bisa menelan, beri minuman hangat yang manis. Jangan gosok tangan dan kakinya, dan jangan beri alkohol."
"Ajak dia terus bicara, dan segera minta pertolongan, telepon seratus lima belas, Basarnas. Kalau dia tidak sadar dan tidak bernapas, mulai pijat jantung."
"Hipotermia terjadi saat suhu tubuh turun di bawah tiga puluh lima derajat. Ingat urutannya: berlindung, baju kering, bungkus hangat, minta pertolongan."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
