from PIL import Image
S='.runs/executor-29/shots/'
print('partial alpha in mage-death', sum(1 for p in Image.open('assets/sprites/mage-death.png').convert('RGBA').get_flattened_data() if 0<p[3]<255))
g=(0xe8,0xa8,0x38)
for side in ('new','base'):
  for o,s in (('otulina-00500','stick-00500'),('otulinaEdge-01000','explore-01000'),('otulinaDead-02600','deathCombat-02600')):
    a=Image.open(S+side+'-s-'+o+'.png').convert('RGB').load(); im=Image.open(S+side+'-s-'+s+'.png').convert('RGB'); b=im.load()
    n={.6:0,.3:0}; other=0; box=[999,999,0,0]
    for y in range(im.size[1]):
      for x in range(im.size[0]):
        if a[x,y]==b[x,y]: continue
        box=[min(box[0],x),min(box[1],y),max(box[2],x),max(box[3],y)]
        for t in n:
          if all(abs(a[x,y][i]-(b[x,y][i]*(1-t)+g[i]*t))<=1.6 for i in range(3)): n[t]+=1; break
        else: other+=1
    print(side,o,n,'other',other,box)
