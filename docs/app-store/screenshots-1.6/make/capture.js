// Raw app screens for the 1.6 App Store set, captured in native-app mode (no test tag, no website wording).
const {chromium}=require('playwright');const fs=require('fs');
const OUT=__dirname+'/raw';fs.mkdirSync(OUT,{recursive:true});
const DEV={phone:{viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true},ipad:{viewport:{width:820,height:1180},deviceScaleFactor:2,isMobile:true,hasTouch:true}};
const prep=`document.documentElement.classList.remove('landing');document.querySelectorAll('.os').forEach(e=>e.remove());
 PL.list && PL.list[0] && (PL.list[0].name='Anu'); try{me().name='Anu'}catch(e){}
 P.level='big';P.lvPicked=true;P.romBy={little:true,big:true};P.xp=148;P.sound=true;
 ['greet','respect-family','kitchen-tummy','veggies'].forEach(i=>P.stars['big:'+i]=3);
 P.chOpen={};CHAPTERS.forEach(c=>P.chOpen[c.id]=1);S.askName=false;S.players=false;save();savePlayers&&savePlayers();`;
const SHOTS=[
 ['01-opener',`P.chOpen={};CHAPTERS.forEach(c=>{if(c.id!=='nature')P.chOpen[c.id]=1});save();startLesson(chVisLessons(CHAPTERS.find(c=>c.id==='nature'))[0].id);`,async p=>{for(let i=0;i<3;i++){await p.click('[data-chospot="'+i+'"]');await p.waitForTimeout(250)}await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0))}],
 ['02-couch',`startCouch('home-animals');`,async p=>{await p.waitForTimeout(800)}],
 ['03-voices',`S.screen='voices';render();scrollTo(0,0);`,null],
 ['04-car',`startCar();`,null],
 ['05-postcard',`openShareCard('c:home');`,async p=>{await p.waitForTimeout(2500)}],
 ['06-home',`S.screen='map';render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(600);await p.evaluate(()=>{const e=document.querySelector('.nw-scene.here')||document.querySelector('.nw-scene');e&&scrollTo(0,e.getBoundingClientRect().top+scrollY-140)});await p.waitForTimeout(600);await p.evaluate(()=>{document.body.classList.remove('show-mini');document.querySelectorAll('.play-fab').forEach(e=>e.remove())})}],
 ['07-lesson',`startLesson('greet',true);const i=S.queue.findIndex(q=>q.type==='match');if(i>=0){S.queue=S.queue.slice(i)};render();scrollTo(0,0);`,null],
 ['08-play',`S.screen='map';S.play=true;render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(500);await p.evaluate(()=>{const e=document.querySelector('.gotd');e&&scrollTo(0,e.getBoundingClientRect().top+scrollY-235)})}],
 ['09-pride',`const ch=CHAPTERS.find(c=>c.id==='home');const ls=chVisLessons(ch);ls.forEach(l=>P.stars['big:'+l.id]=3);const last=ls[ls.length-1];delete P.stars['big:'+last.id];save();startLesson(last.id,true);S.queue=[];S.mistakes=0;nextStep();`,async p=>{await p.waitForTimeout(3600);await p.evaluate(()=>{document.querySelectorAll('.confetti').forEach(e=>e.remove());const e=document.querySelector('.ch-pride');e&&scrollTo(0,e.getBoundingClientRect().top+scrollY-90)});await p.waitForTimeout(400)}],
 ['10-story',`const t=TALES.find(t=>t.id==='tiku');S.story=allStories().indexOf(t);S.page=7;S.screen='story';render();scrollTo(0,0);`,async p=>{await p.waitForTimeout(900)}],
];
(async()=>{const b=await chromium.launch({args:['--host-resolver-rules=MAP app.example 127.0.0.1:8766']});
for(const [dn,dev] of Object.entries(DEV)){
 for(const [name,js,after] of SHOTS){
  const c=await b.newContext({...dev,serviceWorkers:'block'});
  await c.addInitScript(()=>{const R=Date,off=new R('2026-12-16T10:20:00').getTime()-R.now();class D extends R{constructor(...a){super(...(a.length?a:[R.now()+off]))}static now(){return R.now()+off}};window.Date=D;
   window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{App:{addListener(){}}}};
   HTMLMediaElement.prototype.play=function(){setTimeout(()=>{this.onended&&this.onended()},100);return Promise.resolve()};try{localStorage.setItem('sn-open','1');localStorage.setItem('sn-pass',JSON.stringify({until:Date.now()+300*864e5,id:'yearly'}))}catch(e){}});
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(8000);
  await p.goto('http://app.example/');await p.waitForTimeout(1500);
  await p.evaluate(prep);await p.evaluate(js);await p.waitForTimeout(700);
  if(after)await after(p);
  await p.evaluate(()=>document.querySelectorAll('.os').forEach(e=>e.remove()));
  await p.screenshot({path:`${OUT}/${dn}-${name}.png`});
  console.log(dn,name,errs.length?errs[0]:'ok');await c.close();
 }}
await b.close()})();
