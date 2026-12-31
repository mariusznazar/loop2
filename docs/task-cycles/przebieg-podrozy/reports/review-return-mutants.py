import subprocess,sys
def run(f,a,b,tests):
    p='dist/browser/sim/'+f; s=open(p,encoding='utf-8',newline='').read()
    if s.count(a)<1: print('NOT FOUND',f,a); return
    open(p,'w',encoding='utf-8',newline='').write(s.replace(a,b,1))
    r=subprocess.run(['node','--test','--test-concurrency=2']+tests,capture_output=True,text=True,encoding='utf-8')
    open(p,'w',encoding='utf-8',newline='').write(s)
    names=sorted({l.strip()[:110] for l in r.stdout.splitlines() if l.strip().startswith('✖') and 'failing' not in l})
    print(r.returncode,f,'|',b[:80],names)
C=['tests/view/camp-picture.test.mjs'];R=['tests/sim/journey-run.test.mjs'];TT=['tests/sim/journey-tiles-run.test.mjs'];B=['tests/sim/journey-beside.test.mjs']
o='return state.journey?.character.id === characterId;'
run('loop-state.js',o,'return false;',C)
run('loop-state.js',o,'return state.journey?.character.id === characterId && !state.journey.death;',C)
run('loop-state.js',o,'return state.journey?.character.id === characterId && !state.journey.paused;',C)
run('loop-state.js',o,'return state.journey?.character.id === characterId && !state.journey.completion;',C)
run('loop-state.js',o,'return state.journey?.character.id === characterId && !state.journey.completion;',C+R+B+['tests/sim/journey-paths.test.mjs'])
run('run.js','if (lived.death) {','if (lived.death && lived.death !== "hunger") {',R)
run('run.js','if (lived.death) {','if (lived.death && lived.death !== "cold") {',R)
run('spells.js','hexDistance(a.at, character.at) - hexDistance(b.at, character.at)','hexDistance(a.at, character.at) - hexDistance(b.at, character.at) || b.at.r - a.at.r',TT)
run('spells.js','hexDistance(a.at, character.at) - hexDistance(b.at, character.at)','hexDistance(a.at, character.at) - hexDistance(b.at, character.at) || a.at.r - b.at.r || b.at.q - a.at.q',TT)
run('spells.js','hexDistance(a.at, character.at) - hexDistance(b.at, character.at)','hexDistance(a.at, character.at) - hexDistance(b.at, character.at) || a.at.q - b.at.q',TT)
run('journey.js','const back = journey.completion','const back = true',R)
