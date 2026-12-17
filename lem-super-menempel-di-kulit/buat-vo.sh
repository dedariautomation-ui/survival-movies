#!/bin/bash
# VO "Lem Super Menempel di Kulit" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi memperbaiki sandal, lem super menetes, dan dua jarimu langsung menempel. Mau ditarik paksa supaya cepat lepas? Jangan dulu."
"Menarik paksa bisa membuat kulitmu robek. Rendam dulu jari yang menempel di air hangat bersabun selama beberapa menit."
"Lalu buka pelan-pelan dengan gerakan menggulung atau memutar, dibantu gagang sendok. Jangan ditarik berlawanan arah."
"Kalau masih lengket, oleskan sedikit minyak goreng di sela jari, lalu gulung lagi pelan-pelan."
"Jangan pakai aseton di kulit yang luka atau sensitif. Sisa lem di kulit cukup dicuci dengan sabun dan air."
"Kalau lem kena mata atau bibir, jangan dibuka paksa. Bilas dengan air hangat, lalu segera ke dokter atau IGD."
"Lain kali, arahkan ujung lem menjauh dari jarimu. Ingat urutannya: jangan ditarik, rendam air sabun hangat, gulung pelan-pelan, lalu cuci bersih.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
