#!/usr/bin/env python3
"""Thumbnail YouTube "Selamat di Musim Hujan" (1280×720), dua varian teks. Jalankan: python3 thumbnail.py"""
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
lgrad('skyStorm','#16223F','#4F6E8C');
const P1=scene('thumb');{const p=P1.g;R(-200,-200,2400,1500,'url(#skyStorm)',0,p);
  [[1180,150,1.5],[1560,90,1.9],[820,60,1.2]].forEach(([x,y,s])=>{const g=G({transform:`translate(${x},${y}) scale(${s})`,opacity:.55},p);[[0,0,70],[80,-30,90],[170,0,75],[90,30,80]].forEach(([a,b,r])=>CI(a,b,r,'#2A3A5C',g));});
  // rumah terendam di belakang
  const h=G({transform:'translate(1010,560) scale(1.15)'},p);PA('M -40 60 L 200 -110 L 440 60 Z','#B4553A',h);R(0,60,400,360,'#EAD7B4',0,h);R(60,130,110,110,'#FFE9A8',8,h);R(230,130,120,290,'#7A5236',8,h);
  const pole=G({transform:'rotate(14 1600 900)'},p);R(1590,300,20,620,'#5C6B80',6,pole);R(1520,330,160,14,'#5C6B80',6,pole);
  LN('M 1255 410 C 1380 520 1480 470 1535 372',C.ink,6,p);
  rainBox(p,-100,2000,-100,1100,70,'#CFE2F5');
  // kilat
  const bz=G({transform:'translate(905,250) rotate(8)'},p);BOLT(bz,4.6,'#FFD23E');
  P1.b=character(p,430,1930,3.15,{who:'bapak'});
  pose(P1.b,{Rarm:-158,Rfore:-34,Larm:158,Lfore:34,head:-4});
  {const h=P1.b.head.el;P1.b.eyes.el.setAttribute('opacity',0);P1.b.brows.setAttribute('opacity',0);P1.b.mouth.setAttribute('opacity',0);
    [-30,30].forEach(x=>{CI(x,-88,21,'#FFFDF5',h);CI(x+(x<0?3:-3),-86,9,C.ink,h);CI(x+(x<0?6:0),-90,3,'#fff',h);});
    LN('M -50 -118 C -40 -130 -24 -134 -12 -128',C.ink,6,h);LN('M 12 -128 C 24 -134 40 -130 50 -118',C.ink,6,h);
    PA('M -22 -50 C -22 -66 22 -66 22 -50 C 22 -14 -22 -14 -22 -50 Z','#4A1612',h,{stroke:C.ink,'stroke-width':4});EL(0,-27,12,7,'#E0714F',h);
    PA('M 62 -150 C 74 -132 78 -122 68 -114 C 58 -108 50 -118 56 -132 Z','#9FD8F0',h);}
  const f=flood(p,850,{x0:-300,x1:2300,col:'#3F8FA3',op:.9,amp:16});
  [[250,900,90],[640,930,70],[1300,905,110],[1700,935,80]].forEach(([x,y,w])=>LN(`M ${x} ${y} L ${x+w} ${y}`,'#D6F0F5',7,p,{opacity:.8}));
}
P1.g.style.display='block';setCam(P1,960,540,1);
'''
EXTRA = r'''
function LF_EXTRA(M,el){el('th-vig');const v=q.get('v')||'a';
  if(v==='a')el('th','<div class="th-tag">MUSIM HUJAN</div><div class="th-main" style="font-size:236px"><em>5</em> DARURAT</div><div class="th-sub">Salah langkah = bahaya</div>');
  else el('th','<div class="th-tag">MUSIM HUJAN</div><div class="th-main" style="font-size:186px;margin:26px 0 30px">JANGAN<br><em>SALAH</em><br>LANGKAH</div><div class="th-sub" style="font-size:64px">5 darurat + cara selamat</div>');
  document.querySelector('.lf-fade').style.display='none';}
'''
lf.rakit_bebas(dict(id='thumbnail', judul='Thumbnail', perkakas_dari=('banjir', 'banjir.js'), vo=[], ekor=2, css=CSS, scene_js=SCENE, extra_js=EXTRA), HERE)
out = os.path.expanduser('~/Documents/tiktok-survivals/longform')
for v in 'ab':
    png = f'{HERE}/build/thumb-{v}.png'; jpg = f'{HERE}/thumbnail-{v.upper()}.jpg'
    subprocess.run([lf.NODE, HERE + '/../tools/thumb.mjs', f'{HERE}/build/thumbnail.html', png, 'v=' + v], check=True)
    subprocess.run([lf.FF, '-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', jpg], check=True)
    subprocess.run(['cp', jpg, f'{out}/selamat-di-musim-hujan-thumbnail-{v.upper()}.jpg'], check=True); print(jpg, os.path.getsize(jpg))
