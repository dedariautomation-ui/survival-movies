#!/bin/bash
# VO "Rumah Kemalingan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu baru pulang, dan pintu rumahmu sudah terbuka dengan kunci yang rusak. Langsung masuk memeriksa barang? Jangan dulu."
"Malingnya bisa saja masih di dalam. Menjauh dulu, dan panggil tetangga."
"Dari tempat yang aman, telepon polisi di satu satu nol. Layanannya gratis dan buka dua puluh empat jam."
"Sambil menunggu polisi, jangan menyentuh atau merapikan apa pun, supaya jejak pelaku tidak hilang."
"Setelah polisi memeriksa, foto keadaan rumah, lalu catat semua barang yang hilang."
"Kalau kartu ATM atau ponselmu ikut dicuri, segera minta bank memblokirnya. Tanyakan juga rekaman CCTV tetangga."
"Laporkan juga ke kantor polisi terdekat, dan bawa catatan barangmu. Ingat urutannya: menjauh, telepon polisi, jangan sentuh apa pun, lalu catat yang hilang.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
