# waits up to nine minutes for no other headless browser and 6 GB free; exit 1 when still taken
for i in $(seq 1 18); do
  o=$(powershell -File .runs/executor-23/who.ps1)
  n=$(echo "$o" | tr -d '\r' | sed -n 's/^count //p'); f=$(echo "$o" | tr -d '\r' | sed -n 's/^free \([0-9]*\).*/\1/p')
  [ "$n" = 0 ] && [ "$f" -ge 6 ] && { echo "free to run: $f GB"; exit 0; }
  sleep 30
done
echo "$o"; exit 1
