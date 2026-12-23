import json,glob,collections
n=0; bad=[]; st=collections.Counter(); window=collections.Counter(); errs=collections.Counter()
per=collections.defaultdict(list)
for f in sorted(glob.glob('.runs/executor-36/res/map-*.json')):
    d=json.loads(json.loads(open(f,encoding='utf-8').read()))
    for name,r in d.items():
        n+=1
        if 'failed' in r: bad.append((name,'FAILED',r['failed'][:80],r['errors'][:2])); continue
        for e in r['errors']:
            if 'X3595' not in e: errs[e[:90]]+=1
        if r['canvas']!=['true'] or r['still']!=['false'] or r['note']!=['false']: bad.append((name,'canvas',r['canvas'],r['still']))
        kind=name.split('~')[1]
        st[(kind.split('-')[0], tuple(r['standing']))]+=1
        if kind in('done','death') and r['after']: per[kind].append((name,r['after']['canvas'],r['after']['still'],r['after']['standing'],r['after']['h']))
print(n,len(bad))
for b in bad[:40]: print(b)
for k,v in sorted(st.items(),key=str): print(k,v)
print(errs)
for k,v in per.items(): print(k,len(v),collections.Counter((a,b,c,d) for _,a,b,c,d in v))
