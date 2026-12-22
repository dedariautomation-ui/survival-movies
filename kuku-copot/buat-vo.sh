#!/bin/bash
# VO "Kuku Copot" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Jarimu terbentur keras, dan kukunya terangkat sampai hampir copot. Mau langsung mencabut sisa kukunya biar cepat beres? Jangan dulu."
"Pertama, tekan lukanya dengan kain bersih atau kasa sampai darahnya berhenti. Angkat tanganmu lebih tinggi dari dada."
"Kedua, bilas pelan dengan air bersih yang mengalir. Kalau sisa kuku masih menempel, biarkan saja, jangan ditarik."
"Ketiga, tutup dengan kasa dan plester, supaya dasar kuku yang lembut terlindung dari kotoran."
"Kompres dingin di sekitarnya, dibungkus kain, untuk meredakan nyeri dan bengkak. Ganti perbannya setiap kali basah atau kotor."
"Segera ke dokter kalau darahnya tidak berhenti, nyerinya hebat, jarinya terlihat bengkok, atau muncul nanah dan bengkak kemerahan."
"Kuku yang copot biasanya bisa tumbuh lagi, tapi perlu waktu berbulan-bulan. Ingat urutannya: tekan, bilas, tutup, lalu kompres.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
