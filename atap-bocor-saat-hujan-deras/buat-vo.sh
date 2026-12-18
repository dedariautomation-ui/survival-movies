#!/bin/bash
# VO "Atap Bocor Saat Hujan Deras" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Hujan deras, atap bocor, dan air menetes tepat di dekat lampu. Mau langsung naik memperbaiki atap? Jangan dulu."
"Air dan listrik itu berbahaya kalau bertemu. Jangan sentuh lampu, saklar, atau stopkontak yang basah."
"Kalau bisa dijangkau dari tempat yang kering, turunkan MCB di meteran supaya arus listriknya terputus."
"Setelah itu, tampung airnya dengan ember, lalu pindahkan barang elektronik dan kasur ke tempat kering."
"Perhatikan juga plafonnya. Kalau terlihat menggembung atau melendut, jauhi, karena bisa ambruk."
"Jangan naik ke atap saat masih hujan atau ada petir. Genteng basah itu licin dan kamu bisa jatuh. Tunggu reda, lalu panggil tukang."
"Jangan nyalakan listrik sebelum bagian yang basah diperiksa teknisi. Ingat urutannya: jangan sentuh, matikan MCB, tampung airnya, baru perbaiki atap.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
