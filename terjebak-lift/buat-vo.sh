#!/bin/bash
# VO "Terjebak di Lift" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi naik lift, tiba-tiba liftnya berhenti dan pintunya tidak mau terbuka. Langsung congkel pintunya? Jangan dulu."
"Tetap tenang. Mundur ke bagian belakang lift, jauhi pintunya, lalu menghadap ke arah pintu."
"Tekan tombol alarm yang bergambar lonceng, atau pakai interkom di dalam lift, untuk memanggil petugas gedung."
"Jangan mencongkel pintu, dan jangan memanjat lewat atap lift. Kalau pintunya terbuka sedikit, jangan menerobos keluar, karena lift bisa bergerak lagi."
"Kalau tidak ada yang menjawab, telepon pengelola gedung atau nomor darurat dari ponselmu."
"Lalu tunggu di dalam, sampai teknisi atau petugas pemadam datang. Hanya mereka yang boleh mengeluarkanmu."
"Kata produsen lift, kabin punya lubang sirkulasi udara, jadi udara tetap masuk. Ingat urutannya: tenang dan mundur, tekan alarm, jangan paksa pintu, tunggu petugas."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
