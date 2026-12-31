"""Each deliberate break of the reader, run on the tests before the change and after it."""
import os,re,subprocess,sys
A=os.path.dirname(os.path.abspath(__file__))
REL='browser/sim/carried-save'
PACE='pace: BALANCE.paces.includes(field("pace"))'
PACET='pace: (BALANCE.paces as readonly unknown[]).includes(field("pace"))'
def pace(cond): return [(PACE,PACE.replace('pace: ','pace: '+cond+' && '),PACET,PACET.replace('pace: ','pace: '+cond+' && '))]
AN='solvedMaps: maps.maps,'
def add(text): return [(AN,AN+' '+text,AN,AN+' '+text)]
BA='const functions = carriedFunctions('
def stop(text): return [(BA,text+' '+BA,BA,text+' '+BA)]
LU='...assigned("lastUsedPrograms", "map"),'
F=lambda *v:['carried-fields-%s'%x for x in v]
G=['carried-version-groups']
B=[
 ('1 carried field `pace` lost in every older version',pace('version >= 47'),F(26,27,38,46),F(26,27,38,46)),
 ('2 carried field `pace` lost below the threshold 27',pace('version >= 27'),F(26,27),F(26,27)),
 ('3 carried field `pace` lost below 35, a new threshold',pace('version >= 35'),F(26,33,38),F(26,27,33,38)+G),
 ('4 field of old versions alone, `lastUsedPrograms`, lost in all',[(LU,'',LU,'')],F(26,33),F(26,27,33)),
 ('5 skipped field `lastSeed` read in every older version',add('...(version < 47 && { lastSeed: field("lastSeed") ?? base.lastSeed }),'),F(26,27,38),F(26,27,38)),
 ('6 no `hints`: the reader throws, in every older version',stop('if (version < 47 && field("hints") === undefined) throw new Error("no hints");'),F(26,27,38),F(26,27,38)),
 ('7 `pace` lost in version 33 alone',pace('version !== 33'),F(33),F(33)+G),
 ('8 skipped field `lastSeed` read in version 33 alone',add('...(version === 33 && { lastSeed: field("lastSeed") ?? base.lastSeed }),'),F(33),F(33)+G),
 ('9 no `hints`: the reader throws, in version 33 alone',stop('if (version === 33 && field("hints") === undefined) throw new Error("no hints");'),F(33),F(33)+G),
 ('10 new threshold 40 that no document shows',[('version < MAGE_PASSES_OVER_FROM','version < 40','version < MAGE_PASSES_OVER_FROM','version < 40')],F(39),G),
]
which=sys.argv[1:]
for name,edits,old,new in B:
    if which and name.split()[0] not in which: continue
    print('##',name,flush=True)
    for k,files in (('old',old),('new',new)):
        js='%s/%s/dist/%s.js'%(A,k,REL); tsf='%s/%s/src/%s.ts'%(A,k,REL)
        keep={p:open(p,encoding='utf-8',newline='').read() for p in (js,tsf)}
        try:
            for a,b,c,d in edits:
                for p,x,y in ((js,a,b),(tsf,c,d)):
                    t=open(p,encoding='utf-8',newline='').read(); assert t.count(x)==1,(p,x,t.count(x))
                    open(p,'w',encoding='utf-8',newline='').write(t.replace(x,y))
            for f in files:
                r=subprocess.run(['node','--test','--test-reporter=tap','tests/sim/%s.test.mjs'%f],cwd='%s/%s'%(A,k),capture_output=True,encoding='utf-8')
                out=r.stdout
                errs=re.findall(r"error: (?:\|-\n((?:\s{4,}.*\n|\n)+?)\s*code:|'(.*)'|(.*))",out)
                msg=[' '.join(' '.join(e).split())[:330] for e in errs]
                print('  ',k,f,'exit',r.returncode,*['\n      '+m for m in msg if 'subtest' not in m and 'test failed' not in m],flush=True)
        finally:
            for p,t in keep.items(): open(p,'w',encoding='utf-8',newline='').write(t)
