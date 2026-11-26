# Cara produksi video long form 16:9 (kompilasi dari episode pendek)

Folder: `longform/<slug>/` berisi `naskah.py` (naskah + susunan bab), `adegan.py` (pembuka/penutup), `riset.md`, `teks-upload.md`.
Alat: `longform/tools/` (tidak menyentuh `~/.local/render-tools/`).

1. **Riset** dulu, tulis ke `riset.md` (klaim + URL). Paragraf episode pendek yang klaimnya salah ditulis ulang di `naskah.py`.
2. **Naskah** di `naskah.py`: tiap bab = satu episode pendek (`src`, `js`), 7 `seg`. `asli(ep,k)` memakai paragraf lama apa adanya (koreografi tetap sinkron);
   teks baru otomatis diskalakan. `K(judul, (ucapan, butir), ...)` menambah kartu info + narasi pendalaman setelah paragraf.
   Markup: `*kata*` sorot emas di subtitle; `{tampil|ucap}` untuk angka/singkatan (tahun dan singkatan baru dieja dengan kata).
3. **Rakit**: `python3 naskah.py` → VO (cache `vo/`), `build/<id>.html`, `.json`, SFX. Kanvas 1920×1080, kamera lama ×0,8; atur per adegan lewat `ov` (`zk`, `dx`, `dy`, batas latar `x0`/`x1`).
4. **Cek visual**: `tools/cek.sh <abs>/build <dir_keluaran> <id> 3.6 4` lalu LIHAT lembar kontaknya. Cek lebar latar: buka `build/<id>.html?wide=<indeks adegan>`.
5. **Render** (latar belakang, ±3 frame/detik): `tools/render-bab.sh <abs>/build <id> ...` — kunci antrean `render.lock` diambil dan dilepas per bab.
6. **Gabung**: `python3 -c "import naskah,lf; lf.gabung(naskah.HERE, naskah.URUTAN, '<keluaran>.mp4')"` → MP4 + `.srt` + daftar waktu bab.
7. Verifikasi: jumlah frame, panjang trek audio = panjang video, level suara awal/tengah/akhir, lembar kontak MP4 akhir.
