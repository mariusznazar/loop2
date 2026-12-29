"""Apply one hand mutant to the built game, run test files, restore the built file."""
import subprocess, sys
name, old, new = sys.argv[1], sys.argv[2], sys.argv[3]
tests = sys.argv[4:]
path = f"dist/browser/sim/{name}.js"
orig = open(path, "rb").read()
text = orig.decode("utf-8")
assert text.count(old) == 1, text.count(old)
open(path, "wb").write(text.replace(old, new).encode("utf-8"))
try:
    r = subprocess.run(["node", "--test", "--test-concurrency=2", "--test-reporter=spec", *tests], capture_output=True, encoding="utf-8", errors="replace")
    out = r.stdout + r.stderr
    keep = [l for l in out.splitlines() if l.lstrip().startswith(("\u2716", "\u2139 pass", "\u2139 fail"))]
    print("exit", r.returncode)
    print("\n".join(dict.fromkeys(keep[:25] + keep[-2:])).encode("ascii", "replace").decode())
finally:
    open(path, "wb").write(orig)
