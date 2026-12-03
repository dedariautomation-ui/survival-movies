#!/bin/bash
# VO "Kebakaran di Gedung Tinggi" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang di lantai sepuluh sebuah gedung, lalu alarm kebakaran berbunyi. Lari ke lift supaya cepat turun? Jangan dulu."
"Jangan pakai lift, karena lift bisa macet atau terbuka di lantai yang terbakar. Tinggalkan barang, lalu cari tanda keluar darurat."
"Sebelum membuka pintu, sentuh dulu dengan punggung tangan. Kalau panas, jangan dibuka dan cari jalan lain."
"Turun lewat tangga darurat dengan tertib sambil berpegangan. Tutup pintu di belakangmu supaya asap tertahan."
"Kalau ada asap, merunduk serendah mungkin dan tutup hidung dengan kain. Udara di dekat lantai lebih bersih."
"Kalau jalan keluar tertutup, masuk ke ruangan, tutup pintu, dan sumbat celahnya dengan kain. Telepon pemadam, lalu beri tanda dari jendela."
"Sampai di luar, kumpul di titik kumpul dan jangan masuk lagi. Ingat urutannya: jangan pakai lift, tangga darurat, merunduk dari asap, kumpul di luar.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
