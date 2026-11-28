#!/bin/bash
# VO "Rem Blong" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Lagi menyetir di turunan panjang, pedal rem diinjak tapi mobil tetap melaju. Langsung panik dan matikan mesin? Jangan dulu."
"Tetap tenang dan pegang setir dengan mantap. Angkat kaki dari pedal gas, lalu nyalakan lampu hazard kalau sempat."
"Coba injak pedal rem berulang-ulang, karena kadang rem hanya blong sementara."
"Turunkan gigi secara bertahap, dari tinggi ke rendah, supaya mesin ikut menahan laju mobil. Mobil matik juga, jangan langsung ke gigi satu atau L."
"Lalu tarik rem tangan pelan-pelan. Jangan ditarik sekaligus, karena ban bisa selip. Mesin jangan dimatikan, nanti setir jadi berat."
"Arahkan mobil ke bahu jalan, atau masuk ke jalur penyelamat kalau ada. Jangan paksakan manuver yang bisa menabrak kendaraan lain."
"Jalur penyelamat memang dibuat untuk menghentikan kendaraan yang remnya gagal. Ingat urutannya: lepas gas, turunkan gigi, rem tangan pelan-pelan, lalu menepi."
)
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
