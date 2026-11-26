#!/bin/bash
# VO "Tsunami" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi santai di pantai, tiba-tiba gempa kuat dan lama. Mau nunggu sirene dulu? Jangan."
"Gempa yang terasa lebih dari dua puluh detik itu sudah peringatan dari alam. Langsung bergerak."
"Air laut mendadak surut jauh? Jangan mendekat, jangan pungut ikan. Itu tanda gelombang akan datang."
"Jalan kaki ke tempat tinggi, ikuti rambu jalur evakuasi. Jangan naik mobil, jalanan pasti macet."
"Nggak sempat menjauh? Naik ke gedung yang kokoh, lantai tiga ke atas."
"Tetap di atas. Gelombang tsunami datang berkali-kali, jadi tunggu info resmi dari BMKG sebelum turun."
"Ada panduan populer yang gampang diingat: dua puluh, dua puluh, dua puluh. Gempa dua puluh detik, evakuasi dalam dua puluh menit, naik ke tempat setinggi dua puluh meter."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
