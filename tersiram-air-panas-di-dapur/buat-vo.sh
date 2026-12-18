#!/bin/bash
# VO "Tersiram Air Panas di Dapur" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Panci di dapur tumpah, dan air panasnya mengenai lengan anakmu. Mau langsung diolesi odol? Jangan dulu."
"Jauhkan anak dari kompor dan tumpahan air, lalu matikan apinya."
"Segera aliri lukanya dengan air keran yang sejuk selama dua puluh menit. Jangan pakai es atau air es."
"Sambil dialiri, lepaskan baju dan gelang di sekitar luka. Kalau kainnya menempel di kulit, jangan ditarik."
"Setelah itu, tutup longgar dengan plastik wrap atau kain bersih, dan selimuti badannya supaya tidak kedinginan."
"Jangan oleskan odol, mentega, atau minyak. Lepuhannya juga jangan dipecahkan. Bawa anak ke dokter atau IGD untuk diperiksa."
"Supaya tidak terulang, hadapkan gagang panci ke dalam, dan jauhkan anak dari kompor. Ingat urutannya: jauhkan anak, aliri air, tutup longgar, lalu ke dokter.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
