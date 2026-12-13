#!/bin/bash
# VO "Akun WhatsApp Dibajak" — Thalita ceria (rate +6%, pitch +8Hz)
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
"WhatsApp-mu tiba-tiba keluar sendiri, lalu temanmu bilang kamu minta pinjam uang. Mau langsung ganti nomor baru? Jangan dulu."
"Buka WhatsApp di ponselmu, lalu daftar ulang dengan nomormu sendiri. Masukkan kode enam angka yang dikirim ke nomormu."
"Setelah berhasil masuk, buka menu perangkat tertaut. Keluarkan semua perangkat yang tidak kamu kenal."
"Kalau diminta PIN yang tidak pernah kamu buat, mungkin pembajak yang memasangnya. Kamu perlu menunggu tujuh hari untuk mengatur ulang."
"Sementara itu, kabari keluarga dan teman lewat telepon atau media sosial, supaya tidak ada yang telanjur transfer."
"Setelah akunmu pulih, aktifkan verifikasi dua langkah. Jangan berikan kode enam angka ke siapa pun, termasuk yang mengaku petugas."
"WhatsApp menyarankan pulihkan dulu akunmu sebelum melaporkannya, karena akun yang dilaporkan bisa diblokir. Ingat urutannya: daftar ulang, keluarkan perangkat asing, kabari teman, lalu pasang PIN.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
