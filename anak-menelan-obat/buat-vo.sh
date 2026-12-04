#!/bin/bash
# VO "Anak Menelan Obat" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu masuk ke kamar, dan si kecil sedang memegang botol obat yang terbuka. Sebagian isinya sudah hilang. Dipancing muntah saja biar keluar? Jangan dulu."
"Jangan membuat anak muntah, karena obat atau cairan pembersih bisa melukai kerongkongan lagi dan masuk ke saluran napas."
"Keluarkan sisa yang masih ada di mulutnya dengan jari, lalu jauhkan botolnya. Tetap tenang supaya anak tidak panik."
"Jangan memberi susu, air kelapa, atau ramuan apa pun untuk menetralkan, kecuali diarahkan tenaga medis."
"Segera bawa anak ke IGD terdekat. Bawa juga botol atau kemasannya, dan perkirakan berapa banyak yang tertelan serta jam berapa kejadiannya."
"Kalau anak sulit bernapas, kejang, atau tidak sadar, langsung telepon satu satu sembilan dan ikuti arahan petugas."
"Gejala keracunan bisa baru muncul beberapa jam kemudian, jadi tetap periksakan walau anak terlihat biasa saja. Ingat urutannya: jangan dimuntahkan, bersihkan mulut, bawa kemasannya, lalu ke IGD.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
