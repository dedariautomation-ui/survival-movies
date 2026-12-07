#!/bin/bash
# VO "Menolong Serangan Asma" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Temanmu tiba-tiba sesak, napasnya berbunyi ngik-ngik, dan dia sulit bicara. Menyuruhnya berbaring supaya tenang? Jangan dulu."
"Berbaring justru membuat napasnya makin berat. Bantu dia duduk tegak, sedikit condong ke depan, lalu longgarkan pakaian yang ketat."
"Tenangkan dia, karena panik membuat sesaknya bertambah. Ajak dia bernapas pelan, dan jauhkan dari asap atau debu."
"Tanyakan di mana inhaler pelega miliknya, lalu bantu dia memakainya sesuai petunjuk dokter. Kalau ada spacer, pasang supaya obatnya lebih mudah terhirup."
"Tetap temani dia dan perhatikan napasnya. Kalau sesaknya belum berkurang, bantu dia memakai inhalernya lagi sesuai petunjuk."
"Telepon satu satu sembilan atau bawa ke IGD kalau sesaknya tidak membaik, dia tidak sanggup bicara, bibirnya kebiruan, atau inhalernya tidak ada."
"Serangan asma bisa memburuk dengan cepat, jadi jangan menunggu. Ingat urutannya: duduk tegak, tenangkan, inhaler pelega, cari bantuan.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
