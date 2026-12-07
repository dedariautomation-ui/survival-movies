#!/bin/bash
# VO "Anak Terkunci di Mobil" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu turun sebentar dari mobil, pintunya terkunci, dan si kecil masih di dalam. Matahari sedang terik. Ditunggu saja sampai ada tukang kunci? Jangan dulu."
"Mobil yang tertutup memanas sangat cepat, dan tubuh anak lebih cepat kepanasan daripada orang dewasa. Jadi setiap menit berharga."
"Coba semua pintu dan bagasi, lalu cari kunci cadangan. Sambil itu, minta orang sekitar membantu dan menelepon darurat satu satu dua."
"Perhatikan anak dari kaca. Kalau dia lemas, wajahnya memerah, atau tidak merespons, jangan menunggu lagi."
"Pecahkan kaca yang paling jauh dari anak. Pukul bagian sudut kaca dengan benda keras, lalu buka pintunya dari dalam."
"Bawa anak ke tempat teduh, longgarkan bajunya, dan basahi kulitnya dengan air sambil dikipasi. Lalu segera bawa ke IGD."
"Membuka kaca sedikit tidak membuat mobil tetap sejuk, jadi jangan pernah meninggalkan anak di mobil walau sebentar. Ingat urutannya: cari bantuan, pantau anak, pecahkan kaca, lalu dinginkan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
