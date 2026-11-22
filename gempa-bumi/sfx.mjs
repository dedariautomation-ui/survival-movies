// SFX episode gempa — disintesis dari kode (tanpa file luar). node sfx.mjs → sfx.wav
import fs from 'fs';
const SR=44100,DUR=50.51,N=Math.ceil(SR*DUR),out=new Float32Array(N);
let seed=7;const rn=()=>((seed=(seed*16807)%2147483647)/2147483647)*2-1;
const add=(t,arr,g=1)=>{const o=Math.round(t*SR);for(let i=0;i<arr.length&&o+i<N;i++)if(o+i>=0)out[o+i]+=arr[i]*g;};
const buf=d=>new Float32Array(Math.round(d*SR));
const lp=(a,fc)=>{const k=1-Math.exp(-2*Math.PI*fc/SR);let y=0;for(let i=0;i<a.length;i++){y+=k*(a[i]-y);a[i]=y;}return a;};
const hp=(a,fc)=>{const b=Float32Array.from(a);lp(b,fc);for(let i=0;i<a.length;i++)a[i]-=b[i];return a;};
const env=(a,att,rel)=>{const n=a.length;for(let i=0;i<n;i++){const t=i/SR,T=n/SR;a[i]*=Math.min(1,t/att)*Math.min(1,(T-t)/rel);}return a;};
function tone(d,f0,f1,dec,type='sin'){const a=buf(d);let ph=0;for(let i=0;i<a.length;i++){const t=i/SR,f=f0+(f1-f0)*Math.min(1,t/d);ph+=2*Math.PI*f/SR;
  const w=type==='sq'?Math.sign(Math.sin(ph)):type==='saw'?((ph/(2*Math.PI))%1)*2-1:Math.sin(ph);a[i]=w*Math.exp(-t/dec);}return a;}
const noise=d=>{const a=buf(d);for(let i=0;i<a.length;i++)a[i]=rn();return a;};
// --- bunyi dasar ---
function rumble(t0,d,amp){const a=noise(d);lp(a,70);lp(a,90);for(let i=0;i<a.length;i++){const t=i/SR;a[i]=a[i]*14*(0.65+0.35*Math.sin(t*7.3)*Math.sin(t*2.1+1))+Math.sin(2*Math.PI*38*t+Math.sin(t*3)*2)*.35;}
  env(a,Math.min(.8,d/3),Math.min(1.2,d/3));add(t0,a,amp);
  const r=noise(d);hp(r,1800);for(let i=0;i<r.length;i++)r[i]*=Math.max(0,Math.sin(i/SR*23))**8*.25;env(r,.5,.8);add(t0,r,amp*.5);} // gemerincing benda
const thud=(t,g=1)=>{const a=tone(.35,90,38,.09);const n=noise(.12);lp(n,400);env(n,.002,.1);add(t,a,g*.9);add(t,n,g*1.6);};
const clink=(t,g=1)=>{add(t,tone(.25,2600,2600,.05),g*.25);add(t,tone(.25,3900,3900,.035),g*.15);};
const pop=(t,g=1)=>add(t,tone(.09,520,1150,.04),g*.45);
const click=(t,g=1)=>{const n=noise(.006);add(t,n,g*.5);add(t,tone(.05,3200,3200,.01),g*.3);};
const whoosh=(t,d=.5,g=1)=>{const a=noise(d);for(let i=0;i<a.length;i++){const x=i/a.length;a[i]*=Math.sin(Math.PI*x)**2;}lp(a,1600);hp(a,200);add(t,a,g*1.3);};
const buzz=(t,g=1)=>{const a=tone(.32,150,150,1,'sq');lp(a,1200);env(a,.01,.05);add(t,a,g*.16);add(t+.36,a,g*.16);};
function crack(t,g=1){for(let k=0;k<7;k++){const n=noise(.012+k*.002);hp(n,2500);env(n,.0005,.01);add(t+k*.035+rn()*.01,n,g*.8);}}
function shatter(t,g=1){for(let k=0;k<22;k++){const f=2500+Math.abs(rn())*4500;add(t+Math.abs(rn())*.5,tone(.2,f,f,.03+Math.abs(rn())*.04),g*.12);}const n=noise(.4);hp(n,3000);env(n,.002,.35);add(t,n,g*.35);}
function creak(t,d=.7,g=1){const a=buf(d);let ph=0;for(let i=0;i<a.length;i++){const s=i/SR;ph+=2*Math.PI*(85+25*Math.sin(s*9)+10*rn())/SR;a[i]=((ph/(2*Math.PI))%1)*2-1;}lp(a,700);env(a,.08,.2);add(t,a,g*.25);}
const zap=(t,g=1)=>{const n=noise(.25);hp(n,900);for(let i=0;i<n.length;i++)n[i]*=(Math.sin(i/SR*2*Math.PI*60)>0?1:.2);env(n,.002,.12);add(t,n,g*.45);};
const crumble=(t,g=1)=>{for(let k=0;k<6;k++)thud(t+k*.07+Math.abs(rn())*.04,g*(.35-k*.03));};
const step=(t,g=1)=>{const n=noise(.08);lp(n,500);env(n,.003,.07);add(t,n,g*.9);};
function sea(t0,d,g=1){const a=noise(d);lp(a,700);for(let i=0;i<a.length;i++){const s=i/SR;a[i]*=.55+.45*Math.sin(s*1.7);}env(a,.6,.8);add(t0,a,g*1.4);}
const blip=(t,up=true,g=1)=>add(t,tone(.12,up?700:1300,up?1400:600,.06),g*.3);
const tick=(t,g=1)=>add(t,tone(.04,2100,2100,.012),g*.18);
const bell=(t,f,g=1)=>{[1,2.01,2.76,4.07].forEach((m,i)=>add(t,tone(1.4,f*m,f*m,.5/(i+1)),g*.22/(i+1)));};
const swish=(t,g=1)=>whoosh(t,.28,g*.8);

