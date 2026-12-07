#!/bin/bash
# VO "Keseleo dan Terkilir" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang main futsal, lalu salah mendarat dan pergelangan kaki terkilir. Nyeri dan mulai bengkak. Langsung diurut saja biar cepat sembuh? Jangan dulu."
"Hentikan aktivitas dan istirahatkan kakinya. Jangan dipaksa berjalan atau lanjut bermain, supaya cederanya tidak bertambah."
"Kompres dengan es yang dibungkus kain selama lima belas sampai dua puluh menit. Ulangi beberapa jam sekali, dan jangan tempelkan es langsung ke kulit."
"Balut dengan perban elastis untuk menahan bengkak. Jangan terlalu kencang. Kalau jari terasa kesemutan atau pucat, longgarkan."
"Saat berbaring, ganjal kaki dengan bantal sampai lebih tinggi dari jantung, supaya bengkaknya cepat turun."
"Jangan diurut dan jangan dikompres panas di hari-hari pertama. Kalau kaki tidak bisa menapak, bentuknya berubah, atau bengkaknya hebat, periksa ke dokter."
"Empat langkah ini paling berguna di dua hari pertama setelah cedera. Ingat urutannya: istirahat, kompres es, balut, lalu tinggikan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
