// Raw app screens for the 1.7 App Store and Google Play sets, captured in native-app mode (no test tag, no website wording).
// Serve public/ on 127.0.0.1:8766 first (python3 -m http.server 8766 in public/), then: node capture.js
const {chromium}=require('playwright');const fs=require('fs');
const OUT=__dirname+'/raw';fs.mkdirSync(OUT,{recursive:true});
const T=(w,h,d)=>({viewport:{width:w,height:h},deviceScaleFactor:d,isMobile:true,hasTouch:true});
const DEV={phone:[T(390,844,3),'ios'],ipad:[T(1032,1376,2),'ios'],aphone:[T(390,844,3),'android'],tab7:[T(600,960,2),'android'],tab10:[T(1280,800,2),'android']};
const prep=`document.documentElement.classList.remove('landing');document.querySelectorAll('.os').forEach(e=>e.remove());
 PL.list && PL.list[0] && (PL.list[0].name='Anu'); try{me().name='Anu'}catch(e){}
 P.level='big';P.lvPicked=true;P.romBy={little:true,big:true};P.xp=148;P.sound=true;
 ['greet','respect-family','kitchen-tummy','veggies'].forEach(i=>P.stars['big:'+i]=3);
 P.chOpen={};CHAPTERS.forEach(c=>P.chOpen[c.id]=1);S.askName=false;S.players=false;S.whatsNew=false;
 const G={};let w=6;for(let i=7;i>=0;i--){const d=weekStart();d.setDate(d.getDate()-7*i);w+=[5,7,4,8,6,9,5,7][7-i];G[dayKey(d)]={w,l:[2,3,1,3,2,4,2,3][7-i]}};P.grow=G;
 save();savePlayers&&savePlayers();`;
const SHOTS=[
 ['01-opener',`P.chOpen={};CHAPTERS.forEach(c=>{if(c.id!=='nature')P.chOpen[c.id]=1});save();startLesson(chVisLessons(CHAPTERS.find(c=>c.id==='nature'))[0].id);`,async p=>{for(let i=0;i<3;i++){await p.click('[data-chospot="'+i+'"]');await p.waitForTimeout(250)}await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0))}],
 ['02-couch',`startCouch('home-animals');`,async p=>{await p.waitForTimeout(800)}],
 ['03-widget',null,null,'phones'],
 ['04-progress',`openTabPage('grown');`,async p=>{await p.waitForTimeout(600);await p.evaluate(()=>{const e=document.querySelector('.grow-card');e&&scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth>=900?120:150))});await p.waitForTimeout(400)}],
 ['05-home',`S.screen='map';render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(600);await p.evaluate(()=>{if(innerWidth<900){const e=document.querySelector('.nw-scene.here')||document.querySelector('.nw-scene');e&&scrollTo(0,e.getBoundingClientRect().top+scrollY-140)}});await p.waitForTimeout(600);await p.evaluate(()=>{document.body.classList.remove('show-mini');document.querySelectorAll('.play-fab').forEach(e=>e.remove())})}],
 ['06-lesson',`startLesson('greet',true);const i=S.queue.findIndex(q=>q.type==='match');if(i>=0){S.queue=S.queue.slice(i)};render();scrollTo(0,0);`,null],
 ['07-voices',`S.screen='voices';render();scrollTo(0,0);`,null],
 ['08-play',`S.screen='map';S.play=true;render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(500);await p.evaluate(()=>{const e=document.querySelector('.gotd');e&&scrollTo(0,e.getBoundingClientRect().top+scrollY-235)})}],
 ['09-dark',`localStorage.setItem('sn-theme','dark');S.screen='map';render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(700);await p.evaluate(()=>{document.body.classList.remove('show-mini');document.querySelectorAll('.play-fab').forEach(e=>e.remove())})}],
 ['10-story',`const t=TALES.find(t=>t.id==='tiku');S.story=allStories().indexOf(t);S.page=7;S.screen='story';render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(900)}],
];
(async()=>{const b=await chromium.launch({args:['--host-resolver-rules=MAP app.example 127.0.0.1:8766']});
const ONLY=(process.env.DEVS||'').split(',').filter(Boolean);
for(const [dn,[dev,plat]] of Object.entries(DEV)){ if(ONLY.length&&!ONLY.includes(dn)) continue;
 for(const [name,js,after,only] of SHOTS){
  const phone=dn==='phone'||dn==='aphone'; if(only==='phones'&&!phone) continue; const pick=process.argv.slice(2); if(pick.length&&!pick.includes(name)) continue;
  const c=await b.newContext({...dev,serviceWorkers:'block'});const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  if(!js){await p.goto('file://'+__dirname+'/widget-home.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:`${OUT}/${dn}-${name}.png`});console.log(dn,name,'ok');await c.close();continue;}
  await c.addInitScript(plat=>{const R=Date,off=new R('2026-12-16T10:20:00').getTime()-R.now();class D extends R{constructor(...a){super(...(a.length?a:[R.now()+off]))}static now(){return R.now()+off}};window.Date=D;
   window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>plat,Plugins:{App:{addListener(){},minimizeApp(){}},SystemBars:{setStyle:()=>Promise.resolve()}}};
   HTMLMediaElement.prototype.play=function(){setTimeout(()=>{this.onended&&this.onended()},100);return Promise.resolve()};try{localStorage.setItem('sn-open','1');localStorage.setItem('sn-wn','1.7');localStorage.removeItem('sn-theme');localStorage.setItem('sn-pass',JSON.stringify({until:Date.now()+300*864e5,id:'yearly'}))}catch(e){}},plat);
  await p.goto('http://app.example/');await p.waitForTimeout(1500);
  await p.evaluate(prep);await p.evaluate(js);await p.waitForTimeout(700);
  if(after)await after(p);
  await p.evaluate(()=>document.querySelectorAll('.os, .sheet-back, .wn-sheet').forEach(e=>e.remove()));
  await p.screenshot({path:`${OUT}/${dn}-${name}.png`});
  console.log(dn,name,errs.length?errs[0]:'ok');await c.close();
 }}
await b.close()})();
