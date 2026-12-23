import struct,zlib,glob
for f in sorted(glob.glob('.runs/reviewer-11/*.png')):
    b=open(f,'rb').read();p=8;ch=[];d=b''
    while p<len(b):
        n=struct.unpack('>I',b[p:p+4])[0];t=b[p+4:p+8].decode();c=b[p+8:p+8+n];ch.append(t)
        if t=='IHDR':w,h,bd,ct=struct.unpack('>IIBB',c[:10])
        if t=='IDAT':d+=c
        if t=='tRNS':tr=c
        p+=12+n
    bpp={6:4,3:1,2:3}[ct];r=zlib.decompress(d);s=w*bpp;prev=bytearray(s);rows=[]
    for y in range(h):
        ft=r[y*(s+1)];l=bytearray(r[y*(s+1)+1:(y+1)*(s+1)])
        for i in range(s):
            a=l[i-bpp] if i>=bpp else 0;u=prev[i];q=prev[i-bpp] if i>=bpp else 0
            if ft==1:v=a
            elif ft==2:v=u
            elif ft==3:v=(a+u)//2
            elif ft==4:
                e=a+u-q;pa,pb,pc=abs(e-a),abs(e-u),abs(e-q);v=a if pa<=pb and pa<=pc else u if pb<=pc else q
            else:v=0
            l[i]=(l[i]+v)&255
        rows.append(l);prev=l
    al=lambda x,y: rows[y][x*4+3] if ct==6 else (tr[rows[y][x]] if rows[y][x]<len(tr) else 255)
    print(f,w,h,bd,ct,ch,{al(x,y) for x in range(w) for y in range(h)})
    for k in range(w//64):
        P=[(x,y) for x in range(64) for y in range(h) if al(k*64+x,y)]
        print('  ',k+1,min(x for x,_ in P),max(x for x,_ in P),min(y for _,y in P),max(y for _,y in P))
