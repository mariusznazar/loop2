#!/usr/bin/env bash
# walk.sh <pc|phone> <address> <state,...>: each state sent, the clock held, the scene shot at the moments of its kind
cd the task's worktree || exit 1
W=$1; A=$2; O=.playwright-cli; mkdir -p $O shots 2>/dev/null; rmdir shots
CFG=.playwright/cli.config.json; [ "$W" = phone ] && CFG=.playwright/cli.phone.config.json
node -e 'const fs=require("node:fs");const c=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));c.browser.launchOptions={args:["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]};fs.writeFileSync(".playwright-cli/gpu.config.json",JSON.stringify(c));' $CFG
playwright-cli close >/dev/null 2>&1
playwright-cli open --config=$O/gpu.config.json $A >/dev/null
node .runs/executor-20/makewalk.mjs $W $3 > $O/walk.js
playwright-cli --raw run-code --filename $O/walk.js
playwright-cli --raw eval '() => { const c=document.querySelector(".scene canvas"); if(!c) return "no canvas"; const gl = c.getContext("webgl2"); const info = gl.getExtension("WEBGL_debug_renderer_info"); return { renderer: gl.getParameter(info.UNMASKED_RENDERER_WEBGL), still: document.querySelector(".scene .scene-still") !== null, width: innerWidth, scene: document.querySelector(".scene").getBoundingClientRect() }; }'
playwright-cli console error | tail -5
playwright-cli close
