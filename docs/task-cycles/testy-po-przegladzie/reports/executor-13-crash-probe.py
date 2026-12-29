import subprocess, collections
VARIANTS = {
    "j1-tiny": ["--maps", "forestEdge", "--seeds", "1-2", "--programs", "emptyProgram", "--jobs", "1"],
    "j3-tiny": ["--maps", "forestEdge", "--seeds", "1-2", "--programs", "emptyProgram", "--jobs", "3"],
    "j3-two-programs": ["--maps", "forestEdge", "--seeds", "1-2", "--programs", "forestBest,emptyProgram", "--jobs", "3"],
    "j3-more-seeds": ["--maps", "forestEdge", "--seeds", "1-200", "--programs", "forestBest,emptyProgram", "--jobs", "3"],
}
for name, flags in VARIANTS.items():
    codes, info = collections.Counter(), []
    for _ in range(100):
        r = subprocess.run(["node", "balance/cli.mjs", "progression", *flags], capture_output=True)
        codes[r.returncode] += 1
        if r.returncode: info.append((len(r.stdout), r.stderr.count(b"\n")))
    print(name, dict(codes), "stdout bytes, stderr lines at crash:", info[:5], flush=True)
