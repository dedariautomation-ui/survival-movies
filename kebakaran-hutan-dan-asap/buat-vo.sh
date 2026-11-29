#!/bin/bash
# VO "Kabut Asap Kebakaran Hutan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Pagi-pagi langit menguning, udara bau terbakar, dan matamu perih karena kabut asap kebakaran hutan. Tetap beraktivitas di luar seperti biasa? Jangan dulu."
"Kurangi kegiatan di luar rumah. Kalau tidak perlu, jangan keluar, terutama balita, ibu hamil, dan lansia."
"Tutup rapat pintu, jendela, dan lubang udara supaya asap tidak masuk. Kalau ada, nyalakan penyaring udara."
"Kalau terpaksa keluar, pakai masker yang menutup rapat hidung dan mulut, misalnya N sembilan lima, dan jangan berlama-lama."
"Tunda olahraga di luar ruangan, dan jangan menambah asap di dalam rumah, misalnya dari rokok atau membakar sampah."
"Segera ke fasilitas kesehatan kalau sesak napas, nyeri dada, atau batuk tidak berhenti. Penderita asma, siapkan obat sesuai anjuran dokter."
"Asap kebakaran hutan mengandung partikel sangat halus yang bisa masuk jauh ke dalam paru-paru. Ingat urutannya: masuk rumah, tutup rapat, pakai masker, kenali tanda bahaya.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
