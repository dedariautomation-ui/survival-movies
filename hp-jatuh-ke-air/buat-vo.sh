#!/bin/bash
# VO "HP Jatuh ke Air" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Ponselmu tercebur ke ember berisi air. Langsung dinyalakan untuk dicek? Jangan dulu."
"Angkat secepatnya, lalu matikan ponselnya. Jangan tekan tombol yang lain."
"Lap bagian luarnya dengan kain kering, lalu ketuk pelan di telapak tangan dengan lubang pengisi daya menghadap ke bawah."
"Jangan dicas dulu. Lubang pengisi daya yang basah bisa berkarat dan rusak permanen."
"Jangan dikeringkan dengan pengering rambut, karena panasnya bisa merusak komponen. Biarkan kering di tempat yang berangin."
"Tunggu sampai benar-benar kering sebelum dinyalakan lagi. Kalau tetap bermasalah, bawa ke tempat servis resmi."
"Apple menyarankan tidak merendam iPhone di beras, karena butiran kecilnya bisa masuk dan merusak ponsel. Ingat urutannya: matikan, lap, jangan dicas, lalu keringkan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
