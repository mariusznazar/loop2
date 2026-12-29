import pathlib, subprocess, sys
p = pathlib.Path("balance/cli.mjs")
orig = p.read_bytes()
loop = b"  for (const line of threadLines(plan)) process.stderr.write("
BREAKS = {
    "processors-fixed": [(b"processors: availableParallelism(),", b"processors: 8,")],
    "memory-fixed": [(b"freeBytes: freemem(),", b"freeBytes: 100 * 1024 ** 3,")],
    "check-map-no-line": [(loop, b'  if (command !== "check-map")\n  ' + loop)],
    "check-map-no-warning": [(loop, b'  if (command === "check-map") plan.overBudget = false;\n' + loop)],
    "out-not-written": [(b'    writeFileSync(file.path, file.content, "utf8");\n', b"")],
    "threads-not-used": [
        (b"{ threads: options.threads ?? 1, overlays },\n    (measure) =>\n      Promise.all(", b"{ threads: 1, overlays },\n    (measure) =>\n      Promise.all("),
        (b"{ threads: options.threads ?? 1, overlays },\n    (measure) =>\n      options.full", b"{ threads: 1, overlays },\n    (measure) =>\n      options.full"),
    ],
}
for name in sys.argv[1:]:
    s = orig
    for old, new in BREAKS[name]:
        if b"\r\n" in orig:
            old, new = old.replace(b"\n", b"\r\n"), new.replace(b"\n", b"\r\n")
        assert s.count(old) == 1, (name, old)
        s = s.replace(old, new)
    pattern = [] if name == "threads-not-used" else [
        "--test-name-pattern=without --jobs|check-map writes on standard error|with --out writes"]
    try:
        p.write_bytes(s)
        r = subprocess.run(["node", "--test", "--test-concurrency=2", "--test-reporter=spec", *pattern,
                            "tests/balance/threads.test.mjs"], capture_output=True, text=True, encoding="utf-8")
    finally:
        p.write_bytes(orig)
    keep = [l for l in r.stdout.splitlines() if l.startswith(("✔", "✖", "ℹ pass", "ℹ fail")) or "AssertionError" in l or "!==" in l or l.strip().startswith(("+ ", "- "))]
    print(f"=== {name}: exit {r.returncode}")
    print("\n".join(keep[:30]))
