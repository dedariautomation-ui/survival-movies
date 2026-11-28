#!/usr/bin/env python3
"""Perkakas long form landscape seri Mode Bertahan.
- tts(): VO edge-tts Thalita + waktu per kata (cache di vo/)
- rakit_bab(): menyusun ulang satu episode pendek (kanvas 1920x1080, T baru, kartu info, subtitle) -> build/<id>.html + .json + sfx
- rakit_bebas(): bab dengan adegan baru (pembuka/penutup)
Markup naskah: *kata* = sorot emas di subtitle; {tampil|ucap} = teks layar berbeda dari yang diucapkan.
"""
import asyncio, hashlib, json, math, os, re, subprocess, sys

HOME = os.path.expanduser('~')
FF = HOME + '/.local/render-tools/node_modules/ffmpeg-static/ffmpeg'
NODE = HOME + '/.local/node/bin/node'
TOOLS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(TOOLS))          # folder survival-series
VOICE, RATE, PITCH = 'pt-BR-ThalitaMultilingualNeural', '+6%', '+8Hz'
FPS = 30
GAP_X, GAP_STAGE = 0.38, 0.5                            # jeda antar kalimat tambahan, jeda antar panggung

# ---------------------------------------------------------------- markup
SAY = {'BMKG': 'be em ka ge', 'BNPB': 'be en pe be', 'MCB': 'em se be', 'CDC': 'se de se', 'GPAS': 'ge pas', 'ELCB': 'e el se be', 'ESDM': 'e es de em', 'inaRISK': 'ina risk'}   # ejaan lisan singkatan (hanya di kalimat baru)
def parse(mk):
    """-> (teks ucap, token[(tampil, sorot, c0, c1)])  c0..c1 = rentang karakter di teks ucap"""
    spoken, toks, em = '', [], False
    parts = re.findall(r'\{[^}]*\}|\*|[^\s*{]+|\s+', mk)
    for p in parts:
        if p == '*': em = not em; continue
        if p.isspace():
            if spoken and not spoken.endswith(' '): spoken += ' '
            continue
        if p.startswith('{'):
            disp, say = p[1:-1].split('|')
        else:
            disp = say = p; core = p.rstrip('.,?!:;')
            if core in SAY: say = SAY[core] + p[len(core):]
        c0 = len(spoken); spoken += say
        if toks and toks[-1][3] == c0 and not disp[0].isalnum():      # tanda baca menempel pada token sebelumnya
            t = toks[-1]; toks[-1] = (t[0] + disp, t[1], t[2], len(spoken))
        else:
            toks.append((disp, em, c0, len(spoken)))
    return spoken.strip(), toks

def tts(mk, vodir):
    """-> dict(path, end, words[(c0,t0,t1)], spoken, toks[(tampil,sorot,t0,t1)])"""
    spoken, toks = parse(mk)
    os.makedirs(vodir, exist_ok=True)
    h = hashlib.sha1(f'{VOICE}|{RATE}|{PITCH}|{spoken}'.encode()).hexdigest()[:12]
    mp3, js = f'{vodir}/{h}.mp3', f'{vodir}/{h}.json'
    if not (os.path.exists(mp3) and os.path.exists(js)):
        import edge_tts
        async def go():
            c = edge_tts.Communicate(spoken, VOICE, rate=RATE, pitch=PITCH, boundary='WordBoundary'); w = []
            with open(mp3, 'wb') as f:
                async for ch in c.stream():
                    if ch['type'] == 'audio': f.write(ch['data'])
                    elif ch['type'] == 'WordBoundary': w.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
            return w
        for attempt in range(4):
            try: w = asyncio.run(go()); break
            except Exception as e:
                print('  tts gagal, ulang:', e)
                if attempt == 3: raise
        json.dump({'spoken': spoken, 'w': w}, open(js, 'w'), ensure_ascii=False)
        print('  vo baru:', spoken[:60])
    w = json.load(open(js))['w']
    low, cur, words = spoken.lower(), 0, []
    for txt, t0, t1 in w:
        i = low.find(txt.lower(), cur)
        if i < 0: i = cur
        words.append((i, t0, t1)); cur = i + max(1, len(txt))
    out = []
    for disp, em, c0, c1 in toks:
        inside = [x for x in words if c0 <= x[0] < c1] or [min(words, key=lambda x: abs(x[0] - c0))]
        out.append((disp, em, inside[0][1], inside[-1][2]))
    return dict(path=mp3, end=words[-1][2], spoken=spoken, toks=out)

