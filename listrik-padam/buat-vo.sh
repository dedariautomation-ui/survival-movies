#!/bin/bash
# VO "Listrik Padam 7 Hari" — suara gadis-ceria (id-ID-GadisNeural, sedikit lebih cepat & tinggi)
cd "$(dirname "$0")"
VOICE="${1:-id-ID-GadisNeural}"; RATE="${2:-+0%}"; PITCH="${3:-+0Hz}"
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
"Coba bayangin listriknya mati, terus nggak nyala-nyala sampai seminggu."
"Di jam pertama, kebanyakan orang langsung buka HP. Padahal itu kesalahan pertama. Matiin dulu, simpan baterainya buat kalau ada yang darurat."
"Hari pertama, kulkas udah mulai nggak dingin. Jangan sering dibuka, dan masak duluan yang gampang basi."
"Masuk hari kedua, ATM sama QRIS ikut mati. Yang masih bisa belanja cuma yang pegang uang tunai."
"Hari ketiga, pompa air ikut berhenti, keran kering. Harusnya dari jam pertama kamu udah nampung air."
"Hari keempat sampai ketujuh, yang bertahan itu yang kenal sama tetangganya."
"Uni Eropa udah minta warganya siap bertahan tujuh puluh dua jam. Kalau kamu, kira-kira kuat sampai hari ke berapa?"
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
