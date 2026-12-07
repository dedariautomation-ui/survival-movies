#!/bin/bash
# VO "Reaksi Alergi Berat" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Sehabis makan udang, bibir temanmu bengkak, kulitnya bentol-bentol, dan dia mulai sesak. Ditunggu saja sampai hilang sendiri? Jangan dulu."
"Itu tanda reaksi alergi berat yang bisa memburuk dalam hitungan menit. Segera telepon satu satu sembilan atau bawa dia ke IGD terdekat."
"Kalau dia punya suntikan epinefrin dari dokter, bantu dia memakainya di paha bagian luar sesuai petunjuk."
"Baringkan dia dan naikkan kedua kakinya. Kalau dia sesak, biarkan dia duduk bersandar. Jangan biarkan dia berdiri atau berjalan."
"Obat alergi biasa tidak cukup untuk reaksi seberat ini. Kalau dia muntah atau tidak sadar, miringkan tubuhnya."
"Kalau dia tidak sadar dan tidak bernapas normal, lakukan pijat jantung sampai bantuan datang. Meski gejalanya mereda, dia tetap harus diperiksa di rumah sakit."
"Pemicunya bisa makanan, obat, atau sengatan serangga. Ingat urutannya: telepon bantuan, epinefrin kalau ada, baringkan, tetap ke rumah sakit.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
