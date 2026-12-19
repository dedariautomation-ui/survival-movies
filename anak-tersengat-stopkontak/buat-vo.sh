#!/bin/bash
# VO "Anak Tersengat Stopkontak" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Anakmu memasukkan garpu ke lubang stopkontak, lalu tersengat listrik. Mau langsung kamu tarik tangannya? Jangan dulu."
"Selama tubuhnya masih menempel pada listrik, kamu bisa ikut tersengat. Matikan dulu listriknya dari saklar utama di meteran."
"Kalau listriknya tidak bisa dimatikan, berdirilah di tempat kering, lalu jauhkan anak pakai gagang sapu kayu yang kering."
"Begitu aman, periksa napasnya. Kalau anak tidak merespons dan tidak bernapas, telepon satu satu sembilan, lalu mulai pijat jantung."
"Kalau ada luka bakar, dinginkan dengan air mengalir. Jangan diolesi odol atau mentega."
"Walaupun anak kelihatan baik-baik saja, tetap bawa ke dokter. Sengatan listrik bisa melukai bagian dalam tubuh tanpa kelihatan dari luar."
"Supaya tidak terulang, pasang penutup stopkontak dan rapikan kabel. Ingat urutannya: matikan listrik, jauhkan anak, periksa napas, bawa ke dokter.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
