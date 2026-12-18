const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+__dirname+'/reel.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const T=await p.evaluate(()=>window.TIMING);fs.writeFileSync('timing.json',JSON.stringify(T));
const mode=process.argv[2];
if(mode==='preview'){for(const t of JSON.parse(process.argv[3])){await p.evaluate(t=>render(t),t);await p.waitForTimeout(150);await p.screenshot({path:`prev-${t.toFixed(1)}.jpg`,quality:80,type:'jpeg'})}}
else{fs.mkdirSync('frames',{recursive:true});const fps=30,n=Math.round(T.END*fps);
for(let f=0;f<n;f++){await p.evaluate(t=>render(t),f/fps);if(f%30==0)await p.waitForTimeout(30);await p.screenshot({path:`frames/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}}
await b.close()})();
