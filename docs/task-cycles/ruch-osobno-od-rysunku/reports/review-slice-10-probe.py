# usage: python -B review-slice-10-probe.py <worktree of the commit, with node_modules> [own]
# A "#" in the name of a good PNG of assets/sprites/, beside an unchecked file named as the part
# before the "#". Writes probes into the given worktree and removes them.
import os
import shutil
import subprocess
import sys

work = os.path.abspath(sys.argv[1])
npm = shutil.which("npm")
sprites = os.path.join(work, "assets", "sprites")
good = os.path.join(sprites, "forest-ground.png")
svg = b'<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'


def run(label, *args):
    r = subprocess.run([npm, *args], cwd=work, capture_output=True, timeout=500)
    text = (r.stdout + r.stderr).decode("utf-8", "replace")
    print(label, "exit", r.returncode)
    for line in [x for x in text.splitlines() if "Error" in x or "probe" in x][:4]:
        print("   ", line.strip()[:220].encode("ascii", "replace").decode())


def shown(rel):
    p = os.path.join(work, *rel.split("/"))
    same = os.path.exists(p) and open(p, "rb").read() == svg
    print("   ", rel, "exists", os.path.exists(p), "is the script svg", same)


a = os.path.join(sprites, "loop2-probe.svg#.png")
b = os.path.join(sprites, "loop2-probe.svg")
with open(b, "wb") as handle:
    handle.write(svg)
run("control, svg alone: build", "run", "build")
shown("dist/public/sprites/loop2-probe.svg")
shutil.copy(good, a)
run("svg and svg#.png: build", "run", "build")
shown("dist/public/sprites/loop2-probe.svg")
run("svg and svg#.png: drawings", "run", "drawings", "--", "--build-only")
shown("dist/drawings/sprites/loop2-probe.svg")
os.remove(b)
run("svg#.png alone: build", "run", "build")
os.remove(a)
if len(sys.argv) > 2:
    own = os.path.join(work, "src", "browser", "drawings", "loop2-dir.png")
    os.makedirs(own)
    run("own directory named .png: drawings", "run", "drawings", "--", "--build-only")
    print("    dist/drawings left", os.path.exists(os.path.join(work, "dist", "drawings")))
    os.rmdir(own)
