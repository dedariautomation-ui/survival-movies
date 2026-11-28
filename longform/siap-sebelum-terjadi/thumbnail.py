#!/usr/bin/env python3
"""Thumbnail YouTube "Siap Sebelum Terjadi" (1280×720). Jalankan: python3 thumbnail.py"""
import os, sys, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../tools'); import lf
CSS = '''
.th{position:absolute;right:56px;top:0;bottom:0;width:1010px;z-index:30;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;font-family:"Archivo",sans-serif;text-align:right}
.th-tag{background:#ffb23e;color:#141c36;font-weight:900;font-stretch:88%;font-size:76px;line-height:1;padding:14px 30px 16px;border-radius:18px;letter-spacing:.02em;transform:rotate(-3deg);box-shadow:0 12px 0 rgba(8,12,28,.55)}
.th-main{white-space:nowrap;color:#fff;font-weight:900;font-stretch:76%;line-height:.86;letter-spacing:-.02em;text-transform:uppercase;-webkit-text-stroke:26px #141c36;paint-order:stroke fill;text-shadow:0 18px 0 rgba(8,12,28,.6);transform:rotate(-3deg);margin:34px 0 40px}
.th-main em{font-style:normal;color:#ffd23e}
.th-sub{white-space:nowrap;background:#E23B2A;color:#fff;font-weight:900;font-stretch:86%;font-size:70px;line-height:1;padding:18px 30px 20px;border-radius:16px;transform:rotate(-3deg);box-shadow:0 12px 0 rgba(8,12,28,.55);text-transform:uppercase}
.th-vig{position:absolute;inset:0;z-index:20;background:radial-gradient(ellipse at 28% 50%,rgba(0,0,0,0) 30%,rgba(6,10,26,.55) 100%)}
'''
SCENE = r'''
lgrad('skySea','#0E2A4A','#3E8FB0');
const P1=scene('thumb');{const p=P1.g;R(-200,-200,2400,1500,'url(#skySea)',0,p);
  [[1250,120,1.6],[1640,80,1.9],[860,60,1.2]].forEach(([x,y,s])=>{const g=G({transform:`translate(${x},${y}) scale(${s})`,opacity:.5},p);[[0,0,70],[80,-30,90],[170,0,75],[90,30,80]].forEach(([a,b,r])=>CI(a,b,r,'#0B2038',g));});
  // gelombang besar melengkung dari kanan atas
  PA('M 2200 1200 L 2200 30 C 1600 -30 1000 50 760 270 C 660 365 620 470 665 565 C 560 505 540 400 600 320 C 520 520 480 770 300 905 L -200 985 L -200 1200 Z','#2FA3C7',p);
  PA('M 2200 1200 L 2200 330 C 1700 300 1200 420 960 640 C 820 770 700 880 300 960 L -200 1010 L -200 1200 Z','#1C7FA3',p);
  LN('M 2200 30 C 1600 -30 1000 50 760 270 C 660 365 620 470 665 565','#F2FBFD',30,p);
  [[640,600,30],[590,520,22],[700,640,20],[560,450,16],[610,690,14],[740,330,18]].forEach(([x,y,r])=>CI(x,y,r,'#F2FBFD',p));
  [[200,1010,120],[640,985,90]].forEach(([x,y,w])=>LN(`M ${x} ${y} L ${x+w} ${y}`,'#D6F0F5',7,p,{opacity:.8}));
  P1.b=character(p,430,1930,3.15,{who:'bapak'});
  pose(P1.b,{Rarm:-158,Rfore:-34,Larm:158,Lfore:34,head:-4});
  {const h=P1.b.head.el;P1.b.eyes.el.setAttribute('opacity',0);P1.b.brows.setAttribute('opacity',0);P1.b.mouth.setAttribute('opacity',0);
    [-30,30].forEach(x=>{CI(x,-88,21,'#FFFDF5',h);CI(x+(x<0?6:0),-87,9,C.ink,h);CI(x+(x<0?9:3),-91,3,'#fff',h);});
    PA('M -22 -50 C -22 -66 22 -66 22 -50 C 22 -14 -22 -14 -22 -50 Z','#4A1612',h,{stroke:C.ink,'stroke-width':4});EL(0,-27,12,7,'#E0714F',h);
    PA('M 62 -150 C 74 -132 78 -122 68 -114 C 58 -108 50 -118 56 -132 Z','#9FD8F0',h);}
}
P1.g.style.display='block';setCam(P1,960,540,1);
'''
EXTRA = r'''
function LF_EXTRA(M,el){el('th-vig');
  el('th','<div class="th-tag">GEMPA DI PANTAI?</div><div class="th-main" style="font-size:208px;margin:26px 0 30px">JANGAN<br>TUNGGU<br><em>SIRENE!</em></div><div class="th-sub" style="font-size:60px">4 hal sebelum terlambat</div>');
  document.querySelector('.lf-fade').style.display='none';}
'''
lf.rakit_bebas(dict(id='thumbnail', judul='Thumbnail', perkakas_dari=('banjir', 'banjir.js'), vo=[], ekor=2, css=CSS, scene_js=SCENE, extra_js=EXTRA), HERE)
out = os.path.expanduser('~/Documents/tiktok-survivals/longform')
png = f'{HERE}/build/thumb.png'; jpg = f'{HERE}/thumbnail.jpg'
subprocess.run([lf.NODE, HERE + '/../tools/thumb.mjs', f'{HERE}/build/thumbnail.html', png], check=True)
subprocess.run([lf.FF, '-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', jpg], check=True)
subprocess.run(['cp', jpg, f'{out}/siap-sebelum-terjadi-thumbnail.jpg'], check=True); print(jpg, os.path.getsize(jpg))
