#!/bin/bash
# VO "Aki Mobil Tekor" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Mobilmu di parkiran mendadak tidak mau menyala, padahal kamu harus segera pulang. Mau langsung menjepit kabel jumper asal-asalan? Jangan dulu."
"Pertama, matikan lampu, AC, dan semua perangkat listrik di mobil. Siapkan kabel jumper, dan minta tolong mobil lain sebagai donor."
"Kedua, pastikan kedua mesin mati. Jepit kabel merah ke kutub plus aki donor, lalu ke kutub plus aki mobilmu."
"Ketiga, jepit kabel hitam ke kutub minus aki donor. Ujung hitam satunya dijepit ke logam bodi mobilmu yang tidak dicat, jauh dari aki."
"Nyalakan mesin donor, lalu mesin mobilmu. Setelah hidup, lepas kabel dengan urutan terbalik, mulai dari kabel hitam."
"Jangan biarkan kedua penjepit saling bersentuhan. Kalau mesin tetap tidak menyala, telepon bengkel atau layanan derek."
"Ujung hitam terakhir dijepit ke bodi, supaya percikan api tidak muncul di dekat aki. Ingat urutannya: matikan, merah, hitam, lalu nyalakan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
