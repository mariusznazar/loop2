import re
s=open('plan.md',encoding='utf-8').read()
for b in re.split(r'(?=^### Slice )',s,flags=re.M)[1:]:
    b=b.split('\n## ')[0]
    g=lambda k:(re.search(r'\*\*%s[:]\*\* (.*)'%k,b) or [None,''])[1]
    print(b.split('\n')[0][4:], '| M:', g('Model').split(' ')[0], '| R:', 'none' if g('Risk').startswith('none') else 'TB', '| D:', g('Depends on'))
open('tab.txt','w')
