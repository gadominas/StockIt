// Screenshot scenario for Stockit: invented sample data and the steps behind every card in the README.
// Regenerate: node app-blueprints/repo-site/tools/capture.js .   (see app-blueprints/repo-site/REBUILD.md)
//
// The portfolio, prices, headlines, insider trades and AI text are invented. The saved state comes from
// docs/site/make-state.js (fixtures/state.json); every request the app makes is answered by the test harness's
// own fixtures (tests/harness.js), so the screens are what the real script shows. Run `(cd tests && npm install)` first.

'use strict';
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..', '..');
const NOW = require('./now');
const STATE = require('./fixtures/state.json');
const PRICES = require('./prices');
const RELEASES = JSON.parse(fs.readFileSync(path.join(ROOT, 'releases.json'), 'utf8'));
const DOCS = '/var/mobile/Library/Mobile Documents/iCloud~dk~simonbs~Scriptable/Documents/';
const { makeEnv } = require('../../tests/harness');
const START = Date.now();   // the emulator's clock starts at NOW when the script does

// The update card: an older copy of the real script, offered the real newest release
const OLD = path.join(__dirname, 'raw', 'Stockit-old.js');
const PREV = (RELEASES.releases[1] || {}).version || '1.0.0';
fs.mkdirSync(path.dirname(OLD), { recursive: true });
fs.writeFileSync(OLD, fs.readFileSync(path.join(ROOT, 'Stockit.js'), 'utf8').replace(/const VERSION = '[^']+';/, `const VERSION = '${PREV}';`));

// Every request goes to the harness's route(), with its clock moved to the scenario's (it reads Date.now()).
function harness() {
  const E = makeEnv({});
  return async (req) => {
    const r = new E.env.Request(req.url);
    r.method = req.method || 'GET'; r.headers = req.headers || {}; r.body = req.body;
    const real = Date.now;
    Date.now = () => NOW + (real() - START);
    let p; try { p = r._go(); } finally { Date.now = real; }
    let body = await p;
    if (r.response.statusCode === 404 && /^not mocked/.test(String(body))) return null;
    const chart = /\/v8\/finance\/chart\/([^?]+)/.exec(req.url), sym = chart && decodeURIComponent(chart[1]);
    if (chart && r.response.statusCode === 200) {   // prices.js, and the last trade at "now" rather than tonight's close
      const j = JSON.parse(body), res = j.chart.result[0], k = PRICES[sym] ? PRICES[sym][0] : 1, m = res.meta;
      for (const f of ['regularMarketPrice', 'previousClose', 'fiftyTwoWeekHigh', 'fiftyTwoWeekLow']) if (typeof m[f] === 'number') m[f] = +(m[f] * k).toFixed(2);
      res.indicators.quote[0].close = res.indicators.quote[0].close.map((v) => +(v * k).toFixed(2));
      if (!/[=^]/.test(sym)) m.regularMarketTime = Math.floor((NOW + (real() - START)) / 1000) - 60;
      const saved = STATE.files['Stockit/market.json'][sym], cl = res.indicators.quote[0].close;   // the same price and close the app has saved
      if (saved && saved.price) { m.regularMarketPrice = saved.price; m.previousClose = m.chartPreviousClose = saved.prev; cl[cl.length - 1] = saved.price; }
      body = JSON.stringify(j);
    }
    return { status: r.response.statusCode, body: String(body), contentType: /^\s*[[{]/.test(String(body)) ? 'application/json' : /^\s*</.test(String(body)) ? 'text/html' : 'text/plain' };
  };
}

// Nicer AI text than the harness's for the screens that ask for it live
const claude = (text) => ({ json: { content: [{ type: 'text', text }], usage: { input_tokens: 2400, output_tokens: 520 } } });
const TLDR = {
  story: "NVIDIA says volume production of its next-generation chips began this month, the timeline it set out in the spring. The new chips are aimed at the data centres that train and run AI models, NVIDIA's biggest business by far.\n\nThe start comes as the biggest cloud companies have all lifted their spending plans for next year, and suppliers say early orders already exceed what can be built this year.",
  tldr: 'NVIDIA has started mass-producing its next generation of AI chips, on schedule, as cloud companies keep raising what they plan to spend on data centres.',
  points: ['Volume production of the new chips began this month, matching the timeline NVIDIA gave in the spring', 'The biggest cloud companies have raised their spending plans for next year', "Early supply is limited, so most of this year's chips are already spoken for", 'Rivals and in-house chips from big customers are the main competitive threat'],
  why: "If the new chips ship on time and in volume, sales can keep growing into next year; any delay or a cut in cloud spending would hit the outlook that today's share price already expects.",
};
const DIGEST = { title: 'Chips ship on time as cloud spending climbs',
  story: "NVIDIA has started mass-producing its next chips, Bloomberg reports, right on the schedule it promised in the spring.\n\nReuters adds that the big cloud companies have raised their spending plans again, which is where most of those chips go.\n\nThe Financial Times says suppliers see orders running ahead of plan, so most of this year's supply is already spoken for.",
  takeaway: 'Steady demand supports the outlook, but a slowdown in cloud spending would hurt.' };

function files(shot) {
  const out = {};
  for (const [k, v] of Object.entries(STATE.files)) out[DOCS + k] = JSON.parse(JSON.stringify(v));
  const st = out[DOCS + 'Stockit/settings.json'];
  Object.assign(st, { refreshOnOpen: false, checkUpdates: !!shot.update }, shot.settings || {});
  // Token usage: a few weeks of everyday use, so the usage card has something to show
  const u = out[DOCS + 'Stockit/usage.json'];
  if (u && u.p && u.p.anthropic) {
    const f = { briefing: [38, 61000, 21500], story: [24, 52000, 14800], tldr: [61, 98000, 18200], digest: [12, 64000, 9600], ideas: [9, 31000, 8700], assessment: [3, 21000, 5400] };
    const a = u.p.anthropic; a.features = {}; a.calls = 0; a.in = 0; a.out = 0;
    for (const [k, [c, i, o]] of Object.entries(f)) { a.features[k] = { calls: c, in: i, out: o }; a.calls += c; a.in += i; a.out += o; }
    a.models = { 'claude-haiku-5-5': { calls: a.calls, in: a.in, out: a.out } };
    u.since = NOW - 24 * 864e5; a.days = {};
    for (let i = 23; i >= 0; i--) {   // spread over the days, a little more on weekdays
      const d = new Date(NOW - i * 864e5), w = [0, 6].includes(d.getUTCDay()) ? 0.4 : 1 + ((i * 7) % 5) / 6, k = w / 23.6;
      a.days[d.toISOString().slice(0, 10)] = { calls: Math.round(a.calls * k), in: Math.round(a.in * k), out: Math.round(a.out * k) };
    }
  }
  if (shot.widgetPins) {   // the widget pinned with every stock
    for (const x of out[DOCS + 'Stockit/stocks.json']) x.wpin = true;
  }
  return out;
}

module.exports = {
  app: { name: 'Stockit', script: 'Stockit.js', accent: '#34D399' },
  now: NOW,
  locale: 'en_US', timezone: 'Europe/Vilnius',
  settle: 3300,
  fixtures: (shot) => ({
    files: files(shot),
    keychain: Object.assign({}, STATE.kc, shot.keychain || {}),
    alerts: [0],
    routes: [
      { match: /releases\.json/, respond: { json: RELEASES } },
      { match: /icon-1024\.png/, respond: { file: path.join(ROOT, 'docs', 'icon-1024.png') } },
      { match: (u, req) => /api\.anthropic\.com\/v1\/messages/.test(u) && /TL;DRs of financial news/.test(req.body || ''), respond: claude(JSON.stringify(TLDR)) },
      { match: (u, req) => /api\.anthropic\.com\/v1\/messages/.test(u) && /news presenter in a stock app/.test(req.body || ''), respond: claude(JSON.stringify(DIGEST)) },
      { match: /\/v1\/finance\/search\?.*q=johnson/i, respond: { json: { quotes: [
        { symbol: 'JNJ', longname: 'Johnson & Johnson', exchDisp: 'NYSE', quoteType: 'EQUITY', typeDisp: 'Equity' },
        { symbol: 'JNJ.MX', longname: 'Johnson & Johnson', exchDisp: 'Mexico', quoteType: 'EQUITY', typeDisp: 'Equity' }], news: [] } } },
      { match: () => true, respond: harness() },
    ],
    pageInit: `(() => { const V = [{ name: 'Samantha', lang: 'en-US', voiceURI: 'samantha', localService: true, default: true }];
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      window.speechSynthesis = { getVoices: () => V, speak() {}, cancel() {}, pause() {}, resume() {}, speaking: false, paused: false, addEventListener() {} }; })();`,
  }),
  shots: [
    { id: '01-portfolio', label: 'Your money at a glance', caption: "Value, today's change and the gain since you bought, with the day's briefing." },
    { id: '02-briefing', label: 'The daily briefing', caption: 'A short story of your portfolio today, with a view on every stock.',
      run: async (h) => { await h.tap('[data-act="brieffull"]'); await h.eval(() => { const b = document.querySelector('[data-act="brieffull"]').closest('.card, section, article') || document.body; window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 150); }); } },
    { id: '03-stock', label: 'A page per stock', caption: 'Price, a chart you can touch, your position and the trend.',
      run: async (h) => { await h.tap('.row[data-v="NVDA"]', { after: 900 }); } },
    { id: '04-story', label: 'The story behind a stock', caption: 'What it does, why buy, what could go wrong and what to watch.',
      run: async (h) => { await h.tap('.row[data-v="NVDA"]', { after: 900 }); await h.eval(() => { const d = document.querySelector('#detail'), s = d.querySelector('.story'); d.scrollTop = s.offsetTop - 70; }); } },
    { id: '05-flash', label: 'Flash news', caption: 'Every stock beside its top three headlines, owned stocks first.',
      run: async (h) => { await h.tap('[data-act="tab"][data-v="flash"]', { after: 700 }); } },
    { id: '06-tldr', label: 'A TL;DR of any headline', caption: 'The gist, the key points and what it could mean for the stock.',
      run: async (h) => { await h.tap('[data-act="tab"][data-v="flash"]', { after: 700 }); await h.tap('#c-fl-NVDA .fl-h', { after: 2600 }); } },
    { id: '07-assessment', label: 'Portfolio assessment', caption: 'A score, what is strong and weak, and three moves to consider.',
      run: async (h) => { await h.tap('[data-act="assessopen"]', { after: 900 }); } },
    { id: '08-ideas', label: 'Ideas you can judge', caption: 'New stocks for your style and plans, each with its key numbers.',
      run: async (h) => { await h.tap('[data-act="tab"][data-v="ideas"]', { after: 700 }); await h.scrollTo('.idea', 200); } },
    { id: '09-strategies', label: 'My strategies', caption: 'Your own plans, and suggested ones drawn from your portfolio.',
      run: async (h) => { await h.tap('[data-act="tab"][data-v="ideas"]', { after: 700 }); } },
    { id: '10-markets', label: 'Markets, open or closed', caption: 'Where your stocks trade, with a countdown to the next open or close.',
      run: async (h) => { await h.tap('[data-act="tab"][data-v="markets"]', { after: 700 }); } },
    { id: '11-add', label: 'Bring your stocks in fast', caption: 'Search, paste a list, open a broker CSV or use a screenshot.',
      run: async (h) => { await h.tap('[data-act="addopen"]', { after: 600 }); await h.type('#q', 'johnson'); await h.tap('[data-act="find"]', { after: 1500 }); } },
    { id: '12-launch', label: 'Launch screen', caption: 'The price line draws itself, then "Track. Read. Decide."', settle: 2300, after: 0 },
    { id: '13-settings', label: 'Settings', caption: 'Colours, layout and text size, your currency and your news sources.',
      run: async (h) => { await h.tap('[data-act="cfgopen"]', { after: 700 }); } },
    { id: '14-ai-settings', label: 'AI on your terms', caption: 'Your own Claude or OpenAI key, and the model you choose.',
      run: async (h) => { await h.tap('[data-act="cfgopen"]', { after: 700 }); await h.tap('[data-act="aiopen"]', { after: 700 }); } },
    { id: '15-ai-usage', label: 'Every token counted', caption: 'What AI used, per feature, model and day.', settings: { textSize: 0.9 },
      run: async (h) => { await h.tap('[data-act="cfgopen"]', { after: 700 }); await h.tap('[data-act="aiopen"]', { after: 700 }); await h.eval(() => { const sh = document.querySelector('#aisheet'), u = sh.querySelector('.ucard'); sh.scrollTop = u.offsetTop - 330; }); } },
    { id: '16-update', label: 'Updates itself', caption: 'A new version shows its three best features and installs in one tap.',
      script: 'docs/site/raw/Stockit-old.js', update: true, settle: 6500 },
    { id: '17-dark', label: 'Dark mode', caption: 'Follows your iPhone, with six palettes to choose from.', dark: true },
    { id: '18-widget', label: 'Home Screen widget', caption: "Your portfolio's move today and your stocks, at a glance.", widget: 'medium' },
    { id: '19-widget-large', label: 'The large widget', caption: 'Every pinned stock with its price and today’s move.', widget: 'large', widgetPins: true },
  ],
};
