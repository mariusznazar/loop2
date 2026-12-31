import json,sys
name=None;rows=[]
def flush():
    if not name: return
    f=rows[0]
    print(name)
    prev=f
    for r in rows:
        if r is f or any(r[k]!=prev[k] for k in ('foe','step','room','heights','header')) or any((r[k] or 0)!=(prev[k] or 0) and abs((r[k] or 0)-(prev[k] or 0))>0.5 for k in ('row4','tabs','y')):
            print(' ',r['t'],'y',r['y'],'/',r['max'],'row4',r['row4'],'row8',r['row8'],'tabs',r['tabs'],'foe',int(r['foe']),r['foeTop'],r['foeH'],'step',(r['step'] or '-').replace('tutorial-step',''),'S' if r['step'] else '','room',r['room'],r['minute'],'hdr',r['header'],r['listTop'],'h',r['heights'])
        prev=r
for l in open(sys.argv[1],encoding='utf-8',errors='replace'):
    if l.startswith('###'): flush(); name=l.strip(); rows=[]
    elif l.startswith('{'): rows.append(json.loads(l))
    elif l.startswith(('✔','✖')): pass
flush()
