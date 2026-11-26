#!/bin/bash
# VO "Tersedak" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi makan bakso, teman kamu tiba-tiba tersedak dan memegangi lehernya. Mau korek mulutnya pakai jari? Jangan."
"Kalau dia masih bisa batuk, suruh batuk terus yang kuat. Batuk itu cara paling ampuh mengeluarkan makanan."
"Kalau sudah nggak bisa bicara atau batuk, condongkan badannya ke depan. Tepuk punggungnya lima kali, di antara tulang belikat."
"Belum keluar juga? Peluk dari belakang, kepalkan tangan sedikit di atas pusar, lalu hentakkan ke dalam dan ke atas, lima kali."
"Ulangi bergantian, lima tepukan punggung dan lima hentakan perut, sampai makanannya keluar."
"Kalau dia sampai nggak sadar, baringkan, telepon ambulans di seratus sembilan belas, dan mulai pijat jantung."
"Untuk bayi dan ibu hamil caranya berbeda, jadi jangan disamakan. Ingat urutannya: suruh batuk, tepuk punggung, hentak perut, lalu telepon satu satu sembilan."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
