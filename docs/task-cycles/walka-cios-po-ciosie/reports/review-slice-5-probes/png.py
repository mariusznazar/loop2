import struct,zlib,sys
from PIL import Image
S='assets/sprites/'
def chunks(p):
    b=open(p,'rb').read(); assert b[:8]==b'\x89PNG\r\n\x1a\n'; i=8; out=[];idat=b''
    while i<len(b):
        n,=struct.unpack('>I',b[i:i+4]); t=b[i+4:i+8]; d=b[i+8:i+8+n]
        assert zlib.crc32(t+d)==struct.unpack('>I',b[i+8+n:i+12+n])[0]
        out.append((t.decode(),n)); i+=12+n
        if t==b'IHDR': print(struct.unpack('>IIBBBBB',d))
        if t==b'IDAT': idat+=d
        if t==b'IEND': break
    o=zlib.decompressobj(); raw=o.decompress(idat)
    print(p,out,'trailing',len(b)-i,'raw',len(raw),'unused',len(o.unused_data),'eof',o.eof)
def cols(p):
    return {c for c in Image.open(p).convert('RGBA').getdata() if c[3]}
for a in ('bear','fox','wolf'):
    p=S+a+'-poses.png'; chunks(p)
    im=Image.open(p).convert('RGBA'); w,h=im.size
    alph={c[3] for c in im.getdata()}; hid=sum(1 for c in im.getdata() if c[3]==0 and c[:3]!=(0,0,0))
    old=set().union(*(cols(S+a+'-'+k+'.png') for k in ('idle','run','bite','death')))
    print(a,im.size,'alpha',alph,'hidden colours',hid,'new colours',len(cols(p)-old))
    seen=[]
    for f in range(w//64):
        fr=im.crop((f*64,0,f*64+64,h)); px=fr.load(); on={(x,y) for x in range(64) for y in range(h) if px[x,y][3]}
        bb=fr.getchannel('A').getbbox(); comps=[];rest=set(on)
        while rest:
            q=[rest.pop()];n=0
            while q:
                x,y=q.pop();n+=1
                for dx in(-1,0,1):
                    for dy in(-1,0,1):
                        z=(x+dx,y+dy)
                        if z in rest: rest.remove(z);q.append(z)
            comps.append(n)
        # interior holes
        bg={(x,y) for x in range(-1,65) for y in range(-1,h+1)}-on; q=[(-1,-1)];bg.discard((-1,-1))
        while q:
            x,y=q.pop()
            for z in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                if z in bg: bg.remove(z);q.append(z)
        print(f,'bbox',bb,'parts',sorted(comps,reverse=True),'enclosed holes',len(bg))
