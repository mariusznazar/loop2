"""Attribute the node test durations of a CI part log to the test files of that part."""
import collections
import pathlib
import re
import sys

root = pathlib.Path(".")
LINE = re.compile(r"Z (?:\s*)(✔|✖) (.*) \(([0-9.]+)ms\)\s*$")
CALL = re.compile(r"""\b(?:test|it)\(\s*(["'`])((?:\\.|(?!\1).)*)\1""", re.S)


def patterns(source):
    exact, loose = set(), []
    for quote, text in CALL.findall(source):
        text = text.replace("\\'", "'").replace('\\"', '"')
        if quote == "`" and "${" in text:
            pieces = re.split(r"\$\{(?:[^{}]|\{[^{}]*\})*\}", text)
            if sum(len(piece.strip()) for piece in pieces) >= 8:
                loose.append(re.compile(".*?".join(map(re.escape, pieces)) + r"\Z", re.S))
        else:
            exact.add(text)
    return exact, loose


def attribute(log):
    text = pathlib.Path(log).read_text(encoding="utf-8", errors="replace")
    files = re.findall(r"test file: (\S+\.test\.mjs)", text)
    tests = [(m[2], float(m[3])) for line in text.splitlines() if (m := LINE.search(line))]
    sources = {f: (root / f).read_text(encoding="utf-8") for f in files}
    known = {f: patterns(sources[f]) for f in files}

    def has(f, name):
        exact, loose = known[f]
        return name in exact or name in sources[f] or any(p.match(name) for p in loose)

    total, count = collections.Counter(), collections.Counter()
    at, unsure = 0, []
    for name, ms in tests:
        hit = next((i for i in range(at, len(files)) if has(files[i], name)), None)
        if hit is not None and (hit - at <= 6 or name in known[files[hit]][0]):
            at = hit
        else:
            unsure.append((name, ms, files[at]))
        total[files[at]] += ms / 1000
        count[files[at]] += 1
    return files, total, count, unsure, len(tests)


if __name__ == "__main__":
    for log in sys.argv[1:]:
        files, total, count, unsure, n = attribute(log)
        print(f"== {log}: {n} tests, {sum(total.values()):.0f} s of tests, {len(unsure)} unsure "
              f"({sum(u[1] for u in unsure) / 1000:.0f} s), files without tests "
              f"{[f for f in files if not count[f]]}")
        for f, s in total.most_common(30):
            print(f"{s:8.1f} {count[f]:4d} {f}")
