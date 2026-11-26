#!/bin/bash
# VO "Angin Kencang" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi naik motor, langit mendadak gelap dan angin bertiup kencang. Mau berteduh di bawah pohon? Jangan."
"Dahan bisa patah, pohonnya bisa tumbang. Jauhi juga baliho dan tiang listrik."
"Cari bangunan yang kokoh, lalu masuk. Di dalam, jauhi jendela kaca."
"Kalau lagi di rumah, tutup pintu dan jendela. Masukkan jemuran, pot, dan barang ringan di teras."
"Kalau lagi nyetir mobil, menepi di tempat terbuka yang jauh dari pohon. Tetap di dalam mobil sampai angin reda."
"Lihat kabel listrik putus di jalan? Jangan disentuh, jangan dilewati. Laporkan ke PLN di satu dua tiga."
"Musim hujan itu musimnya pohon tumbang. Ingat urutannya: jauhi pohon, masuk bangunan, jauhi kaca, jangan sentuh kabel."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
