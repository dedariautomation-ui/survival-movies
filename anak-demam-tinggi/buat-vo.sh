#!/bin/bash
# VO "Anak Demam Tinggi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Tengah malam, badan anakmu terasa panas sekali. Langsung dikompres air es dan diselimuti tebal? Jangan dulu."
"Ukur suhunya dengan termometer, supaya kamu tahu seberapa tinggi demamnya."
"Pakaikan baju yang tipis, lalu kompres dahi atau ketiaknya dengan kain yang dibasahi air hangat."
"Beri minum sedikit-sedikit tapi sering, supaya anak tidak kekurangan cairan."
"Kalau anak rewel karena demam, beri obat penurun panas seperti parasetamol, dengan dosis sesuai berat badan atau aturan pakai."
"Segera ke IGD kalau anak kejang, sesak napas, atau sangat lemas. Periksakan juga kalau demam lebih dari tiga hari, atau bayi di bawah tiga bulan demam."
"Kompres air dingin bisa membuat anak menggigil, yang justru menaikkan panas tubuhnya. Ingat urutannya: ukur, kompres hangat, beri minum, lalu pantau tanda bahaya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
