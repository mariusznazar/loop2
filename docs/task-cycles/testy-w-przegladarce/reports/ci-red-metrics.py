# Runs the scroll scenario on the healthy game under other window heights and text metrics; restores both files.
import subprocess,re,sys
L='tests/browser/local-game.mjs'; C='dist/public/styles.css'
rd=lambda f:open(f,encoding='utf8',newline='').read()
def wr(f,t): open(f,'w',encoding='utf8',newline='').write(t)
l,c=rd(L),rd(C)
cases=[('as it is',740,''),('window 700',700,''),('window 640',640,''),('window 560',560,''),('window 900',900,''),
('line height 1.9',740,'* { line-height: 1.9 !important; }'),('Verdana',740,'* { font-family: Verdana !important; }'),('text a fifth of a pixel off',740,'* { line-height: 1.613 !important; font-family: Georgia !important; }')]
free=lambda:int(subprocess.run(['powershell','-NoProfile','-c','[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024)'],capture_output=True,text=True).stdout)
import time
try:
    for name,h,css in cases:
        while free()<6144: time.sleep(60)
        assert 'height: 740' in l
        wr(L,l.replace('height: 740',f'height: {h}')); wr(C,c+'\n'+css+'\n')
        r=subprocess.run(['node','--test','--test-name-pattern','longer than the window','tests/browser/screen-acts.test.mjs'],capture_output=True,text=True,encoding='utf8',errors='replace')
        m=re.search(r'(AssertionError.*|TimeoutError.*|.*Timeout .*)\n(.*\n.*)',r.stdout)
        print(name,'| exit',r.returncode,'|',re.sub(r'\s+',' ',m.group(0))[:220] if m else '',flush=True)
finally:
    wr(L,l); wr(C,c)
