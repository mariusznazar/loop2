#!/bin/sh
# Opens the browser only with at least 6 GB of physical memory free; refuses otherwise.
free=$(powershell -NoProfile -Command '[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1KB)' | tr -d '\r')
echo "free MB: $free"
[ "$free" -ge 6144 ] || { echo "REFUSED: under 6144 MB"; exit 3; }
playwright-cli open --config="$1" https://127.0.0.1:51252 | tail -3
