#!/bin/bash
# VO "Jari Terjepit Pintu" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu menutup pintu terburu-buru, lalu jarimu terjepit. Sakitnya luar biasa. Langsung dipijat supaya cepat hilang? Jangan dulu."
"Buka pintunya pelan-pelan dan keluarkan jarimu. Kalau memakai cincin, lepaskan sebelum jarinya bengkak."
"Kalau ada luka, cuci dengan air mengalir, lalu tutup dengan kain kasa bersih."
"Kompres dengan es yang dibungkus kain, sekitar lima belas menit. Jangan tempelkan es langsung ke kulit."
"Angkat tanganmu lebih tinggi dari dada, supaya bengkaknya berkurang."
"Segera ke dokter kalau jarinya bengkok, mati rasa, tidak bisa digerakkan, atau darahnya tidak berhenti."
"Kuku yang menghitam biasanya karena darah terkumpul di bawahnya. Jangan ditusuk sendiri. Ingat urutannya: lepaskan, bersihkan, kompres, lalu angkat.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
