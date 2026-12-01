#!/bin/bash
# VO "Serangan Jantung" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Ayahmu tiba-tiba memegang dadanya. Dadanya nyeri seperti ditekan benda berat, dan dia berkeringat dingin. Dikerok dulu karena dikira masuk angin? Jangan dulu."
"Nyeri dada seperti ditindih yang menjalar ke lengan, rahang, atau punggung, disertai sesak, mual, dan keringat dingin, bisa jadi tanda serangan jantung."
"Hentikan semua aktivitasnya. Dudukkan dia bersandar dengan posisi yang nyaman, lalu longgarkan pakaian yang ketat."
"Segera telepon ambulans di satu satu sembilan, atau bawa dia ke IGD terdekat. Jangan biarkan dia menyetir sendiri."
"Temani dia dan tenangkan. Kalau dia punya obat jantung dari dokter, bantu dia meminumnya sesuai petunjuk dokter."
"Kalau dia tidak sadar dan tidak bernapas normal, segera lakukan pijat jantung di tengah dada, tekan kuat dan cepat sampai bantuan datang."
"Pada serangan jantung, makin cepat ditangani, makin besar peluang selamat. Ingat urutannya: hentikan aktivitas, dudukkan, telepon satu satu sembilan, temani.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
