#!/bin/bash
# VO "HP Hilang" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Pulang dari pasar, kamu merogoh saku, dan ponselmu sudah tidak ada. Padahal di dalamnya ada mobile banking dan semua akunmu. Sibuk mencari sambil menunggu besok? Jangan dulu."
"Pinjam ponsel keluarga, lalu telepon operator selulermu dan minta kartu SIM diblokir, karena kode OTP dikirim ke nomor itu."
"Setelah itu, telepon call center resmi bank, dan minta akses mobile banking serta kartu debitmu diblokir sementara."
"Ganti kata sandi email lebih dulu, lalu dompet digital dan media sosial, dari perangkat lain yang kamu percaya."
"Lacak dan kunci ponselmu dari jarak jauh lewat fitur pelacak perangkat. Kalau perlu, hapus datanya dari sana."
"Kabari keluarga dan teman supaya tidak tertipu pesan dari nomormu. Lalu urus kartu SIM pengganti di gerai operator dengan membawa KTP."
"Kode OTP dan reset kata sandi biasanya dikirim ke nomor ponsel, jadi nomor itulah yang perlu diamankan lebih dulu. Ingat urutannya: blokir SIM, blokir mobile banking, ganti sandi, kunci ponsel.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
