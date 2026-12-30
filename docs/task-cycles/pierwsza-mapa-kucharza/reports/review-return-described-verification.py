import re,subprocess,collections,sys
base=sys.argv[1]
t=open('foundations/decisions.md',encoding='utf-8').read()
desc={m[1] for m in re.finditer(r'^### (D-\d+) — .*?(?=^### |^## |\Z)',t,re.S|re.M) if re.search(r'\*\*Verification:\*\*.*?\btests:',m[0].split('*Rationale')[0],re.S)}
d=subprocess.run(['git','diff','-U0',f'{base}..HEAD','--','tests'],capture_output=True).stdout.decode('utf-8')
f=None;out=collections.defaultdict(set)
src={}
for l in d.splitlines():
    if l.startswith('+++ '): f=None if l.endswith('/dev/null') else l[6:]
    m=re.match(r'@@ -\S+ \+(\d+)(?:,(\d+))? @@',l)
    if m and f and f.endswith('.mjs'):
        L=src.setdefault(f,open(f,encoding='utf-8').read().split('\n'))
        n=int(m[1]);c=int(m[2] or 1)
        for i in range(n-1,n-1+max(c,1)):
            j=min(i,len(L)-1)
            while j>=0 and not re.match(r'^(test|\w*[tT]est)\(',L[j]): 
                if j<i and L[j].startswith('}'): j=-1;break
                j-=1
            if j<0: continue
            k=j
            while k<len(L) and not (k>j and re.match(r'^\}?\);|^\}\);',L[k])):
                q=re.search(r'decision: (D-\d+)',L[k])
                if q and q[1] in desc: out[q[1]].add(f'{f}:{j+1}')
                k+=1
for k,v in sorted(out.items()): print(k,sorted(v))
