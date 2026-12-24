import struct,zlib,glob,re
from PIL import Image
readme=open('README.md',encoding='utf-8').read()
data=''.join(open('src/browser/sim/data/landscape-%s.ts'%k,encoding='utf-8').read() for k in('den','wasteland'))
for f in sorted(glob.glob('assets/sprites/wasteland-*.png')+glob.glob('assets/sprites/den-*.png')):
    f=f.replace(chr(92),'/'); b=open(f,'rb').read(); assert b[:8]==b'\x89PNG\r\n\x1a\n'
    p=8;ch=[];ok=True
    while p<len(b):
        n,=struct.unpack('>I',b[p:p+4]);t=b[p+4:p+8];d=b[p+8:p+8+n]
        ok&=zlib.crc32(t+d)==struct.unpack('>I',b[p+8+n:p+12+n])[0]
        ch.append((t.decode('latin1'),n));p+=12+n
        if t==b'IEND':break
    r=Image.open(f).convert('RGBA');px=list(r.getdata())
    m=re.search('"'+f[15:]+r'",\s*width: (\d+),\s*height: (\d+)',data)
    print(f[15:],r.size,m and m.groups(),'crc',ok,'trail',len(b)-p,ch,'colours',len(set(px)),'alphas',sorted({q[3] for q in px})[:5],'readme',readme.count(f))
