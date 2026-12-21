#!/bin/bash
# VO "Tersesat di Kota, HP Mati" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Jalan-jalan di kota asing, tiba-tiba ponselmu mati, dan kamu lupa arah pulang. Mau terus jalan sambil menebak arah? Jangan dulu."
"Berhenti di tempat yang ramai dan terang, seperti minimarket. Tarik napas, lalu ingat patokan terakhir yang kamu lewati."
"Cari papan nama jalan dan bangunan yang mudah dikenali, seperti masjid, pasar, atau halte. Patokan ini memudahkan orang memberi petunjuk."
"Tanyakan arah ke petugas, satpam, atau penjaga toko. Sebutkan nama penginapan atau alamat yang kamu ingat."
"Kalau bisa, minta izin numpang mengisi daya di toko atau kafe, cukup untuk menelepon keluarga atau membuka peta."
"Pakai uang tunai untuk naik taksi atau ojek resmi ke alamat penginapan. Tolak ajakan orang asing yang memaksa."
"Sebelum bepergian, unduh peta offline, bawa power bank, dan simpan kartu nama penginapan. Ingat urutannya: berhenti, cari patokan, bertanya, lalu pulang dengan aman.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
