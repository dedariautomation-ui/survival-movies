#!/bin/bash
# VO "Telanjur Transfer ke Penipu" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu baru saja transfer untuk barang murah di toko online, lalu penjualnya menghilang dan nomormu diblokir. Pasrah dan menganggap uangnya pasti hilang? Jangan dulu."
"Segera telepon call center resmi bankmu. Laporkan transaksi itu sebagai penipuan, dan minta bank menindaklanjutinya."
"Kumpulkan buktinya: bukti transfer, nomor rekening tujuan, tangkapan layar percakapan, dan kronologi kejadian."
"Lalu lapor ke Indonesia Anti-Scam Centre milik OJK lewat situs resminya. Hati-hati, ada situs palsu yang meniru namanya."
"Butuh bantuan? Telepon kontak OJK di satu lima tujuh. Kamu juga bisa membuat laporan ke polisi dengan membawa semua bukti tadi."
"Kalau ada yang menawarkan jasa mengembalikan uangmu dengan biaya di muka, tolak. Itu sering kali penipuan lanjutan."
"Makin cepat kamu melapor, makin besar peluang uangnya terselamatkan, walau tidak semua dana bisa kembali. Ingat urutannya: telepon bank, kumpulkan bukti, lapor Anti-Scam Centre, tolak jasa pemulihan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
