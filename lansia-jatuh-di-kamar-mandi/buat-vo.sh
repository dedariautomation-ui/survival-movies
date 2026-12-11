#!/bin/bash
# VO "Lansia Jatuh di Kamar Mandi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Dari kamar mandi terdengar suara jatuh. Ternyata kakek terpeleset dan terbaring di lantai. Langsung ditarik berdiri? Jangan dulu."
"Keringkan lantai di sekitarnya supaya kamu tidak ikut terpeleset. Tenangkan kakek, dan minta beliau jangan buru-buru bangun."
"Tanyakan bagian mana yang sakit. Lihat apakah ada luka, bengkak, atau benturan di kepala."
"Kalau pinggulnya sangat sakit, kakinya tidak bisa digerakkan, atau beliau tampak bingung, jangan dipindahkan. Telepon satu satu sembilan."
"Selama menunggu, selimuti supaya tetap hangat, dan temani terus."
"Kalau tidak ada yang sakit, bantu bangun pelan-pelan dengan kursi kokoh sebagai tumpuan. Setelah itu, tetap periksakan ke dokter."
"Kementerian Kesehatan menyarankan pegangan di kamar mandi, dan menghindari keset yang licin. Ingat urutannya: tenangkan, periksa, telepon bantuan, lalu temani.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
