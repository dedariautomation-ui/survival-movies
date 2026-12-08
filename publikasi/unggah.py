#!/usr/bin/env python3
"""Publikasi video harian "Mode Bertahan" ke TikTok, YouTube Shorts, Instagram Reels, dan Facebook Reels lewat API Blotato.

Alur: siapkan (kirim ke Telegram untuk dicek) -> Eka menyetujui -> setujui (unggah + jadwalkan) -> status (cek hasil).

  python3 unggah.py akun                         # daftar akun Blotato + Page Facebook (untuk mengisi config)
  python3 unggah.py cek [FOLDER]                 # hanya membaca: video & teks terbaca? produksi sudah selesai?
  python3 unggah.py siapkan [FOLDER] [--paksa]   # ringkasan + jalur MP4 untuk Telegram; "[SILENT]" kalau tidak ada yang baru
  python3 unggah.py tertunda                     # folder yang masih menunggu persetujuan
  python3 unggah.py setujui [FOLDER] [--hanya 1,2,4] [--uji] [--ulang]
                                                 # --ulang: kirim lagi posting "tidak pasti" (SETELAH dicek di dasbor Blotato belum ada)
  python3 unggah.py status [FOLDER]

FOLDER = folder hasil harian (mis. ~/tiktok-survivals/2026-12-07); kalau tidak diisi, dipakai folder terbaru.
Kunci API dibaca dari variabel lingkungan BLOTATO_API_KEY (jangan ditulis di file repo).
Konfigurasi: $MB_PUBLIKASI_CONFIG, atau ~/.config/mode-bertahan/publikasi.json, atau publikasi/config.json.
Hanya pustaka standar Python 3.9+.
"""
import json, os, re, sys, time, glob, shutil, subprocess, urllib.request, urllib.error
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

API = os.environ.get('BLOTATO_API_BASE', 'https://backend.blotato.com/v2')  # override hanya untuk uji
HERE = os.path.dirname(os.path.abspath(__file__))
PLATFORM = ['tiktok', 'youtube', 'instagram', 'facebook']
BATAS_TELEGRAM = 45 * 1024 * 1024  # video bot Telegram maks 50 MB; di atas ini dibuat pratinjau kecil


# ----------------------------------------------------------------- konfigurasi
def muat_config():
    calon = [os.environ.get('MB_PUBLIKASI_CONFIG'),
             os.path.expanduser('~/.config/mode-bertahan/publikasi.json'),
             os.path.join(HERE, 'config.json')]
    for p in calon:
        if p and os.path.exists(p):
            c = json.load(open(p))
            c['_path'] = p
            break
    else:
        c = json.load(open(os.path.join(HERE, 'config.contoh.json')))
        c['_path'] = None
    c.setdefault('folder_hasil', '~/tiktok-survivals')
    c.setdefault('zona_waktu', 'Asia/Makassar')
    c.setdefault('jam_posting', ['08:00', '12:30', '17:00', '20:00', '22:00'])
    c.setdefault('jeda_tambahan_menit', 90)
    c.setdefault('jumlah_harian', 5)
    c.setdefault('tunggu_menit_stabil', 60)
    c.setdefault('platform_aktif', PLATFORM)
    return c


def kunci():
    k = os.environ.get('BLOTATO_API_KEY', '').strip()
    if not k:
        sys.exit('BERHENTI: BLOTATO_API_KEY belum diisi. Simpan di ~/.hermes/.env atau export di shell, jangan di repo.')
    return k


# ----------------------------------------------------------------- HTTP
class GagalTidakPasti(Exception):
    """Permintaan mungkin sudah diterima server (timeout/5xx) - jangan diulang otomatis."""


