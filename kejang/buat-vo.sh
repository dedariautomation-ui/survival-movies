#!/bin/bash
# VO "Menolong Orang Kejang" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Temanmu tiba-tiba jatuh, lalu tubuhnya kaku dan menyentak-nyentak. Memasukkan sendok ke mulutnya supaya lidahnya tidak tergigit? Jangan dulu."
"Memasukkan benda ke mulut justru bisa melukai gigi dan membuatnya tersedak. Tetap tenang, dan lihat jam untuk menghitung berapa lama kejangnya."
"Jauhkan benda keras dan tajam dari sekitarnya, lalu alasi kepalanya dengan jaket atau bantal tipis. Longgarkan pakaian di lehernya."
"Jangan menahan atau memegangi tubuhnya dengan paksa. Biarkan kejangnya berhenti sendiri."
"Setelah gerakannya berhenti, miringkan tubuhnya ke satu sisi supaya air liur atau muntahan bisa keluar. Temani dia sampai benar-benar sadar, dan jangan beri makan atau minum dulu."
"Telepon satu satu sembilan kalau kejangnya lebih dari lima menit, berulang, dia tidak kunjung sadar, sulit bernapas, terluka, sedang hamil, atau ini kejang pertamanya."
"Sebagian besar kejang berhenti sendiri dalam beberapa menit. Ingat urutannya: amankan sekitarnya, jangan masukkan apa pun ke mulut, miringkan, temani sampai sadar.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
