#!/bin/bash
# VO "Kenali Tanda Stroke" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Ibumu sedang mengobrol, lalu tiba-tiba bicaranya pelo dan sebelah wajahnya turun. Disuruh tidur dulu supaya pulih sendiri? Jangan dulu."
"Itu bisa jadi stroke. Kenali tandanya dengan slogan dari Kementerian Kesehatan: segera ke er-es."
"Se, senyumnya tidak simetris. Ge, gerak separuh tubuhnya melemah tiba-tiba. Ra, bicaranya pelo atau mendadak sulit bicara."
"Ke, kebas atau kesemutan di separuh tubuh. Er, rabun atau pandangan kabur mendadak. Es, sakit kepala hebat yang muncul tiba-tiba."
"Kalau ada satu saja tanda itu, catat jam berapa gejalanya mulai, lalu segera bawa dia ke IGD rumah sakit, atau telepon satu satu sembilan."
"Sambil menunggu, baringkan dia di tempat yang aman dan longgarkan pakaiannya. Jangan beri makan, minum, atau obat apa pun, dan jangan menusuk jarinya dengan jarum."
"Kementerian Kesehatan menyebut periode emas penanganan stroke sekitar empat setengah jam sejak gejala pertama. Ingat urutannya: kenali tanda, catat waktu, segera ke rumah sakit, jangan beri makan minum.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
