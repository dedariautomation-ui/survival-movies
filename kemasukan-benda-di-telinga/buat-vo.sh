#!/bin/bash
# VO "Serangga Masuk Telinga" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang tidur, lalu ada serangga kecil masuk ke telingamu. Rasanya geli dan berisik sekali. Langsung dikorek pakai cotton bud? Jangan dulu."
"Tetap tenang, dan jangan mengorek telinga dengan jari, cotton bud, atau penjepit. Serangganya bisa terdorong makin dalam."
"Miringkan kepala, telinga yang kemasukan menghadap ke bawah. Goyangkan kepala pelan-pelan supaya serangganya keluar sendiri."
"Kalau belum keluar, miringkan telinga itu ke atas, lalu teteskan sedikit minyak zaitun atau minyak bayi. Tunggu sebentar, lalu miringkan lagi ke bawah."
"Jangan pakai minyak kalau telinga terasa sangat sakit, berdarah, atau keluar cairan. Itu bisa tanda gendang telinga terluka."
"Kalau serangganya tidak keluar, atau yang masuk adalah benda kecil seperti manik-manik, segera ke dokter telinga atau puskesmas."
"Telinga bagian dalam mudah terluka kalau dikorek sembarangan. Ingat urutannya: tenang, miringkan kepala, teteskan minyak, lalu ke dokter.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
