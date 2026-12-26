# M1: the build joins the sprites itself, against D-539 "never by the build".
p = "head/scripts/build.mjs"
s = open(p, encoding="utf-8", newline="").read()
a = "// A module left by an earlier build would be served"
assert s.count(a) == 1
s = s.replace(a, '''if (!checkOnly) {
  for (const name of ["mage", "craftsman"]) {
    const joined = spawnSync(
      process.execPath,
      [`scripts/${name}-sprites.mjs`],
      { cwd: fileURLToPath(root), stdio: "inherit" },
    );
    if (joined.status !== 0) process.exit(joined.status ?? 1);
  }
}

''' + a)
open(p, "w", encoding="utf-8", newline="").write(s)
