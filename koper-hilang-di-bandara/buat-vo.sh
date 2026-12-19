#!/bin/bash
# VO "Koper Hilang di Bandara" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Ban berjalan di bandara sudah kosong, tapi kopermu tidak muncul juga. Mau langsung pulang saja? Jangan dulu."
"Cek sekali lagi di sekitar ban berjalan. Bisa jadi kopermu sudah diturunkan, atau tertukar dengan koper yang mirip."
"Kalau tetap tidak ada, datangi konter bagasi hilang sebelum keluar bandara. Tunjukkan boarding pass dan label bagasimu."
"Minta dibuatkan laporan tertulis. Sebutkan warna, ukuran, dan ciri kopermu, lalu simpan nomor laporannya."
"Untuk penerbangan dalam negeri, selama koper dicari, maskapai wajib memberi uang tunggu dua ratus ribu rupiah per hari, paling lama tiga hari."
"Kalau empat belas hari tidak ketemu, koper dinyatakan hilang, dan kamu berhak meminta ganti rugi ke maskapai."
"Lain kali, foto kopermu sebelum berangkat, dan simpan barang berharga di tas kabin. Ingat urutannya: cek lagi, lapor petugas, simpan nomornya, minta hakmu.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
