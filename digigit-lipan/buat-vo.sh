#!/bin/bash
# VO "Digigit Lipan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu memakai sepatu di pagi hari, lalu kakimu terasa seperti ditusuk. Ternyata ada lipan di dalamnya. Lukanya langsung digaruk dan dipencet? Jangan dulu."
"Menjauh dulu dari lipannya supaya tidak digigit lagi, lalu duduk dan tenangkan diri."
"Cuci bekas gigitan dengan sabun dan air mengalir untuk mengurangi risiko infeksi. Jangan dibersihkan dengan alkohol."
"Kompres bagian yang digigit dengan kain bersih yang dibasahi air dingin atau hangat. Pilih yang paling meredakan nyerinya."
"Kalau nyeri atau gatalnya mengganggu, kamu bisa minum obat pereda nyeri atau antihistamin sesuai aturan pakai. Jangan digaruk."
"Segera ke IGD kalau muncul sesak napas, bengkak yang parah, atau jantung berdebar kencang. Periksa ke dokter juga kalau beberapa hari tidak membaik."
"Reaksi alergi berat akibat gigitan lipan memang jarang, tetapi bisa terjadi. Ingat urutannya: menjauh, cuci, kompres, lalu pantau gejalanya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
