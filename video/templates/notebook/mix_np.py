import json,subprocess,sys
d=json.load(open(sys.argv[1])); T=json.load(open(d['id']+'.timing.json')); END=T['END']
ev=[]
for s,tm in zip(d['scenes'],T['scenes']):
    t=tm['t']
    if s['type']=='title':
        ev+=[(s['hookClip'],t,1.0),('pop.wav',t+.2,.7),('ding.wav',t+s['wordAt'],.55),(s['wordClip'],t+s['wordAt']+.03,1.15)]
    elif s['type']=='phrase':
        ev+=[('pop.wav',t,.9),('whoosh.wav',t+.1,.5),(s['clip'],t+.45,1.1)]
    elif s['type']=='dontsay':
        ev+=[('whoosh.wav',t,.5),(s['vo'],t+.1,1.0),('buzz.wav',t+s['noAt'],.6),('ding.wav',t+s['yesAt'],.55),(s['yesClip'],t+s['yesClipAt'],1.15)]
    elif s['type']=='quiz':
        ev+=[('pop.wav',t,.9),('ding.wav',t+s['revealAt'],.6),(s['answerClip'],t+s['revealAt']+.03,1.15)]
a=['ffmpeg','-v','error','-y'];f=[];L=[]
for k,(fn,t,v) in enumerate(ev):
    a+=['-i',fn]; f.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=mono,volume={v},adelay={int(t*1000)}:all=1[a{k}]'); L.append(f'[a{k}]')
n=len(ev); a+=['-i','music.mp3']
f.append(''.join(L)+f'amix=inputs={n}:normalize=0,apad,atrim=0:{END},asplit=2[vox][key]')
# music bed: quiet, ducked under the voice (sidechain), fade in/out
f.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:{END},volume=0.25,afade=t=in:d=0.4,afade=t=out:st={END-1.2}:d=1.2[mus]')
f.append('[mus][key]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350:makeup=1[duck]')
f.append(f'[vox][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[out]')
a+=['-filter_complex',';'.join(f),'-map','[out]','-ac','2','-ar','48000',d['id']+'.wav']
subprocess.run(a,check=True)
