#!/usr/bin/env python3
"""Thumbnail YouTube "Darurat di Rumah" (1280×720). Jalankan: python3 thumbnail.py"""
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
lgrad('skyFire','#2A0E12','#B8431F');
const P1=scene('thumb');{const p=P1.g;R(-200,-200,2400,1500,'url(#skyFire)',0,p);
  {const g=N('radialGradient',{id:'glowF'},defsS);N('stop',{offset:0,'stop-color':'#FFD23E','stop-opacity':.75},g);N('stop',{offset:1,'stop-color':'#FF7A1A','stop-opacity':0},g);}
  CI(1010,560,620,'url(#glowF)',p);
  // dinding + stopkontak terbakar
  R(-200,900,2400,400,'#3A1A14',0,p);R(-200,888,2400,20,'#22100C',0,p);
  const fl=(x,y,s,c1,c2)=>{const g=G({transform:`translate(${x},${y}) scale(${s})`},p);
    PA('M 0 -260 C 70 -170 150 -120 120 -10 C 100 70 -100 70 -120 -10 C -140 -90 -60 -110 -70 -190 C -30 -170 -20 -210 0 -260 Z',c1,g);
    PA('M 0 -150 C 40 -100 80 -70 62 -8 C 50 34 -50 34 -62 -8 C -74 -50 -30 -60 -34 -104 C -14 -94 -8 -118 0 -150 Z',c2,g);};
  fl(980,720,2.3,'#FF7A1A','#FFD23E');fl(780,800,1.3,'#F0541E','#FFB23E');fl(1190,810,1.5,'#F0541E','#FFB23E');
  R(915,640,130,170,'#F3EDE0',16,p,{stroke:'#22100C','stroke-width':8});CI(955,725,13,'#22100C',p);CI(1005,725,13,'#22100C',p);
  [[820,300,60],[900,210,80],[1010,130,105],[1140,70,130]].forEach(([x,y,r])=>CI(x,y,r,'#1B0D10',p,{opacity:.55}));
  P1.b=character(p,430,1930,3.15,{who:'bapak'});
  pose(P1.b,{Rarm:-158,Rfore:-34,Larm:158,Lfore:34,head:-4});
  {const h=P1.b.head.el;P1.b.eyes.el.setAttribute('opacity',0);P1.b.brows.setAttribute('opacity',0);P1.b.mouth.setAttribute('opacity',0);
    [-30,30].forEach(x=>{CI(x,-88,21,'#FFFDF5',h);CI(x+(x<0?5:-1),-86,9,C.ink,h);CI(x+(x<0?8:2),-90,3,'#fff',h);});
    PA('M -22 -50 C -22 -66 22 -66 22 -50 C 22 -14 -22 -14 -22 -50 Z','#4A1612',h,{stroke:C.ink,'stroke-width':4});EL(0,-27,12,7,'#E0714F',h);
    PA('M 62 -150 C 74 -132 78 -122 68 -114 C 58 -108 50 -118 56 -132 Z','#9FD8F0',h);}
}
P1.g.style.display='block';setCam(P1,960,540,1);
'''
EXTRA = r'''
function LF_EXTRA(M,el){el('th-vig');
  el('th','<div class="th-tag">DARURAT DI RUMAH</div><div class="th-main" style="font-size:212px;margin:26px 0 30px">JANGAN<br><em>SIRAM</em> AIR!</div><div class="th-sub" style="font-size:62px">5 darurat + langkah benar</div>');
  document.querySelector('.lf-fade').style.display='none';}
'''
lf.rakit_bebas(dict(id='thumbnail', judul='Thumbnail', perkakas_dari=('banjir', 'banjir.js'), vo=[], ekor=2, css=CSS, scene_js=SCENE, extra_js=EXTRA), HERE)
out = os.path.expanduser('~/Documents/tiktok-survivals/longform')
png = f'{HERE}/build/thumb.png'; jpg = f'{HERE}/thumbnail.jpg'
subprocess.run([lf.NODE, HERE + '/../tools/thumb.mjs', f'{HERE}/build/thumbnail.html', png], check=True)
subprocess.run([lf.FF, '-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', jpg], check=True)
subprocess.run(['cp', jpg, f'{out}/darurat-di-rumah-thumbnail.jpg'], check=True); print(jpg, os.path.getsize(jpg))
