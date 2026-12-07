#!/bin/bash
# VO "Disengat Tawon" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang memangkas pohon di halaman, lalu sarang tawon tersenggol. Tawonnya menyerbu dan menyengat. Ditepuk-tepuk saja biar pergi? Jangan dulu."
"Segera lari menjauh dari sarang sambil melindungi wajah dan kepala. Masuk ke rumah atau mobil, lalu tutup pintunya."
"Kalau ada sengat yang tertinggal di kulit, kerok ke samping dengan tepi kartu. Jangan dipencet, supaya racunnya tidak makin masuk."
"Cuci bekas sengatan dengan sabun dan air. Lalu kompres dingin dengan es yang dibungkus kain untuk mengurangi nyeri dan bengkak."
"Waspadai tanda bahaya: sesak napas, bengkak di wajah atau tenggorokan, pusing, atau muntah. Kalau muncul, segera telepon satu satu sembilan atau ke IGD."
"Kalau sengatannya banyak, atau yang disengat anak kecil dan lansia, tetap periksa ke dokter walaupun terlihat baik-baik saja."
"Reaksi alergi berat bisa muncul cepat, jadi jangan tinggalkan korban sendirian. Ingat urutannya: menjauh, kerok sengatnya, kompres dingin, lalu awasi tanda bahaya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
