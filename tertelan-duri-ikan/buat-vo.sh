#!/bin/bash
# VO "Duri Ikan Tersangkut" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi asyik makan ikan, tiba-tiba tenggorokanmu seperti tertusuk duri. Mau menelan nasi kepal supaya durinya terdorong? Jangan dulu."
"Nasi kepal malah bisa menekan duri makin dalam. Berhenti makan, lalu batukkan beberapa kali. Duri kecil kadang lepas dengan batuk."
"Jangan mengorek tenggorokan dengan jari, sumpit, atau sendok. Dindingnya bisa terluka."
"Minum cuka banyak-banyak juga tidak dianjurkan, karena bisa memperburuk keadaan."
"Kalau masih mengganjal atau makin nyeri, pergi ke dokter THT. Dokter bisa melihat durinya dan mengambilnya dengan alat khusus."
"Kalau sulit bernapas, tidak bisa menelan, atau ludahmu berdarah, langsung ke IGD. Jangan ditunda."
"Lain kali, pisahkan durinya dulu dan makan pelan-pelan, apalagi untuk anak. Ingat urutannya: berhenti makan, batukkan, jangan dikorek, lalu ke dokter.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
