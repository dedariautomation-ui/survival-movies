#!/bin/bash
# VO "Pohon Tumbang di Jalan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu naik motor saat hujan angin, lalu ada pohon tumbang melintang di jalan. Nekat lewat celah di bawah dahannya? Jangan."
"Kurangi kecepatan, lalu berhenti agak jauh dari pohon. Nyalakan lampu supaya pengendara di belakang melihatmu."
"Perhatikan apakah ada kabel listrik yang ikut tertimpa. Kalau ada, jangan mendekat dan jangan menyentuhnya."
"Jangan berteduh di bawah pohon besar atau papan reklame, karena bisa ikut tumbang. Menepilah di tempat yang lebih terbuka."
"Kalau ada orang tertimpa, jangan mengangkat pohonnya sendirian. Minta bantuan warga, lalu telepon seratus dua belas."
"Laporkan pohon tumbang itu ke petugas, lalu putar balik dan cari jalan lain. Ikuti arahan petugas di lokasi."
"BMKG mengimbau pengendara menepi dulu saat angin kencang, untuk menghindari pohon atau baliho tumbang. Ingat urutannya: berhenti, jauhi kabel, menepi, lalu lapor.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
