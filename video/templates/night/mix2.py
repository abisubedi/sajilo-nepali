import json,subprocess
T=json.load(open('timing.json')); END=T['END']
vox=[('vc/hook.mp3',0.1,1.0),('pop.wav',0,.6),('pop.wav',2.1,.7)]
for i,c in enumerate(T['W']):
    t=T['WS']+i*T['WD']; vox+=[('pop.wav',t,.7),(f'vc/{c}.mp3',t+.05,1.15)]
for i,c in enumerate(T['LN']):
    t=T['LS']+i*T['LD']; vox+=[('whoosh.wav',t,.45),(f'vc/{c}.mp3',t+.4,1.15)]
vox+=[('ding.wav',T['ENDC'],.6)]
a=['ffmpeg','-v','error','-y'];f=[];L=[]
for k,(fn,t,v) in enumerate(vox):
    a+=['-i',fn]; f.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=mono,volume={v},adelay={int(t*1000)}:all=1[a{k}]'); L.append(f'[a{k}]')
n=len(vox); a+=['-i','music.mp3']
f.append(''.join(L)+f'amix=inputs={n}:normalize=0,apad,atrim=0:{END},asplit=2[vox][key]')
f.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:{END},volume=0.24,afade=t=in:d=0.3,afade=t=out:st={END-1.2}:d=1.2[mus]")
f.append('[mus][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck]')
f.append('[vox][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(a+['-filter_complex',';'.join(f),'-map','[out]','-ac','2','-ar','48000','audio.wav'],check=True)
