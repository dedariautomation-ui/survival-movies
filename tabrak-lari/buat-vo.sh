#!/bin/bash
# VO "Tabrak Lari" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Motormu diserempet mobil, lalu pengemudinya kabur begitu saja. Mau langsung mengejar dengan badan yang masih gemetar? Jangan dulu."
"Pertama, menepi ke tempat aman dan periksa tubuhmu. Kalau lukanya berat, jangan memaksa bergerak, minta orang sekitar menelepon polisi di 110."
"Kedua, catat yang kamu ingat: pelat nomor, warna dan jenis kendaraan, arah kaburnya, juga jam dan lokasi kejadian."
"Ketiga, foto lokasi, luka, dan kerusakan motor. Minta nomor telepon saksi, dan tanyakan apakah ada kamera CCTV di toko sekitar."
"Lalu buat laporan polisi, dan periksakan lukamu ke rumah sakit. Simpan surat laporan dan kuitansi berobat."
"Jangan mengejar atau menghakimi sendiri pelakunya. Biarkan polisi yang menelusuri dari bukti yang kamu kumpulkan."
"Korban tabrak lari tetap bisa mengajukan santunan Jasa Raharja, asalkan ada laporan polisi. Ingat urutannya: menepi, catat, foto, lalu lapor.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
