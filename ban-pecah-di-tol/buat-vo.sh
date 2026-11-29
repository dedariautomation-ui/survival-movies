#!/bin/bash
# VO "Ban Pecah di Tol" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang melaju di jalan tol, tiba-tiba terdengar ledakan dan mobil oleng. Langsung injak rem sekuat tenaga? Jangan dulu."
"Itu tanda ban pecah. Tetap tenang dan pegang setir kuat-kuat dengan dua tangan. Jaga mobil tetap lurus."
"Jangan injak rem dalam-dalam dan jangan banting setir, karena mobil bisa melintir."
"Lepas pedal gas pelan-pelan, biarkan kecepatan turun dengan sendirinya."
"Setelah mobil melambat, nyalakan lampu sein, lalu menepi perlahan ke bahu jalan. Berhentilah sejauh mungkin dari lajur."
"Nyalakan lampu hazard dan pasang segitiga pengaman di belakang mobil. Tunggu di balik pagar pembatas, jangan berdiri di dekat mobil, lalu hubungi petugas tol."
"Tekanan ban yang kurang termasuk pemicu ban pecah, jadi cek sebelum berangkat. Ingat urutannya: tahan setir, jangan rem mendadak, lepas gas, menepi.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
