#!/bin/bash
# VO "Kepala Terbentur" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi main bola, kepalamu terbentur keras ke tiang gawang. Rasanya cuma benjol, jadi langsung lanjut main? Jangan dulu."
"Berhenti bermain, duduk, dan minta teman menemanimu."
"Tempelkan es yang dibungkus kain ke bagian yang benjol, sebentar saja, supaya bengkaknya berkurang."
"Kalau korbannya pingsan, jangan digerakkan, karena lehernya bisa ikut cedera. Telepon satu satu sembilan."
"Segera ke IGD kalau muntah berulang, kejang, tampak bingung, sangat mengantuk, atau keluar darah dari telinga dan hidung."
"Kalau tanda itu tidak ada, istirahat di rumah. Minta orang dewasa menemani selama dua puluh empat jam pertama."
"Gejalanya kadang baru muncul belakangan, jadi tetap waspada walau kamu merasa baik-baik saja. Ingat urutannya: berhenti, kompres, awasi, lalu ke IGD kalau ada tanda bahaya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
