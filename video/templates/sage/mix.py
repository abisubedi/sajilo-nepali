# Audio mix for the sage format (Reel 38 "हुँदैन" layout). Run after `node render.cjs full`.
# Expects: timing.json (written by render.cjs), voice clips in v4/ (hook_tight.wav, hundaina.mp3, s1..s4.mp3)
# and pop/ding/boom/whoosh .wav sound effects next to this file.
import json, subprocess
T = json.load(open('timing.json')); H, P, O, E, VO, REV = T['HOOK'], T['PER'], T['OUT'], T['END'], T['VO'], T['REV']
ev = [('v4/hook_tight.wav', 0.0, 1.0), ('pop.wav', .85, .8), ('boom.wav', 1.5, .3), ('whoosh.wav', 2.75, .4),
      ('ding.wav', REV, .6), ('v4/hundaina.mp3', REV + .05, 1.1)]
for i in range(4):
    s = H + i * P
    ev += [('pop.wav', s, 1), ('pop.wav', s + .15, 1), ('whoosh.wav', s + .55, .6), (f'v4/s{i+1}.mp3', s + VO, 1.1)]
    if i == 1: ev += [('boom.wav', s + VO + .7, .5)]
ev += [('ding.wav', O, .8)] + [('pop.wav', O + .8 + k * .12, 1) for k in range(4)]
a = ['ffmpeg', '-v', 'error', '-y']; f = []; L = []
for k, (fn, t, v) in enumerate(ev):
    a += ['-i', fn]
    f.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=mono,volume={v},adelay={int(t*1000)}:all=1[a{k}]'); L.append(f'[a{k}]')
f.append(''.join(L) + f'amix=inputs={len(L)}:normalize=0,apad,atrim=0:{E},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(a + ['-filter_complex', ';'.join(f), '-map', '[out]', '-ac', '2', '-ar', '48000', 'audio.wav'], check=True)
