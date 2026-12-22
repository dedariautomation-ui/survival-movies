#!/bin/bash
# VO "Sakit Punggung Mendadak" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu mengangkat galon, lalu pinggangmu terasa terkunci dan nyeri sekali. Mau langsung berbaring seharian sampai sembuh? Jangan dulu."
"Pertama, letakkan barangnya pelan-pelan. Lalu duduk atau berbaring sebentar dengan posisi yang paling nyaman."
"Kedua, tetap bergerak ringan. Berjalan pelan di dalam rumah lebih baik daripada berbaring terus seharian."
"Ketiga, tempelkan kompres hangat yang dibungkus handuk, untuk meredakan otot yang kaku atau kejang."
"Obat pereda nyeri yang dijual bebas boleh dipakai sesuai aturan pakai. Tanyakan ke apoteker kalau ragu."
"Segera ke IGD kalau kakimu mati rasa atau lemah, area selangkangan atau bokong terasa kebas, atau sulit menahan buang air."
"Panduan kesehatan NHS Inggris menyebut, istirahat total di tempat tidur tidak dianjurkan untuk sakit punggung. Ingat urutannya: letakkan, bergerak, kompres hangat, lalu pantau.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
