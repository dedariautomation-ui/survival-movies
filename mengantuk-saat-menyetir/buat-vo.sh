#!/bin/bash
# VO "Mengantuk Saat Menyetir" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Perjalanan masih jauh, tapi matamu sudah berat dan kepalamu mulai terangguk. Mau putar musik kencang lalu jalan terus? Jangan."
"Musik kencang tidak menghilangkan kantuk. Kamu bisa tertidur beberapa detik tanpa sadar, dan mobil tetap melaju."
"Begitu mengantuk, cari tempat berhenti yang aman, seperti rest area atau pom bensin. Jangan tidur di bahu jalan."
"Parkir, matikan mesin, kunci pintu, lalu pasang alarm dan tidur lima belas sampai dua puluh menit."
"Mau minum kopi? Minum sebelum tidur singkat itu, karena efeknya baru terasa sekitar tiga puluh menit kemudian."
"Kalau bangun masih mengantuk, jangan dipaksa. Minta teman menggantikan menyetir, atau cari penginapan."
"Untuk perjalanan jauh, istirahatlah setiap dua jam, sebelum kantuk datang. Ingat urutannya: menepi, parkir aman, tidur sebentar, lalu gantian menyetir.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
