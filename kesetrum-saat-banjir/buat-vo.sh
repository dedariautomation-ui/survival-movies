#!/bin/bash
# VO "Listrik Saat Banjir" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Hujan deras semalaman, air mulai masuk ke ruang tamu. Kabel dan colokan masih menyala di dekat lantai. Tetap nonton TV sambil menunggu surut? Jangan dulu."
"Selagi lantai masih kering, matikan listrik dari saklar utama di meteran, yaitu MCB."
"Cabut semua peralatan dari stopkontak, lalu pindahkan barang elektronik ke tempat yang lebih tinggi."
"Kalau air sudah menggenang dan listrik masih menyala, jangan sentuh saklar atau alat listrik apa pun. Menjauh dari air."
"Segera lapor ke PLN lewat nomor satu dua tiga atau aplikasi PLN Mobile, minta aliran listrik dipadamkan."
"Di luar rumah, jauhi tiang listrik, gardu, dan kabel yang terjuntai. Setelah banjir surut, pastikan instalasi benar-benar kering sebelum dinyalakan lagi."
"Air banjir bisa menghantarkan listrik, jadi sengatan bisa terjadi tanpa menyentuh kabel. Ingat urutannya: matikan MCB, cabut colokan, jauhi air, lalu lapor PLN.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
