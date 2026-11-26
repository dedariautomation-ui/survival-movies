// node export-l.mjs <bab.html> <outdir> <startFrame> <endFrame>  — frame JPEG 1920×1080, 30 fps
import {createRequire} from 'module';import os from 'os';import fs from 'fs';
const puppeteer=createRequire(os.homedir()+'/.local/render-tools/')('puppeteer-core');
const [pg,out,s,e]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files','--force-device-scale-factor=1']});
const p=await b.newPage();await p.setViewport({width:1920,height:1080,deviceScaleFactor:1});
await p.goto('file://'+pg+'?clean=1');await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:60000});
for(let f=+s;f<+e;f++){await p.evaluate(t=>window.OPENER.seek(t),f/30);await p.screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});}
console.log('done',s,e);
// b.close() kadang menggantung ±16 menit di Mac ini; beri 5 detik lalu paksa keluar
await Promise.race([b.close(),new Promise(r=>setTimeout(r,5000))]);try{b.process()?.kill('SIGKILL');}catch(_){}
process.exit(0);
