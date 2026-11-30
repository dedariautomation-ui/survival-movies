#!/bin/bash
# VO "Kartu ATM Tertelan" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu mau tarik tunai, tiba-tiba kartu ATM-mu tertelan mesin. Lalu ada orang asing yang ramah menawarkan bantuan dan menanyakan PIN-mu. Terima bantuannya? Jangan dulu."
"Tolak dengan sopan, dan jangan sebutkan PIN kepada siapa pun. Petugas bank yang asli pun tidak akan memintanya."
"Jangan menelepon nomor yang tertempel di mesin ATM, karena bisa saja itu stiker palsu. Pakai nomor call center resmi dari aplikasi atau situs bank."
"Segera blokir kartumu lewat mobile banking atau call center resmi, supaya tidak bisa dipakai orang lain."
"Catat lokasi mesin ATM dan jam kejadiannya, lalu cek mutasi rekeningmu. Kalau ada transaksi yang mencurigakan, laporkan saat itu juga."
"Setelah itu, datang ke kantor cabang bank untuk mengurus kartu pengganti. Bawa KTP, dan tanyakan dulu syarat lainnya ke bank."
"Kartu tertelan bisa terjadi karena gangguan mesin, tapi bisa juga modus kejahatan untuk menguras rekening. Ingat urutannya: tolak bantuan, nomor resmi, blokir kartu, ke kantor cabang.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
