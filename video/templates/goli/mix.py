import json,subprocess
T=json.load(open('timing.json')); END=T['END']
vox=[('vc/01.mp3',0.15,1.0),('pop.wav',0,.6),('pop.wav',.3,.6)]
for x in T['QA']:
    vox+=[('boop.wav',x['q0']+.05,.8),('dhin.wav',x['a0'],.9),(f"vc/{x['clip']}.mp3",x['a0']+.05,1.15)]
    if x['same']: vox+=[('sweep.wav',x['a0']+1.0,.9)]
vox+=[('whoosh.wav',T['CH'],.5),('vc/07.mp3',T['CHV'],1.0),('vc/08.mp3',T['TWV'],1.15),('dhin.wav',T['ENDC'],1.0),('ding.wav',T['ENDC']+.05,.6)]
a=['ffmpeg','-v','error','-y'];f=[];L=[]
for k,(fn,t,v) in enumerate(vox):
    a+=['-i',fn]; f.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=mono,volume={v},adelay={int(t*1000)}:all=1[a{k}]'); L.append(f'[a{k}]')
n=len(vox); a+=['-i','music.mp3','-i','groove.wav']
f.append(''.join(L)+f'amix=inputs={n}:normalize=0,apad,atrim=0:{END},asplit=2[vox][key]')
f.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:{END},volume='if(between(t,{T['TW']},{T['ENDC']}),0.0,0.22)':eval=frame,afade=t=in:d=0.3,afade=t=out:st={END-1}:d=1[mus]")
f.append(f"[{n+1}:a]aresample=48000,aformat=channel_layouts=mono,volume=0.55,adelay={int(T['TW']*1000)}:all=1,apad,atrim=0:{END}[grv]")
f.append('[mus][grv]amix=inputs=2:normalize=0[bed]')
f.append('[bed][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck]')
f.append('[vox][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(a+['-filter_complex',';'.join(f),'-map','[out]','-ac','2','-ar','48000','audio.wav'],check=True)
