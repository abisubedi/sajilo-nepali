// Compose the 1.7 store screenshots: caption + the raw app screen in a device frame (1.4/1.6 style).
// node compose.js  →  ../app-store/*.jpg (App Store) and ../../../google-play/screenshots-1.7/*.jpg (Google Play)
const {chromium}=require('playwright');const fs=require('fs');
const RAW=__dirname+'/raw',AS=__dirname+'/../app-store',GP=__dirname+'/../../../google-play/screenshots-1.7';[AS,GP].forEach(d=>fs.mkdirSync(d,{recursive:true}));
// [file prefix, css width, css height, scale, raw kind, out dir, landscape?]
const SIZES=[['iphone-6.9',440,956,3,'phone',AS],['ipad-13',1032,1376,2,'ipad',AS],
 ['phone',360,640,3,'aphone',GP],['tablet-7in',600,960,2,'tab7',GP],['tablet-10in',1280,800,2,'tab10',GP,true]];
const C=[
 ['01-opener','STEP INSIDE','Step into','every chapter','Tap the glowing pictures and hear Pandu say each word','#0f5c63','#ffd166'],
 ['02-couch','FAMILY TIME','Two kids,','one screen','Couch mode: big and little learners play together','#c2412d','#ffe08a'],
 ['03-widget','NEW IN 1.7','A Nepali word','on your home screen',"Pandu's word of the day widget",'#5b3fc4','#ffd166'],
 ['04-progress','FOR GROWN-UPS','Watch their Nepali','grow every week','A weekly chart of the words they know','#2b7a4b','#ffe08a'],
 ['05-home','A WALK THROUGH NEPAL','From home to','the Himalaya','Every chapter is a painted scene on the trail','#1d4f9e','#ffd166'],
 ['06-lesson','LISTEN & TAP','Hear every word','in Nepali','Picture lessons for little and big learners','#e8f1ff','#1d4f9e','dark'],
 ['07-voices','GRANDPARENT BRIDGE','Hear Hajuraama','in every game','Record family cheers once. Your child hears them in the games','#5b3fc4','#ffd166'],
 ['08-play','NEW EVERY WEEK',"Pandu's challenge",'every Monday','Plus a game of the day and a whole Play Room','#2b7a4b','#ffe08a'],
 ['09-dark','NEW IN 1.7','Calm colours','for bedtime',"Dark colours, or follow the phone's setting",'#141f4a','#ffd34d'],
 ['10-story','STORIES','Picture stories','read in Nepali','Tap the pictures to hear the words. No ads, ever','#7a2f5a','#ffd6e8'],
];
const TAB_HOME=['05-home','MADE FOR TABLETS','More room','to explore','Pandu stays beside you as you walk through Nepal','#1d4f9e','#ffd166'];
const page=(w,h,kind,c,img,land)=>{const dark=c[7]==='dark',fg=dark?'#1f2a44':'#fff',sub=dark?'#3b4a66':'rgba(255,255,255,.88)';
 const RAWR={phone:844/390,aphone:844/390,ipad:1376/1032,tab7:960/600,tab10:800/1280}[kind],tablet=kind!=='phone'&&kind!=='aphone';
 let fw,fh,left,top,cap;
 if(land){fh=h*0.84;fw=fh/RAWR;if(fw>w*0.6){fw=w*0.6;fh=fw*RAWR}left=w-fw-w*0.04;top=(h-fh)/2;cap=`left:${w*0.04}px;width:${w*0.32}px;top:${h*0.28}px;text-align:left;padding:0`}
 else{fw=w*(tablet?0.78:0.8);fh=fw*RAWR;left=(w-fw)/2;top=h*(tablet?0.235:0.25);cap=`top:${h*0.045}px;left:0;right:0;text-align:center;padding:0 ${w*0.06}px`}
 const big=tablet?(land?54:62):38,bez=tablet?14:12,rad=tablet?36:46;
 return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
 @font-face{font-family:BalooD;src:url(file://${__dirname}/../../../../public/fonts/baloo2-devanagari-e3e5fc.woff2)}
 @font-face{font-family:BalooL;src:url(file://${__dirname}/../../../../public/fonts/baloo2-latin-983902.woff2)}
 *{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}
 body{background:${c[5]};font-family:BalooL,BalooD,system-ui,sans-serif;color:${fg};position:relative}
 .flags{position:absolute;top:0;left:0;right:0;height:${tablet?14:10}px;background:repeating-linear-gradient(90deg,#2f6fd6 0 ${w/15}px,#fff ${w/15}px ${2*w/15}px,#e2453c ${2*w/15}px ${3*w/15}px,#2fa75a ${3*w/15}px ${4*w/15}px,#f6b71c ${4*w/15}px ${5*w/15}px)}
 .cap{position:absolute;${cap}}
 .eb{font:800 ${tablet?20:14}px/1 system-ui,sans-serif;letter-spacing:.14em;opacity:.9;color:${dark?'#1d4f9e':c[6]}}
 h1{margin:${tablet?14:10}px 0 0;font-weight:800;font-size:${big}px;line-height:1.05}
 h1 span{display:block;color:${c[6]}}
 p{margin:${tablet?14:10}px 0 0;font:700 ${tablet?24:16}px/1.3 system-ui,sans-serif;color:${sub}}
 .ph{position:absolute;left:${left}px;top:${top}px;width:${fw}px;height:${fh}px;border-radius:${rad}px;background:#111;padding:${bez}px;box-shadow:0 18px 40px rgba(0,0,0,.28)}
 .ph img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:${rad-bez}px;display:block}
 </style></head><body><div class="flags"></div><div class="cap"><div class="eb">${c[1]}</div><h1>${c[2]}<span>${c[3]}</span></h1><p>${c[4]}</p></div>
 <div class="ph"><img src="data:image/png;base64,${img}"></div></body></html>`};
(async()=>{const b=await chromium.launch();
for(const [sz,w,h,dpr,kind,out,land] of SIZES){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr});const p=await ctx.newPage();
 for(let c of C){const f=`${RAW}/${kind}-${c[0]}.png`;if(!fs.existsSync(f))continue;
  if(c[0]==='05-home'&&!['phone','aphone'].includes(kind))c=TAB_HOME;
  await p.setContent(page(w,h,kind,c,fs.readFileSync(f).toString('base64'),land));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);
  await p.screenshot({path:`${out}/${sz}-${c[0]}.jpg`,type:'jpeg',quality:90});}
 await ctx.close();console.log(sz,'done')}
await b.close()})();
