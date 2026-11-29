#!/bin/bash
# VO "Keracunan Makanan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Habis makan nasi kotak di acara kantor, perutmu melilit, mual, lalu muntah dan diare. Langsung minum obat sembarangan? Jangan dulu."
"Itu bisa jadi tanda keracunan makanan. Berhenti makan dulu, lalu berbaring dan istirahat."
"Muntah dan diare membuat tubuh kehilangan banyak cairan. Minum air sedikit demi sedikit, tapi sering, supaya tidak memicu mual lagi."
"Lebih baik lagi, minum oralit, karena oralit juga mengganti garam tubuh yang ikut terbuang. Seduh sesuai petunjuk di bungkusnya."
"Jangan minum obat penghenti diare tanpa saran dokter, apalagi kalau ada demam atau diarenya berdarah. Simpan sisa makanannya, jangan dibuang dulu."
"Segera ke puskesmas atau IGD kalau muntah terus sampai tidak bisa minum, sangat lemas, jarang buang air kecil, atau diare berdarah. Kalau gawat, telepon seratus sembilan belas."
"Kebanyakan keracunan makanan ringan membaik dalam satu sampai dua hari. Ingat urutannya: istirahat, minum sedikit-sedikit, oralit, kenali tanda bahaya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
