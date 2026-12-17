#!/bin/bash
# VO "Kecopetan di Tempat Umum" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Turun dari bus di terminal yang ramai, dompetmu sudah tidak ada dan tasmu sedikit terbuka. Mau langsung mengejar orang yang mencurigakan? Jangan dulu."
"Jangan mengejar pencopet sendirian, karena kamu bisa celaka. Menepi ke tempat yang aman, lalu cek lagi semua barangmu."
"Minta tolong petugas keamanan terdekat. Ceritakan kapan dan di mana barangmu terakhir masih ada."
"Segera blokir kartu ATM dan kartu kredit lewat call center resmi bank atau mobile banking. Kalau ponsel ikut hilang, minta operator memblokir nomormu."
"Lalu lapor ke kantor polisi terdekat, dan minta surat keterangan kehilangan untuk mengurus kartu pengganti."
"Lain kali di keramaian, taruh tas di depan badan dan tutup resletingnya. Simpan dompet dan ponsel di saku depan."
"Barang bisa diganti, keselamatanmu lebih penting. Ingat urutannya: jangan mengejar, minta tolong petugas, blokir kartu, lalu lapor polisi.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
