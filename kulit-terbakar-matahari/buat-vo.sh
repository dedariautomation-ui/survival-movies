#!/bin/bash
# VO "Kulit Terbakar Matahari" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Pulang dari pantai, kulitmu merah, panas, dan perih kalau disentuh. Mau langsung dioles pasta gigi atau mentega? Jangan dulu."
"Masuk ke tempat teduh dulu, dan jauhi sinar matahari. Kulit yang sedang terbakar jangan dijemur lagi."
"Dinginkan kulitnya dengan mandi air sejuk, atau kompres handuk basah. Jangan tempelkan es batu langsung ke kulit."
"Oleskan pelembap atau gel lidah buaya, lalu pakai baju longgar yang tipis. Banyak minum air putih juga."
"Kalau muncul lepuh, jangan dipecahkan. Biarkan kering sendiri, supaya tidak infeksi."
"Segera ke dokter kalau lepuhnya luas, kamu demam, menggigil, pusing, atau mual."
"Lain kali pakai tabir surya, topi, dan baju lengan panjang, apalagi siang hari. Ingat urutannya: cari teduh, dinginkan kulit, oles pelembap, lalu lepuh jangan dipecah.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
