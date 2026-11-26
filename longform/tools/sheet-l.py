import sys,glob,subprocess,os
d=sys.argv[1]; out=sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 3
fs=sorted(glob.glob(d+'/t*.jpg')); ff=os.path.expanduser('~/.local/render-tools/node_modules/ffmpeg-static/ffmpeg')
n=len(fs); cols=min(n,cols); rows=(n+cols-1)//cols
subprocess.run([ff,'-y','-loglevel','error','-pattern_type','glob','-i',d+'/t*.jpg','-vf',f'tile={cols}x{rows}:padding=6','-frames:v','1',out],check=True)
print(out,n)
