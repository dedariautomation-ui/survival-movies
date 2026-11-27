#!/bin/bash
# VO "Luka Bakar" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi masak mi, tangan kamu kecipratan air mendidih. Mau langsung oles pasta gigi? Jangan."
"Segera aliri bagian yang kena dengan air keran biasa, sekitar dua puluh menit. Jangan pakai es atau air es."
"Sambil dialiri, lepas cincin dan jam tangan sebelum tangannya bengkak. Baju yang menempel di luka jangan ditarik."
"Jangan oles pasta gigi, kecap, mentega, atau minyak. Bahan itu menahan panas dan bisa bikin infeksi."
"Kalau kulitnya melepuh, jangan dipecahkan. Tutup longgar dengan kain bersih atau plastik wrap."
"Segera ke dokter kalau lukanya luas atau dalam, kena wajah atau tangan, atau karena listrik dan bahan kimia."
"Kata WHO, makin cepat didinginkan, makin baik. Ingat urutannya: aliri air, lepas perhiasan, tutup longgar, ke dokter."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
