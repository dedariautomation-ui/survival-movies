#!/bin/bash
# VO "Terjebak Macet Berjam-jam" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Macet total sudah berjam-jam, bensin menipis, dan air minum tinggal sedikit. Mau nekat lewat bahu jalan? Jangan dulu."
"Bahu jalan itu jalur darurat untuk ambulans dan mobil derek. Kalau kamu pakai, pertolongan jadi ikut tertahan."
"Kalau mobil sama sekali tidak bergerak, matikan mesinnya supaya bensin awet. Nyalakan lagi kalau antrean mulai jalan."
"Buka jendela supaya udara berganti. Jangan tidur di mobil tertutup dengan mesin dan AC menyala, karena gas beracun bisa menumpuk di kabin."
"Minum sedikit demi sedikit, dan dahulukan anak kecil serta orang tua. Kalau ada yang sesak atau pingsan, telepon satu satu sembilan."
"Cek peta untuk mencari rest area atau pintu keluar terdekat. Di tol Jasa Marga, kamu bisa menelepon satu tiga tiga kapan saja."
"Kata Kementerian Kesehatan, kelelahan dan kurang cairan bisa berakibat fatal. Ingat urutannya: matikan mesin, buka jendela, minum rutin, cari tempat istirahat.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
