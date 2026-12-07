#!/bin/bash
# VO "Salah Transfer" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu mengirim uang lewat mobile banking, dan ternyata nomor rekeningnya salah satu angka. Uangnya masuk ke orang tidak dikenal. Pasrah dan anggap saja hilang? Jangan dulu."
"Simpan dulu bukti transfernya. Tangkap layar yang memuat tanggal, jam, jumlah, dan nomor rekening tujuan."
"Segera hubungi pusat layanan resmi bankmu, atau datang ke kantor cabang. Jelaskan bahwa kamu salah transfer."
"Bank akan memeriksa laporanmu, lalu menghubungi pemilik rekening penerima untuk meminta dana itu dikembalikan. Prosesnya butuh waktu, jadi catat nomor laporanmu."
"Sebaliknya, kalau kamu yang menerima uang nyasar, jangan dipakai dan jangan ditransfer balik ke rekening lain. Laporkan ke bankmu."
"Kalau penerima menolak mengembalikan, kamu bisa melapor ke polisi dengan membawa bukti transfer dan laporan dari bank."
"Menurut Undang-Undang Transfer Dana, orang yang sengaja menguasai dana salah transfer bisa dipidana. Ingat urutannya: simpan bukti, hubungi bank, catat nomor laporan, lalu pantau.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
