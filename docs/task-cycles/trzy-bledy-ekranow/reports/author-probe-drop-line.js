async (page) => {
  return page.evaluate(async () => {
    const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
    const scope = document.querySelector(".programs-screen");
    const rows = () => [...scope.querySelectorAll(".rule-list-row")].map((r) => { const b = r.getBoundingClientRect(); return { id: r.dataset.rule, el: r, left: b.left, top: b.top, bottom: b.bottom }; });
    const lineAt = () => {
      const line = scope.querySelector(".drop-line");
      if (!line) return "none";
      const next = line.nextElementSibling;
      return next && next.dataset.rule ? "before " + next.dataset.rule : "end of its group";
    };
    const data = new DataTransfer();
    const fire = (target, type, x, y) => target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, dataTransfer: data }));
    const out = [];
    const probe = async (kind, dragged, x, y) => {
      const seen = [];
      for (let i = 0; i < 8; i += 1) {
        const under = document.elementFromPoint(x, y);
        fire(under, "dragover", x, y);
        await frame();
        seen.push(`${lineAt()} [under: ${under.className || under.tagName}]`);
      }
      out.push(`${kind}: ${seen.join(" | ")}`);
    };
    // A rule dragged by its handle, the pointer still at the top of the third row.
    let list = rows();
    const handle = list[0].el.querySelector(".drag-handle");
    fire(handle, "dragstart", 0, 0);
    await frame();
    await probe(`rule ${list[0].id} at the top of row ${list[2].id}`, list[0], list[2].left + 120, list[2].top + 3);
    fire(handle, "dragend", 0, 0);
    await frame();
    // The same, at the lower edge of the last row, the border of the row and the end of the group.
    list = rows();
    fire(list[0].el.querySelector(".drag-handle"), "dragstart", 0, 0);
    await frame();
    const last = list[list.length - 1];
    await probe(`rule ${list[0].id} at the bottom of the last row ${last.id}`, list[0], last.left + 120, last.bottom - 2);
    fire(list[0].el.querySelector(".drag-handle"), "dragend", 0, 0);
    await frame();
    // A group dragged by its handle, the pointer at the top of the second group.
    const groups = [...scope.querySelectorAll(".rule-list-group")];
    const gh = groups[1].querySelector(".rule-list-header .drag-handle");
    fire(gh, "dragstart", 0, 0);
    await frame();
    const second = groups[0].getBoundingClientRect();
    const seen = [];
    for (let i = 0; i < 8; i += 1) {
      const x = second.left + 120, y = second.top + 3;
      const under = document.elementFromPoint(x, y);
      const accepted = !fire(under, "dragover", x, y);
      await frame();
      const line = scope.querySelector(".drop-line");
      seen.push(`${line ? "line before group " + line.parentElement.nextElementSibling?.dataset.group : "none"} drop allowed=${accepted} [under: ${under.className || under.tagName}]`);
    }
    out.push(`group 2 at the top of group 1: ${seen.join(" | ")}`);
    fire(gh, "dragend", 0, 0);
    return out.join("\n");
  });
}
