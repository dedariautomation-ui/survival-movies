#!/bin/bash
# VO "Terkunci di Kamar Mandi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu selesai mandi, tapi gagang pintunya macet dan tidak bisa dibuka. Langsung didobrak sekuat tenaga? Jangan dulu."
"Tarik napas dan tetap tenang. Panik membuatmu sulit berpikir jernih."
"Coba putar gagang dan kuncinya pelan-pelan, sambil sedikit mendorong atau menarik pintunya."
"Kalau membawa ponsel, telepon keluarga atau tetangga. Kalau tidak, ketuk pintu dan panggil dengan suara keras."
"Minta orang di luar mencari lubang kecil di gagang pintu. Banyak kunci kamar mandi bisa dibuka dari situ dengan ujung penjepit kertas."
"Kalau pintunya tetap macet, hubungi pemadam kebakaran. Mereka juga membantu warga yang terkunci."
"Gagang pintu yang mulai seret atau longgar sebaiknya segera diganti, sebelum benar-benar macet. Ingat urutannya: tenang, coba pelan-pelan, minta tolong, lalu panggil damkar.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
