import pathlib, re, shutil, subprocess

root = pathlib.Path(__file__).resolve().parents[2]
work = root / ".runs" / "fix-g1"
file = "dist/browser/sim/rule-faults.js"
mutants = {
    "head": None,
    "m99": ("if (!judged(group, rule, reach, skills, mapId))", "if (false)"),
    "m122": ('condition.kind === "itemBelow" && condition.item === item',
             '(condition.kind === "itemBelow" || condition.kind === "itemAtLeast") && condition.item === item'),
    "m373": ("lacks.all.every(", "lacks.all.some("),
}
report = []
for name, change in mutants.items():
    copy = work / name
    shutil.copytree(root / "dist", copy / "dist")
    (copy / "tests" / "sim").mkdir(parents=True)
    for test in ("rule-faults.test.mjs", "understanding-fixture.mjs"):
        shutil.copy(root / "tests" / "sim" / test, copy / "tests" / "sim" / test)
    if change:
        old, new = change
        text = (copy / file).read_bytes().decode("utf-8")
        pattern = r"\s+".join(map(re.escape, old.split()))
        text, count = re.subn(pattern, lambda _: new, text)
        assert count == 1, (name, count)
        (copy / file).write_bytes(text.encode("utf-8"))
    run = subprocess.run(
        ["node", "--test", "--test-reporter=tap", str(copy / "tests" / "sim" / "rule-faults.test.mjs")],
        capture_output=True, text=True, encoding="utf-8")
    report.append(f"== {name} exit {run.returncode}")
    report += [line for line in run.stdout.splitlines()
               if line.lstrip().startswith("not ok") or line.startswith(("# pass", "# fail"))]
(work / "result.txt").write_text("\n".join(report) + "\n", encoding="utf-8")
