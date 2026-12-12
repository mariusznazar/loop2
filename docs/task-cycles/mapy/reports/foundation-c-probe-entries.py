"""Compare whole entries of the definition's projected changes with the log's, line-word diff per field."""
import difflib
import re
import sys

defn = open(sys.argv[1], encoding="utf-8").read().splitlines()
log = open(sys.argv[2], encoding="utf-8").read().splitlines()
out = open(sys.argv[3], "w", encoding="utf-8")
ids = sys.argv[4].split(",")


def block(lines, prefix, num, start=0):
    head = re.compile(r"^%s D-0*%s — " % (prefix, num))
    for i in range(start, len(lines)):
        if head.match(lines[i]):
            j = i + 1
            while j < len(lines) and not re.match(r"^(#{2,4} |> \*\*Meaning)", lines[j]):
                j += 1
            return lines[i:j]
    return None


def fields(lines):
    text = "\n".join(lines[1:]).strip()
    parts = re.split(r"\n(?=- \*\*|\*Rationale:\*|\*Rejected:\*)", text)
    res = {}
    for p in parts:
        m = re.match(r"(- \*\*[A-Za-z ]+:\*\*|\*Rationale:\*|\*Rejected:\*)", p)
        key = m.group(1) if m else "BINDING"
        res[key] = re.sub(r"\s+", " ", p).strip()
    return res


start = next(i for i, l in enumerate(defn) if "Projected foundation changes" in l)
for num in ids:
    d, l = block(defn, "####", num, start), block(log, "###", num)
    out.write("=== D-%s\n" % num)
    if d is None or l is None:
        out.write("missing\n"); continue
    fd, fl = fields(d), fields(l)
    for k in list(dict.fromkeys(list(fl) + list(fd))):
        a, b = fl.get(k, ""), fd.get(k, "")
        if a == b:
            continue
        out.write("-- %s\n" % k)
        aw, bw = a.split(" "), b.split(" ")
        sm = difflib.SequenceMatcher(a=aw, b=bw, autojunk=False)
        for op, a1, a2, b1, b2 in sm.get_opcodes():
            if op != "equal":
                out.write("  %s\n    LOG: %s\n    DEF: %s\n" % (op, " ".join(aw[a1:a2]), " ".join(bw[b1:b2])))
print("ok")
