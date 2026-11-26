/* ================= LAPISAN LANDSCAPE (long form 1920×1080) =================
   Dipasang setelah kode adegan. Butuh: tl (timeline episode), scenes, GL, LF (konfigurasi dari rakit.py).
   M = timeline induk (waktu video bab); tl episode berjalan di M − LF.lead. */
const q=new URLSearchParams(location.search);
const M=gsap.timeline({paused:true});
const stageEl=$('#stage');
const el=(cls,html='',par=stageEl)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;par.appendChild(d);return d;};
function applyAll(){scenes.forEach(s=>s.apply());}
scenes.forEach(s=>{s.ov=(LF.ov||{})[s.name]||{};});
if(!scenes.some(s=>s.g.style.display==='block'))scenes[0].g.style.display='block';   // episode lama: adegan pertama baru tampil lewat tl.set
const emph=s=>s.replace(/\*([^*]+)\*/g,'<em>$1</em>');

/* ---- geser kamera global saat kartu info tampil ---- */
function shiftCam(at,dx,d=.7){M.to(GL,{dx,duration:d,ease:'power2.inOut',onUpdate:applyAll},at);}

/* ---- subtitle ---- */
const subHost=el('lf-subs');
(LF.subs||[]).forEach(s=>{const d=el('lf-sub','<span>'+emph(s.txt)+'</span>',subHost);
  M.fromTo(d,{opacity:0,y:14},{opacity:1,y:0,duration:.16,ease:'power2.out',immediateRender:false},s.t0);
  M.to(d,{opacity:0,duration:.1,ease:'none'},Math.max(s.t0+.2,s.t1-.1));});

/* ---- chip bab ---- */
if(LF.chip){const c=el('lf-chip',`<b>${LF.chip.no}</b><span>${LF.chip.judul}</span>`);
  M.fromTo(c,{opacity:0,x:-40},{opacity:1,x:0,duration:.4,ease:'power3.out',immediateRender:false},LF.chip.t0);
  if(LF.chip.t1)M.to(c,{opacity:0,duration:.3},LF.chip.t1);}

/* ---- kartu info (pendalaman) ---- */
(LF.cards||[]).forEach(cd=>{const side=cd.side||'r';
  const c=el('lf-card '+(side==='l'?'kiri':'kanan'),`<div class="lf-card-j">${cd.judul}</div>`+cd.butir.map(b=>`<div class="lf-card-b"><i></i><p>${emph(b.txt)}</p></div>`).join(''));
  const sx=side==='l'?-80:80;
  M.fromTo(c,{opacity:0,x:sx},{opacity:1,x:0,duration:.5,ease:'power3.out',immediateRender:false},cd.t0);
  c.querySelectorAll('.lf-card-b').forEach((b,i)=>{M.fromTo(b,{opacity:0,x:30},{opacity:1,x:0,duration:.4,ease:'power3.out',immediateRender:false},cd.butir[i].t);
    M.fromTo(b.querySelector('i'),{scale:0},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},cd.butir[i].t+.05);});
  M.to(c,{opacity:0,x:sx*.6,duration:.3,ease:'power2.in'},cd.t1-.3);
  if(cd.shift){shiftCam(cd.t0-.1,side==='l'?cd.shift:-cd.shift);shiftCam(cd.t1-.45,0,.6);}});

/* ---- kartu judul bab ---- */
if(LF.title){const t=LF.title,d=el('lf-title',`<div class="lf-t-no">${t.no}</div><div class="lf-t-j" style="font-size:${Math.min(210,Math.round(2950/t.judul.length))}px">${t.judul}</div><div class="lf-t-s">${t.sub||''}</div>`);
  M.set(d,{opacity:1},0);
  M.fromTo(d.querySelector('.lf-t-no'),{opacity:0,y:30},{opacity:1,y:0,duration:.4,ease:'power3.out',immediateRender:false},.15);
  M.fromTo(d.querySelector('.lf-t-j'),{opacity:0,scale:1.25,filter:'blur(14px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.45,ease:'power3.out',immediateRender:false},.3);
  M.fromTo(d.querySelector('.lf-t-s'),{opacity:0,y:-20},{opacity:1,y:0,duration:.4,ease:'power3.out',immediateRender:false},.65);
  M.to(d,{opacity:0,duration:.4,ease:'power2.in'},t.t1-.4);M.set(d,{display:'none'},t.t1);}

/* ---- pudar masuk/keluar bab ---- */
{const f=el('lf-fade');M.fromTo(f,{opacity:1},{opacity:0,duration:.35,ease:'none',immediateRender:false},0);
  M.fromTo(f,{opacity:0},{opacity:1,duration:.3,ease:'none',immediateRender:false},LF.dur-.3);}
if(typeof LF_EXTRA==='function')LF_EXTRA(M,el);
M.to({},{duration:.01},LF.dur-.01);

/* ---- kontrol ---- */
function seek(t){tl.pause(Math.max(0,t-LF.lead),false);M.pause(t,false);applyAll();if(gsap.ticker.tick)gsap.ticker.tick();}
window.OPENER={W,H,DURATION:LF.dur,tl:M,ready:false,seek};
if(q.has('safe')){const o=document.createElement('div');o.style.cssText='position:absolute;left:96px;top:54px;right:96px;bottom:120px;outline:4px solid #39FF88;z-index:90;pointer-events:none';stageEl.appendChild(o);}
if(q.has('wide')){ /* debug cakupan latar: ?wide=<indeks adegan> */
  const k=+q.get('wide');scenes.forEach((s,i)=>{s.g.style.display=i===k?'block':'none';});const s=scenes[k];
  s.apply=()=>s.g.setAttribute('transform','translate(960,540) scale(.36) translate(-540,-1000)');s.apply();stageEl.style.background='#f0f';
  for(let x=-2000;x<=3200;x+=200){LN(`M ${x} -600 L ${x} 2600`,x%1000===0?'#f00':'#0008',x%1000===0?8:3,s.g);TX(x,400,String(x),70,'#f00',s.g);}
  for(let y=0;y<=2400;y+=200){LN(`M -2000 ${y} L 3200 ${y}`,'#0008',3,s.g);TX(-300,y,String(y),70,'#00f',s.g);}
  window.OPENER.seek=()=>{};}
Promise.all([document.fonts.load('900 100px "Archivo"'),document.fonts.load('italic 900 100px "Archivo"'),document.fonts.load('700 50px "Archivo"')]).catch(()=>{}).then(()=>document.fonts.ready).then(()=>{
  if(!q.has('wide'))seek(+(q.get('t')||0));window.OPENER.ready=true;
  if(q.has('play')){const a=new Audio(q.get('play'));let t0=performance.now()-(+(q.get('t')||0))*1000;a.currentTime=+(q.get('t')||0);a.play().catch(()=>{});
    const loop=()=>{const t=(performance.now()-t0)/1000;if(t<LF.dur){seek(t);requestAnimationFrame(loop);}};loop();}});
