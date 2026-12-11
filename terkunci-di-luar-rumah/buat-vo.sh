#!/bin/bash
# VO "Terkunci di Luar Rumah" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu keluar sebentar membuang sampah, lalu pintunya tertutup. Kuncinya tertinggal di dalam. Langsung didobrak? Jangan dulu."
"Tarik napas, lalu cek pintu belakang dan jendela yang mungkin tidak terkunci."
"Jangan memanjat ke lantai atas atau memecahkan kaca. Kamu bisa jatuh atau terluka."
"Telepon keluarga yang memegang kunci cadangan. Kalau ponselmu tertinggal di dalam, pinjam ponsel tetangga."
"Kalau tidak ada kunci cadangan, panggil tukang kunci. Tanyakan biayanya dulu sebelum dikerjakan."
"Kalau ada kompor menyala, anak kecil, atau orang sakit di dalam, segera telepon pemadam kebakaran di satu satu tiga."
"Titipkan kunci cadangan ke orang yang kamu percaya, jangan disimpan di bawah keset. Ingat urutannya: tenang, cek pintu lain, telepon keluarga, lalu panggil tukang kunci.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
