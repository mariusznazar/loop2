import struct,zlib,subprocess
for n in ("fight-spells","fight-signs"):
    d=subprocess.run(["git","show",f"bb629667:assets/sprites/{n}.png"],capture_output=True,check=True).stdout
    print(n,len(d)); i=8; idat=b""
    assert d[:8]==bytes([137,80,78,71,13,10,26,10])
    while i<len(d):
        l,=struct.unpack(">I",d[i:i+4]); k=d[i+4:i+8]; b=d[i+8:i+8+l]; c,=struct.unpack(">I",d[i+8+l:i+12+l])
        assert c==zlib.crc32(k+b)
        print(k,l, struct.unpack(">IIBBBBB",b) if k==b"IHDR" else "")
        if k==b"IDAT": idat+=b
        if k==b"IHDR": w,h=struct.unpack(">II",b[:8]); ct=b[9]
        i+=12+l
    o=zlib.decompressobj(); raw=o.decompress(idat); bpp={6:4,2:3,3:1,0:1,4:2}[ct]
    print("end",i==len(d),"unused",len(o.unused_data),"eof",o.eof,"raw",len(raw),"expect",h*(1+w*bpp))
    if ct==6:
        prev=bytearray(w*4);hid=0;alph=set();cols=set()
        for y in range(h):
            r=raw[y*(1+w*4):(y+1)*(1+w*4)];f=r[0];s=bytearray(r[1:])
            for x in range(len(s)):
                a=s[x-4] if x>3 else 0;u=prev[x];q=prev[x-4] if x>3 else 0
                if f==1:p=a
                elif f==2:p=u
                elif f==3:p=(a+u)//2
                elif f==4:
                    e=a+u-q;p=min((a,u,q),key=lambda v:abs(e-v))
                else:p=0
                s[x]=(s[x]+p)&255
            for x in range(w):
                px=tuple(s[4*x:4*x+4]);alph.add(px[3]);cols.add(px)
                if px[3]==0 and px[:3]!=(0,0,0):hid+=1
            prev=s
        print("alphas",sorted(alph),"hidden rgb",hid,"colours",len(cols))
