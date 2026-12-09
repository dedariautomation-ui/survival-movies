#!/bin/bash
# VO "Paspor Hilang" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu sedang liburan di luar negeri, lalu sadar paspormu tidak ada di tas. Langsung ke bandara supaya bisa pulang? Jangan dulu."
"Tenang, lalu cari lagi di tempat terakhir kamu memakainya, misalnya di hotel atau di tempat penukaran uang."
"Kalau tetap tidak ketemu, lapor ke kantor polisi setempat dan minta surat keterangan kehilangan."
"Datangi KBRI atau KJRI terdekat. Di sana kamu bisa mengurus SPLP, dokumen pengganti paspor sementara untuk pulang."
"Siapkan salinan KTP, kartu keluarga, dan salinan paspor yang hilang. Simpan fotonya di ponsel sebelum berangkat."
"Setelah pulang, urus paspor baru di kantor imigrasi, dan bawa surat kehilangan dari polisi."
"Ditjen Imigrasi menyebut, paspor hilang bisa diurus di kantor imigrasi terdekat. Ingat urutannya: cari lagi, lapor polisi, datangi KBRI, lalu urus SPLP.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
