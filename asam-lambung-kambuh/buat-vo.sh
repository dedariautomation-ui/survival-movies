#!/bin/bash
# VO "Asam Lambung Kambuh" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Habis makan malam yang pedas, ulu hatimu perih dan dadamu terasa panas. Mau langsung rebahan supaya cepat reda? Jangan dulu."
"Tetap duduk atau berdiri tegak, supaya asam lambung tidak mudah naik ke kerongkongan. Longgarkan ikat pinggang dan celana yang ketat."
"Obat maag dari apotek bisa membantu meredakan perih. Pakai sesuai aturan di kemasannya."
"Jangan langsung berbaring setelah makan, beri jeda beberapa jam. Saat tidur, tinggikan kepala dan dadamu sedikit."
"Biasakan makan porsi kecil tapi lebih sering, dan kurangi makanan pedas, berlemak, serta rokok."
"Tapi kalau nyeri dada terasa berat dan menjalar ke lengan, leher, atau rahang, disertai sesak dan keringat dingin, itu bisa serangan jantung. Telepon satu satu sembilan atau langsung ke IGD."
"Kalau sering kambuh, sulit menelan, atau muntah darah, periksakan ke dokter. Ingat urutannya: duduk tegak, longgarkan pakaian, obat sesuai aturan, lalu kenali tanda bahaya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
