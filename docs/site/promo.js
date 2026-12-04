// Stockit's one-minute promo film (app-blueprints repo-site PROMO.md): Rūta, from the site's story, owns six stocks and
// has no wish to add up prices in a spreadsheet or read every article to find out why one moved. The app's part is the
// real Stockit.js in the Scriptable emulator with scenario.js's invented portfolio, prices and headlines, and the AI's
// answers scripted (scenario.js, with video.js's pause like a model's before the TL;DR).
//
//   node ../app-blueprints/repo-site/tools/promo.js .     → docs/media/promo.mp4, site/assets/media/promo.vtt, promo-poster.jpg
'use strict';
const video = require('./video');
const SE = 'document.scrollingElement';
const q = (s) => `document.querySelector(${JSON.stringify(s)})`;

module.exports = {
  voice: 'af_heart',
  say: [['\\bRūta\\b', 'Roota'], ['\\bStockit\\b', 'Stock it'], ['TL;DR', 'T L D R']],   // spelled for the voice; captions keep the real words
  tagline: ['Track.', 'Read.', 'Decide.'],
  shot: video.shot,
  routes: video.routes,
  settle: video.settle,
  site: {
    headline: 'Rūta keeps up with her stocks in a minute',
    lead: 'Six stocks, a busy week, and no wish to add up prices or read every article to find out why one moved. Watch Stockit tell her, in plain English.',
    label: 'Rūta opens Stockit on her money in euros, reads the day\'s briefing and NVIDIA\'s story, turns a headline into a TL;DR in Flash, and opens the portfolio assessment',
    note: 'Stockit\'s real screens, recorded in the Scriptable emulator with an invented portfolio, invented prices and headlines, and the AI\'s answers scripted. The voice is synthetic. Not financial advice. Not affiliated with Yahoo, Google, StockTwits, Finnhub, Quiver Quantitative, Anthropic or OpenAI.',
  },
  intro: { question: 'Own a few stocks,<br>but no time to follow them?', vo: 'Own a few stocks, but no time to follow them? Meet Stockit.', cue: 'Meet' },
  problem: {
    title: 'Meet Rūta.', line: 'Six stocks, and a busy week.',
    vo: 'Rūta owns six stocks, from NVIDIA to a world fund. Keeping up means adding up prices in a spreadsheet, and reading every article to find out why one moved. She\'d rather not.',
    props: [{ emoji: '📈', label: 'Six stocks', cue: 'six' }, { emoji: '🌍', label: 'A world fund', cue: 'world' }],
    chores: [{ icon: '🧮', text: 'Adding up prices in a spreadsheet', cue: 'adding' }, { icon: '📰', text: 'Reading every article to find out why', cue: 'reading' }],
    strike: 'not',
  },
  chapters: [
    { id: 'track', kick: 'Track', title: 'Track.', line: 'Her money in euros: today, and since she bought.', min: 6,
      vo: 'Stockit opens on her money, in euros: what it\'s worth, today\'s change, and the gain since she bought.',
      run: async (h) => {
        await h.wait(h.hold - 400);                                   // value, today, and the gain since she bought, as said
      } },
    { id: 'brief', kick: 'Briefing', title: 'Why it moved.', line: 'A short ✦ AI briefing, with a view on every stock.', min: 6,
      vo: 'The day\'s briefing tells her why it moved, in plain English, with a view on each stock.',
      run: async (h) => {
        await h.scrollIn(SE, q('[data-act="brieffull"]'), 520, 1100);
        await h.tap('[data-act="brieffull"]', 900);
        await h.at(Math.max(2600, h.hold / 2));
        await h.scrollIn(SE, q('[data-act="brieffull"]'), 260, 1600);
      } },
    { id: 'story', kick: 'Read', title: 'Read.', line: 'Each stock\'s story: the case for it, and what could go wrong.', min: 7,
      vo: 'NVIDIA is almost a third of it. Its page tells the story: what the company does, the case for it, and what could go wrong.',
      run: async (h) => {
        await h.scrollIn(SE, q('.row[data-v="NVDA"]'), 300, 1400);
        await h.at(2400);                                             // its page opens on "Its page"
        await h.tap('.row[data-v="NVDA"]', 900);
        await h.scrollIn(q('#detail'), q('#detail .story'), 70, 2400);
        await h.at(h.hold - 2600);
        await h.scrollIn(q('#detail'), `[...document.querySelectorAll('#detail .story h3.mini')].find((e) => /go wrong/.test(e.textContent))`, 260, 1800);
      } },
    { id: 'flash', kick: 'Flash', title: 'The news, in a TL;DR.', line: 'Every stock beside its headlines. One tap, and the gist.', min: 7,
      vo: 'At lunch, Flash puts each stock beside its headlines. One tap turns a headline into a TL;DR, with what it could mean for the stock.',
      run: async (h) => {
        await h.tap('#detail [data-act="close"]', 500);
        await h.page.evaluate(() => window.scrollTo({ top: 0 }));
        await h.tap('[data-act="tab"][data-v="flash"]', 1600);
        await h.at(3550);                                             // on "One tap"
        await h.tap('#c-fl-NVDA .fl-h', 300);
        await h.until('/TL;DR/.test((document.querySelector("#newssheet") || {}).textContent || "") && !!document.querySelector("#newssheet .tl-why")', 15000);
        await h.at(h.hold - 2400);
        await h.scrollIn(q('#newssheet'), q('#newssheet .tl-why'), 330, 1800);
      } },
    { id: 'decide', kick: 'Decide', title: 'Decide.', line: 'A score, a summary, and next steps to weigh. Her call.', min: 7,
      vo: 'In the evening, the assessment scores the whole portfolio, and lists next steps to weigh. The decision stays hers.',
      run: async (h) => {
        await h.tap('#newssheet [data-act="newsclose"]', 200);
        await h.tap('[data-act="tab"][data-v="own"]', 250);
        await h.page.evaluate(() => window.scrollTo({ top: 0 }));
        await h.tap('[data-act="assessopen"]', 1200);                 // the score, as "the assessment scores" is said
        await h.at(Math.max(3200, h.hold / 2));
        await h.scrollIn(q('#assesssheet'), q('#assesssheet .as-acts'), 230, 1800);
      } },
  ],
  outro: {
    vo: 'Stockit. Track, read, decide. Free and open source, for your iPhone.',
    facts: ['Free and open source · for iPhone and iPad, in the free Scriptable app', 'No account, no subscription · AI is optional, with your own Claude or OpenAI key'],
    url: 'gadominas.github.io/StockIt',
    fine: 'Not financial advice: AI views are opinions and can be wrong. An invented portfolio, with invented prices and headlines and the AI\'s answers scripted. Not affiliated with Yahoo, Google, StockTwits, Finnhub, Quiver Quantitative, Anthropic or OpenAI.',
  },
};
