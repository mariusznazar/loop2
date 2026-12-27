import subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent
js = root / "dist/browser/sim/pieces.js"
tools = root / "dist/browser/sim/tools.js"
orig = {p: p.read_bytes().decode("utf-8") for p in (js, tools)}
def run(name, path, old, new):
    src = orig[path]
    if old not in src:
        print(name, "PATTERN MISSING"); return
    path.write_bytes(src.replace(old, new, 1).encode("utf-8"))
    r = subprocess.run(["node", "--test", "--test-concurrency=1", "--test-reporter=tap", str(root / "tests/sim/pieces.test.mjs")], capture_output=True)
    fails = [l.encode("ascii", "replace").decode() for l in r.stdout.decode("utf-8").splitlines() if l.startswith("not ok")]
    print(name, "exit", r.returncode, fails[:6])
    path.write_bytes(src.encode("utf-8"))
run("no-skip-fixed-bonus", js, 'if (drawn[name] === "fixed")', 'if (false)')
run("fixed-takes-step", js, 'if (rule === "fixed")', 'if (rule === "fixed") current = nextRandom(current).state;\n        if (rule === "fixed")')
run("shortening-always-named", js, '!== "shortening" ||', '!== "" ||')
run("tool-no-default", tools, '?? 0', '')
run("no-binding", js, 'bindingBlowsOf(maker, kind)', '0')
