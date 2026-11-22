#!/bin/bash
# VO "Tas Siaga 72 Jam" — suara gadis-ceria (id-ID-GadisNeural, sedikit lebih cepat & tinggi)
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
"Kalau malam ini air naik dan kamu harus keluar rumah dalam lima menit, apa yang kamu bawa?"
"Pertama, siapin satu tas yang tahan air. Isi dulu dokumen penting: KK, akta, ijazah, sertifikat. Bungkus plastik biar nggak basah."
"Terus air minum sama makanan ringan yang awet, cukup buat tiga hari."
"Obat pribadi, kotak P3K, masker, sama alat mandi seadanya."
"Senter plus baterai cadangan, radio, dan peluit. Peluitnya kecil, tapi bisa bikin kamu cepat ditemuin tim SAR."
"Baju ganti buat tiga hari, sama uang tunai pecahan kecil. Waktu darurat, susah nyari kembalian."
"BNPB udah ngingetin soal musim hujan tahun ini. Tas siaga kamu udah siap, atau masih kosong di lemari?"
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
