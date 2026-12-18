// Compose the 1.6 App Store screenshots: caption + the raw app screen in a phone/tablet frame, in the 1.4 style.
const {chromium}=require('playwright');const fs=require('fs');
const RAW=__dirname+'/raw',OUT=process.argv[2]||__dirname+'/out';fs.mkdirSync(OUT,{recursive:true});
const SIZES=[['iphone-6.9',440,956,3,'phone'],['iphone-6.3',402,874,3,'phone'],['iphone-6.1',393,852,3,'phone'],['ipad-13',1032,1376,2,'ipad']];
const C=[
 ['01-opener','NEW IN 1.6','Step into','every chapter','Tap the glowing pictures and hear Pandu say each word','#0f5c63','#ffd166'],
 ['02-couch','FAMILY TIME','Two kids,','one screen','Couch mode: big and little learners play together','#c2412d','#ffe08a'],
 ['03-voices','GRANDPARENT BRIDGE','Hear Hajuraama','in every game','Record family cheers once. Your child hears them in the games','#5b3fc4','#ffd166'],
 ['04-car','ROAD TRIPS','Learn Nepali','in the car','Hands-free questions, at a relaxed or quick pace','#d9622b','#fff1c1'],
 ['05-postcard','KEEPSAKES','Send a postcard','to Hajuraama','Painted cards with the words your child learned','#b5541a','#ffe7a8'],
 ['06-home','A WALK THROUGH NEPAL','From home to','the Himalaya','Every chapter is a painted scene on the trail','#1d4f9e','#ffd166'],
 ['07-lesson','LISTEN & TAP','Hear every word','in Nepali','Picture lessons for little and big learners','#e8f1ff','#1d4f9e','dark'],
 ['08-play','NEW EVERY WEEK',"Pandu's challenge",'every Monday','Plus a game of the day and a whole Play Room','#2b7a4b','#ffe08a'],
 ['09-pride','REAL LIFE','Say it at home','today','Each chapter ends with a sentence to use with family','#0f5c63','#ffd166'],
 ['10-story','NEW STORY','Picture stories','read in Nepali','Tap the pictures to hear the words. No ads, ever','#7a2f5a','#ffd6e8'],
];
const page=(w,h,kind,c,img)=>{const dark=c[7]==='dark',fg=dark?'#1f2a44':'#fff',sub=dark?'#3b4a66':'rgba(255,255,255,.88)';
 const tablet=kind==='ipad',fw=tablet?w*0.78:w*0.8,ratio=tablet?1180/820:844/390,fh=fw*ratio,bez=tablet?14:12,rad=tablet?36:46;
 return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
 @font-face{font-family:B;src:local('Baloo 2')}
 *{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}
 body{background:${c[5]};font-family:'Baloo 2','Nunito',system-ui,sans-serif;color:${fg};position:relative}
 .flags{position:absolute;top:0;left:0;right:0;height:${tablet?14:10}px;background:repeating-linear-gradient(90deg,#2f6fd6 0 ${w/15}px,#fff ${w/15}px ${2*w/15}px,#e2453c ${2*w/15}px ${3*w/15}px,#2fa75a ${3*w/15}px ${4*w/15}px,#f6b71c ${4*w/15}px ${5*w/15}px)}
 .cap{position:absolute;top:${h*0.045}px;left:0;right:0;text-align:center;padding:0 ${w*0.06}px}
 .eb{font:800 ${tablet?20:14}px/1 system-ui,sans-serif;letter-spacing:.14em;opacity:.9;color:${dark?'#1d4f9e':c[6]}}
 h1{margin:${tablet?14:10}px 0 0;font-weight:800;font-size:${tablet?62:38}px;line-height:1.05}
 h1 span{display:block;color:${c[6]}}
 p{margin:${tablet?14:10}px 0 0;font:700 ${tablet?24:16}px/1.3 system-ui,sans-serif;color:${sub}}
 .ph{position:absolute;left:${(w-fw)/2}px;top:${h*(tablet?0.235:0.25)}px;width:${fw}px;height:${fh}px;border-radius:${rad}px;background:#111;padding:${bez}px;box-shadow:0 18px 40px rgba(0,0,0,.28)}
 .ph img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:${rad-bez}px;display:block}
 </style></head><body><div class="flags"></div><div class="cap"><div class="eb">${c[1]}</div><h1>${c[2]}<span>${c[3]}</span></h1><p>${c[4]}</p></div>
 <div class="ph"><img src="data:image/png;base64,${img}"></div></body></html>`};
(async()=>{const b=await chromium.launch();
for(const [sz,w,h,dpr,kind] of SIZES){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr});const p=await ctx.newPage();
 for(const c of C){const img=fs.readFileSync(`${RAW}/${kind}-${c[0]}.png`).toString('base64');
  await p.setContent(page(w,h,kind,c,img));await p.waitForTimeout(150);
  await p.screenshot({path:`${OUT}/${sz}-${c[0]}.jpg`,type:'jpeg',quality:92});}
 await ctx.close();console.log(sz,'done')}
await b.close()})();
