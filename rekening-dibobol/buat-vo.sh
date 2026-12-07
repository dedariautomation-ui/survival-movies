#!/bin/bash
# VO "Rekening Dibobol" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu membuka aplikasi bank, dan saldo tabunganmu berkurang banyak. Padahal kamu tidak merasa bertransaksi. Tunggu besok saja sambil berharap uangnya kembali? Jangan dulu."
"Segera hubungi pusat layanan resmi bankmu. Nomornya ada di belakang kartu ATM atau di aplikasi, bukan dari hasil pencarian internet."
"Minta rekening, kartu, dan akses mobile banking diblokir sementara. Setelah itu, ganti PIN dan kata sandi."
"Sampaikan transaksi yang tidak kamu kenali: tanggal, jam, dan jumlahnya. Simpan tangkapan layar mutasi, lalu catat nomor laporannya."
"Kalau kamu sempat ditipu atau mengklik tautan mencurigakan, laporkan juga ke Indonesia Anti-Scam Centre milik OJK, atau telepon satu lima tujuh."
"Jangan pernah memberikan kode OTP, PIN, atau kata sandi kepada siapa pun, termasuk orang yang mengaku petugas bank."
"Semakin cepat kamu melapor, semakin besar peluang dana bisa diamankan. Ingat urutannya: hubungi bank, blokir, kumpulkan bukti, lalu lapor.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
