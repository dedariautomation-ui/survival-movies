#!/bin/bash
# VO "Kabel Listrik Putus" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Setelah hujan angin, kamu melihat kabel listrik putus dan menjuntai ke jalan depan rumah. Disingkirkan pakai kayu supaya orang bisa lewat? Jangan."
"Anggap kabel itu masih bertegangan, walaupun tidak ada percikan api. Berhenti dan jangan mendekat."
"Menjauhlah sejauh mungkin, apalagi kalau jalannya basah atau ada genangan. Air bisa menghantarkan listrik dari kabel itu."
"Jangan menyentuh kabelnya, dan jangan menyentuh benda yang menempel padanya, seperti pagar, tiang, atau ranting pohon."
"Peringatkan orang di sekitar supaya tidak lewat, terutama anak-anak dan pengendara motor."
"Laporkan ke PLN lewat nomor satu dua tiga atau aplikasi PLN Mobile. Sebutkan lokasinya dengan jelas, lalu tunggu petugas datang."
"Kabel yang tergeletak diam bisa saja masih dialiri listrik. Ingat urutannya: berhenti, menjauh, peringatkan orang, lalu lapor PLN.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
