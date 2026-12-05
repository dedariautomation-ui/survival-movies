#!/bin/bash
# VO "Gigi Copot" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi main basket, mulut kamu kena sikut. Satu gigi depan copot dan jatuh ke lantai. Dibuang saja lalu lanjut main? Jangan dulu."
"Cari giginya, lalu pegang di bagian mahkotanya, yaitu bagian putih yang biasa terlihat. Jangan sentuh akarnya."
"Kalau kotor, bilas sebentar dengan susu atau air bersih. Jangan digosok dan jangan disabun."
"Kalau bisa, pasang kembali gigi ke lubangnya, lalu gigit kain bersih supaya tidak bergeser."
"Kalau tidak bisa, rendam giginya dalam segelas susu. Jangan dibungkus tisu kering."
"Gigit kain kasa untuk menghentikan darah, lalu segera ke dokter gigi atau IGD. Makin cepat, makin besar peluang giginya selamat."
"Cara ini hanya untuk gigi tetap. Gigi susu yang copot jangan dipasang lagi. Ingat urutannya: pegang mahkotanya, bilas, simpan di susu, lalu ke dokter gigi.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
