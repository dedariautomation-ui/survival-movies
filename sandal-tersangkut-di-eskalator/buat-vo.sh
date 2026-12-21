#!/bin/bash
# VO "Sandal Tersangkut di Eskalator" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Naik eskalator pakai sandal, tiba-tiba ujung sandalmu terjepit di celah pinggir. Mau menarik kaki sekuat tenaga? Jangan dulu."
"Berteriak minta tolong, dan minta orang terdekat menekan tombol stop darurat. Tombol merah ini biasanya ada di ujung atas dan bawah eskalator."
"Pegang erat pegangan tangan, supaya tidak jatuh saat eskalator berhenti. Orang di belakangmu juga perlu berpegangan."
"Setelah berhenti, lepaskan kaki dari sandal pelan-pelan. Sandal bisa ditinggal, kakimu yang lebih penting."
"Biarkan petugas gedung membuka jepitan. Kalau kaki terluka atau berdarah, minta bantuan medis."
"Untuk mencegahnya, berdiri di tengah anak tangga, jauhi pinggiran. Gandeng tangan anak, dan rapikan tali sepatu atau ujung baju yang panjang."
"Sandal karet dan tali sepatu yang lepas mudah terjepit di celah eskalator. Ingat urutannya: tekan stop, berpegangan, lepas kaki, lalu minta petugas.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