def chunks(toks, t_base, maxc=44):
    """potong jadi baris subtitle -> [dict(t0,t1,txt)]"""
    res, cur = [], []
    def flush():
        if cur:
            txt = ' '.join(('*' + d + '*') if em else d for d, em, _, _ in cur)
            res.append(dict(t0=t_base + cur[0][2], t1=t_base + cur[-1][3] + .3, txt=txt)); cur.clear()
    for tk in toks:
        ln = sum(len(x[0]) + 1 for x in cur)
        if cur and ln + len(tk[0]) > maxc: flush()
        cur.append(tk); ln = sum(len(x[0]) + 1 for x in cur)
        if tk[0][-1] in '.?!:' or (tk[0][-1] in ',;' and ln >= 22): flush()
    flush()
    for a, b in zip(res, res[1:]): a['t1'] = min(a['t1'], b['t0'] - .02) if b['t0'] - a['t0'] > .25 else a['t1']
    return res

# ---------------------------------------------------------------- html
APPLY_OLD = "translate(${FX-(c.x+c.ox)*c.z},${FY-(c.y+c.oy)*c.z}) scale(${c.z})`);}"
APPLY_NEW = ("apply(){}};sc.apply=function(){const c=sc.cam,o=sc.ov||{};let z=c.z*ZK*(o.zk||1),x=c.x+(o.dx||0)-(o.ns?0:GL.dx)/z,y=c.y+(o.dy||0);\n"
             "    if(o.x0!=null){if((o.x1-o.x0)*z<1920)z=1920/(o.x1-o.x0);const hw=960/z;x=Math.min(o.x1-hw,Math.max(o.x0+hw,x));}\n"
             "    if(o.y1!=null)y=Math.min(o.y1-(1080-FY)/z,y);if(o.y0!=null)y=Math.max(o.y0+FY/z,y);\n"
             "    g.setAttribute('transform',`translate(${FX-(x+c.ox)*z},${FY-(y+c.oy)*z}) scale(${z})`);};")

def _template(path):
    src = open(path).read()
    ms = list(re.finditer(r'<(script|style)[^>]*>(.*?)</\1>', src, re.S))
    m = next(x for x in ms if 'const SAFE=' in x.group(2))
    return src, m

def _patch_engine(js, dur_ep, zk, fy):
    js, n = re.subn(r'const W=1080,H=1920,DUR=[\d.]+', f'const W=1920,H=1080,DUR={dur_ep}', js); assert n == 1
    a = 'FX=(SAFE.x0+SAFE.x1)/2,FY=(SAFE.y0+SAFE.y1)/2'; assert a in js
    js = js.replace(a, f'FX=960,FY={fy},ZK={zk},GL={{dx:0}}')
    assert APPLY_OLD in js
    i = js.index(APPLY_OLD); j = js.rfind('apply(){', 0, i)
    assert js[i + len(APPLY_OLD):][:2] == '};'
    js = js[:j] + APPLY_NEW + js[i + len(APPLY_OLD) + 2:]
    return js

def _wrap(src, m, js, css_extra, title):
    out = src[:m.start(2)] + js + src[m.end(2):]
    out = out.replace('width:1080px;height:1920px', 'width:1920px;height:1080px').replace('width="1080" height="1920" viewBox="0 0 1080 1920"', 'width="1920" height="1080" viewBox="0 0 1920 1080"')
    out = out.replace('</style>', css_extra + '\n</style>', 1)
    out = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', out)
    s0 = out.index('<audio id="vo" src="'); s1 = out.index('"', s0 + len('<audio id="vo" src="'))
    return out[:s0] + '<audio id="vo" src="' + out[s1:]

