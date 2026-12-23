#!/bin/bash
# VO "Ulat Bulu Menempel di Kulit" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi berkebun, lenganmu tiba-tiba gatal dan bentol merah. Ternyata ada ulat bulu yang menempel. Mau langsung digaruk sampai puas? Jangan dulu."
"Pertama, singkirkan ulatnya pakai ranting atau kertas. Jangan dipegang dengan tangan kosong."
"Kedua, tempelkan selotip ke kulit, tekan pelan, lalu angkat. Ulangi sampai bulu halusnya terangkat semua."
"Ketiga, setelah bulunya hilang, cuci kulit dengan sabun dan air mengalir."
"Jangan digaruk, karena bisa memperparah iritasi dan memicu infeksi. Kompres dingin untuk meredakan gatalnya."
"Segera ke dokter kalau kulitnya melepuh atau bernanah, gatalnya meluas, atau muncul sesak napas dan bengkak di wajah."
"Bulu ulat bisa menempel juga di pakaian, jadi cuci bajunya terpisah. Ingat urutannya: singkirkan, selotip, cuci, lalu jangan digaruk.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
