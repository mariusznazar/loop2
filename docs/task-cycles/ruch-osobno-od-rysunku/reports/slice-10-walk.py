import os, shutil, subprocess, sys, _winapi
work = os.path.abspath("walk")
root = os.path.abspath(os.path.join("..", ".."))
link = os.path.join(work, "node_modules")
_winapi.CreateJunction(os.path.join(root, "node_modules"), link)
npm = shutil.which("npm")

def run(label, *args):
    result = subprocess.run(args, cwd=work, capture_output=True, timeout=400)
    text = (result.stdout + result.stderr).decode("utf-8", "replace")
    lines = [l for l in text.splitlines() if any(k in l for k in ("probe", "Error:", "must stay", "page", "ERROR", "200", "404"))]
    print(label, "exit", result.returncode, "out:", os.path.isdir(os.path.join(work, "dist", "drawings")), "public:", os.path.isdir(os.path.join(work, "dist", "public")))
    for line in lines[:8]:
        print("   ", line.strip()[:260].encode("ascii", "replace").decode())

own = os.path.join(work, "src", "browser", "drawings", "probe")
os.makedirs(own)
for name in ("thing.png", "Upper.PNG", "with # sign.png"):
    shutil.copy(os.path.join(work, "assets", "sprites", "forest-ground.png"), os.path.join(own, name))
run("A build page", npm, "run", "drawings", "--", "--build-only")
serve = os.path.join(work, "serve.mjs")
with open(serve, "w", encoding="utf-8") as handle:
    handle.write('''import { readFileSync } from "node:fs";
import { serveDrawings } from "./scripts/drawings.mjs";
const server = await serveDrawings("dist/drawings");
for (const name of ["thing.png", "Upper.PNG"]) {
  const reply = await fetch(`http://127.0.0.1:${server.address().port}/rysunki/pictures/probe/${name}`);
  const same = Buffer.from(await reply.arrayBuffer()).equals(readFileSync(`src/browser/drawings/probe/${name}`));
  console.log(reply.status, "probe", name, reply.headers.get("content-type"), "same bytes", same);
}
server.close();
''')
run("A serve", shutil.which("node"), serve)
with open(os.path.join(own, "bad.png"), "wb") as handle:
    handle.write(b"not a picture")
run("B bad picture", npm, "run", "drawings", "--", "--build-only")
os.remove(os.path.join(own, "bad.png"))
main = os.path.join(work, "src", "browser", "main.ts")
original = open(main, "rb").read()
for label, specifier in (
    ("C other case of the directory", "../../src/browser/Drawings/probe/thing.png"),
    ("D path beside the compiled module", "./drawings/probe/thing.png"),
):
    with open(os.path.join(work, "src", "browser", "walk_probe.ts"), "w", encoding="utf-8") as handle:
        handle.write(f'import picture from "{specifier}";\nexport const walkProbe = picture;\n')
    with open(main, "wb") as handle:
        handle.write(original + b'import "./walk_probe.js";\n')
    run(label, npm, "run", "build")
os.rmdir(link)