def _old_lines(ep):
    s = open(f'{ROOT}/{ep}/buat-vo.sh').read()
    return re.findall(r'^"(.*)"$', s[s.index('L=('):], re.M)[:7]

def rakit_bab(cfg, proj, zk=0.8, fy=560):
    """cfg: id, src, js(None=index.html sendiri), no, judul, sub, intro, seg[7]{vo, kartu:(judul,[(ucap,butir)]), sisi, shift}, ov"""
    vodir, bdir = f'{proj}/vo', f'{proj}/build'; os.makedirs(bdir, exist_ok=True)
    ep = cfg['src']
    if cfg.get('js'):
        src, m = _template(f'{ROOT}/tas-siaga/index.html'); lines = m.group(2).split('\n')
        i_tools = next(i for i, l in enumerate(lines) if 'perkakas episode' in l)
        js = '\n'.join(lines[:i_tools]) + '\n' + open(f'{ROOT}/{ep}/{cfg["js"]}').read()
    else:
        src, m = _template(f'{ROOT}/{ep}/index.html'); js = m.group(2)
        cut = min(i for i in (js.find('/* ================= CAPTION'), js.find('const BLOCKS='), js.find('const MAXW')) if i > 0); js = js[:cut]
    T = [float(x) for x in re.search(r'const T=\[([^\]]*)\]', js).group(1).split(',')]
    old_txt = _old_lines(ep)
    old_d = [T[k + 1] - T[k] - .45 - (.3 if k == 0 else 0) for k in range(6)] + [T[7] - T[6] - 1.2]
    # ---- waktu (waktu episode e; waktu bab m = lead + e)
    audio, subs, cards = [], [], []
    intro = tts(cfg['intro'], vodir) if cfg.get('intro') else None
    lead = round(.5 + intro['end'] + .55, 2) if intro else cfg.get('lead', 0.6)
    if intro: audio.append((intro['path'], .5)); subs += chunks(intro['toks'], .5)
    Tn, OFFn, ratio = [0.0], [], []
    for k, sg in enumerate(cfg['seg']):
        v = tts(sg['vo'], vodir); same = v['spoken'] == old_txt[k] and cfg.get('js')
        nd = old_d[k] if same else v['end']; ratio.append(1 if same else round(nd / old_d[k], 4))
        off = Tn[k] + (.3 if k == 0 else 0); OFFn.append(round(off, 3))
        audio.append((v['path'], lead + off)); subs += chunks(v['toks'], lead + off)
        t = off + nd
        if k == 6 and cfg.get('tail7') is not None: t = max(t, off + cfg['tail7'] * ratio[k])
        if sg.get('kartu'):
            judul, items = sg['kartu']; t += GAP_X + .1; butir = []; c0 = t
            for say, bul in items:
                x = tts(say, vodir); audio.append((x['path'], lead + t)); subs += chunks(x['toks'], lead + t)
                if bul: butir.append(dict(t=round(lead + t + .05, 2), txt=bul))
                t += x['end'] + GAP_X
            t -= GAP_X
            cards.append(dict(t0=round(lead + c0 - .3, 2), t1=round(lead + t + .35, 2), judul=judul, butir=butir, side=sg.get('sisi', 'r'), shift=sg.get('shift', 230)))
            t += .15
        Tn.append(round(t + (GAP_STAGE if k < 6 else 1.0), 3))
        print(f'  P{k+1}: {"sama" if same else "UBAH x%.2f" % ratio[k]}  {Tn[k]:.2f} -> {Tn[k+1]:.2f}')
    dur_ep = Tn[7]; dur = math.ceil((lead + dur_ep) * FPS) / FPS; nfr = round(dur * FPS)
    # ---- js episode dengan T baru
    js = _patch_engine(js, dur_ep, cfg.get('zk', zk), cfg.get('fy', fy))
    js, n = re.subn(r'const T=\[[^\]]*\];', 'const T=' + json.dumps(Tn) + ';', js, count=1); assert n == 1
    warp = f'const RATIO={json.dumps(ratio)},OFF={json.dumps(OFFn)},A=(k,s)=>OFF[k]+(s<0?s:s*RATIO[k]);'
    js2, n = re.subn(r'const OFF=\[[^;]*?\],A=\(k,s\)=>OFF\[k\]\+s;', warp, js)
    if n == 0 and 'const A=(k,s)=>T[k]+s;' in js:    # tas-siaga: A sudah ada, tanpa OFF
        js2 = js.replace('const A=(k,s)=>T[k]+s;', warp.replace(f'OFF={json.dumps(OFFn)}', 'OFF=T')); n = 1
    if n == 0:    # episode lama: beat ditulis T[k]+detik
        js2 = re.sub(r'T\[(\d)\]([+-][\d.]+)', lambda mm: f'A({mm.group(1)},{mm.group(2).lstrip("+")})', js)
        js2 = js2.replace('const T=' + json.dumps(Tn) + ';', 'const T=' + json.dumps(Tn) + ';' + warp.replace(f'OFF={json.dumps(OFFn)}', 'OFF=T'), 1)
    js = js2
    for a, b in cfg.get('ganti', []):
        assert a in js, 'ganti tidak ketemu: ' + a[:50]; js = js.replace(a, b)
    LF = dict(dur=dur, lead=lead, subs=[dict(t0=round(s['t0'], 2), t1=round(s['t1'], 2), txt=s['txt']) for s in subs], cards=cards, ov=cfg.get('ov', {}),
              chip=dict(no=cfg['no'], judul=cfg['judul'], t0=lead - .1), title=dict(no=cfg['no'], judul=cfg['judul'], sub=cfg.get('sub', ''), t1=lead))
    js += '\nconst LF=' + json.dumps(LF, ensure_ascii=False) + ';\n' + cfg.get('extra_js', '') + '\n' + open(f'{TOOLS}/lapisan.js').read()
    html = _wrap(src, m, js, open(f'{TOOLS}/lapisan.css').read(), f'{cfg["judul"]} — long form')
    open(f'{bdir}/{cfg["id"]}.html', 'w').write(html)
    # ---- sfx episode (waktu episode) dengan T baru
    sfx = None; sp = f'{ROOT}/{ep}/sfx.mjs'
    if os.path.exists(sp):
        s = open(sp).read()
        s, n1 = re.subn(r'SR=44100,DUR=[\d.]+', f'SR=44100,DUR={dur_ep}', s)
        s, n2 = re.subn(r'const T=\[[^\]]*\],OFF=\[[^;]*?\],A=\(k,s\)=>OFF\[k\]\+s;', 'const T=' + json.dumps(Tn) + ',' + warp[6:], s)
        assert n1 == 1 and n2 == 1, (n1, n2)
        sfx = f'{bdir}/{cfg["id"]}-sfx.wav'
        s = s.replace("new URL('./sfx.wav',import.meta.url)", json.dumps(sfx))
        open(f'{bdir}/{cfg["id"]}-sfx.mjs', 'w').write(s)
        subprocess.run([NODE, f'{bdir}/{cfg["id"]}-sfx.mjs'], check=True, stdout=subprocess.DEVNULL)
    meta = dict(id=cfg['id'], judul=cfg['judul'], dur=dur, frames=nfr, lead=lead, T=Tn, audio=audio, sfx=sfx, subs=LF['subs'], extra_sfx=cfg.get('sfx_extra'), cards=cards)
    json.dump(meta, open(f'{bdir}/{cfg["id"]}.json', 'w'), ensure_ascii=False)
    print(f'{cfg["id"]}: {dur:.2f} dtk, {nfr} frame, lead {lead}')
    return meta

