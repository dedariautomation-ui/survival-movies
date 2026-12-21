#!/bin/bash
# VO "Terjebak di Toilet Umum" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Di toilet umum, kunci pintunya macet dan tidak bisa dibuka dari dalam. Mau menendang pintu sampai jebol? Jangan dulu."
"Tenang, tarik napas. Coba putar kunci pelan-pelan ke dua arah, sambil sedikit mendorong atau menarik daun pintunya."
"Kalau tetap macet, ketuk pintu dan panggil dengan suara jelas. Petugas kebersihan atau orang yang lewat bisa mendengarmu."
"Kalau bawa ponsel, telepon teman atau keluarga. Sebutkan lokasi persisnya: nama gedung, lantai, dan toilet yang mana."
"Minta pengelola gedung atau satpam membuka dari luar. Kalau mereka tidak bisa, minta bantuan pemadam kebakaran."
"Jangan memanjat sekat toilet atau celah di atas pintu. Kamu bisa jatuh dan terluka."
"Di Bandung, petugas pemadam kebakaran pernah membebaskan seorang karyawan yang terkunci di toilet. Ingat urutannya: tenang, ketuk dan panggil, telepon, lalu tunggu petugas.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
