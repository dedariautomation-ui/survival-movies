// node thumb.mjs <html> <out.png> [query]  — tangkapan 1920×1080 PNG pada t=1 (dikecilkan ke 1280×720 oleh ffmpeg)
import {createRequire} from 'module';import os from 'os';
const puppeteer=createRequire(os.homedir()+'/.local/render-tools/')('puppeteer-core');
const [pg,out,qs='']=process.argv.slice(2);
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1920,height:1080,deviceScaleFactor:1});
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
await p.goto('file://'+pg+'?clean=1&'+qs);await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
await p.evaluate(()=>window.OPENER.seek(1));await p.screenshot({path:out,type:'png'});
setTimeout(()=>process.exit(0),300);b.close();
