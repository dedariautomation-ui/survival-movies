// SFX episode heatstroke — disintesis dari kode (tanpa file luar). node sfx.mjs → sfx.wav
import fs from 'fs';
const SR=44100,DUR=60.46,N=Math.ceil(SR*DUR),out=new Float32Array(N);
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

// --- bunyi khusus banjir ---
function rain(t0,d,g=1){const a=noise(d);hp(a,1400);lp(a,7000);for(let i=0;i<a.length;i++){const s=i/SR;a[i]*=.8+.2*Math.sin(s*1.3+Math.sin(s*.7));}env(a,.25,.3);add(t0,a,g*.55);
  for(let k=0;k<d*9;k++){const t=t0+Math.abs(rn())*d;add(t,tone(.03,3000+Math.abs(rn())*2500,2500,.008),g*.05);}}
function stream(t0,d,g=1,fc=900){const a=noise(d);lp(a,fc);hp(a,140);for(let i=0;i<a.length;i++){const s=i/SR;a[i]*=.7+.3*Math.sin(s*2.3)*Math.sin(s*.9+1);}env(a,.4,.5);add(t0,a,g*1.6);
  for(let k=0;k<d*5;k++){const t=t0+Math.abs(rn())*d,f=300+Math.abs(rn())*500;add(t,tone(.07,f,f*1.8,.03),g*.08);}}
function splash(t,g=1){const n=noise(.3);hp(n,350);lp(n,3200);env(n,.004,.22);add(t,n,g*.9);[.03,.09].forEach((d,i)=>add(t+d,tone(.06,500+i*250,1100+i*300,.025),g*.18));}
function thunder(t,g=1){const a=noise(1.8);lp(a,110);lp(a,140);for(let i=0;i<a.length;i++)a[i]*=14;env(a,.04,1.3);add(t+.05,a,g*.7);const c=noise(.25);hp(c,1200);env(c,.002,.2);add(t,c,g*.35);}
const powerDown=(t,g=1)=>{const a=tone(.7,240,40,.45,'saw');lp(a,1400);add(t,a,g*.22);};
function fan(t0,d,tOff,g=1){const n=Math.round((d)*SR),a=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const s=i/SR,k=s<tOff-t0?1:Math.max(0,1-(s-(tOff-t0))/1.3);ph+=2*Math.PI*(118*k+20)/SR;a[i]=(Math.sin(ph)+.4*Math.sin(ph*2))*k;}
  const w=noise(d);lp(w,700);for(let i=0;i<n;i++){const s=i/SR,k=s<tOff-t0?1:Math.max(0,1-(s-(tOff-t0))/1.3);w[i]*=k*2;}env(a,.3,.2);add(t0,a,g*.05);add(t0,w,g*.12);}
const knock=(t,g=1)=>{add(t,tone(.13,170,110,.035),g*.9);const n=noise(.03);lp(n,1600);env(n,.001,.025);add(t,n,g*.9);};
const zip=(t,d=.35,g=1)=>{for(let k=0;k<14;k++)click(t+k*d/14,g*.45);};
const ding=(t,g=1)=>bell(t,1568,g*.8);
const bloop=(t,g=1)=>add(t,tone(.09,480,950,.035),g*.22);
const rustle=(t,g=1)=>{const n=noise(.22);hp(n,2500);for(let i=0;i<n.length;i++)n[i]*=.5+.5*Math.sin(i/SR*90);env(n,.01,.12);add(t,n,g*.35);};

// --- bunyi khusus gas bocor ---
function hiss(t0,d,g=1){const a=noise(d);hp(a,3200);lp(a,9000);for(let i=0;i<a.length;i++){const s=i/SR;a[i]*=.85+.15*Math.sin(s*5);}env(a,.4,.6);add(t0,a,g*.35);}
function crackle(t0,d,g=1){for(let k=0;k<d*14;k++){const t=t0+Math.abs(rn())*d,n=noise(.01+Math.abs(rn())*.01);hp(n,900);env(n,.0005,.008);add(t,n,g*.25*(.4+Math.abs(rn())));}
  const a=noise(d);lp(a,300);env(a,.5,.5);add(t0,a,g*.4);}
const whoomp=(t,g=1)=>{const a=noise(.6);lp(a,500);for(let i=0;i<a.length;i++){const s=i/SR;a[i]*=Math.min(1,s/.08)*Math.exp(-s*4)*6;}add(t,a,g*.5);add(t,tone(.4,60,140,.2),g*.3);};
const dtmf=(t,f1,f2,g=1)=>{add(t,tone(.12,f1,f1,1),g*.12);add(t,tone(.12,f2,f2,1),g*.12);};
function ringback(t0,n,g=1){for(let k=0;k<n;k++){const a=tone(1.0,425,425,5);env(a,.02,.05);add(t0+k*1.6,a,g*.12);}}
const chirp=(t,g=1)=>{[0,.09,.2].forEach((d,i)=>add(t+d,tone(.07,3200+i*300,4300,.03),g*.12));};
const scrub=(t,d,g=1)=>{for(let k=0;k<d/.12;k++){const n=noise(.09);hp(n,1800);env(n,.01,.05);add(t+k*.12,n,g*.3);}};

