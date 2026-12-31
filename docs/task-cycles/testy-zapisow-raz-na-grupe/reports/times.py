import re,sys,collections,json
log=sys.argv[1]
files=collections.defaultdict(list); tests=collections.defaultdict(list)
for l in open(log,encoding='utf-8'):
    p=l.rstrip('\n').split('\t')
    if len(p)<3: continue
    part=p[0]; t=p[2].split(' ',1); t=t[1] if len(t)>1 else ''
    if t.startswith('test file: '): files[part].append(t[11:])
    m=re.match(r'^([✔✖]) (.*) \(([\d.]+)ms\)',t)
    if m: tests[part].append((m[2],float(m[3])/1000))
    m=re.match(r'^(▶) (.*)$',t)
res={}
for part,fs in files.items():
    node=[f for f in fs if f.endswith('.mjs')]
    src={f:open(f,encoding='utf-8').read().replace('\\"','"') for f in node}
    owner=collections.defaultdict(list)
    cur=0
    for name,s in tests[part]:
        # the next file at or after cur that holds the name literally
        hit=None
        if name in src[node[cur]]: hit=cur
        else:
            for i in range(cur+1,len(node)):
                if name in src[node[i]]: hit=i;break
        if hit is not None: cur=hit
        owner[node[cur]].append(s)
    for f in node: res[f]=(sum(owner[f]),len(owner[f]),part)
json.dump(res,open(sys.argv[2],'w'),indent=0)
for part in sorted(files):
    r=[(v[0],f) for f,v in res.items() if v[2]==part]
    print(part,len(r),'files sum',round(sum(x for x,_ in r)),'zero',sum(1 for x,_ in r if x==0))
for f,v in sorted(res.items(),key=lambda x:-x[1][0])[:75]: print(round(v[0],1),v[1],v[2],f)
print('carried', round(sum(v[0] for f,v in res.items() if '/carried-' in f)), 'fields', round(sum(v[0] for f,v in res.items() if re.search(r'carried-fields-\d',f))))
