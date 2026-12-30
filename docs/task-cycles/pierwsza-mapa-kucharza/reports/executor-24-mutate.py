import subprocess,re,shutil
P='src/browser/sim/saved-game.ts'
src=open(P,encoding='utf-8',newline='').read()
M=[('foreign fed',"""  if (!map.fed) {
    if (value !== null) refuse();""","""  if (!map.fed) {"""),
('length',"  if (people.length !== map.fed.people.length) refuse();\n",""),
('satiety floor',"finite(read.satiety, 0), dish: workingDish","finite(read.satiety), dish: workingDish"),
('fedStreak minute'," || fedStreak > minute)",")"),
('longest below',"longestFedStreak < run.fedStreak || ",""),
('longest above'," || longestFedStreak > run.minute",""),
('stretch dropped',"    longestFedStreak,\n    minutesByAction,","    longestFedStreak: longestStreak,\n    minutesByAction,"),
('dish dropped',"dish: workingDish(read.dish) };","dish: workingDish(read.dish) && null };")]
npm=shutil.which('npm')
try:
    for n,a,b in M:
        assert src.count(a)==1,(n,src.count(a))
        open(P,'w',encoding='utf-8',newline='').write(src.replace(a,b))
        r=subprocess.run([npm,'run','build'],capture_output=True)
        t=subprocess.run(['node','--test','tests/sim/saved-game-fed.test.mjs'],capture_output=True,text=True,encoding='utf-8')
        print(n,'build',r.returncode,'test exit',t.returncode,'failed',re.search(r'fail (\d+)',t.stdout).group(1), flush=True)
finally:
    open(P,'w',encoding='utf-8',newline='').write(src)
    print('restored build',subprocess.run([npm,'run','build'],capture_output=True).returncode)
