import subprocess,re,difflib
def sec(t):
    return {re.match(r'### (D-\d+)',x).group(1):x for x in re.split(r'(?m)^(?=### )',t) if re.match(r'### D-\d+',x)}
def show(r): return subprocess.run(['git','show',r+':foundations/decisions.md'],capture_output=True).stdout.decode('utf-8')
b,o,t=[sec(show(r)) for r in ('b2e70fd8','f1529d99','5e6e31a2')]
m=sec(open('foundations/decisions.md',encoding='utf-8',newline='').read())
both=[]
for k in sorted(set(b)|set(o)|set(t)|set(m)):
    B,O,T,M=[x.get(k) for x in (b,o,t,m)]
    if O!=B and T!=B and O!=T: both.append(k)
    else:
        want=T if O==B else O
        if M!=want: print('DIFFERS',k)
print('both',both)
print('ours',[k for k in o if o[k]!=b.get(k)])
print('theirs',[k for k in t if t[k]!=b.get(k)])
with open('.runs/merge-6/dec.txt','w',encoding='utf-8') as f:
    for k in both:
        for n,x in(('OURS',o),('THEIRS',t)):
            f.write('===== %s %s\n'%(k,n)+'\n'.join(difflib.unified_diff(b[k].split('\n'),x[k].split('\n'),lineterm='',n=0))+'\n')