def rakit_bebas(cfg, proj, zk=1.0, fy=540):
    """bab adegan baru. cfg: id, judul, vo[list markup | (markup, jeda_sebelum)], perkakas_dari=(ep,js), scene_js (fungsi str, menerima V=[awal tiap kalimat], WT), extra_js"""
    vodir, bdir = f'{proj}/vo', f'{proj}/build'; os.makedirs(bdir, exist_ok=True)
    src, m = _template(f'{ROOT}/tas-siaga/index.html'); lines = m.group(2).split('\n')
    i_tools = next(i for i, l in enumerate(lines) if 'perkakas episode' in l)
    ep, jsf = cfg['perkakas_dari']; e = open(f'{ROOT}/{ep}/{jsf}').read()
    perk = e[:e.index('\nconst P1=scene(')]
    perk = perk[:perk.rfind('\n/*')] if perk.rstrip().endswith('*/') else perk
    audio, subs, V, WT = [], [], [], []; t = cfg.get('mulai', .6)
    for item in cfg['vo']:
        mk, gap = item if isinstance(item, tuple) else (item, GAP_X)
        t += gap; v = tts(mk, vodir); audio.append((v['path'], t)); subs += chunks(v['toks'], t)
        V.append(round(t, 2)); WT.append([[d, round(t + a, 2)] for d, em, a, b in v['toks']]); t += v['end']
    dur = math.ceil((t + cfg.get('ekor', 1.2)) * FPS) / FPS; nfr = round(dur * FPS)
    js = _patch_engine('\n'.join(lines[:i_tools]), dur, zk, fy) + '\n' + perk + f'\nconst V={json.dumps(V)},WT={json.dumps(WT, ensure_ascii=False)},DURB={dur};\n' + cfg['scene_js']
    LF = dict(dur=dur, lead=0, subs=[dict(t0=round(s['t0'], 2), t1=round(s['t1'], 2), txt=s['txt']) for s in subs], cards=[], ov=cfg.get('ov', {}))
    js += '\nconst LF=' + json.dumps(LF, ensure_ascii=False) + ';\n' + cfg.get('extra_js', '') + '\n' + open(f'{TOOLS}/lapisan.js').read()
    open(f'{bdir}/{cfg["id"]}.html', 'w').write(_wrap(src, m, js, open(f'{TOOLS}/lapisan.css').read() + cfg.get('css', ''), cfg['judul']))
    meta = dict(id=cfg['id'], judul=cfg['judul'], dur=dur, frames=nfr, lead=0, T=V, audio=audio, sfx=None, subs=LF['subs'], extra_sfx=cfg.get('sfx_extra'), WT=WT, cards=[])
    json.dump(meta, open(f'{bdir}/{cfg["id"]}.json', 'w'), ensure_ascii=False)
    print(f'{cfg["id"]}: {dur:.2f} dtk, {nfr} frame'); return meta

