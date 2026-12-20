#!/bin/bash
# VO "Terinjak Bulu Babi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi main di pantai, kakimu menginjak bulu babi, dan durinya menancap. Mau langsung dikencingi biar cepat sembuh? Jangan dulu."
"Keluar dari air pelan-pelan, lalu duduk. Jangan dipakai berjalan, supaya durinya tidak makin dalam."
"Rendam kaki di air hangat, sekitar setengah sampai satu jam. Cek dulu pakai tangan, jangan sampai terlalu panas."
"Cabut duri yang mencuat dengan pinset yang bersih. Durinya rapuh, jadi jangan dipencet atau dikorek pakai jarum."
"Cuci lukanya dengan sabun dan air bersih, lalu tutup dengan kasa."
"Segera ke dokter kalau durinya patah di dalam, tertancap di dekat sendi, lukanya bernanah, atau kamu sesak napas."
"Di pantai berkarang, pakai alas kaki khusus air. Ingat urutannya: keluar dan duduk, rendam air hangat, cabut pakai pinset, lalu cuci luka.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
