import re,subprocess,difflib
plan=open('.runs/task-cycles/krajobrazy-map/plan.md',encoding='utf-8').read()
plan=plan[plan.index('### Slice 16'):]
refs=sorted(set(re.findall(r'`([\w./-]+):(\d+)-(\d+)`',plan)))
cache={}
for f,a,b in refs:
    a,b=int(a),int(b)
    if f.startswith('.runs'): continue
    if f not in cache:
        o=subprocess.run(['git','show','HEAD^1:'+f],capture_output=True).stdout.decode('utf-8').splitlines()
        n=open(f,encoding='utf-8').read().splitlines()
        m={}
        for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,o,n,autojunk=False).get_opcodes():
            for i in range(i1,i2): m[i+1]=(j1+(i-i1)+1 if t=='equal' else -(j1+1))
        cache[f]=(o,n,m)
    o,n,m=cache[f]
    A,B=m.get(a),m.get(b)
    same=o[a-1:b]==n[a-1:b]
    if not same: print(f,f'{a}-{b}','->',A,B,'(content changed inside)' if A and B and A>0 and B>0 and o[a-1:b]!=n[A-1:B] else '', '| starts:',ascii(o[a-1][:70]))
