# Probe: the quoting of npm run with sh. Needs in the current directory p.cjs: console.log(JSON.stringify(process.argv.slice(2)))
# and package.json: {"name":"probe","scripts":{"balance":"node p.cjs && node p.cjs"}}
# python -B review-return-probe.py <npm-cli.js> <sh.exe>
import json
import shlex
import subprocess
import sys

npm, sh = sys.argv[1:3]
text = r'''--maps "a b" $(touch gone1) & touch gone2 > gone3 "; touch gone4" "\`touch gone5\`" "it's' ; touch gone6 '" "a
touch gone7" "|touch gone8" "\\" "" {a,b} !x [z]q %PATH% x=1 ^ "\$HOME" ~'''
words = shlex.split(text)
r = subprocess.run(
    ["node", npm, "run", "--silent", "--script-shell", sh, "balance", "--", "progression", *words],
    capture_output=True, text=True, encoding="utf-8")
lines = r.stdout.splitlines()
print(r.returncode, r.stderr)
print("arguments whole:", json.loads(lines[-1]) == ["progression", *words])
print(lines)
