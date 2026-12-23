import subprocess,re,sys
B='src/browser/'
CSS=B+'styles.css'
def app(s): return lambda t:t+'\n'+s+'\n'
def rep(a,b):
    def f(t):
        assert t.count(a)>=1,a
        return t.replace(a,b)
    return f
L='screen-layout';A='screen-acts';S='lost-answer'
BR=[
('loose bar under tall text',CSS,app('* { line-height: 1.9 !important; } .tab-bar { position: relative !important; }'),A,'longer than the window'),
('tabs moved out of the bar',CSS,app('.tab-bar .tabs { transform: translateY(-60px); }'),A,'longer than the window'),
('bar not sticky',CSS,rep('  --tab-bar-surface: var(--page);\n  position: sticky;','  --tab-bar-surface: var(--page);\n  position: relative;'),A,'longer than the window'),
('sticky bar held by an ancestor',CSS,app('.knowledge-view-host { overflow: hidden; }'),A,'longer than the window'),
('bar off the top',CSS,app('.tab-bar { top: 24px; }'),A,'longer than the window'),
('page scrolls sideways',CSS,app('.knowledge-view-host { width: 1400px; }'),L,'knowledge fits'),
('frame scrolls sideways',CSS,app('.accounts-screen-host { overflow-x: auto; } .accounts-screen-host > * { min-width: 400px; }'),L,'accounts fits the phone'),
('text over its frame',CSS,app('.button.pick-cell, .button.pick-cell * { white-space: nowrap !important; overflow-wrap: normal !important; word-break: normal !important; hyphens: none !important; }'),L,'open pick'),
('touch area too small',CSS,app('.button.collapser.own-touch-field::after { content: none !important; }'),L,'program fits the phone'),
('new kind of screen',B+'view/screen-address.ts',rep('accounts: true,\n} as const satisfies Record<Screen["kind"], true>;','accounts: true,\n  extra: true,\n} as const;'),L,'every kind'),
('tab bar with no layer',B+'knowledge-screen.css',rep('.knowledge-view .tab-bar {\n  z-index: 1;','.knowledge-view .tab-bar {'),A,'longer than the window'),
('focus not moved',B+'view/screen-registry.ts',rep('  container.focus({ preventScroll: true, focusVisible: fromKeyboard });','  void fromKeyboard;'),A,'an address opened'),
('ring round the screen',B+'view/screen-registry.ts',rep('focusVisible: fromKeyboard }','focusVisible: true }'),A,'an address opened'),
('page scrolls to the screen',B+'view/screen-registry.ts',rep('container.focus({ preventScroll: true, focusVisible: fromKeyboard });','container.focus({ focusVisible: fromKeyboard }); container.scrollIntoView(); void 0;'),A,'an address opened'),
('second line in a drag',B+'view/rule-list.tsx',rep('{drag.line === null ? null : <DropLine top={drag.line.top} />}','{drag.line === null ? null : <><DropLine top={drag.line.top} /><DropLine top={drag.line.top - 40} /></>}'),A,'dragged in the phone'),
('line jumps under a standing pointer',B+'styles.css',app('.drop-line { animation: jump 0.2s steps(2) infinite !important; } @keyframes jump { to { transform: translateY(20px); } }'),A,'dragged in the phone'),
('rule lands elsewhere',B+'view/rule-drag.ts',rep('    finish(held.landing);','    finish(held.landing?.kind === "rule" ? { ...held.landing, beforeId: undefined } : held.landing);'),A,'dragged in the phone'),
('kept game goes to another account',B+'view/app.ts',rep('memory.kept?.accountId === named.id','memory.kept !== null'),S,'another account keeps'),
('kept game not whole takes the save for its own',B+'view/app.ts',rep('opened.kind === "loaded" ? kept.unansweredSaves : []','kept.unansweredSaves'),S,'a kept game'),
('own save taken for another browser',B+'view/game-saver.ts',rep('!unanswered.some((sent) => sent === heldTime)','heldTime !== undefined'),S,'a restored game'),
('error nothing handled',B+'main.ts',app('setTimeout(() => { throw new Error("broken on purpose"); }, 100);'),L,'headquarters fits the phone'),
]
def ztab(t):
    i=t.index('.tab-bar {') if '.tab-bar {' in t else 0
    j=t.index('  z-index: 1;\n',i); return t[:j]+t[j+len('  z-index: 1;\n'):]
only=sys.argv[1:]
for name,f,fn,file,pat in BR:
    if only and not any(o in name for o in only): continue
    if fn=='ZTAB': fn=ztab
    old=open(f,encoding='utf8',newline='').read()
    try:
        open(f,'w',encoding='utf8',newline='').write(fn(old))
        b=subprocess.run('npm run build',shell=True,capture_output=True,text=True,encoding='utf8',errors='replace')
        print('#####',name,'build',b.returncode,b.stdout[-600:] if b.returncode else '',flush=True)
        if b.returncode: continue
        r=subprocess.run(['node','--test','--test-name-pattern',pat,f'tests/browser/{file}.test.mjs'],capture_output=True,text=True,encoding='utf8',errors='replace')
        o=r.stdout
        k=o.find('failing tests:')
        print('exit',r.returncode); print(o[:k][:900] if k<0 else o[k:k+2600],flush=True)
    finally:
        open(f,'w',encoding='utf8',newline='').write(old)
subprocess.run('npm run build',shell=True,capture_output=True)
