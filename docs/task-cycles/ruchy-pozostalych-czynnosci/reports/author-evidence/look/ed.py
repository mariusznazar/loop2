import re
P='src/browser/sim/data/movements-doings.ts'
s=open(P,encoding='utf-8',newline='').read()
D='.runs/author/drawn.mjs'
d=open(D,encoding='utf-8',newline='').read()
def body(name,imgs,holds=None,still=None,beat=None):
    global s
    a=s.index(f'const {name}: DescribedMovement'); i=s.index('images: [',a)+9; j=s.index('\n  ],\n',i)
    s=s[:i]+'\n'+imgs.strip('\n')+s[j:]
    e=s.index('\n};',a); b=s[a:e]
    if holds: b=re.sub(r'holds: \{.*?\}',f'holds: {holds}',b,flags=re.S)
    if still is not None: b=re.sub(r'still: \d+',f'still: {still}',b)
    if beat: b=re.sub(r'beatMs: \d+',f'beatMs: {beat}',b)
    s=s[:a]+b+s[e:]
def thing(id,text,after=None):
    """replaces the entry of a thing, or adds it after another"""
    global d
    ids=[(m.start(),m.group(1)) for m in re.finditer(r'^    (\w+): \{ file:',d,flags=re.M)]+[(d.index('\n  };\n};')+1,None)]
    for n,(at,i) in enumerate(ids[:-1]):
        if i==id: d=d[:at]+text.strip('\n')+'\n'+d[ids[n+1][0]:]; return
        if i==after: d=d[:ids[n+1][0]]+text.strip('\n')+'\n'+d[ids[n+1][0]:]; return
    raise KeyError(id)
def done():
    open(P,'w',encoding='utf-8',newline='').write(s); open(D,'w',encoding='utf-8',newline='').write(d)
    import subprocess; subprocess.run(['python','.runs/author/regen.py'],check=True)
