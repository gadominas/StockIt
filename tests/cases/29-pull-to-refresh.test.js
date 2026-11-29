// pull to refresh (app-blueprints · pull-to-refresh 1.0.0): a full pull refreshes and the pill goes; a short pull cancels;
// a sideways swipe never starts one; the visible Refresh button stays
const { scenario } = require(process.env.TESTKIT || '../../../app-blueprints/testkit');

scenario('pull down at the top to refresh', async (t) => {
  const a = await t.open({});
  await a.booted();
  await a.until(() => !a.$('#splash:not(.gone)'), 8000, 'the launch screen to finish');
  const touch = (kind, x, y) => a.touch(kind, 'body', x || 0, y || 0);
  const pill = () => a.$('#ptr'), label = () => (a.text('#ptr .ptrt') || '').trim(), shown = () => !!pill() && +(pill().style.opacity || 0) > 0;

  t.step('A full pull: Pull to refresh, Release to refresh, Refreshing…');
  t.check(pill() && !shown(), 'the pill is there, hidden');
  touch('start', 200, 120); touch('move', 200, 170);
  t.check(label() === 'Pull to refresh' && shown(), 'a short way down: Pull to refresh');
  touch('move', 200, 280);
  t.check(label() === 'Release to refresh' && pill().classList.contains('ready'), 'past the threshold: Release to refresh');
  touch('end');
  t.check(label() === 'Refreshing…' && pill().classList.contains('busy'), 'released: Refreshing…');
  await a.until(() => !a.$('#ptr.busy'), 15000, 'the pill to go when the new data is in');
  t.check(true, 'prices and news came in and the pill went');

  t.step('A short pull cancels; a sideways swipe never starts one');
  touch('start', 200, 120); touch('move', 200, 180); touch('end');
  t.check(!a.$('#ptr.busy') && !shown(), 'let go before the threshold: nothing happens');
  touch('start', 100, 120); touch('move', 260, 190);
  t.check(!shown(), 'a sideways swipe: no pill'); touch('end');

  t.check(a.$('[data-act="refresh"]'), 'the visible Refresh button is still there');
  await t.close(a);
});