// --- event episode (detik absolut, mengikuti koreografi heatstroke.js) ---
const T=[0,9.33,16.48,21.36,27.35,33.78,46.70,60.46],OFF=[.3,T[1],T[2],T[3],T[4],T[5],T[6]],A=(k,s)=>OFF[k]+s;
function amb(t0,d,g=1){const a=noise(d);lp(a,500);hp(a,120);env(a,.5,.5);add(t0,a,g*.5);}
function cicada(t0,d,g=1){const a=noise(d);hp(a,4200);lp(a,6500);for(let i=0;i<a.length;i++){const s=i/SR;a[i]*=.55+.45*Math.sin(s*2*Math.PI*14)*Math.sin(s*.8+1);}env(a,.6,.6);add(t0,a,g*.22);}
amb(0,T[6],.35);cicada(0,T[2],.8);cicada(T[5],8.6,.8);amb(A(6,12.62),1.6,.35);
// P1
for(let k=0;k<4;k++)rustle(.3+k*.42,.6);bell(A(0,.1),880,.25);
for(let k=0;k<5;k++)tick(A(0,1.4)+k*.3,1);whoosh(A(0,1.3),.4,.5);pop(A(0,2.85),.6);
[0,1,2].forEach(k=>{bloop(A(0,3.5)+k*.22,.8);bloop(A(0,4.2)+k*.22,.6);});
whoosh(A(0,5.3),.6,.6);pop(A(0,5.6),.6);for(let k=0;k<12;k++)tick(A(0,5.8)+k*.1,.8);pop(A(0,7.71),1.2);buzz(A(0,7.75),.6);
// P2
whoosh(T[1]-.32,.45,1);bloop(A(1,.2),.6);[0,1,2,3].forEach(k=>{step(A(1,2.0)+k*.39,.6);step(A(1,2.2)+k*.39,.5);});
whoosh(A(1,3.8),.4,.5);whoosh(A(1,4.1),.5,.9);thud(A(1,4.8),.35);pop(A(1,5.4),.7);ding(A(1,5.45),.7);
// P3
whoosh(T[2]-.05,.4,.6);pop(A(2,.9),.6);ding(A(2,.95),.5);swish(A(2,2.0),.5);[0,1,2].forEach(k=>bloop(A(2,2.9)+k*.25,.9));
pop(A(2,3.65),.8);rustle(A(2,3.7),.9);chirp(A(2,3.9),.6);
// P4
whoosh(T[3]-.32,.45,1);pop(A(3,.2),.5);scrub(A(3,2.0),1.2,.8);hiss(A(3,2.0),.3,1.2);hiss(A(3,2.5),.3,1.2);pop(A(3,3.0),.6);rustle(A(3,3.05),.7);
for(let k=0;k<6;k++)whoosh(A(3,4.05)+k*.44,.3,.45);blip(A(3,4.3),false,.4);chirp(A(3,5.0),.5);
// P5
whoosh(T[4]-.05,.4,.6);pop(A(4,.3),.6);for(let k=0;k<20;k++)tick(A(4,.6)+k*.1,1);pop(A(4,2.3),.6);chirp(A(4,2.35),.6);
for(let k=0;k<6;k++)tick(A(4,3.4)+k*.08,1.3);buzz(A(4,3.45),.4);swish(A(4,4.2),.5);pop(A(4,4.4),.8);[[1209,697],[1336,770]].forEach(([a,b],i)=>dtmf(A(5,0)-1.0+i*.18,a,b,.8));
// P6
whoosh(T[5]-.05,.4,.6);whoosh(A(5,.5),1.2,.3);pop(A(5,2.2),.7);buzz(A(5,2.25),.4);
[0,1,2].forEach(k=>{pop(A(5,3.06)+k*.1,.5);add(A(5,3.1)+k*.12,tone(.25,700-k*80,350,.12),.15);});
for(let k=0;k<8;k++)knock(A(5,3.8)+k*.1,.35);whoosh(A(5,4.85),.45,.8);thud(A(5,5.4),1.3);crumble(A(5,5.45),.4);
pop(A(5,6.15),.7);for(let k=0;k<4;k++)buzz(A(5,6.4)+k*.0,0);for(let k=0;k<8;k++)add(A(5,6.4)+k*.3,tone(.15,1100,1100,.08),.18);
swish(A(5,7.3),.5);[[1209,697],[1209,697],[1477,852]].forEach(([a,b],i)=>dtmf(A(5,7.45)+i*.18,a,b,1));pop(A(5,7.5),.7);ringback(A(5,7.9),1,1);
whoosh(A(5,8.6),.45,1);for(let k=0;k<5;k++)whoosh(A(5,10.0)+k*.44,.3,.4);hiss(A(5,10.1),.35,1.2);hiss(A(5,10.7),.35,1.2);
pop(A(5,11.2),.7);pop(A(5,11.5),1);buzz(A(5,11.54),.7);
// P7
blip(T[6]+.05,true,.9);pop(A(6,.3),.6);for(let k=0;k<5;k++)blip(A(6,1.7)+k*.45,true,.35+k*.06);bell(A(6,3.9),1318,.35);
pop(A(6,4.3),.6);for(let k=0;k<14;k++)tick(A(6,4.5)+k*.1,1);blip(A(6,6.3),true,.6);
[0,1,2,3].forEach(i=>click(A(6,6.4)+i*.09,1));[[7.58,660],[8.57,784],[9.48,880],[10.43,988]].forEach(([s,f])=>{pop(A(6,s),.7);bell(A(6,s),f,.5);});
whoosh(A(6,12.58),.45,1);

let pk=0;for(const v of out)pk=Math.max(pk,Math.abs(v));const g=.9/pk;
const b=Buffer.alloc(44+N*2);b.write('RIFF',0);b.writeUInt32LE(36+N*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*2,40);
for(let i=0;i<N;i++)b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(out[i]*g*32767))),44+i*2);
fs.writeFileSync(new URL('./sfx.wav',import.meta.url),b);console.log('sfx.wav',DUR,'s peak',pk.toFixed(2));
