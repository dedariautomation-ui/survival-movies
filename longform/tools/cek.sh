#!/bin/bash
# cek.sh BUILD_DIR OUT_DIR ID [langkah_detik=4] [kolom=5]  — lembar kontak satu bab
export PATH="$HOME/.local/node/bin:$PATH"; T="$(cd "$(dirname "$0")" && pwd)"; B="$1"; O="$2"; ID="$3"; STEP="${4:-4}"; COLS="${5:-5}"
D=$(python3 -c "import json;print(json.load(open('$B/$ID.json'))['dur'])")
TS=$(python3 -c "d=$D;s=$STEP;import math;print(' '.join(str(round(1+i*s,2)) for i in range(int((d-1.2)/s)+1)))")
rm -rf "$O/c-$ID"; SCALE="${SCALE:-.3}" node "$T/snap-l.mjs" "$B/$ID.html" "$O/c-$ID" $TS && python3 "$T/sheet-l.py" "$O/c-$ID" "$O/c-$ID.jpg" $COLS
