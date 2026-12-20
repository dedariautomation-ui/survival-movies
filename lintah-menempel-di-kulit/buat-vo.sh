#!/bin/bash
# VO "Lintah Menempel di Kulit" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Habis jalan di sawah, ada lintah menempel di kakimu. Mau langsung ditarik, atau disundut api? Jangan dulu."
"Lintah yang ditarik paksa atau dibakar bisa memuntahkan isi perutnya ke luka. Ini menambah risiko infeksi."
"Cari ujung lintah yang kecil, itu mulutnya. Selipkan kuku atau kartu tipis di bawahnya, lalu geser ke samping."
"Lepaskan juga ujung yang besar, lalu jentikkan lintahnya jauh-jauh. Lukanya bisa berdarah agak lama, itu wajar."
"Cuci luka dengan sabun dan air bersih. Tekan dengan kain bersih sampai darahnya berhenti, lalu tutup plester."
"Segera ke dokter kalau lukanya makin merah dan bengkak, bernanah, kamu demam, atau darahnya tidak mau berhenti."
"Saat lewat sawah atau hutan yang lembap, pakai sepatu bot dan celana panjang. Ingat urutannya: jangan ditarik, geser mulutnya, cuci luka, lalu tekan dan plester.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
