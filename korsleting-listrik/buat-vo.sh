#!/bin/bash
# VO "Korsleting Listrik" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Saat kamu mencolokkan rice cooker, stopkontaknya memercikkan api dan berbau gosong. Dicoba colok sekali lagi? Jangan."
"Lepaskan tanganmu dari colokan, lalu segera turunkan MCB di meteran listrik supaya arusnya terputus."
"Setelah listrik padam, baru cabut colokannya. Lihat apakah stopkontaknya menghitam, meleleh, atau terasa panas."
"Kalau muncul api kecil, jangan disiram air. Kalau api membesar, keluar dari rumah dan telepon pemadam kebakaran di seratus tiga belas."
"Jangan pakai stopkontak itu lagi, dan jangan menumpuk banyak colokan di satu stopkontak, karena bisa kepanasan."
"Panggil teknisi listrik untuk memeriksa instalasinya. Kalau MCB tidak bisa dinaikkan, hubungi PLN di nomor satu dua tiga."
"BPBD DKI mencatat, korsleting adalah penyebab kebakaran terbanyak di Jakarta sepanjang dua ribu dua puluh empat. Ingat urutannya: lepas tangan, turunkan MCB, cabut colokan, lalu panggil teknisi.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
