#!/bin/bash
# VO "Desak-desakan di Kerumunan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Di konser yang ramai, penonton makin padat, badanmu terdorong dari segala arah dan mulai susah bergerak. Balas mendorong supaya dapat ruang? Jangan dulu."
"Begitu terasa terlalu padat, segera keluar selagi masih bisa bergerak. Jangan menunggu sampai terjepit."
"Angkat kedua tangan di depan dada seperti petinju, supaya dadamu punya ruang untuk bernapas."
"Jaga kaki tetap menapak dan ikuti arus kerumunan. Jangan melawan arus dan jangan mendorong, karena itu membuat makin padat."
"Saat arus melonggar, bergeser sedikit demi sedikit ke arah tepi. Jauhi tembok, pagar, dan tiang, karena di situ orang bisa terjepit."
"Kalau terjatuh, segera bangun. Kalau tidak bisa, meringkuk miring dan lindungi kepala dengan kedua tangan. Lihat orang jatuh? Bantu dia berdiri."
"Bahaya terbesar di kerumunan padat adalah sesak napas karena dada tertekan. Ingat urutannya: cepat keluar, tangan di dada, ikuti arus, menepi.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
