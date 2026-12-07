#!/bin/bash
# VO "Air PAM Mati 3 Hari" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu buka keran pagi-pagi, airnya tidak keluar, dan kabarnya perbaikan pipa butuh tiga hari. Habiskan air yang tersisa untuk mandi seperti biasa? Jangan dulu."
"Kumpulkan dulu semua air yang masih ada: di bak, ember, dan galon. Tutup rapat wadahnya supaya tetap bersih."
"Utamakan air untuk minum dan memasak. Untuk mandi dan mencuci, pakai sehemat mungkin, misalnya mandi dengan gayung dan lap basah."
"Air sumur atau air hujan bisa dipakai untuk menyiram toilet. Kalau mau diminum, rebus dulu sampai mendidih bergolak, lalu biarkan dingin."
"Simpan air minum di wadah bersih yang bertutup, dan tuang lewat mulut wadahnya. Jangan dicelup dengan tangan atau gayung kotor."
"Tetap cuci tangan pakai sabun. Lalu cari kabar resmi soal mobil tangki air dari PDAM atau kepala lingkungan."
"Menurut Badan Kesehatan Dunia, dalam keadaan darurat tiap orang butuh sekitar lima belas liter air sehari. Ingat urutannya: tampung, utamakan minum, rebus, simpan tertutup.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
