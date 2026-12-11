async (page) =>
  page.evaluate(() => {
    const w = (s) => [...document.querySelectorAll(s)].map((el) => {
      const r = el.getBoundingClientRect();
      return `${Math.round(r.left * 10) / 10}+${Math.round(r.width * 10) / 10}x${Math.round(r.height * 10) / 10}`;
    });
    const body = document.querySelector(".character-gear-body");
    return {
      body: w(".character-gear-body"),
      bodyScroll: `${body.scrollWidth} > ${body.clientWidth}`,
      columns: getComputedStyle(body).gridTemplateColumns,
      left: w(".character-gear-left .button.tile"),
      figure: w(".character-figure"),
      right: w(".character-gear-right .button.tile"),
      pockets: w(".character-gear-pockets .button.tile"),
      section: w(".character-screen-gear"),
    };
  })
