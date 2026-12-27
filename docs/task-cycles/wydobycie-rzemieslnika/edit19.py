import re
p='plan.md'
s=open(p,encoding='utf-8',newline='').read()
parts=re.split(r'(?=^### Slice )',s,flags=re.M)
for k,b in enumerate(parts):
    if b.startswith('### Slice 19 '):
        b=re.sub(r' Also, from the report of the Foundation entries:.*?are corrected\.','',b)
        b=b.replace(' · `src/browser/view/chronicle-entries.ts` · `src/browser/view/knowledge-facts.ts` · `guidelines/styleguide-browser-view.md`','')
        parts[k]=b
s=''.join(parts)
new='''### Slice 34 — the chronicle of a broken pickaxe and whetstone, and where ore comes from

- **Goal:** The chronicle writes „Kilof pękł” and „Osełka pękła” when the pickaxe or the whetstone breaks up (D-340; „Odłup”, „Rozłup” and „Naostrz” already break them). The line „Skąd” of the ore in the screen Wiedza names „Odłup” and „Rozłup” and not „Zbierz” (D-487). The words of wear in `guidelines/styleguide-browser-view.md` (about line 1147), which name no pickaxe and no whetstone, state the two too. Each of the two behaviours is held by a test of this slice in `tests/view/extraction-chronicle.test.mjs`; the pairs of examples in D-340 and D-487 that the test now holds are taken out by the return step.
- **Change:** `src/browser/view/chronicle-entries.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/extraction-chronicle.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/styleguide-browser-view.md`
- **Model:** same — a behaviour no other slice walks
- **Risk:** none
- **Checks:** `npm test -- tests/view/extraction-chronicle.test.mjs`
- **Depends on:** Slices 11 and 19

'''
i=s.index('\n## Coverage')
s=s[:i+1]+new+s[i+1:]
open(p,'w',encoding='utf-8',newline='').write(s)
