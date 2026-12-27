"""Print the Verification of each entry whose number is given."""
import re, sys
sys.stdout.reconfigure(encoding="utf-8")
t = open("foundations/decisions.md", encoding="utf-8").read()
for d in sys.argv[1:]:
    m = re.search(rf"^### D-{d} .*?(?=^##)", t, re.M | re.S)[0]
    print("##", m.split("\n")[0]); print(re.sub(r"\s+", " ", m.split("**Verification:**")[1].split("- **Origin")[0]))
