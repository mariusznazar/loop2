grep -o "https://127[^ ]*" .runs/executor-19/local-main.log > .runs/executor-19/addr; N=.runs/executor-19/main/.runs/executor-19; T=$(cat $N/T2.txt); echo "T=$T $(cat .runs/executor-19/addr)"
cp $N/wreck-now.json .runs/executor-19/wreck-now2.json; cp $N/six.json .runs/executor-19/six2.json; mkdir -p .runs/executor-19/new; cp $N/wastelandWreck-*.json .runs/executor-19/new/
for c in "gpu.cli account play computer six" "gpu.cli.phone login playp phone sixp"; do set -- $c; echo "== $4"
sh .runs/executor-19/open.sh $1 $(cat .runs/executor-19/addr) $2; sh .runs/executor-19/send.sh wreck-now2
sh .runs/executor-19/$3.sh wastelandWreck $T wreck "Wóz — pemikan" > .runs/executor-19/o2.txt; grep -E "Wejdzie|rozwiązany|najd|Poznano|rror" .runs/executor-19/o2.txt; sh .runs/executor-19/save.sh wreck-fixed-$4; head -1 .runs/checks/wreck-fixed-$4-console.txt; grep zjad .runs/checks/wreck-fixed-$4-chronicle.txt
sh .runs/executor-19/open.sh $1 $(cat .runs/executor-19/addr) login; sleep 2; sh .runs/executor-19/send.sh six2
playwright-cli --raw run-code --filename .playwright-cli/$5.js | sed 's/\\n/\n/g' | grep -E "Wejdzie|nie wniesiesz|≈|SAVE|rror" | cut -c1-330; done
playwright-cli close >/dev/null; echo DONE