# ---------------------------------------------------------------- audio, gabung, subtitle
def _run(a): subprocess.run(a, check=True)

def _waktu(x, m):
    """waktu simbolik sfx: angka | 'DUR' | 'V3+.2' | 'W1_kata-.3' (awal kata pada kalimat ke-1)"""
    if not isinstance(x, str): return x
    if x == 'DUR': return m['dur']
    mm = re.match(r'^V(\d+)([+-][\d.]+)?$', x)
    if mm: return m['T'][int(mm.group(1))] + float(mm.group(2) or 0)
    mm = re.match(r'^W(\d)_?(\w+?)([+-][\d.]+)?$', x)
    if mm:
        t = next(t for d, t in m['WT'][int(mm.group(1))] if re.sub(r'[^a-z0-9]', '', d.lower()).startswith(mm.group(2)))
        return t + float(mm.group(3) or 0)
    return x

def audio_bab(m, bdir):
    i_d, dur = m['id'], m['dur']; vo, sfx = f'{bdir}/{i_d}-vo.wav', f'{bdir}/{i_d}-fx.wav'
    cmd, f = [FF, '-y', '-loglevel', 'error'], []
    for i, (p, t) in enumerate(m['audio']): cmd += ['-i', p]; f.append(f'[{i}]adelay={int(round(t * 1000))}:all=1[a{i}]')
    n = len(m['audio'])
    f.append(''.join(f'[a{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,apad=whole_dur={dur},atrim=0:{dur}[o]')
    _run(cmd + ['-filter_complex', ';'.join(f), '-map', '[o]', '-ar', '44100', '-ac', '1', vo])
    ev = []
    if m['lead'] > 1: ev += [['whoosh', .05, .5, 1.0], ['thud', .32, .7], ['whoosh', m['lead'] - .5, .45, .7]]
    for c in m.get('cards', []):
        ev.append(['swish', c['t0'], .6]); ev += [['pop', b['t'], .45] for b in c['butir']]
    for e in m.get('extra_sfx') or []:
        e = [e[0]] + [_waktu(x, m) for x in e[1:]]
        if e[0] in ('rain', 'stream') and isinstance(e[2], (int, float)) and e[1] + e[2] > dur: e[2] = dur - e[1]
        ev.append(e)
    json.dump(dict(dur=dur, ev=ev, gain=.8), open(f'{bdir}/{i_d}-lapis.json', 'w'))
    _run([NODE, f'{TOOLS}/sfx-lapis.mjs', f'{bdir}/{i_d}-lapis.json', f'{bdir}/{i_d}-lapis.wav'])
    ins, f = ['-i', f'{bdir}/{i_d}-lapis.wav'], '[0]anull[l]'; k = 1
    if m['sfx']:
        ins += ['-i', m['sfx']]; f += f';[1]adelay={int(round(m["lead"] * 1000))}:all=1[e];[l][e]amix=inputs=2:normalize=0[l2]'; last = '[l2]'
    else: last = '[l]'
    _run([FF, '-y', '-loglevel', 'error'] + ins + ['-filter_complex', f + f';{last}apad=whole_dur={dur},atrim=0:{dur}[o]', '-map', '[o]', '-ar', '44100', '-ac', '1', sfx])
    return vo, sfx

def audio_semua(proj, urutan):
    bdir = f'{proj}/build'; ms = [json.load(open(f'{bdir}/{i}.json')) for i in urutan]
    vs, fs = zip(*[audio_bab(m, bdir) for m in ms]); n = len(ms); total = sum(m['dur'] for m in ms)
    cmd = [FF, '-y', '-loglevel', 'error']
    for p in list(vs) + list(fs): cmd += ['-i', p]
    f = ''.join(f'[{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1,loudnorm=I=-15:TP=-1.5:LRA=11[v];' + ''.join(f'[{n + i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1,volume=0.5[f];[v][f]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95,atrim=0:{total}[o]'
    out = f'{bdir}/audio-penuh.wav'
    _run(cmd + ['-filter_complex', f, '-map', '[o]', '-ar', '44100', '-ac', '2', out])
    return out, total, ms

def srt(ms, path):
    def ts(t): h = int(t // 3600); mnt = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{mnt:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}'
    off, n, out = 0, 1, []
    for m in ms:
        for s in m['subs']:
            out.append(f"{n}\n{ts(off + s['t0'])} --> {ts(off + s['t1'])}\n{s['txt'].replace('*', '')}\n"); n += 1
        off += m['dur']
    open(path, 'w').write('\n'.join(out))

def gabung(proj, urutan, out_mp4):
    """butuh build/<id>.mp4 (render-bab.sh). -> MP4 akhir + .srt; tanpa -shortest."""
    bdir = f'{proj}/build'; audio, total, ms = audio_semua(proj, urutan)
    lst = f'{bdir}/daftar.txt'; open(lst, 'w').write(''.join(f"file '{bdir}/{i}.mp4'\n" for i in urutan))
    _run([FF, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out_mp4])
    srt(ms, out_mp4[:-4] + '.srt')
    off = 0
    for m in ms: print(f'{int(off // 60)}:{int(off % 60):02d}  {m["judul"]}  ({m["dur"]:.2f} dtk)'); off += m['dur']
    print('total', total, 'dtk', round(total * FPS), 'frame'); return total
