#!/bin/bash
# render-bab.sh BUILD_DIR(absolut) ID [ID ...]
# Merender tiap bab (build/<id>.html, jumlah frame dari build/<id>.json) menjadi build/<id>.mp4 (video saja).
# Memakai kunci antrean yang sama dengan produksi harian (~/.local/render-tools/render.lock), diambil dan dilepas PER BAB
# supaya tidak pernah dipegang lebih dari ±20 menit (kunci >40 menit dianggap basi oleh render-episode.sh).
B="$1"; shift; export PATH="$HOME/.local/node/bin:$HOME/.local/render-tools/node_modules/ffmpeg-static:$PATH"
LOCK="$HOME/.local/render-tools/render.lock"; TOOLS="$(cd "$(dirname "$0")" && pwd)"
for ID in "$@"; do
  [ -f "$B/$ID.html" ] || { echo "GAGAL: $B/$ID.html tidak ada"; exit 1; }
  N=$(python3 -c "import json;print(json.load(open('$B/$ID.json'))['frames'])")
  if [ -f "$B/$ID.mp4" ] && [ "$B/$ID.mp4" -nt "$B/$ID.html" ]; then echo "$ID: sudah ada, lewati"; continue; fi
  while ! mkdir "$LOCK" 2>/dev/null; do
    if [ -n "$(find "$LOCK" -maxdepth 0 -mmin +40 2>/dev/null)" ]; then rmdir "$LOCK" 2>/dev/null; else sleep 15; fi; done
  ( while sleep 240; do touch "$LOCK" 2>/dev/null || exit; done ) & KEEP=$!
  F="${TMPDIR:-/tmp}/lf-frames-$ID-$$"; rm -rf "$F"; Q=$(( (N+3)/4 )); T0=$(date +%s)
  for i in 0 1 2 3; do s=$((i*Q)); e=$(( (i+1)*Q )); [ $e -gt $N ] && e=$N; node "$TOOLS/export-l.mjs" "$B/$ID.html" "$F" $s $e > /dev/null & PIDS[$i]=$!; done
  wait ${PIDS[0]} ${PIDS[1]} ${PIDS[2]} ${PIDS[3]}
  C=$(ls "$F" | wc -l | tr -d ' ')
  if [ "$C" != "$N" ]; then echo "GAGAL $ID: frame $C / $N"; kill $KEEP 2>/dev/null; rmdir "$LOCK"; rm -rf "$F"; exit 1; fi
  ffmpeg -y -loglevel error -framerate 30 -i "$F/f%05d.jpg" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -video_track_timescale 15360 "$B/$ID.tmp.mp4" && mv "$B/$ID.tmp.mp4" "$B/$ID.mp4"
  OK=$?; rm -rf "$F"; kill $KEEP 2>/dev/null; rmdir "$LOCK" 2>/dev/null
  [ $OK = 0 ] || { echo "GAGAL encode $ID"; exit 1; }
  echo "$ID: $N frame, $(( $(date +%s)-T0 )) dtk"
done
echo SELESAI-RENDER
