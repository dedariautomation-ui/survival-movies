#!/bin/bash
# VO "Gas Bocor di Dapur" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Pagi-pagi mau masak, dapur tiba-tiba bau gas menyengat. Mau nyalakan lampu buat cek? Jangan dulu."
"Percikan kecil dari saklar atau korek bisa menyulut gas. Jadi biarkan lampu, kipas, dan kompor tetap mati."
"Lalu buka semua pintu dan jendela lebar-lebar, biar gasnya keluar. Kibaskan kain ke arah pintu supaya cepat hilang."
"Kemudian lepas regulator dari tabung, dan bawa tabungnya ke luar rumah, ke tempat terbuka yang jauh dari api."
"Cari sumber bocornya pakai air sabun. Kalau muncul gelembung, itu titik bocornya. Jangan pakai korek api!"
"Kalau masih ragu, telepon agen resmi atau layanan Pertamina seratus tiga puluh lima. Jangan pakai tabung itu dulu."
"Desember lalu, gas bocor memicu kebakaran di sebuah hotel di Ubud. Ingat urutannya: jangan nyalakan apa pun, buka jendela, lepas regulator."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
