#!/bin/bash
# VO "Motor Mogok di Jalan Sepi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Malam-malam motormu tiba-tiba mogok di jalan yang sepi. Berhenti di tengah jalan lalu langsung dicek? Jangan."
"Nyalakan lampu sein, lalu dorong motormu ke pinggir. Kalau bisa, cari tempat yang terang dan ramai, seperti warung atau pom bensin."
"Nyalakan lampu darurat atau senter ponsel, supaya pengendara lain bisa melihatmu."
"Kabari keluarga atau teman, lalu kirim lokasimu lewat aplikasi peta."
"Cek hal sederhana dulu, misalnya bensin yang habis. Kalau tetap tidak menyala, hubungi bengkel terdekat."
"Saat menunggu, jangan terlalu jauh dari motor, dan tetap waspada. Kalau merasa terancam, telepon polisi di seratus sepuluh."
"Berhenti mendadak di tengah jalan bisa membahayakan dirimu dan pengendara lain. Ingat urutannya: menepi, nyalakan lampu, kabari keluarga, lalu panggil bantuan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
