import re
P=re.compile(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> origin/main\n',re.S)
def do(path,fn):
    s=open(path,encoding='utf-8',newline='').read()
    crlf='\r\n' in s; s=s.replace('\r\n','\n')
    n=[0]
    def r(m): n[0]+=1; return fn(n[0],m.group(1),m.group(2))
    s=P.sub(r,s); assert n[0] and '<<<<<<<' not in s
    if crlf: s=s.replace('\n','\r\n')
    open(path,'w',encoding='utf-8',newline='').write(s); print(path,n[0],crlf)
def once(s,a,b):
    assert s.count(a)==1,s.count(a); return s.replace(a,b)
def readme(i,o,t):
    held=re.search(r'; and (the things the character holds while it does an action: .*?`assets/sprites/held-plain-handle\.png`)\.\n',t).group(1)
    return once(o,'; those of the ravine: ','; '+held+'; those of the ravine: ')
do('README.md',readme)
do('guidelines/styleguide-browser-view.md',lambda i,o,t: once(o,' · D-364 · D-365 ',' · D-364 · D-720 · D-365 '))
do('src/browser/view/scene-timeline.ts',lambda i,o,t: once(t,'  tintReturned,\n  walkEnded,\n','  walkEnded,\n  warmthReturned,\n'))
do('tests/view/icons.test.mjs',lambda i,o,t: t.replace('"the game\'s own drawings"','OWN_DRAWING'))
def pics(i,o,t):
    if i==2: return o+t
    a,b=o.split('/**\n * What a map of the made-up marsh')
    return a+t.split('\n')[0]+'\n\n'+'''/**
 * What a map of the made-up marsh needs in the game, whose described movements bring in the parts and
 * every held thing's file. The still picture of the kind is not one of it.
 */
'''
do('tests/view/scene-pictures.test.mjs',pics)
