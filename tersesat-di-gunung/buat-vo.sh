#!/bin/bash
# VO "Tersesat di Gunung" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi turun gunung, kabut makin tebal, dan jalurnya mendadak hilang. Mau terus jalan cari jalan sendiri? Jangan dulu."
"Pakai rumus STOP. Stop, berhenti dulu. Think, tarik napas, lalu berpikir dengan tenang."
"Observe, amati sekitarmu: tanda jalur, sungai, atau patokan yang kamu ingat. Plan, baru susun rencana."
"Kalau yakin jalan baliknya aman, telusuri lagi langkahmu. Kalau ragu, tetap di tempat. Makin sering berpindah, makin sulit kamu ditemukan."
"Ada sinyal? Telepon Basarnas di seratus lima belas. Sebutkan lokasi terakhirmu, patokan di dekatmu, dan warna bajumu."
"Tidak ada sinyal? Tiup peluit tiga kali, lalu ulangi. Cari tempat berlindung, dan jaga badan tetap hangat."
"Mei lalu, tiga pelajar tersesat di Gunung Batukaru, Bali. Salah satunya menelepon keluarga, lalu tim SAR menemukan mereka selamat. Ingat urutannya: STOP, tetap di tempat, telepon seratus lima belas, tiup peluit tiga kali."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
