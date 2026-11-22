#!/bin/bash
# VO "Banjir: Air Masuk Rumah" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Hujan deras semalaman, pagi-pagi air sudah masuk ruang tamu. Mau buru-buru angkat TV? Tunggu dulu."
"Pertama, matikan listrik dari meteran selagi lantai masih kering. Kalau kaki sudah basah, jangan pegang colokan."
"Lalu naikkan barang penting ke tempat tinggi. Dokumen, obat, dan ponsel masukkan ke plastik biar nggak basah."
"Kalau air terus naik, bawa tas siaga dan ajak keluarga mengungsi. Ketuk juga pintu tetangga, apalagi yang sudah lansia."
"Waktu lewat jalan yang tergenang, hindari arus deras. Air mengalir setinggi lima belas senti saja bisa menjatuhkan orang dewasa."
"Setelah air surut, jangan langsung nyalakan listrik. Minta petugas cek dulu, dan buang makanan yang kena air banjir."
"September lalu, banjir di Bali merendam lebih dari seratus titik. Ingat urutannya: matikan listrik, naikkan barang, lalu mengungsi."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
