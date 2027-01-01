async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: true });
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await page.evaluate(() => { location.hash = "#/mapy/podroz"; });
  await page.waitForTimeout(1500);
  const measure = // The body of `playwright-cli run-code`: the layout measure of the open page, for the section
// "Measure" of SKILL.md and for the permanent tests in tests/browser/, which read this one file.
// Change `min` in a copy of this file under .playwright-cli/ for another size.
async (page) => {
  const min = 48;
  return page.evaluate((min) => {
    // ESLint reads this file with the globals of Node; the function runs in the page.
    const { document, getComputedStyle, innerWidth, innerHeight, NodeFilter } = globalThis;
    const root = document.documentElement;
    // The browser lays boxes out in steps of 1/64 px, so a smaller difference is no difference.
    const step = 1 / 64;
    const round = (number) => Math.round(number * 10) / 10;
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && el.checkVisibility({ visibilityProperty: true });
    };
    const name = (el) => {
      const first = el.classList[0];
      const words = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
      return `${el.tagName.toLowerCase()}${first ? "." + first : ""} "${words}"`;
    };
    const all = [...document.body.querySelectorAll("*")].filter(visible);

    const scrolls = (overflow) => overflow === "auto" || overflow === "scroll";
    const framesThatScroll = all
      .filter((el) => scrolls(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth)
      .map((el) => `${name(el)} content ${el.scrollWidth} > frame ${el.clientWidth}`);

    // A frame is what the player sees as one: an element with a border, a background or a cut edge,
    // and a button. A text goes over it where a line of the text reaches past its box.
    const isFrame = (el, style) =>
      el.matches("button, input, select, textarea") ||
      (style.borderLeftStyle !== "none" && parseFloat(style.borderLeftWidth) > 0) ||
      (style.borderBottomStyle !== "none" && parseFloat(style.borderBottomWidth) > 0) ||
      style.backgroundImage !== "none" ||
      !/^(transparent|rgba\(.*, 0\))$/.test(style.backgroundColor) ||
      style.overflowX !== "visible";
    const crossing = (text, line) => {
      const box = { left: line.left, right: line.right, top: line.top, bottom: line.bottom };
      for (let el = text.parentElement; el !== null && el !== root; el = el.parentElement) {
        const style = getComputedStyle(el);
        // Such an element draws no box of its own, so it frames nothing.
        if (style.display === "contents") continue;
        const frame = el.getBoundingClientRect();
        // What only a reader hears is cut to a point on purpose.
        if (style.clipPath !== "none" && frame.width <= 1) return null;
        // A frame that scrolls shows the rest by scrolling: `framesThatScrollToTheSide` names it, and
        // the text is held to no frame around it. An ellipsis shortens by design.
        if (scrolls(style.overflowX) && el.scrollWidth > el.clientWidth) return null;
        if (style.overflowX !== "visible" && style.textOverflow === "ellipsis") {
          box.left = Math.max(box.left, frame.left);
          box.right = Math.min(box.right, frame.right);
        }
        // A line clamp hides the lines that start under its box; a line cut partway stays measured.
        if (style.webkitLineClamp !== "none" && style.overflowY !== "visible" && box.top >= frame.bottom) return null;
        if (scrolls(style.overflowY)) {
          box.top = Math.max(box.top, frame.top);
          box.bottom = Math.min(box.bottom, frame.bottom);
        }
        if (box.right <= box.left || box.bottom <= box.top) return null;
        if (!isFrame(el, style)) continue;
        if (box.left < frame.left - step || box.right > frame.right + step)
          return `text spans ${round(box.left)}..${round(box.right)}, its frame ${name(el)} ${round(frame.left)}..${round(frame.right)}`;
        if (box.top < frame.top - step || box.bottom > frame.bottom + step)
          return `text stands from ${round(box.top)} down to ${round(box.bottom)}, its frame ${name(el)} from ${round(frame.top)} to ${round(frame.bottom)}`;
      }
      if (box.left < -step || box.right > root.clientWidth + step)
        return `text spans ${round(box.left)}..${round(box.right)}, the window 0..${root.clientWidth}`;
      return null;
    };
    const textOverItsFrame = [];
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const text = texts.currentNode;
      if (text.data.trim() === "" || !visible(text.parentElement)) continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      for (const line of range.getClientRects()) {
        const over = crossing(text, line);
        if (over === null) continue;
        textOverItsFrame.push(`"${text.data.trim().slice(0, 40)}": ${over}`);
        break;
      }
    }

    const controls = "button, a[href], input, select, textarea, summary, [role=button], [role=menuitem], [role=tab], [tabindex]:not([tabindex='-1'])";
    // The control that takes a touch of the element: itself or one around it, the control of its
    // label, or the collapser whose whole row folds (D-500).
    const takerOf = (hit) =>
      hit?.closest(controls) ??
      hit?.closest("label")?.control ??
      hit?.closest(".collapser-row")?.querySelector(".collapser") ??
      null;
    // The boxes that may take the touch of the control: its own, those of its pseudo-elements, its
    // label's and its row's. The browser answers for a whole pixel at a point, so an edge found by
    // touch stands on the edge of the box that lies within a pixel of it.
    const boxesOf = (el) => {
      const own = el.getBoundingClientRect();
      const border = getComputedStyle(el);
      const pseudo = ["::before", "::after"].flatMap((kind) => {
        const style = getComputedStyle(el, kind);
        if (style.content === "none" || style.position !== "absolute") return [];
        return [{
          left: own.left + parseFloat(border.borderLeftWidth) + parseFloat(style.left),
          right: own.right - parseFloat(border.borderRightWidth) - parseFloat(style.right),
          top: own.top + parseFloat(border.borderTopWidth) + parseFloat(style.top),
          bottom: own.bottom - parseFloat(border.borderBottomWidth) - parseFloat(style.bottom),
        }];
      });
      const around = [el.closest("label"), el.closest(".collapser-row")].filter((box) => box !== null);
      return [own, ...pseudo, ...around.map((box) => box.getBoundingClientRect())];
    };
    // Where, going one way from the middle of the control, a touch stops reaching it, looked for up
    // to `min` away.
    const edge = (el, x, y, side, boxes) => {
      const across = side === "left" || side === "right";
      const sign = side === "left" || side === "top" ? -1 : 1;
      const at = (far) => (across ? x : y) + sign * far;
      const takes = (far) => takerOf(document.elementFromPoint(across ? at(far) : x, across ? y : at(far))) === el;
      let near = 0;
      while (near < min && takes(near + 1)) near += 1;
      if (near === min) return at(near);
      let far = near + 1;
      while (far - near > step) {
        const middle = (near + far) / 2;
        if (takes(middle)) near = middle;
        else far = middle;
      }
      const found = at(near);
      const edges = boxes.map((box) => box[side]).filter((place) => Math.abs(place - found) <= 1);
      return edges.length === 0 ? found : edges.reduce((best, place) => (Math.abs(place - found) < Math.abs(best - found) ? place : best));
    };
    const touchArea = (el) => {
      el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const taker = document.elementFromPoint(x, y);
      if (takerOf(taker) !== el) return { width: 0, height: 0, under: taker };
      const boxes = boxesOf(el);
      return {
        width: edge(el, x, y, "right", boxes) - edge(el, x, y, "left", boxes),
        height: edge(el, x, y, "bottom", boxes) - edge(el, x, y, "top", boxes),
      };
    };
    // D-396 lets a link inside a running sentence keep the size of its text.
    const insideSentence = (el) =>
      el.matches("a") &&
      getComputedStyle(el).display === "inline" &&
      [...el.parentElement.childNodes].some((node) => node.nodeType === 3 && node.data.trim() !== "");
    const scrolled = [root, ...all]
      .filter((el) => el.scrollTop !== 0 || el.scrollLeft !== 0 || scrolls(getComputedStyle(el).overflowX))
      .map((el) => [el, el.scrollLeft, el.scrollTop]);
    const place = [root.scrollLeft, root.scrollTop];
    const small = [];
    const links = [];
    for (const el of all.filter((each) => each.matches(controls))) {
      if (insideSentence(el)) {
        links.push(name(el));
        continue;
      }
      const area = touchArea(el);
      if (area.width >= min - step && area.height >= min - step) continue;
      small.push(
        area.under === undefined
          ? `${name(el)} takes touch over ${round(area.width)} x ${round(area.height)}, at least ${min} x ${min}`
          : `${name(el)} takes no touch at its middle, where ${area.under === null ? "nothing" : name(area.under)} lies`,
      );
    }
    for (const [el, left, top] of scrolled) el.scrollTo({ left, top, behavior: "instant" });
    root.scrollTo({ left: place[0], top: place[1], behavior: "instant" });
    return {
      page: `${innerWidth} x ${innerHeight}`,
      scrollsToTheSide: root.scrollWidth > root.clientWidth ? `content ${root.scrollWidth} > window ${root.clientWidth}` : false,
      framesThatScrollToTheSide: framesThatScroll,
      textOverItsFrame,
      [`touchAreasSmallerThan${min}`]: small,
      linksInsideSentences: links,
    };
  }, min);
}
;
  const order = await page.evaluate(() => { const y = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; }; return { card: y(".journey-card"), own: y(".journey-page-own"), lands: y(".journey-page-lands"), height: document.documentElement.scrollHeight, text: document.querySelector(".journey-page-own")?.innerText ?? null }; });
  const full = await session.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: 360, height: order.height, scale: 1 } });
  const measured = await measure(page);
  return { order, measured, data: full.data };
}
