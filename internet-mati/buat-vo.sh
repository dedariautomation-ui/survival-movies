#!/bin/bash
# VO "Internet Mati 3 Hari" — suara gadis-ceria (id-ID-GadisNeural, sedikit lebih cepat & tinggi)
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
"Coba bayangin internet sama sinyal HP hilang, dan baru balik tiga hari lagi."
"Jam pertama, WA cuma centang satu, nelpon juga nggak nyambung. Makanya dari sekarang, sepakati titik kumpul sama keluarga."
"Hari pertama, m-banking sama QRIS error. Tenang, saldo kamu tetap aman di bank. Yang repot itu bayarnya, jadi pegang uang tunai."
"Hari kedua, Maps sama ojol nggak jalan. Yang punya peta kertas dan hafal jalan, dia yang nggak nyasar."
"Tanpa internet, kabar nyebar dari mulut ke mulut, hoaks juga. Radio jadi sumber info yang paling bisa dipegang."
"Hari ketiga, dokumen di cloud nggak bisa dibuka. Simpan salinan KTP sama KK di flashdisk, atau cetak sekalian."
"Indonesia pernah ngalamin versi kecilnya. Juni dua ribu dua puluh empat, Pusat Data Nasional kena ransomware, dan layanan imigrasi lumpuh berhari-hari. Kalau internet mati tiga hari, kamu paling kangen apa?"
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
