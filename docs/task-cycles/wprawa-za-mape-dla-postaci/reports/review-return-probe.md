# Probe of the review of the return step

Run from `.runs/review-return/probe/` of the worktree, Playwright CLI 0.1.22, on 2026-12-10.

Input, `page.html`:

```html
<!doctype html><title>p</title><script>for (let i=0;i<250;i++) console.log('line '+i); console.debug('dbg'); console.error('err-a');</script>
```

Commands:

```sh
python -m http.server 8771 --bind 127.0.0.1 &
playwright-cli -s=revprobe open "file:///.../page.html"   # refused: Access to "file:" protocol is blocked; the page stays blank
playwright-cli -s=revprobe --raw console debug > c1.txt   # Total messages: 0
cat .playwright-cli/console-*.log > files.txt             # cat: '.playwright-cli/console-*.log': No such file or directory; exit 1; files.txt empty
playwright-cli -s=revprobe goto "http://127.0.0.1:8771/page.html"
playwright-cli -s=revprobe --raw console debug > c1.txt   # Total messages: 193; first line kept "line 60"; one "dbg" line
playwright-cli -s=revprobe reload
playwright-cli -s=revprobe --raw console debug > c2.txt   # Total messages: 185
cat .playwright-cli/console-*.log > files.txt             # exit 0; 503 lines; both loads in one file, no "dbg" line,
                                                          # "err-a" at line 251 ([59ms]) and line 503 ([1274ms]), no mark of the reload
playwright-cli -s=revprobe close
```
