#!/bin/bash
# VO "Kehabisan Bensin di Jalan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi menyetir, mobilmu tersendat lalu mati. Ternyata bensinnya habis. Berhenti saja di tengah jalan? Jangan."
"Selagi mobil masih melaju, nyalakan lampu sein dan arahkan pelan-pelan ke pinggir jalan."
"Nyalakan lampu hazard, lalu pasang segitiga pengaman di belakang mobil."
"Kalau di jalan tol, keluar lewat pintu kiri, lalu tunggu di balik pagar pembatas."
"Cek peta di ponsel untuk mencari pom bensin terdekat. Kalau jauh, minta tolong keluarga atau teman."
"Kamu juga bisa menelepon Pertamina di satu tiga lima. Kirim lokasimu, lalu tanyakan apakah ada layanan antar bensin di daerahmu."
"Supaya tidak terulang, isi bensin sebelum jarumnya menyentuh garis merah. Ingat urutannya: menepi, nyalakan hazard, pasang segitiga, lalu cari bantuan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
