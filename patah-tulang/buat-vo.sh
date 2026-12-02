#!/bin/bash
# VO "Pertolongan Pertama Patah Tulang" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Temanmu jatuh saat main bola, lengannya bengkak dan bentuknya tampak bengkok. Ditarik dan diluruskan supaya cepat sembuh? Jangan dulu."
"Meluruskan atau mengurut tulang yang patah bisa merusak pembuluh darah dan saraf di sekitarnya. Minta dia berhenti bergerak."
"Kalau ada luka yang berdarah, tutup dengan kain bersih dan tekan pelan di sekitarnya. Jangan menekan tulang yang menonjol."
"Pasang bidai dari papan atau kardus tebal yang diberi alas kain, panjangnya melewati sendi di atas dan di bawah bagian yang patah, lalu ikat jangan terlalu kencang."
"Kompres dengan es yang dibungkus kain untuk mengurangi bengkak. Jangan beri makan atau minum dulu, karena mungkin dia perlu dioperasi."
"Segera bawa ke IGD. Telepon satu satu sembilan kalau yang cedera leher, punggung, atau paha, kalau tulangnya menembus kulit, atau perdarahannya deras."
"Bidai yang benar mengurangi nyeri dan mencegah cedera bertambah parah. Ingat urutannya: jangan diluruskan, hentikan perdarahan, pasang bidai, ke IGD.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
