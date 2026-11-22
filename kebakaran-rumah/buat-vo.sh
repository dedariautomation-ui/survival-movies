#!/bin/bash
# VO "Kebakaran di Rumah" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Malam-malam tercium bau gosong, ternyata stopkontak di kamar sudah berasap. Mau siram pakai air? Jangan dulu."
"Air itu menghantarkan listrik, kamu bisa kesetrum. Matikan dulu listriknya dari meteran."
"Kalau apinya masih kecil, tutup pakai kain basah atau semprot pakai APAR. Kalau api membesar, jangan dilawan, langsung keluar."
"Keluarnya sambil merunduk, karena asap panas berkumpul di atas. Tutup hidung dan mulut pakai kain basah."
"Sebelum buka pintu, raba dulu pakai punggung tangan. Kalau panas, cari jalan lain. Setelah lewat, tutup lagi pintunya biar api nggak cepat menyebar."
"Sudah di luar, telepon damkar di seratus tiga belas atau seratus dua belas. Jangan masuk lagi, biarpun mau ambil sertifikat."
"Sepanjang dua ribu dua puluh lima, Denpasar mencatat seratus sembilan puluh kebakaran. Ingat urutannya: matikan listrik, merunduk, keluar, lalu telepon damkar."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
