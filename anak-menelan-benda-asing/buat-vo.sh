#!/bin/bash
# VO "Anak Menelan Benda Asing" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Si kecil sedang main, lalu kamu lihat dia menelan koin atau baterai kancing. Dipaksa muntah? Jangan dulu."
"Memaksa muntah bisa membuat bendanya tersangkut lebih dalam. Tetap tenang dan lihat dulu, apakah dia masih bisa bernapas, batuk, dan menangis."
"Kalau dia tersedak dan tidak bisa bersuara, segera lakukan pertolongan tersedak dan telepon satu satu sembilan."
"Kalau yang tertelan baterai kancing atau magnet, langsung ke IGD walaupun dia tampak baik-baik saja. Baterai kancing bisa melukai kerongkongan dalam hitungan jam."
"Di perjalanan, anak di atas satu tahun yang menelan baterai kancing boleh diberi dua sendok teh madu setiap sepuluh menit. Selain itu, jangan beri makan atau minum."
"Koin atau benda kecil yang tumpul sering keluar sendiri, tapi tetap periksakan ke dokter. Segera ke IGD kalau dia sulit menelan, terus mengeluarkan air liur, muntah, sakit perut, atau bendanya tajam."
"Bawa kemasan baterainya supaya dokter tahu jenisnya. Ingat urutannya: jangan paksa muntah, cek napasnya, baterai langsung ke IGD, periksakan ke dokter.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
