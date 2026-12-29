import subprocess, os, pathlib, textwrap, json
os.makedirs("/w"); os.chdir("/w")
L = pathlib.Path("orig.yml").read_text().splitlines()
a = L.index("        run: |") + 1
b = next(i for i in range(a, len(L)) if L[i].startswith("      - "))
pathlib.Path("step.py").write_text(textwrap.dedent("\n".join(L[a:b])) + "\n")
pathlib.Path("package.json").write_text(json.dumps({"name": "x", "version": "1.0.0", "scripts": {"balance": "node -e 0 && node show.mjs"}}))
pathlib.Path("show.mjs").write_text('import fs from "node:fs";const a=process.argv.slice(2);console.error("ARGS "+JSON.stringify(a));fs.writeFileSync(a[a.indexOf("--out")+1],"r")')
for c in (["git","init","-q"],["git","add","package.json"],["git","-c","user.name=a","-c","user.email=a@a","commit","-qm","x"]):
    subprocess.run(c, check=True)
print(subprocess.run(["npm","-v"],capture_output=True,text=True).stdout)
for flags in ["", "--maps a;touch${IFS}w/P1", "--maps '$(touch w/P2)' `touch w/P3`", "--maps \"a'b; touch w/P4 #\"", "--maps 'x\ntouch w/P5'", "--maps \\' && touch w/P6", "--maps 'a\\' | tee w/P7", "-- --ignore-scripts --prefix /tmp", "--maps '' --script-shell=/bin/false", "--x '%PATH%' * ~ {a,b} !!", "--ou\\t x", "--saved=/x"]:
    r = subprocess.run(["python3","step.py"],env=dict(os.environ,FLAGS=flags,RUNNER_TEMP="w/t"),capture_output=True,text=True)
    print(repr(flags),"->",r.returncode,r.stderr.strip())
print("planted:", sorted(p.name for p in pathlib.Path("/w").glob("P*")))
print(sorted(os.listdir("w/t/measurement")))
