import subprocess,sys,glob,os
os.chdir(sys.argv[1])
sys.stdout.reconfigure(encoding="utf-8")
V="dist/browser/view/"
def run(files):
    r=subprocess.run(["node","--test","--test-concurrency=3","--test-reporter=tap",*files],capture_output=True,text=True,encoding="utf8")
    out=[l.strip()[:150] for l in r.stdout.splitlines() if l.strip().startswith("not ok") and ".mjs" not in l]
    return r.returncode,out,[l for l in r.stdout.splitlines() if l.startswith("# pass")]
T=["tests/view/"+n+".test.mjs" for n in ["scene-movement","scene-figure","scene-pictures","scene-described-movement","scene-stage-figure"]]
S=["tests/mage-sprites.test.mjs","tests/craftsman-sprites.test.mjs"]
print("clean",run(T+S))
def mut(name,f,a,b,files=T):
    s=open(f,"rb").read(); a=a.encode();b=b.encode()
    if a not in s: print(name,"NOT FOUND");return
    open(f,"wb").write(s.replace(a,b,1))
    try: print(name,run(files))
    finally: open(f,"wb").write(s)
M=V+"scene-movement.js"
mut("when default both",M,'movement.when ?? "place"','movement.when ?? "both"')
mut("play thing ignored",M,'row.things?.[hand] ?? own','own')
mut("still ignored",M,'return images[still]','return images[0]')
mut("slower with more",M,'givenMs < length','givenMs !== length')
mut("repeat squeezed",M,'movement.repeats ? null : kept.ends - start','kept.ends - start')
mut("exception for kick",M,'const row = doing === null','if (doing?.kind === "kick") return usual;\n    const row = doing === null')
mut("exception for sleep",M,'const row = doing === null','if (doing?.kind === "sleep") return usual;\n    const row = doing === null')
for c in ("mage","craftsman"):
    a,b="assets/sprites/%s-parts.png"%c,"assets/sprites/%s-bend.png"%c
    s=open(a,"rb").read(); open(a,"wb").write(open(b,"rb").read()); print("parts png",c,run(S)); open(a,"wb").write(s)
D="dist/browser/sim/data/movements.js"
allv=sorted(glob.glob("tests/view/scene-*.test.mjs")+glob.glob("tests/view/drawings-*.test.mjs"))
print("clean all",run(allv))
def probe(f):
    p='{farArm:{drawing:"straight"},farLeg:{drawing:"straight"},nearLeg:{drawing:"straight"},torso:{drawing:"upright"},head:{drawing:"level"},nearArm:{drawing:"straight"}}'
    return 'export const MOVEMENTS = {\n  probe:{kind:"described",beatMs:100,repeats:false,still:0,holds:{},images:[{parts:%s,shift:{forward:%s,up:0}}]},'%(p,f)
for f in ("1","0.5"):
    s=open(D,"rb").read(); t=s.decode()
    assert 'export const MOVEMENTS = {' in t and 'export const PLAYS = {' in t
    t=t.replace('export const MOVEMENTS = {',probe(f),1).replace('export const PLAYS = {','export const PLAYS = { eat:{movements:"probe"},',1)
    open(D,"wb").write(t.encode()); print("data shift",f,run(allv)); open(D,"wb").write(s)
