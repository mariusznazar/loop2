U=$(grep -o "https://127[^ ]*" .runs/author/local.txt)
playwright-cli open --config=.playwright-cli/$1 $U > /dev/null 2>&1
sed "s/agent@example/$2@example/" .playwright-cli/acc.js > .playwright-cli/acc2.js
playwright-cli --raw run-code --filename .playwright-cli/acc2.js
