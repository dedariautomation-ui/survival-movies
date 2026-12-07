#!/bin/bash
# VO "Gula Darah Turun" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Teman kamu yang punya diabetes tiba-tiba gemetar, berkeringat dingin, dan bicaranya mulai ngelantur. Disuruh tiduran saja sampai enakan? Jangan dulu."
"Itu bisa jadi tanda gula darahnya turun. Kalau dia masih sadar dan bisa menelan, dudukkan di tempat yang aman."
"Beri yang manis dan cepat diserap, misalnya teh manis, jus buah, permen, atau satu sendok makan gula."
"Tunggu lima belas menit. Kalau ada alatnya, cek gula darahnya. Kalau belum membaik, beri yang manis sekali lagi."
"Setelah membaik, beri makanan seperti roti atau nasi supaya gulanya tidak turun lagi."
"Kalau dia tidak sadar atau kejang, jangan masukkan apa pun ke mulutnya. Miringkan badannya, lalu telepon satu satu sembilan."
"Gula darah rendah bisa memburuk dengan cepat, jadi jangan ditinggal sendirian. Ingat urutannya: dudukkan, beri yang manis, tunggu lima belas menit, lalu beri makan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
