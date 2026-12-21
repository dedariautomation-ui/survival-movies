#!/bin/bash
# VO "Kaca Depan Mobil Retak" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi nyetir, tiba-tiba tak! Kerikil menghantam kaca depan sampai retak. Mau injak rem mendadak? Jangan dulu."
"Tetap tenang, pegang setir dengan dua tangan. Kaca depan mobil berlapis, jadi biasanya retak tanpa pecah berhamburan."
"Nyalakan sein, kurangi kecepatan perlahan, lalu menepi di tempat aman. Setelah berhenti, nyalakan hazard."
"Periksa retakannya. Kalau menghalangi pandangan atau terus menjalar, jangan lanjut menyetir. Telepon derek atau bengkel kaca."
"Kalau retaknya kecil dan pandangan jelas, jalan pelan ke bengkel. Hindari jalan rusak dan polisi tidur, guncangan bisa melebarkan retakan."
"Jangan semprot kaca dengan air bertekanan, dan jangan tambal sendiri pakai lem. Biar teknisi yang menilai."
"Retakan kecil bisa melebar, jadi jangan tunda perbaikan. Jaga jarak dari kendaraan di depan, supaya tidak kena lemparan kerikil. Ingat urutannya: tenang, menepi, periksa, lalu ke bengkel.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
