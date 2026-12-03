#!/bin/bash
# VO "Terjerat Pinjol Ilegal" — Thalita ceria (rate +6%, pitch +8Hz)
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
"Kamu telanjur meminjam di aplikasi pinjaman online, ternyata ilegal. Bunganya membengkak dan penagihnya mulai meneror. Pinjam di aplikasi lain untuk menutupnya? Jangan dulu."
"Jangan gali lubang tutup lubang. Pinjaman baru hanya membuat utangmu makin menumpuk."
"Cek dulu legalitasnya lewat kontak OJK di satu lima tujuh. Pinjaman online yang legal berizin dan diawasi OJK."
"Simpan semua bukti: tangkapan layar aplikasi, bukti transfer, dan pesan ancaman dari penagih."
"Laporkan ke Satgas PASTI lewat kontak OJK supaya aplikasinya bisa diblokir. Kalau kamu diancam atau datamu disebar, lapor juga ke polisi."
"Beri tahu keluarga dan teman bahwa datamu disalahgunakan, supaya mereka mengabaikan pesan dari penagih. Lalu blokir nomor yang meneror."
"Sebelum meminjam di mana pun, cek dulu izinnya di OJK. Ingat urutannya: berhenti pinjam baru, simpan bukti, lapor OJK dan polisi, kabari orang terdekat.")
for i in "${!L[@]}"; do n=$(printf "%02d" $((i+1)))
  echo "membuat vo-$n.mp3 ..."
  $TTS --voice "$VOICE" --rate="$RATE" --pitch="$PITCH" --text "${L[$i]}" --write-media "vo-$n.mp3" || { echo "GAGAL di paragraf $n"; exit 1; }
done
echo "SELESAI — 7 file vo-01..07.mp3 ada di $(pwd)"
