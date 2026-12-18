// usage: node render_np.cjs data.json preview "[1,2]"  |  node render_np.cjs data.json full
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const data=JSON.parse(fs.readFileSync(process.argv[2]));const mode=process.argv[3];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.addInitScript(d=>{window.__DATA=d},data);
await p.goto('file://'+__dirname+'/template.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const T=await p.evaluate(()=>window.TIMING);fs.writeFileSync(data.id+'.timing.json',JSON.stringify(T));
if(mode==='preview'){for(const t of JSON.parse(process.argv[4])){await p.evaluate(t=>render(t),t);await p.waitForTimeout(120);await p.screenshot({path:`np-${t.toFixed(1)}.jpg`,type:'jpeg',quality:80})}}
else{const dir='frames-'+data.id;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);const n=Math.round(T.END*30);
for(let f=0;f<n;f++){await p.evaluate(t=>render(t),f/30);if(f%30==0)await p.waitForTimeout(25);await p.screenshot({path:`${dir}/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}}
await b.close()})();
