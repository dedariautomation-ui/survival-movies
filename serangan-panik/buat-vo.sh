#!/bin/bash
# VO "Serangan Panik" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Temanmu tiba-tiba gemetar, napasnya cepat, dan dia bilang sangat panik. Langsung disuruh, sudah, tenang saja? Jangan dulu."
"Ajak dia ke tempat yang lebih tenang, dan minta orang lain jangan mengerubungi."
"Bicara dengan suara pelan dan kalimat pendek. Katakan, kamu aman, aku di sini menemanimu."
"Bantu atur napasnya. Tarik napas pelan lewat hidung, lalu hembuskan lebih panjang lewat mulut. Lakukan bersama-sama, berulang kali."
"Setelah mulai mereda, ajak dia menyebutkan lima benda yang dia lihat di sekitarnya, supaya pikirannya kembali ke saat ini."
"Temani sampai benar-benar tenang. Kalau keluhannya tidak mereda, atau kamu ragu itu serangan panik, segera cari bantuan medis."
"Serangan panik yang sering berulang bisa ditangani dengan bantuan psikolog atau psikiater. Ingat urutannya: tempat tenang, suara pelan, atur napas, lalu temani.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
