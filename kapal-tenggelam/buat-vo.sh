#!/bin/bash
# VO "Kapal Feri dalam Keadaan Darurat" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang menyeberang naik feri, lalu kapal terasa miring dan alarm berbunyi panjang. Lari berebut ke pinggir kapal? Jangan dulu."
"Sejak naik, biasakan cari tahu letak jaket pelampung, jalur keluar, dan titik kumpul. Saat darurat, tetap tenang dan dengarkan arahan awak kapal."
"Segera pakai jaket pelampung, kencangkan semua talinya, lalu bantu anak-anak dan lansia memakainya."
"Tinggalkan barang bawaan, dan jangan kembali ke mobil di geladak kendaraan. Naik lewat tangga ke geladak terbuka, menuju titik kumpul."
"Jangan melompat ke laut sebelum ada perintah. Kalau diperintahkan, naik ke sekoci atau rakit penolong dengan tertib, satu per satu."
"Kalau terpaksa masuk ke air, menjauhlah dari kapal, tetap berkelompok, tiup peluit di jaket pelampung, dan hemat tenaga dengan mengapung tenang."
"Jaket pelampung hanya menolong kalau sudah dipakai dengan benar sebelum kamu masuk ke air. Ingat urutannya: pakai pelampung, ke titik kumpul, ikuti awak kapal, tetap berkelompok.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
