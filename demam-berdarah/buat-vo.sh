#!/bin/bash
# VO "Tanda Bahaya Demam Berdarah" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Anakmu demam tinggi sudah tiga hari, lalu hari ini demamnya turun. Kamu lega dan mengira dia sudah sembuh. Berhenti memantaunya? Jangan dulu."
"Pada demam berdarah, tanda bahaya justru bisa muncul saat demam mulai turun. Jadi tetap awasi dia dengan ketat."
"Beri dia banyak minum, sedikit demi sedikit tapi sering, dan perhatikan buang air kecilnya. Kalau dalam empat sampai enam jam tidak kencing, itu tanda bahaya."
"Kenali tanda bahaya lainnya: sakit perut, muntah terus-menerus, mimisan atau gusi berdarah."
"Waspadai juga kalau dia lemas atau gelisah, napasnya terengah-engah, tampak pucat, berkeringat, dan tangannya dingin."
"Kalau ada satu saja tanda itu, jangan menunggu besok. Segera bawa dia ke rumah sakit atau puskesmas terdekat."
"Demam yang turun pada demam berdarah belum tentu berarti sembuh. Ingat urutannya: tetap pantau, banyak minum, kenali tanda bahaya, segera ke rumah sakit.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
