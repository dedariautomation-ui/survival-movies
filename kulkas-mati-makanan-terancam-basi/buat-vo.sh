#!/bin/bash
# VO "Kulkas Mati, Makanan Terancam Basi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Pulang ke rumah, kulkas mati dan isinya mulai tidak dingin. Mau bolak-balik buka pintunya? Jangan dulu."
"Tutup rapat pintu kulkas dan freezer. Menurut panduan keamanan pangan, kulkas yang tertutup bisa menjaga makanan tetap dingin sekitar empat jam."
"Cek penyebabnya: colokan, stopkontak, atau listrik rumah. Kalau kulkasnya yang rusak, panggil teknisi."
"Kalau matinya lama, pindahkan makanan yang mudah basi ke kotak pendingin berisi es. Freezer yang penuh bertahan lebih lama daripada yang setengah kosong."
"Daging, ikan, susu, telur, dan sisa masakan yang lebih dari empat jam tidak dingin, sebaiknya dibuang."
"Jangan mencicipi makanan untuk menilai masih aman atau tidak. Kuman penyebab sakit tidak selalu mengubah bau dan rasa. Kalau ragu, buang saja."
"Sediakan termometer kulkas dan kotak pendingin di rumah. Ingat urutannya: tutup rapat, cek listrik, pindahkan ke es, lalu buang yang meragukan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
