#!/bin/bash
# VO "Motor Mati di Genangan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Hujan deras, jalan pulang tergenang, dan motormu mati di tengah genangan. Mau langsung distarter berkali-kali? Jangan dulu."
"Air bisa sudah masuk ke saringan udara atau ruang mesin. Kalau dipaksa hidup, mesinnya bisa rusak parah."
"Matikan kunci kontak, turun, lalu dorong motor keluar dari genangan ke tempat yang lebih tinggi."
"Kalau knalpot kemasukan air, tegakkan motor dengan standar tengah, lalu angkat roda depannya sampai airnya keluar."
"Bawa ke bengkel untuk dicek busi, saringan udara, dan olinya. Oli yang tercampur air perlu diganti."
"Lain kali, kalau air deras atau dasarnya tidak kelihatan, jangan diterobos. Kalau terpaksa lewat genangan dangkal, jalan pelan dan tahan gasnya stabil."
"Motor bisa diperbaiki, tapi terseret arus itu berbahaya. Ingat urutannya: jangan distarter, dorong keluar, buang air knalpot, lalu ke bengkel.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
