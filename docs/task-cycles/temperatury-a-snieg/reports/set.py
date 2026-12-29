# set.py <root> id.key=value ... ; keys: t (temperature), c (chance), cd (cooldown), s (streak), a (defeatedAttacks)
import re,sys
root=sys.argv[1]; base=root+'/src/browser/sim/data/'
files=[base+f for f in ('maps.ts','map-rows-orders.ts','map-rows-ore.ts','map-rows-furnace.ts')]
K={'t':'ambientTemperature','c':'chancePerMinute','cd':'cooldownMinutes','s':'streak','a':'defeatedAttacks'}
for arg in sys.argv[2:]:
    left,val=arg.split('=',1); mid,key=left.split('.'); done=False
    for f in files:
        t=open(f,encoding='utf-8',newline='').read()
        m=re.search(r'^  %s: \{$'%mid,t,re.M)
        if not m: continue
        e=re.search(r'^  \},$',t[m.start():],re.M).start()+m.start(); b=t[m.start():e]
        R={'sd':r'(id: "stick", density: )-?[0-9.]+','ss':r'(id: "stick", density: [0-9.]+, stock: )[0-9]+','sr':r'(id: "stick", density: [0-9.]+, stock: [0-9]+, renewMinutes: )[0-9]+'}
        n,c=re.subn(R.get(key) or r'(\b%s: )-?[0-9.]+'%K[key],lambda x:x.group(1)+val,b,count=1)
        if c==0 and key=='t': n=re.sub(r'(\n    weather: "[^"]+",)',lambda x:x.group(1)+'\n    ambientTemperature: %s,'%val,b,count=1); c=1
        assert c==1,arg
        open(f,'w',encoding='utf-8',newline='').write(t[:m.start()]+n+t[e:]); done=True; break
    assert done,arg
