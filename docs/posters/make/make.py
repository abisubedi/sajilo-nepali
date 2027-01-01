"""Community poster: python3 docs/posters/make/make.py   -> docs/posters/*.pdf
Painting: hero.jpg in this folder (3:2, 2048 px or wider, pale cream empty sky in the top third). Replace it and run again."""
import segno, subprocess, pathlib, json
D=pathlib.Path(__file__).resolve().parent; R=D.parents[2]; OUT=D.parent
URL="https://sajilonepali.app/download"
qr=segno.make(URL,error='q',micro=False).svg_inline(scale=10,border=0,dark='#1f2a44',light=None,omitsize=True)
from PIL import Image
im=Image.open(D/'hero.jpg').convert('RGB'); w,h=im.size; k=min(w/1.5,h); im=im.crop((int(w/2-k*.75),int(h-k),int(w/2+k*.75),h)); w,h=im.size   # 3:2, keeping the bottom
m=Image.new('L',(1,h),255); [m.putpixel((0,y),max(0,min(255,int(255*(y-h*.02)/(h*.18))))) for y in range(int(h*.21))]
Image.composite(im,Image.new('RGB',(w,h),'#fbf4e4'),m.resize((w,h))).save(D/'hero-faded.png')
F=R/'public/fonts'; A=R/'art'
TABS=[("नमस्ते","namaste","Hello"),("खाएँ","khaaen","I ate"),("धन्यवाद","dhanyabaad","Thank you"),("पानी","paani","Water"),("मिठो छ","mitho chha","It's tasty"),("हजुरआमा","hajuraama","Grandma"),("माया","maayaa","Love")]
FLAGS="".join(f'<i style="background:{c}"></i>' for c in ['#2f6fd6','#ffffff','#e2453c','#2fa75a','#f6b71c']*5)
APPLE='<svg viewBox="0 0 24 24"><path fill="#fff" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.6zM14.1 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z"/></svg>'
PLAY='<svg viewBox="0 0 24 24"><path fill="#34a853" d="M4 2.6 13.6 12 4 21.4c-.4-.2-.6-.6-.6-1.1V3.7c0-.5.2-.9.6-1.1z"/><path fill="#fbbc04" d="m16.7 15.1-3.1-3.1 3.1-3.1 3.6 2c1 .6 1 1.6 0 2.2z"/><path fill="#ea4335" d="M4 21.4 13.6 12l3.1 3.1L5.3 21.6c-.5.3-.9.2-1.3-.2z"/><path fill="#4285f4" d="M4 2.6c.4-.4.8-.5 1.3-.2l11.4 6.5-3.1 3.1z"/></svg>'
def page(tabs):
    t="".join(f'<div class="tab"><div class="tq">{qr}</div><b>{n}</b><span>{r}</span><em>{e}</em><small>sajilonepali.app/<br>download</small></div>' for n,r,e in TABS)
    return f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url(file://{F}/baloo2-latin-983902.woff2);font-weight:400 800}}
@font-face{{font-family:B;src:url(file://{F}/baloo2-devanagari-e3e5fc.woff2);font-weight:400 800;unicode-range:U+0900-097F,U+200C-200D}}
@font-face{{font-family:N;src:url(file://{F}/nunito-latin-57f464.woff2);font-weight:400 900}}
@page{{size:8.5in 11in;margin:0}}*{{box-sizing:border-box;margin:0}}
body{{width:8.5in;height:11in;position:relative;overflow:hidden;background:#fbf4e4;color:#1f2a44;font-family:N,B,sans-serif;-webkit-print-color-adjust:exact}}
.art{{position:absolute;left:0;width:8.5in;top:{'2.05in' if tabs else '2.55in'};height:5.67in;background:url(file://{D}/hero-faded.png) center/100% 100%}}
h1{{position:absolute;left:.5in;right:.5in;top:.42in;font:800 {'.74in' if tabs else '.9in'}/.97 B;letter-spacing:-.01em}} h1 em{{font-style:normal;color:#c2412d}}
.ne{{position:absolute;left:.52in;top:{'1.94in' if tabs else '2.27in'};font:700 {'.27in' if tabs else '.3in'}/1.2 B;color:#1d4f9e}}
.bub{{position:absolute;background:#fff;border:.035in solid #1f2a44;border-radius:.28in}}
.bub:after{{content:"";position:absolute;bottom:-.2in;width:.3in;height:.3in;background:#fff;border:solid #1f2a44;border-width:0 .035in .035in 0;transform:rotate(45deg) skew(12deg,12deg)}}
.ask{{left:.5in;top:{'2.55in' if tabs else '2.95in'};padding:.13in .26in .15in}} .ask:after{{left:.8in;bottom:-.17in}}
.bub>*{{position:relative;z-index:1}}.ask b{{display:block;font:800 .44in/1.15 B}} .ask span{{font:700 .17in/1.2 N;color:#46536b}}
.ans{{right:.5in;top:{'2.05in' if tabs else '2.32in'};width:{'2.05in' if tabs else '2.3in'};padding:.17in .2in .12in;text-align:center;border-color:#c2412d}} .ans:after{{border-color:#c2412d;right:.75in;bottom:-.17in}}
.ans svg{{display:block;width:100%}} .ans p{{font:800 .18in/1.1 B;color:#c2412d;margin-top:.1in}}
.foot{{position:absolute;left:0;right:0;top:{'7.3in' if tabs else '8.02in'};height:{'1.7in' if tabs else '2.98in'};background:#1f2a44;color:#fff;padding:{'.22in .5in' if tabs else '.34in .5in 0'}}}
.flags{{position:absolute;left:0;right:0;top:0;height:.1in;display:flex}} .flags i{{flex:1}}
.pay{{font:800 {'.3in' if tabs else '.36in'}/1.12 B}} .pay em{{font-style:normal;color:#ffd166}} .pay i{{display:block;font:700 .17in/1.3 N;color:#cdd6ee}}
.row{{display:flex;gap:.28in;align-items:flex-start}} .l{{flex:1}} .l p{{font:600 {'.155in' if tabs else '.18in'}/1.4 N;margin-top:.07in;color:#e6ebf7}}
  .r{{width:{'2.5in' if tabs else '2.55in'};text-align:center}} .badges{{display:flex;flex-direction:{'row' if tabs else 'column'};gap:.1in}}
.bd{{display:flex;align-items:center;gap:.08in;background:#000;border:.012in solid #8d97b3;border-radius:.1in;padding:.06in {'.08in' if tabs else '.12in'};flex:1;text-align:left}} .bd svg{{width:{'.2in' if tabs else '.32in'};flex:none}} .bd span{{font:700 {'.12in' if tabs else '.22in'}/1.05 N;white-space:nowrap}} .bd small{{display:block;font:600 {'.06in' if tabs else '.095in'}/1.3 N}}
.url{{font:800 {'.16in' if tabs else '.19in'}/1.2 N;color:#ffd166;margin-top:.1in;white-space:nowrap}}
.brand{{position:absolute;left:.5in;right:.5in;bottom:.4in;border-top:.01in solid #5a678c;padding-top:.13in;display:flex;justify-content:space-between;align-items:baseline;font:600 .16in/1 N;color:#cdd6ee}} .brand b{{font:800 .27in/1 B;color:#fff}}
.tabs{{position:absolute;left:0;right:0;bottom:0;height:2in;display:flex;background:#fff}} .tab{{flex:1;border-left:.014in dashed #7a869e;text-align:center;padding:.1in .07in 0}} .tab:first-child{{border:0}}
.tq{{width:.82in;margin:0 auto .05in}} .tq svg{{display:block;width:100%}} .tab b{{display:block;font:800 .21in/1.2 B;white-space:nowrap}} .tab span,.tab em{{display:block;font:700 .12in/1.2 N;color:#c2412d;font-style:normal}} .tab em{{color:#46536b}} .tab small{{display:block;font:700 .1in/1.15 N;margin-top:.05in;color:#1d4f9e}}
</style><body><div class="art"></div>
<h1>Hajuraama asked.<br><em>Can they answer?</em></h1>
<div class="ne">हजुरआमासँग नेपालीमै बोलौँ।</div>
<div class="bub ask"><b>भात खायौ, नानी?</b><span>bhaat khaayau, naani? · Have you eaten, dear?</span></div>
<div class="bub ans">{qr}<p>Scan to learn<br>what to say</p></div>
<div class="foot"><div class="flags">{FLAGS}</div><div class="row"><div class="l"><div class="pay"><em>खाएँ, हजुरआमा!</em><i>khaaen, hajuraama!</i>“I ate, Grandma!”</div><p>Short, playful Nepali lessons with Pandu the red panda.<br>A warm Nepali voice. No ads. <b>Chapter 1 is free.</b></p></div>
<div class="r"><div class="badges"><div class="bd">{APPLE}<span><small>Download on the</small>App Store</span></div><div class="bd">{PLAY}<span><small>GET IT ON</small>Google Play</span></div></div><div class="url">sajilonepali.app/download</div></div></div>
{'' if tabs else '<div class="brand"><b>Sajilo Nepali · सजिलो नेपाली</b><span>Little learners 4–7 · Big learners 8 and up</span></div>'}</div>
{f'<div class="tabs">{t}</div>' if tabs else ''}</body>'''
for n,tabs in (('poster',0),): (D/f'{n}.html').write_text(page(tabs))
js="const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(['poster'].map(async n=>{const p=await b.newPage();await p.goto('file://%s/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.pdf({path:'%s/Sajilo Nepali '+n+' - Letter.pdf',width:'8.5in',height:'11in',printBackground:true});}));await b.close()})()"%(D,OUT)
g=subprocess.run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()
import os; subprocess.run(['node','-e',js],check=True,env={**os.environ,'NODE_PATH':g}); print('ok')
