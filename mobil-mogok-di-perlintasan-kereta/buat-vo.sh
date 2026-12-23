#!/bin/bash
# VO "Mobil Mogok di Perlintasan Kereta" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Mobilmu mogok tepat di atas rel kereta, dan mesinnya tidak mau menyala. Mau terus mencoba starter sampai hidup? Jangan dulu."
"Pertama, kalau palang mulai turun atau sirene berbunyi, segera keluar dari mobil. Ajak semua penumpang ikut keluar."
"Kedua, menjauh dari rel sejauh mungkin. Jangan berdiri di dekat mobil, karena serpihan bisa terlempar kalau tertabrak."
"Ketiga, beri tahu petugas palang pintu, atau hubungi call center KAI di 121, supaya kereta bisa diperingatkan."
"Jangan kembali ke mobil untuk mengambil barang. Kereta tidak bisa berhenti mendadak."
"Kalau benar-benar belum ada tanda kereta datang, dorong mobil keluar dari rel bersama-sama, lalu tepikan di tempat aman."
"Di perlintasan sebidang, kendaraan wajib berhenti dan mendahulukan kereta. Ingat urutannya: keluar, menjauh, lapor, lalu jangan kembali.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
