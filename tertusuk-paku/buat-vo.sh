#!/bin/bash
# VO "Tertusuk Paku" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi beres-beres gudang, kaki kamu menginjak papan berpaku. Pakunya menancap di telapak kaki. Cukup ditetesi obat merah lalu lanjut kerja? Jangan dulu."
"Kalau pakunya kecil dan dangkal, cabut pelan-pelan. Kalau menancap dalam, jangan dicabut sendiri, langsung ke IGD."
"Tekan lukanya dengan kain bersih sampai darahnya berhenti."
"Lalu cuci luka dengan air mengalir dan sabun selama beberapa menit, supaya kotorannya ikut keluar."
"Keringkan, lalu tutup dengan perban atau plester yang bersih. Ganti setiap hari."
"Hari itu juga, periksa ke puskesmas atau dokter. Tanyakan apakah kamu perlu suntik tetanus."
"Kuman tetanus hidup di tanah dan debu, jadi paku yang tidak berkarat pun tetap berisiko. Ingat urutannya: tekan, cuci, tutup, lalu periksa ke dokter.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