// --- event episode (detik absolut, mengikuti koreografi gempa.js) ---
const T=[0,7.35,13.11,20.57,27.31,34.49,41.75,50.51],OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
// P1
rumble(A(0,1.0),A(3,6.4)-A(0,1.0),.35);
[1.3,1.9,2.6,3.3].forEach((s,i)=>clink(A(0,s),.8-i*.1));thud(A(0,1.1),.8);crack(A(0,2.0),.6);
whoosh(A(0,4.0),.35,.7);[4.5,4.9,5.3].forEach(s=>step(A(0,s),.7));pop(A(0,5.85),1.2);buzz(A(0,5.9),.6);
whoosh(T[1]-.32,.45,1);
// P2
[1.75,2.25,2.85].forEach(s=>thud(A(1,s+.45),.9));whoosh(A(1,1.35),.3,.6);
thud(A(1,3.6),1);shatter(A(1,3.65),.6);crack(A(1,3.7),.5);
// P3
whoosh(A(2,.3),1.0,.5);[.5,.8,1.1].forEach(s=>step(A(2,s),.5));thud(A(2,2.05),.7);clink(A(2,2.1),.7);
pop(A(2,2.8),1);pop(A(2,6.5),.8);
// P4
creak(A(3,.1),.6,.8);crack(A(3,3.65),1);shatter(A(3,4.45),1);creak(A(3,5.15),1.0,1.2);thud(A(3,6.4),1.2);pop(A(3,5.4),.6);
whoosh(T[4]-.32,.45,1);
// P5
rumble(A(4,0.45),.8,.35);
click(A(4,1.85),1.6);{const n=noise(.5);hp(n,2000);env(n,.01,.3);add(A(4,1.8),n,.08);}
swish(A(4,2.95));pop(A(4,3.25),.6);
[3.95,4.35,4.75,5.15].forEach(s=>step(A(4,s),.6));buzz(A(4,5.55),.9);
[6.45,6.8,7.1].forEach(s=>step(A(4,s),.7));whoosh(T[5]-.32,.45,1);
// P6
bell(A(5,.05),880,.35);
[.4,.8,1.2].forEach(s=>step(A(5,s),.4));
zap(A(5,1.95),1);zap(A(5,2.3),.8);crumble(A(5,2.9),1);
whoosh(A(5,3.5),.8,.7);sea(A(5,3.4),3.6,.9);whoosh(A(5,5.1),.9,.5);
[5.4,5.8,6.2,6.6].forEach(s=>step(A(5,s),.35));
// P7
blip(T[6]+.02,true,1);
for(let i=0;i<64;i+=2)tick(A(6,.6)+i*(2.3/64));
bell(A(6,2.95),1046,.6);
[[5.0,660],[5.75,784],[6.6,988]].forEach(([s,f])=>{pop(A(6,s),.7);bell(A(6,s),f,.5);});
whoosh(A(6,7.3),1.2,.4);blip(T[7]-.55,false,.8);

let pk=0;for(const v of out)pk=Math.max(pk,Math.abs(v));const g=.9/pk;
const b=Buffer.alloc(44+N*2);b.write('RIFF',0);b.writeUInt32LE(36+N*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*2,40);
for(let i=0;i<N;i++)b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(out[i]*g*32767))),44+i*2);
fs.writeFileSync(new URL('./sfx.wav',import.meta.url),b);console.log('sfx.wav',DUR,'s peak',pk.toFixed(2));
