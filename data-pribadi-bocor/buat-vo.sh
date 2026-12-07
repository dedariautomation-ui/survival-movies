#!/bin/bash
# VO "Data Pribadi Disalahgunakan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Tiba-tiba kamu ditagih utang yang tidak pernah kamu pinjam. Rupanya foto KTP kamu dipakai orang lain. Diabaikan saja karena merasa tidak berutang? Jangan dulu."
"Cek riwayat kreditmu di layanan Idebku milik OJK. Dari situ terlihat pinjaman apa saja yang tercatat atas namamu."
"Kalau ada pinjaman yang tidak kamu kenal, hubungi lembaga pemberi pinjamannya. Sampaikan bahwa kamu tidak pernah mengajukan, lalu minta diselidiki."
"Laporkan juga ke kontak OJK di satu lima tujuh. Kalau identitasmu jelas dicuri, buat laporan ke polisi sebagai bukti."
"Amankan akunmu. Ganti kata sandi, aktifkan verifikasi dua langkah, dan jangan pernah memberikan kode OTP kepada siapa pun."
"Mulai sekarang, beri tanda air setiap kali mengirim foto KTP. Tulis tanggal dan tujuannya di atas foto itu."
"Data yang sudah tersebar tidak bisa ditarik lagi, jadi yang bisa kamu jaga adalah aksesnya. Ingat urutannya: cek riwayat kredit, sanggah pinjaman asing, lapor OJK dan polisi, amankan akun.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
