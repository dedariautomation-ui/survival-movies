#!/bin/bash
# VO "Menolong Orang Tenggelam" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang di tepi kolam, lalu melihat seseorang timbul tenggelam dan tangannya menggapai-gapai. Langsung terjun menolongnya? Jangan dulu."
"Orang yang tenggelam bisa panik lalu menarik penolongnya ikut ke bawah. Jadi teriak dulu minta tolong, supaya orang di sekitar dan penjaga datang membantu."
"Kalau dia dekat dengan tepi, tiarap di pinggir, lalu ulurkan tongkat, galah, atau handuk, dan tarik dia pelan-pelan."
"Kalau dia terlalu jauh, lemparkan benda yang mengapung, seperti pelampung, jeriken kosong, atau galon kosong yang tertutup, supaya dia bisa berpegangan."
"Masuk ke air hanya untuk yang terlatih dan membawa pelampung. Sementara itu, minta orang lain menelepon satu satu sembilan atau Basarnas di satu satu lima."
"Setelah dia di darat, cek respons dan napasnya. Kalau dia bernapas, selimuti supaya hangat dan tetap bawa ke fasilitas kesehatan. Kalau tidak bernapas, lakukan resusitasi jantung paru sampai bantuan datang."
"Penolong yang nekat terjun tanpa alat bisa ikut menjadi korban. Ingat urutannya: teriak, raih, lempar, telepon bantuan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
