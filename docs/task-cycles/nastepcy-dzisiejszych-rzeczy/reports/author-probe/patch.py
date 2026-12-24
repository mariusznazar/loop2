import sys,struct,shutil,re,os
n=sys.argv[1]
root=".runs/author/merge/"
os.system(f'git -C "{root}" checkout -q -- src assets/sprites tests/browser/local-game.mjs')
def rd(p): return open(root+p,encoding="utf-8",newline="").read()
def wr(p,s): open(root+p,"w",encoding="utf-8",newline="").write(s)
def sub(p,a,b):
    s=rd(p); assert s.count(a)==1,(p,a,s.count(a)); wr(p,s.replace(a,b))
D="src/browser/sim/data/scene.ts"
def size(f):
    b=open(f,"rb").read(24); return struct.unpack(">II",b[16:24])
if n!="0":
    V=root+"../../../assets/sprite-variants/things/"
    for k,f,old in (("stick","sticks.png",(22,13)),("berry","berry-bush.png",(29,27)),("moss","moss.png",(12,9))):
        src=V+f"{k}/{n}/picture.png"; w,h=size(src); shutil.copy(src,root+"assets/sprites/"+f)
        s=rd(D); i=s.index(f'file: "{f}", width: {old[0]}, height: {old[1]}'); j=s.index("place: { x: ",i)+len("place: { x: "); e=s.index(",",j)
        x=int(s[j:e]); assert (w-old[0])%2==0
        s=s[:j]+str(x-(w-old[0])//2)+s[e:]
        s=s.replace(f'file: "{f}", width: {old[0]}, height: {old[1]}',f'file: "{f}", width: {w}, height: {h}'); wr(D,s)
    fr={"1":8,"2":6,"3":7}[n]
    shutil.copy(V+f"dust/{n}/picture.png",root+"assets/sprites/dust.png")
    sub(D,'file: "dust.png",\n  width: 16,\n  height: 16,\n  frames: 8',f'file: "dust.png",\n  width: 16,\n  height: 16,\n  frames: {fr}')
    shutil.copy(V+f"campfire/{n}/full.png",root+"assets/sprites/fire.png"); shutil.copy(V+f"campfire/{n}/low.png",root+"assets/sprites/fire-small.png")
P="src/browser/view/scene-picture.ts"
sub(P,"    fire: fireOf(run),","    fire: probedFire(run),")
sub(P,"    creature: creature === null ? null : drawnCreature(creature),","    creature: probe().creature ? drawnCreature({ id: probe().creature, key: \"probe\", scuffling: true }) : null,")
s=rd(P)
s+='''
const probe = (): any => (globalThis as any).loop2Probe ?? {};
const probedFire = (run: any): any => {
  const minutesLeft = { full: 60, low: 10, out: 0 }[probe().fire as "full"];
  return minutesLeft === undefined ? null : fireOf({ ...run, campfires: [{ at: run.character.at, minutesLeft }] });
};
'''
wr(P,s)
T="src/browser/view/scene-timeline.ts"
sub(T,"      ...dustThings(memory, instant),","      ...probedDust(drawing),\n      ...dustThings(memory, instant),")
sub(T,"            frame: loopFrame(cloud, since, instant),","            frame: (globalThis as any).loop2Probe?.dust ?? loopFrame(cloud, since, instant),")
s=rd(T)
s=re.sub(r"frame: fire\.burning \? loopFrame\(fire, 0, instant\) : 0","frame: fire.burning ? ((globalThis as any).loop2Probe?.flame ?? 0) : 0",s)
s+='''
const probedDust = (drawing: any): any[] => {
  const p = (globalThis as any).loop2Probe ?? {};
  if (p.dust === undefined || p.creature) return [];
  const f = p.sheet;
  return drawing.props.map((prop: any) => thingOf({ href: "/sprites/dust.png", width: 16, height: 16, frames: f, x: prop.x + prop.width / 2 - 8, y: prop.y + 2 } as any, { frame: p.dust, mark: "dust" }));
};
'''
wr(T,s)
sub("tests/browser/local-game.mjs","chromium.launch()",'chromium.launch({ args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] })')
