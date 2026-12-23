#!/bin/bash
# VO "Jari Teriris Pisau" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi memotong sayur, pisaunya meleset dan jarimu teriris. Darahnya terus menetes. Mau langsung ditutup plester saja? Jangan dulu."
"Pertama, tekan lukanya dengan kain bersih atau kasa selama sepuluh sampai lima belas menit, tanpa diangkat-angkat."
"Sambil ditekan, angkat tanganmu lebih tinggi dari dada, supaya perdarahannya lebih cepat terkendali."
"Kedua, setelah darahnya berhenti, bilas luka dengan air bersih yang mengalir. Jangan tuang alkohol ke dalam luka."
"Ketiga, keringkan pelan, lalu tutup dengan kasa atau plester bersih. Ganti setiap kali basah atau kotor."
"Segera ke dokter kalau lukanya dalam atau menganga, darahnya tidak berhenti setelah ditekan lima belas menit, jarinya mati rasa, atau muncul nanah dan demam."
"Luka yang dalam mungkin perlu dijahit dan suntik tetanus. Ingat urutannya: tekan, angkat, bilas, lalu tutup.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
