# builds outside the queue with 5 GB free, a browser with 6 GB free
cd .runs/author/merge
free() { powershell -NoProfile -c "(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory" | tr -d '\r'; }
for n in $SETS; do
  python ../patch.py $n || exit 1
  until [ "$(free)" -gt 5242880 ]; do echo "wait 5 GB"; sleep 20; done
  node scripts/build.mjs || exit 1
  until [ "$(free)" -gt 6291456 ]; do echo "wait 6 GB $(free)"; sleep 20; done
  SET=$n node tests/browser/zz-shoot.mjs 2>&1 | grep -E "ANGLE|pass|fail|rror"
done
