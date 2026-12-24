import subprocess
subprocess.run(['node','.runs/author/things.mjs'],check=True)
p='src/browser/sim/data/things-doings.ts'
s=open(p,encoding='utf-8',newline='').read(); h='export const DOING_THINGS = {\n'
i=s.index(h)+len(h); t=open('.runs/author/things.ts.txt',encoding='utf-8').read()
open(p,'w',encoding='utf-8',newline='').write(s[:i]+t+'} as const satisfies Things;\n')
subprocess.run('node node_modules/prettier/bin/prettier.cjs --write --log-level warn src/browser/sim/data/things-doings.ts src/browser/sim/data/movements-doings.ts',shell=True,check=True)
