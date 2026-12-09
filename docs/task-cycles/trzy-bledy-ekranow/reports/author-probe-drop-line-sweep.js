async (page) => {
  return page.evaluate(async () => {
    const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
    const scope = document.querySelector(".programs-screen");
    const data = new DataTransfer();
    const fire = (target, type, x, y) => target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, dataTransfer: data }));
    const lineAt = () => {
      const line = scope.querySelector(".drop-line");
      if (!line) return "none";
      const next = line.nextElementSibling;
      if (line.parentElement.tagName === "DIV" && line.parentElement.parentElement.classList.contains("rule-list")) return "group-line before " + (line.parentElement.nextElementSibling?.dataset.group ?? "end");
      return next && next.dataset.rule ? "before " + next.dataset.rule : "end of group " + line.closest("section")?.dataset.group;
    };
    const sweep = async (handle, x, from, to) => {
      fire(handle, "dragstart", 0, 0);
      await frame();
      const seen = [];
      let flips = 0;
      for (let y = from; y <= to; y += 1) {
        const states = [];
        for (let i = 0; i < 3; i += 1) {
          const under = document.elementFromPoint(x, y);
          if (under) fire(under, "dragover", x, y);
          await frame();
          states.push(lineAt());
        }
        if (new Set(states).size > 1) flips += 1;
        const last = seen[seen.length - 1];
        if (!last || last.state !== states[2]) seen.push({ y, state: states[2] });
      }
      fire(handle, "dragend", 0, 0);
      await frame();
      return `changes along the sweep: ${seen.map((s) => `y${Math.round(s.y)}:${s.state}`).join(" -> ")}; y values whose three still events disagreed: ${flips}`;
    };
    const rows = [...scope.querySelectorAll(".rule-list-row")];
    const box = (el) => el.getBoundingClientRect();
    const out = [];
    const x = box(rows[1]).left + 120;
    out.push("rule " + rows[0].dataset.rule + ", rows 2 to 4: " + await sweep(rows[0].querySelector(".drag-handle"), x, Math.round(box(rows[1]).top + 2), Math.round(box(rows[3]).bottom + 40)));
    const groups = [...scope.querySelectorAll(".rule-list-group")];
    out.push("group 2 over group 1: " + await sweep(groups[1].querySelector(".rule-list-header .drag-handle"), x, Math.round(box(groups[0]).top + 2), Math.round(box(groups[0]).bottom - 2)));
    return out.join("\n");
  });
}
