#!/bin/bash
# VO "Mata Kelilipan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu naik motor, lalu ada debu masuk ke mata. Perih dan rasanya mengganjal. Langsung dikucek kuat-kuat? Jangan dulu."
"Jangan mengucek mata. Gesekan bisa melukai kornea dan membuat benda itu makin menempel."
"Berhenti di tempat aman, lalu cuci tangan dengan sabun. Kalau memakai lensa kontak, lepaskan dulu."
"Kedipkan mata beberapa kali, lalu bilas dengan air bersih yang mengalir pelan, atau teteskan air mata buatan. Biarkan air membawa kotorannya keluar."
"Jangan mencongkel dengan cotton bud, pinset, atau benda keras lain, apalagi kalau bendanya menempel di bagian hitam mata."
"Segera ke dokter kalau bendanya tidak mau keluar, tampak menancap, penglihatan jadi buram, atau mata tetap merah dan nyeri."
"Mengucek mata saat kelilipan bisa melukai kornea. Ingat urutannya: jangan kucek, cuci tangan, bilas, lalu periksa.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
