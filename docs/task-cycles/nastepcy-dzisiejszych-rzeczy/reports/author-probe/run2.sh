cd .runs/author/merge
for n in ${SETS:-0 1 2 3}; do python ../patch.py $n && python the shared queue script of the main checkout -- node scripts/build.mjs && until [ $(powershell -NoProfile -c "(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory" | tr -d '\r') -gt 6291456 ]; do sleep 20; done && SET=$n node tests/browser/zz-shoot.mjs 2>&1 | grep -E "ANGLE|pass|fail|rror" ; done
