"""Record helper: rec.py row N base model risk head check review  |  rec.py ev stage actor inputs output result"""
import sys, datetime
def rd(): return open('cycle.md',encoding='utf-8',newline='').read().replace('\r\n','\n')
def wr(c): open('cycle.md','w',encoding='utf-8',newline='').write(c)
c=rd(); kind=sys.argv[1]; a=sys.argv[2:]
if kind=='ev':
    now=datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M')
    c=c.replace('\n## Questions and autonomous','| %s | %s |\n\n## Questions and autonomous'%(now,' | '.join(a)),1) if False else c
    i=c.index('\n## Questions and autonomous'); j=c[:i].rstrip('\n')
    c=j+'\n| %s | %s |\n'%(now,' | '.join(a))+c[i:]
else:
    line='| '+' | '.join(a)+' |'
    lines=c.split('\n'); k=next((i for i,l in enumerate(lines) if l.startswith('| %s |'%a[0]) and i>lines.index('## Slices') and i<lines.index('## Events')),None)
    if k is None:
        i=c.index('\n## Events'); c=c[:i].rstrip('\n')+'\n'+line+'\n'+c[i:]
    else:
        lines[k]=line; c='\n'.join(lines)
wr(c)
