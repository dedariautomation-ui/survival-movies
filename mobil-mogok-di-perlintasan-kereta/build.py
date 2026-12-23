#!/usr/bin/env python3
"""Rakit index.html episode mobil-mogok-di-perlintasan-kereta: kerangka + font + GSAP dari tas-siaga, mesin inti, perlintasan.js, caption, VO+SFX tertanam."""
import re, json, base64, os, sys
HERE=os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
src=open('../tas-siaga/index.html').read()
m=list(re.finditer(r'<(script|style)[^>]*>(.*?)</\1>', src, re.S)); main=m[2].group(2)
lines=main.split('\n')
i_tools=next(i for i,l in enumerate(lines) if 'perkakas episode' in l)
i_cap=next(i for i,l in enumerate(lines) if l.startswith('const MAXW'))
DUR=54.59
head='\n'.join(lines[:i_tools]).replace('DUR=49.65',f'DUR={DUR}')
assert f'DUR={DUR}' in head
tail='\n'.join(lines[i_cap:])
blocks=json.dumps(json.load(open('blocks.json')),ensure_ascii=False)
js=head+'\n'+open('perlintasan.js').read()+'\n/* ================= CAPTION KATA PENTING ================= */\nconst BLOCKS='+blocks+';\n'+tail
out=src[:m[2].start(2)]+js+src[m[2].end(2):]
out=re.sub(r'<title>.*?</title>','<title>Mobil Mogok di Perlintasan Kereta — Mode Bertahan</title>',out)
out=out.replace('45 dtk, 7 panggung','55 dtk, 7 panggung')
if '--novo' in sys.argv: audio=None
elif os.path.exists('vo-sfx.mp3'): audio='vo-sfx.mp3'
else: sys.exit('BERHENTI: vo-sfx.mp3 tidak ada, index.html TIDAK diubah (supaya audio lama tidak hilang).\n'
              'Buat audionya dulu (bash buat-vo.sh, node sfx.mjs, mix-audio.sh) atau pakai --novo untuk cek tanpa suara.')
s0=out.index('<audio id="vo" src="'); s1=out.index('"',s0+len('<audio id="vo" src="'))
data=('data:audio/mpeg;base64,'+base64.b64encode(open(audio,'rb').read()).decode()) if audio else ''
out=out[:s0]+'<audio id="vo" src="'+data+out[s1:]
open('index.html','w').write(out); print('index.html',len(out),'audio:',audio)
