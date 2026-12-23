from PIL import Image
from collections import Counter
for n in('wolf','bear','fox'):
    im=Image.open(f'assets/sprites/{n}-idle.png').convert('RGBA');w,h=im.size;p=im.load()
    e=Counter();i=Counter()
    for y in range(h):
        for x in range(w):
            if p[x,y][3]:
                b=any(not(0<=x+a<w and 0<=y+c<h) or not p[x+a,y+c][3] for a,c in((1,0),(-1,0),(0,1),(0,-1)))
                (e if b else i)['#%02x%02x%02x'%p[x,y][:3]]+=1
    t=sum(e.values());print(n,'edge',t,[(c,k,round(100*k/t),'inside',i[c]) for c,k in e.most_common(8)],'colours',len(set(e)|set(i)));print('  inside',i.most_common(14))
