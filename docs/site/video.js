// Stockit's intro video (repo-site › VIDEO.md › 1b): the real script in the Scriptable emulator, with the invented
// portfolio from scenario.js. Stockit opens on the money and the day's briefing, explains NVIDIA's move, then Flash
// puts each stock beside its headlines and turns one into a TL;DR. The AI's answers are scenario.js's fixed replies,
// with a pause like a real model's, so every recording is the same.
//
//   node ../app-blueprints/repo-site/tools/record-video.js .    → docs/media/intro.mp4
//   node ../app-blueprints/repo-site/tools/video-card.js .      → docs/media/intro-card.webp
'use strict';
const scenario = require('./scenario');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tldr = scenario.fixtures({}).routes.find((r) => typeof r.match === 'function' && /TL;DR/.test(String(r.match))).respond;

module.exports = {
  emulator: true,
  caption: "The day's briefing, a stock's story, and a headline turned into a TL;DR, sped up.",
  shot: { id: 'video' },
  settle: 3600,
  routes: [{ match: (u, req) => /api\.anthropic\.com\/v1\/messages/.test(u) && /TL;DRs of financial news/.test(req.body || ''), respond: async () => { await sleep(1600); return tldr; } }],
  run: async (h) => {
    const glide = (sel, y, ms = 1600) => h.page.evaluate(([s, y]) => { const e = s ? document.querySelector(s) : document.scrollingElement; e.scrollTo({ top: y, behavior: 'smooth' }); }, [sel, y]).then(() => h.wait(ms));
    const into = (box, sel, off, ms = 1800) => h.page.evaluate(([b, s, o]) => { const c = b ? document.querySelector(b) : document.scrollingElement, el = document.querySelector(s); if (el) c.scrollTo({ top: (b ? el.offsetTop : el.getBoundingClientRect().top + window.scrollY) - o, behavior: 'smooth' }); }, [box, sel, off]).then(() => h.wait(ms));
    await h.wait(3400);                                                           // the money: value, today, since you bought
    await into(null, '[data-act="brieffull"]', 520, 2200);                        // the briefing
    await h.tap('[data-act="brieffull"]', 2600);
    await into(null, '.row[data-v="NVDA"]', 260, 1800);
    await h.tap('.row[data-v="NVDA"]', 2600);                                     // NVIDIA's page
    await into('#detail', '#detail .story', 70, 3800);                            // its story
    await into('#detail', '#detail .tiles', 70, 2400);                            // the numbers
    await h.tap('#detail [data-act="close"]', 900);
    await glide(null, 0, 900);
    await h.tap('[data-act="tab"][data-v="flash"]', 2800);                        // Flash: every stock beside its headlines
    await h.tap('#c-fl-NVDA .fl-h', 400);
    await h.until('/TL;DR/.test((document.querySelector("#newssheet") || {}).textContent || "") && !!document.querySelector("#newssheet li")', 12000);
    await h.wait(3200);                                                           // the TL;DR
    await glide('#newssheet', 420, 3400);
  },
};
