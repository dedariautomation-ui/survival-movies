#!/bin/bash
# VO "Kelelawar Masuk Rumah" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Malam-malam, ada kelelawar terbang berputar di dalam kamarmu. Mau langsung ditangkap pakai tangan? Jangan dulu."
"Tetap tenang. Ajak anak dan hewan peliharaan keluar, lalu tutup pintu ke ruangan lain."
"Buka jendela lebar-lebar, matikan lampu kamar, dan biarkan kelelawarnya menemukan jalan keluar sendiri."
"Jangan dipukul, dan jangan disentuh dengan tangan kosong. Kelelawar yang terdesak bisa menggigit."
"Kalau kamu tergigit atau tercakar, cuci lukanya dengan sabun dan air mengalir selama lima belas menit, lalu segera ke fasilitas kesehatan."
"Menurut Kementerian Kesehatan, kelelawar termasuk hewan yang bisa menularkan rabies. Jadi luka sekecil apa pun jangan dibiarkan."
"Kalau mau membersihkan kotorannya, pakai masker dan sarung tangan. Ingat urutannya: kosongkan kamar, buka jendela, jangan disentuh, kalau tergigit segera cuci.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
