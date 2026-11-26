// node snap-l.mjs <index.html> <outdir> t1 t2 ...   — cuplikan 1920×1080 (diperkecil), query lewat env Q
import {createRequire} from 'module';import os from 'os';
const puppeteer=createRequire(os.homedir()+'/.local/render-tools/')('puppeteer-core');
import fs from 'fs';
const [page_,out,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage();await p.setViewport({width:1920,height:1080,deviceScaleFactor:+(process.env.SCALE||.4)});
p.on('pageerror',e=>console.log('PAGEERROR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text());});
await p.goto('file://'+page_+'?'+(process.env.Q||'clean=1'));await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
for(const t of ts){await p.evaluate(t=>window.OPENER.seek(t),+t);await p.screenshot({path:`${out}/t${(+t).toFixed(2).padStart(6,'0')}.jpg`,type:'jpeg',quality:80});}
await b.close();console.log('ok',ts.length);