def panggil(metode, jalur, body=None, ulang_429=3):
    url = jalur if jalur.startswith('http') else API + jalur
    data = json.dumps(body).encode() if body is not None else None
    for i in range(ulang_429 + 1):
        req = urllib.request.Request(url, data=data, method=metode, headers={
            'blotato-api-key': kunci(), 'Content-Type': 'application/json', 'Accept': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                t = r.read().decode() or '{}'
                return json.loads(t)
        except urllib.error.HTTPError as e:
            pesan = e.read().decode(errors='replace')[:500]
            if e.code == 429 and i < ulang_429:
                time.sleep(20 * (i + 1)); continue
            if e.code >= 500:
                raise GagalTidakPasti(f'HTTP {e.code}: {pesan}')
            raise RuntimeError(f'HTTP {e.code}: {pesan}')
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            raise GagalTidakPasti(f'koneksi: {e}')


def unggah_media(path):
    r = panggil('POST', '/media/uploads', {'filename': os.path.basename(path)})
    with open(path, 'rb') as f:
        isi = f.read()
    req = urllib.request.Request(r['presignedUrl'], data=isi, method='PUT', headers={'Content-Type': 'video/mp4'})
    for i in range(3):
        try:
            with urllib.request.urlopen(req, timeout=600) as resp:
                if resp.status in (200, 201, 204):
                    return r['publicUrl']
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if i == 2:
                raise RuntimeError(f'gagal PUT video: {e}')
            time.sleep(10)
    raise RuntimeError('gagal PUT video')


# ----------------------------------------------------------------- folder & teks
def folder_terbaru(c):
    base = os.path.expanduser(c['folder_hasil'])
    d = sorted(x for x in glob.glob(os.path.join(base, '20??-??-??')) if os.path.isdir(x))
    if not d:
        sys.exit(f'BERHENTI: tidak ada folder tanggal di {base}')
    return d[-1]


def pilih_folder(c, arg):
    if not arg:
        return folder_terbaru(c)
    p = os.path.expanduser(arg)
    if not os.path.isdir(p):
        p2 = os.path.join(os.path.expanduser(c['folder_hasil']), arg)
        if os.path.isdir(p2):
            return p2
        sys.exit(f'BERHENTI: folder {arg} tidak ada')
    return os.path.abspath(p)


def cari_video(folder):
    out = []
    for f in sorted(glob.glob(os.path.join(folder, '*.mp4')), key=os.path.getmtime):
        n = os.path.basename(f)
        m = re.match(r'^(.+?)-[\d.,]+(?:dtk|s)?_caption_viral\.mp4$', n) or re.match(r'^(.+?)-\d.*\.mp4$', n)
        out.append({'slug': m.group(1) if m else n[:-4], 'file': f})
    return out


def _bersih(s):
    return re.sub(r'\n{3,}', '\n\n', s.strip())


def baca_teks(folder, slug):
    """Utama: <slug>.posting.json. Cadangan: tebak bagian di <slug>.txt (judul bagian memuat TikTok / Shorts|YouTube / Komentar)."""
    pj = os.path.join(folder, slug + '.posting.json')
    if os.path.exists(pj):
        t = json.load(open(pj))
    else:
        pt = os.path.join(folder, slug + '.txt')
        if not os.path.exists(pt):
            raise ValueError(f'tidak ada {slug}.posting.json maupun {slug}.txt')
        bag, cur = {}, None
        for baris in open(pt, encoding='utf-8').read().splitlines():
            b = baris.strip()
            kepala = b.startswith('#') or b.startswith('==') or b.endswith(':') or (b.isupper() and len(b) < 40) or re.match(r'^\*\*.+\*\*:?$', b)
            low = b.lower()
            if kepala and len(b) <= 60:
                if 'tiktok' in low: cur = 'tiktok'; continue
                if 'short' in low or 'youtube' in low: cur = 'youtube'; continue
                if 'koment' in low or 'sematkan' in low or 'pinned' in low: cur = 'komentar'; continue
                if 'reels' in low or 'instagram' in low: cur = 'instagram'; continue
            if cur:
                bag.setdefault(cur, []).append(baris)
        t = {k: _bersih('\n'.join(v)) for k, v in bag.items()}
        yt = t.pop('youtube', '')
        m = re.search(r'^\s*\**judul\**\s*[:：]\s*(.+)$', yt, re.I | re.M)
        if m:
            t['youtube_judul'] = m.group(1).strip()
            yt = (yt[:m.start()] + yt[m.end():])
        else:
            baris = [x for x in yt.splitlines() if x.strip()]
            t['youtube_judul'] = baris[0].strip() if baris else ''
            yt = '\n'.join(baris[1:])
        t['youtube_deskripsi'] = _bersih(re.sub(r'^\s*\**deskripsi\**\s*[:：]\s*', '', yt, flags=re.I | re.M))
    t = {k: (v.strip() if isinstance(v, str) else v) for k, v in t.items()}
    if not t.get('tiktok'):
        raise ValueError(f'caption TikTok untuk {slug} kosong/tidak terbaca')
    judul = re.sub(r'^[-*•\s]+', '', t.get('youtube_judul') or '').strip() or t['tiktok'].splitlines()[0]
    if '#shorts' not in judul.lower() and '#shorts' not in (t.get('youtube_deskripsi') or '').lower():
        judul = (judul[:91].rstrip() + ' #shorts') if len(judul) > 91 else judul + ' #shorts'
    t['youtube_judul'] = judul[:100]
    t.setdefault('youtube_deskripsi', t['tiktok'])
    t['youtube_deskripsi'] = t['youtube_deskripsi'] or t['tiktok']
    t.setdefault('instagram', t['tiktok'])
    t.setdefault('facebook', t['tiktok'])
    for k in ('tiktok', 'instagram', 'facebook'):
        t[k] = t[k][:2200]
    t['youtube_deskripsi'] = t['youtube_deskripsi'][:5000]
    return t


def path_status(folder):
    return os.path.join(folder, 'publikasi-status.json')


def muat_status(folder):
    p = path_status(folder)
    return json.load(open(p)) if os.path.exists(p) else {'folder': folder, 'video': {}}


def simpan_status(folder, st):
    p = path_status(folder)
    tmp = p + '.tmp'
    json.dump(st, open(tmp, 'w'), ensure_ascii=False, indent=2)
    os.replace(tmp, p)


def pratinjau(path):
    """Video untuk Telegram; kalau > batas bot, buat salinan 540x960 dengan ffmpeg (kalau ada)."""
    if os.path.getsize(path) <= BATAS_TELEGRAM:
        return path
    ff = shutil.which('ffmpeg') or os.path.expanduser('~/.local/render-tools/node_modules/ffmpeg-static/ffmpeg')
    if not os.path.exists(ff):
        return None
    out_dir = os.path.join(os.path.dirname(path), 'pratinjau')
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, os.path.basename(path))
    if not os.path.exists(out):
        subprocess.run([ff, '-y', '-loglevel', 'error', '-i', path, '-vf', 'scale=540:-2', '-c:v', 'libx264',
                        '-crf', '30', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '96k', out], check=False)
    return out if os.path.exists(out) and os.path.getsize(out) <= BATAS_TELEGRAM else None


# ----------------------------------------------------------------- jadwal
def hitung_jadwal(c, jumlah, sudah_terpakai=()):
    tz = ZoneInfo(c['zona_waktu'])
    now = datetime.now(tz)
    batas = now + timedelta(minutes=15)
    slot = []
    for j in c['jam_posting']:
        h, m = map(int, j.split(':'))
        t = now.replace(hour=h, minute=m, second=0, microsecond=0)
        if t >= batas and t.isoformat() not in sudah_terpakai:
            slot.append(t)
    while len(slot) < jumlah:  # slot hari ini habis: susul dengan jeda tetap
        dasar = max(slot + [batas - timedelta(minutes=c['jeda_tambahan_menit'])] +
                    [datetime.fromisoformat(x) for x in sudah_terpakai])
        slot.append(dasar + timedelta(minutes=c['jeda_tambahan_menit']))
    return slot[:jumlah]


# ----------------------------------------------------------------- payload per platform
def target(c, plat):
    a = c['akun'][plat]
    if plat == 'tiktok':
        return {'targetType': 'tiktok', 'privacyLevel': a.get('privacyLevel', 'PUBLIC_TO_EVERYONE'),
                'disabledComments': False, 'disabledDuet': False, 'disabledStitch': False,
                'isBrandedContent': False, 'isYourBrand': False, 'isAiGenerated': bool(a.get('isAiGenerated', True))}
    if plat == 'youtube':
        return {'targetType': 'youtube', 'title': '', 'privacyStatus': a.get('privacyStatus', 'public'),
                'shouldNotifySubscribers': bool(a.get('shouldNotifySubscribers', True)),
                'isMadeForKids': bool(a.get('isMadeForKids', False)),
                'containsSyntheticMedia': bool(a.get('containsSyntheticMedia', False))}
    if plat == 'instagram':
        return {'targetType': 'instagram', 'mediaType': 'reel', 'shareToFeed': True,
                'isAiGenerated': bool(a.get('isAiGenerated', True))}
    if plat == 'facebook':
        return {'targetType': 'facebook', 'pageId': str(a['pageId']), 'mediaType': 'reel',
                'isAiGenerated': bool(a.get('isAiGenerated', True))}


def payload(c, plat, teks, media_url, waktu):
    tg = target(c, plat)
    if plat == 'youtube':
        tg['title'] = teks['youtube_judul']
        isi = teks['youtube_deskripsi']
    else:
        isi = teks[plat]
    if plat in ('instagram', 'facebook') and teks.get('komentar') and c['akun'][plat].get('komentar_pertama', True):
        tg['firstComment'] = teks['komentar'][:2200]
    return {'post': {'accountId': str(c['akun'][plat]['accountId']),
                     'content': {'text': isi, 'mediaUrls': [media_url], 'platform': plat},
                     'target': tg},
            'scheduledTime': waktu}


# ----------------------------------------------------------------- perintah
def cmd_akun(c, args):
    akun = panggil('GET', '/users/me/accounts').get('items', [])
    if not akun:
        print('Belum ada akun sosial media yang terhubung di Blotato.'); return
    saran = {}
    for a in akun:
        print(f"{a['platform']:<10} id={a['id']:<10} {a.get('fullname','')} (@{a.get('username','')})")
        if a['platform'] in PLATFORM and a['platform'] not in saran:
            saran[a['platform']] = {'accountId': a['id']}
        if a['platform'] == 'facebook':
            for s in panggil('GET', f"/users/me/accounts/{a['id']}/subaccounts").get('items', []):
                print(f"           Page: pageId={s['id']} {s.get('name','')}")
                saran['facebook'].setdefault('pageId', s['id'])
    print('\nPotongan untuk bagian "akun" di config:')
    print(json.dumps(saran, indent=2))


def folder_siap(c, folder, vids):
    """Produksi dianggap selesai kalau jumlah video sudah penuh, atau folder tidak berubah selama tunggu_menit_stabil.
    Selalu tunggu 3 menit setelah file terakhir berubah (MP4 bisa masih disalin)."""
    terakhir = max(os.path.getmtime(p) for p in glob.glob(os.path.join(folder, '*')))
    diam = (time.time() - terakhir) / 60
    if diam < 3:
        return False, f'file masih berubah {diam:.0f} menit lalu'
    if len(vids) >= c['jumlah_harian']:
        return True, ''
    if diam >= c['tunggu_menit_stabil']:
        return True, f'hanya {len(vids)} dari {c["jumlah_harian"]} video (produksi tidak lengkap)'
    return False, f'baru {len(vids)} dari {c["jumlah_harian"]} video, menunggu produksi selesai'


def cmd_cek(c, args):
    """Hanya membaca: tidak mengubah status, tidak memanggil API."""
    folder = pilih_folder(c, args.get('folder'))
    vids = cari_video(folder)
    siap, ket = folder_siap(c, folder, vids) if vids else (False, 'tidak ada MP4')
    print(f'{folder}: {len(vids)} video, siap={siap} {ket}')
    for i, v in enumerate(vids, 1):
        try:
            t = baca_teks(folder, v['slug'])
            print(f"{i}. {v['slug']} OK ({os.path.getsize(v['file'])/1048576:.1f} MB)\n   TikTok: {t['tiktok'][:90]!r}\n   YouTube: {t['youtube_judul']!r}")
        except Exception as e:
            print(f"{i}. {v['slug']} TEKS BERMASALAH: {e}")
    st = muat_status(folder)
    if st.get('dikirim_ke_telegram'):
        print('sudah dikirim ke Telegram:', st['dikirim_ke_telegram'])


def cmd_siapkan(c, args):
    folder = pilih_folder(c, args.get('folder'))
    st = muat_status(folder)
    vids = cari_video(folder)
    if not vids:
        print('[SILENT]'); print(f'(tidak ada MP4 di {folder})', file=sys.stderr); return
    if st.get('dikirim_ke_telegram') and not args.get('paksa'):
        print('[SILENT]'); print('(folder ini sudah pernah dikirim; pakai --paksa untuk kirim ulang)', file=sys.stderr); return
    siap, ket = folder_siap(c, folder, vids)
    if not siap and not args.get('paksa'):
        print('[SILENT]'); print(f'({ket})', file=sys.stderr); return
    tanggal = os.path.basename(folder)
    baris = [f'🎬 Mode Bertahan {tanggal}: {len(vids)} video siap diunggah ke {", ".join(c["platform_aktif"])}.', '']
    if ket:
        baris.insert(1, f'⚠️ {ket}')
    media = []
    for i, v in enumerate(vids, 1):
        ent = st['video'].setdefault(v['slug'], {'status': 'menunggu'})
        ent['nomor'], ent['file'] = i, v['file']
        try:
            t = baca_teks(folder, v['slug'])
            ent['teks_ok'] = True
            hook = t['tiktok'].splitlines()[0][:120]
            baris.append(f"{i}. {v['slug']}  ({os.path.getsize(v['file'])/1048576:.0f} MB)")
            baris.append(f"   TikTok/IG/FB: {hook}")
            baris.append(f"   YouTube: {t['youtube_judul']}")
        except Exception as e:
            ent['teks_ok'] = False
            baris.append(f"{i}. {v['slug']}  ⚠️ teks posting bermasalah: {e} (tidak bisa diunggah sampai diperbaiki)")
        p = pratinjau(v['file'])
        if p: media.append(p)
        else: baris.append(f"   (video terlalu besar untuk Telegram; cek manual: {v['file']})")
    jadwal = hitung_jadwal(c, len(vids))
    baris += ['', 'Jadwal kalau disetujui sekarang: ' + ', '.join(t.strftime('%H:%M') for t in jadwal) + f" ({c['zona_waktu']})",
              '', 'Balas: /mode-bertahan-publikasi OK semua', 'atau: /mode-bertahan-publikasi OK 1,2,4 (sisanya ditahan)', 'atau: /mode-bertahan-publikasi tahan semua']
    st['dikirim_ke_telegram'] = datetime.now().isoformat(timespec='seconds')
    simpan_status(folder, st)
    print('\n'.join(baris))
    print()
    for p in media:
        print('MEDIA:' + p)


def cmd_tertunda(c, args):
    base = os.path.expanduser(c['folder_hasil'])
    ada = False
    for f in sorted(glob.glob(os.path.join(base, '20??-??-??', 'publikasi-status.json'))):
        st = json.load(open(f))
        tunggu = [f"{v.get('nomor')}. {s}" for s, v in st['video'].items() if v['status'] in ('menunggu', 'ditahan')]
        if tunggu:
            ada = True
            print(os.path.dirname(f) + ': ' + '; '.join(tunggu))
    if not ada:
        print('Tidak ada video yang menunggu persetujuan.')


def cmd_setujui(c, args):
    folder = pilih_folder(c, args.get('folder'))
    st = muat_status(folder)
    if not st['video']:
        sys.exit('BERHENTI: jalankan "siapkan" dulu untuk folder ini.')
    hanya = args.get('hanya')
    pilih = set(int(x) for x in hanya.split(',')) if hanya else None
    uji = args.get('uji')
    belum_dikonfig = [p for p in c['platform_aktif'] if not str(c.get('akun', {}).get(p, {}).get('accountId', '')).strip('<> ')
                      or (p == 'facebook' and not str(c['akun'][p].get('pageId', '')).strip('<> '))]
    if belum_dikonfig and not uji:
        sys.exit(f"BERHENTI: akun {', '.join(belum_dikonfig)} belum diisi di config ({c['_path'] or 'belum ada file config'}). Jalankan 'akun'.")
    daftar = sorted(st['video'].items(), key=lambda kv: kv[1].get('nomor', 99))
    target_v = [(s, v) for s, v in daftar if v['status'] in ('menunggu', 'ditahan', 'sebagian')
                and (pilih is None or v.get('nomor') in pilih)]
    if pilih is not None:  # yang tidak dipilih ditahan
        for s, v in daftar:
            if v['status'] == 'menunggu' and v.get('nomor') not in pilih:
                v['status'] = 'ditahan'
    terpakai = [p['scheduledTime'] for v in st['video'].values() for p in v.get('posting', {}).values() if p.get('scheduledTime')]
    jadwal = hitung_jadwal(c, len(target_v), sudah_terpakai=set(terpakai))
    laporan = []
    for (slug, v), waktu in zip(target_v, jadwal):
        try:
            teks = baca_teks(folder, slug)
        except Exception as e:
            laporan.append(f"{v.get('nomor')}. {slug}: ❌ teks posting bermasalah ({e})"); continue
        v.setdefault('posting', {})
        w = v.get('waktu') or waktu.isoformat(timespec='seconds')
        if uji:
            for plat in c['platform_aktif']:
                print(json.dumps({plat: payload(c, plat, teks, '<URL-MEDIA>', w)}, ensure_ascii=False, indent=1))
            laporan.append(f"{v.get('nomor')}. {slug}: (uji) dijadwalkan {w}"); continue
        try:
            if not v.get('media_url'):
                v['media_url'] = unggah_media(v['file']); simpan_status(folder, st)
        except Exception as e:
            laporan.append(f"{v.get('nomor')}. {slug}: ❌ unggah video gagal ({e})"); continue
        v['waktu'] = w
        hasil = []
        for plat in c['platform_aktif']:
            p = v['posting'].get(plat, {})
            if p.get('tidak_pasti') and args.get('ulang'):
                p = {}
            if p.get('id') or p.get('tidak_pasti'):
                hasil.append(f"{plat}: {'sudah dikirim' if p.get('id') else '⚠️ tidak pasti, cek manual'}"); continue
            try:
                r = panggil('POST', '/posts', payload(c, plat, teks, v['media_url'], w), ulang_429=3)
                v['posting'][plat] = {'id': r['postSubmissionId'], 'scheduledTime': r.get('scheduledTime', w), 'status': 'scheduled'}
                hasil.append(f'{plat}: ✅')
            except GagalTidakPasti as e:
                v['posting'][plat] = {'tidak_pasti': str(e)}
                hasil.append(f'{plat}: ⚠️ tidak pasti ({e})')
            except Exception as e:
                v['posting'][plat] = {'error': str(e)}
                hasil.append(f'{plat}: ❌ {e}')
            simpan_status(folder, st)
            time.sleep(2.5)  # batas 30 posting/menit
        ok = all(v['posting'].get(p, {}).get('id') for p in c['platform_aktif'])
        v['status'] = 'dijadwalkan' if ok else 'sebagian'
        jam = datetime.fromisoformat(w).strftime('%H:%M')
        laporan.append(f"{v.get('nomor')}. {slug} @ {jam}: " + ', '.join(hasil))
        simpan_status(folder, st)
    if not uji:
        simpan_status(folder, st)
    tahan = [f"{v.get('nomor')}. {s}" for s, v in daftar if v['status'] == 'ditahan']
    print('\n'.join(laporan) or 'Tidak ada video yang perlu diunggah.')
    if tahan:
        print('Ditahan: ' + '; '.join(tahan))
    print('Catatan: komentar sematan TikTok/YouTube tidak bisa lewat API, sematkan manual.')


def cmd_status(c, args):
    folder = pilih_folder(c, args.get('folder'))
    st = muat_status(folder)
    for slug, v in sorted(st['video'].items(), key=lambda kv: kv[1].get('nomor', 99)):
        baris = []
        for plat, p in v.get('posting', {}).items():
            if p.get('id') and p.get('status') not in ('published', 'failed'):
                try:
                    r = panggil('GET', f"/posts/{p['id']}")
                    p['status'] = r.get('status', p.get('status'))
                    if r.get('publicUrl'): p['url'] = r['publicUrl']
                    if r.get('errorMessage'): p['error'] = r['errorMessage']
                except Exception as e:
                    p['cek_gagal'] = str(e)
                time.sleep(1.1)
            tanda = {'published': '✅', 'failed': '❌', 'scheduled': '🕒', 'in-progress': '⏳'}.get(p.get('status'), '⚠️')
            baris.append(f"{plat} {tanda} {p.get('url') or p.get('error') or p.get('tidak_pasti') or p.get('status', '')}")
        print(f"{v.get('nomor')}. {slug} [{v['status']}]" + ('\n   ' + '\n   '.join(baris) if baris else ''))
    simpan_status(folder, st)


def parse(argv):
    if not argv or argv[0] in ('-h', '--help'):
        print(__doc__); sys.exit(0)
    a = {'cmd': argv[0]}
    i = 1
    while i < len(argv):
        x = argv[i]
        if x == '--hanya': a['hanya'] = argv[i + 1]; i += 2; continue
        if x in ('--uji', '--paksa', '--ulang'): a[x[2:]] = True; i += 1; continue
        a['folder'] = x; i += 1
    return a


if __name__ == '__main__':
    args = parse(sys.argv[1:])
    c = muat_config()
    f = {'akun': cmd_akun, 'cek': cmd_cek, 'siapkan': cmd_siapkan, 'tertunda': cmd_tertunda,
         'setujui': cmd_setujui, 'status': cmd_status}.get(args['cmd'])
    if not f:
        sys.exit(f"perintah tidak dikenal: {args['cmd']} (pakai --help)")
    f(c, args)
