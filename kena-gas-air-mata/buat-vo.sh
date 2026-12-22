#!/bin/bash
# VO "Kena Gas Air Mata" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Matamu mendadak perih dan berair, dadamu sesak karena gas air mata di dekat kericuhan. Mau mengucek mata sambil tetap di tempat? Jangan dulu."
"Pertama, segera menjauh dari asap. Pergi ke tempat terbuka yang udaranya segar, dan kalau bisa, cari tempat yang lebih tinggi, karena gas ini cenderung turun ke bawah."
"Kedua, jangan kucek mata dan wajahmu. Kalau kamu pakai lensa kontak, lepas dengan tangan yang bersih."
"Ketiga, bilas mata dengan air bersih yang mengalir, atau air mineral dari botol, sampai perihnya berkurang."
"Lalu cuci kulit yang terkena dengan sabun dan air. Ganti pakaianmu, dan simpan baju yang terkena terpisah dari yang lain."
"Hindari mengoleskan apa pun ke mata. Kalau napas makin sesak, dada nyeri, atau pusing hebat, segera ke IGD atau telepon 119."
"Kemenkes mengingatkan, odol tidak dianjurkan untuk meredakan efek gas air mata. Ingat urutannya: menjauh, jangan kucek, bilas, lalu ganti baju.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
