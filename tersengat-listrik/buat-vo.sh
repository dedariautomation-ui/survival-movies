#!/bin/bash
# VO "Tersengat Listrik" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Tetangga kesetrum waktu pegang kabel pompa air. Refleks mau menariknya? Jangan sentuh dulu."
"Tubuhnya masih dialiri listrik. Kalau kamu pegang, kamu ikut kesetrum."
"Putus dulu arusnya. Cabut colokan, atau matikan listrik dari meteran."
"Nggak bisa dimatikan? Dorong kabelnya pakai benda kering, misalnya gagang sapu kayu. Jangan pakai logam atau benda basah."
"Pastikan kakimu kering. Berdiri di atas sandal karet atau papan kayu, jangan di genangan air."
"Setelah korban lepas dari listrik, telepon ambulans di seratus sembilan belas. Cek napasnya, dan jangan tinggalkan dia sendirian."
"Korban kesetrum tetap harus diperiksa dokter, walaupun kelihatannya baik-baik saja. Ingat urutannya: jangan sentuh, putus arus, dorong pakai kayu, telepon satu satu sembilan."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
