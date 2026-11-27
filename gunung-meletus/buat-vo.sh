#!/bin/bash
# VO "Gunung Meletus — Hujan Abu" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Langit mendadak kelabu, atap dan motor tertutup debu halus dari gunung yang meletus. Mau keluar lihat-lihat? Jangan dulu."
"Partikel abu vulkanik itu tajam. Tetap di dalam rumah, tutup pintu dan jendela, lalu matikan kipas angin."
"Tutup juga bak mandi, ember, dan tempat air minum, supaya tidak tercampur abu."
"Kalau terpaksa keluar, pakai masker N sembilan lima, kacamata, dan baju lengan panjang. Sebisa mungkin hindari naik motor."
"Abu masuk ke mata? Jangan dikucek. Bilas dengan air bersih, dan ke puskesmas kalau masih ada keluhan."
"Mau bersih-bersih? Jangan sapu abu yang kering. Semprot tipis dengan air dulu, baru dikumpulkan. Lantai cukup dipel basah."
"September lalu, abu Anak Krakatau terbawa angin sampai Banten, Jakarta, dan Jawa Barat. Ingat urutannya: di dalam rumah, tutup air, masker dan kacamata, basahi sebelum menyapu."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
