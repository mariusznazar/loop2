import subprocess, sys
src = sys.argv[1]
NL = bytes([10])
CR = bytes([13])
pairs = [("rock","rock"),("rope-coil","rope-coil"),("wood-club","wood-club"),("fox-head","fox-head"),("auto-repair","auto-repair"),("gloves","gloves-src"),("wolf-head","wolf-src")]
out = []
for name, s in pairs:
    raw = open(src + "/" + s + ".svg","rb").read()
    exp = raw.replace(b'<path d="M0 0h512v512H0z"/>', b'', 1).replace(b'fill="#fff"', b'fill="#f4f4f5"').rstrip(NL)
    blob = subprocess.run(["git","show","650a7ecc:assets/icons/" + name + ".svg"],capture_output=True).stdout
    a = raw.endswith(NL); b = blob.endswith(NL); c = CR in blob; d = any(x > 127 for x in blob)
    out.append(f"{name}: equal={exp==blob} src_len={len(raw)} blob_len={len(blob)} src_nl={a} blob_nl={b} paths_src={raw.count(b'<path')} paths_blob={blob.count(b'<path')} cr={c} nonascii={d}")
open(src + "/../compare.txt","w",encoding="utf-8").write(chr(10).join(out) + chr(10))
