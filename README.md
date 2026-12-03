<!-- header:start: repo-site/tools/header.js writes this block from docs/site/header.json -->
<div align="center">

<a href="#install"><img src="docs/banner.png" width="100%" alt="Stockit: Track. Read. Decide. Your stocks go in, prices, the news around them and a plain-English story come out. Two iPhone screens show a portfolio and an AI briefing, crossed by a white price line climbing to an emerald dot."></a>

<h2>Know what moved your stocks, in plain English</h2>

Add your stocks. Open the briefing. Read it or listen.

<a href="#install"><img src="docs/button-install.png" height="48" alt="Install Stockit free"></a>&nbsp;&nbsp;<a href="CHANGELOG.md"><img src="docs/button-whats-new.png" height="48" alt="See what's new in Stockit"></a>

<sub>Free · iPhone and iPad · Runs in the free Scriptable app · No account, no subscription · AI is optional, with your own Claude or OpenAI key</sub>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fgadominas%2FStockIt%2Fmain%2Freleases.json&query=%24.releases%5B0%5D.version&label=version&color=34D399&labelColor=0E1116&style=flat-square)](CHANGELOG.md)
[![Platform](https://img.shields.io/badge/iOS-Scriptable-171B22?style=flat-square&labelColor=0E1116)](https://apps.apple.com/app/scriptable/id1405459188)
[![AI](https://img.shields.io/badge/AI-Claude%20or%20OpenAI%2C%20optional-171B22?style=flat-square&labelColor=0E1116)](#ai)
[![Blueprints](https://img.shields.io/badge/built%20with-app--blueprints-171B22?style=flat-square&labelColor=0E1116)](docs/BLUEPRINTS.md)
[![Last commit](https://img.shields.io/github/last-commit/gadominas/StockIt?style=flat-square&labelColor=0E1116&color=171B22&label=updated)](https://github.com/gadominas/StockIt/commits)
[![License](https://img.shields.io/github/license/gadominas/StockIt?style=flat-square&labelColor=0E1116&color=171B22)](LICENSE)
[![Not financial advice](https://img.shields.io/badge/not-financial%20advice-B91C1C?style=flat-square&labelColor=0E1116)](#disclaimer)

</div>
<!-- header:end -->

> [!IMPORTANT]
> **Stockit is not a financial adviser, and nothing in it is financial advice.** Buy, hold and sell views are opinions an AI model writes from the prices, numbers and headlines shown in the app. They can be wrong, late or incomplete. Do your own research and talk to a licensed adviser before you invest. See [Disclaimer](#disclaimer).

## See it in action

<p align="center">
  <a href="docs/media/intro.mp4"><img src="docs/media/intro-card.webp" width="31%" alt="Stockit in action: the portfolio and the day's AI briefing, NVIDIA's page with its story and numbers, then Flash turning a headline into a TL;DR"></a>
</p>
<p align="center"><a href="docs/media/intro.mp4"><b>▶ Watch the full intro</b></a> (0:36)</p>
<p align="center">Or take the tour, with a headline you can turn into a TL;DR yourself, on the <a href="https://gadominas.github.io/StockIt/"><b>Stockit site</b></a>.</p>

## Screenshots

<p align="center">
  <img src="docs/screenshots/01-portfolio.png" width="31%" alt="Portfolio: the value in euros, this session's change, the gain since you bought, the split across holdings, At a glance tiles and the AI briefing">
  <img src="docs/screenshots/02-briefing.png" width="31%" alt="The daily briefing read in full: three paragraphs, what to keep an eye on, and the count of buy, hold and sell views">
  <img src="docs/screenshots/03-stock.png" width="31%" alt="NVIDIA's page: the price, whether its market is open, a one-year chart and your position in euros and dollars">
</p>
<p align="center">
  <img src="docs/screenshots/04-story.png" width="31%" alt="NVIDIA's AI story: what it does and what is happening, why buy, what could go wrong, what to watch, then the key numbers">
  <img src="docs/screenshots/05-flash.png" width="31%" alt="Flash: NVIDIA and Apple with shares, today's profit, the view, analysts, insiders and the crowd beside their top three headlines">
  <img src="docs/screenshots/06-tldr.png" width="31%" alt="A TL;DR of an NVIDIA headline: the gist, the story and the key facts, written by Claude">
</p>
<p align="center">
  <img src="docs/screenshots/07-assessment.png" width="31%" alt="The portfolio assessment: a score of 64, a headline and summary, and three next steps with their timing">
  <img src="docs/screenshots/08-ideas.png" width="31%" alt="An idea, Johnson & Johnson, serving one of your strategies, with how it fits, its main risk, a one-month line and its numbers">
  <img src="docs/screenshots/09-strategies.png" width="31%" alt="My strategies: two of your own plans, each with Where it stands, and suggested strategies below">
</p>
<p align="center">
  <img src="docs/screenshots/10-markets.png" width="31%" alt="Markets: London, Frankfurt and New York open, each with a countdown to its close, its hours and your stocks there">
  <img src="docs/screenshots/11-add.png" width="31%" alt="Adding stocks: a search for Johnson & Johnson with two listings, a pasted list, a CSV file or a screenshot">
  <img src="docs/screenshots/12-launch.png" width="31%" alt="The launch screen: the Stockit price line and the tagline Track. Read. Decide.">
</p>
<p align="center">
  <img src="docs/screenshots/13-settings.png" width="31%" alt="Settings: Appearance with colours, layout, text size and headline font, then Portfolio options">
  <img src="docs/screenshots/14-ai-settings.png" width="31%" alt="AI settings: a Claude key in use with its model, and OpenAI not set">
  <img src="docs/screenshots/15-ai-usage.png" width="31%" alt="Token usage: 405k tokens over 147 requests, a daily chart, and the split per feature and model">
</p>
<p align="center">
  <img src="docs/screenshots/16-update.png" width="31%" alt="The update sheet offering version 1.29.0 with its three best features">
  <img src="docs/screenshots/17-dark.png" width="31%" alt="The portfolio in dark mode">
</p>
<p align="center">
  <img src="docs/screenshots/18-widget.png" width="31%" alt="The medium widget: the portfolio's move today and six stocks with their one-month and today's change">
  <img src="docs/screenshots/19-widget-large.png" width="31%" alt="The large widget: the portfolio's move, the briefing headline and eight stocks with price, view and today's change">
</p>

> [!NOTE]
> Screenshots are rendered from the app's real interface with invented sample data: an invented portfolio, prices, headlines and AI text. The video is recorded from the real script in the Scriptable emulator, not on a phone, with the AI's answers scripted so every recording is the same.

## Highlights

Stockit is made for a casual investor who wants to know, in a couple of minutes a day, **how their money did and why**.

- **It opens on your money.** Portfolio value, today's change and the gain since you bought, in one currency you choose, whichever markets your stocks trade on.
- **It explains instead of dumping data.** Tap any number, such as P/E or beta, to see what it means in plain words. The ✦ briefing and stock stories read like a short newspaper piece, with numbered links to the headlines they use.
- **News in a flash.** The Flash tab puts each stock next to its top headlines. Tap one for a TL;DR and what it could mean for the stock, then open the source only if it's worth it.
- **Listen instead of reading.** Tap a stock in Flash and Stockit reads three of its articles and tells them as one story. Or have the briefing, a TL;DR or the whole of Flash read aloud.
- **✦ A portfolio assessment.** A score out of 100, what's strong and weak, what the market's mood and world events mean for your holdings, and next steps you can keep as strategies.
- **Your plans, kept in mind.** Write down your own strategies; ✦ ideas serve them, suggested strategies come from your portfolio, and the briefing takes them into account.
- **Check against your broker.** Upload your broker's screenshots and ✦ AI lists what's missing, extra or different. Nothing changes until you tap.
- **Bring your stocks in fast.** Search, paste a list, open your broker's CSV export, or use a screenshot of Apple's Stocks app.
- **Markets, insiders and the crowd.** Whether each market is open, what insiders bought and sold (with a Quiver key), and how StockTwits posts lean.
- **The shared basics.** A Home Screen widget, the launch screen, Settings with six palettes, pull to refresh, AI on your own key, and updates in one tap.

## Install

1. Get **[Scriptable](https://apps.apple.com/app/scriptable/id1405459188)** (free) on your iPhone or iPad.
2. In Scriptable, tap **+**, paste these two lines, name the script *Stockit Installer*, and tap **▶**:
   ```js
   const code = await new Request("https://raw.githubusercontent.com/gadominas/StockIt/main/install.js").loadString();
   await eval("(async () => {" + code + "\n})()");
   ```
3. Tap **Open Stockit** and add your first stocks: search by name or ticker, paste a list like `AAPL 10 @ 150`, open a broker CSV, or use a screenshot.

To update, tap **Update now** when Stockit offers a new version, or run *Stockit Installer* again. Your stocks, strategies and settings are kept.

<details>
<summary><b>Install by hand</b></summary>

Rather not use the loader? Paste [`install.js`](install.js) or [`Stockit.js`](Stockit.js) into a new script in Scriptable yourself.

</details>

What else you need:

- **Nothing else is required:** no computer, no account, no sign-up.
- **Optional: AI.** Open **Settings › AI settings**, tap **Add key**, and paste a [Claude](https://console.anthropic.com/settings/keys) or [OpenAI](https://platform.openai.com/api-keys) API key. See [AI](#ai).
- **Optional: insider trades.** A [Quiver](https://www.quiverquant.com) key in **Settings › News and signals** (insider data needs Quiver's Trader plan).
- **Optional: a Home Screen icon.** Make a Shortcut with **Run Script › Stockit**, add it to the Home Screen, and use [`docs/icon-1024.png`](docs/icon-1024.png) as its icon.

## How to use it

| To… | Do this |
|---|---|
| Add a stock | Tap **+**, choose **Portfolio** or **Watchlist**, search by name or ticker, then **Add** |
| Add many at once | Tap **+** and paste one per line (`AAPL 10 @ 150`), open a CSV, or **Choose photo** for a screenshot |
| See a stock's page | Tap its row |
| Understand a number | Tap the number on the stock's page |
| Read the briefing in full | Tap **Read the full briefing** |
| Get a stock's story and view | Open the stock and tap **Write the story** |
| Find new ideas | Open **✦ Ideas** and tap **Find new ideas**; **Add to watchlist** keeps one |
| Change shares or move a stock | Open the stock › **Manage** › **Edit shares**, **Move to watchlist** or **Remove** |
| See the price at any moment | Open a stock and touch or drag across its chart; **1D** and **1W** show the day and the week |
| See everything in euros (or dollars) | **Settings › Portfolio › Show your money in** |
| See which markets are open | Look for **Open** or **Closed** under each stock, or open **Markets** |
| Assess your whole portfolio | The round **✦** at the top right of **Portfolio**, then **Assess my portfolio** |
| Hold one company on two markets | On its page: **+ Add a position on another market or in another currency** |
| See what insiders bought and sold | Add a Quiver key in **Settings › News and signals**, then open a US stock: **Insider trades** |
| Move, pin or highlight a stock | **Arrange** next to the count (or long-press a stock): drag ≡, tap 📌 or ★ |
| Hide your amounts for a demo | Tap the small **eye** beside **Updated**; tap again to show them |
| Check Stockit against your broker | Tap the **✓ shield** on your portfolio, add screenshots, tap **Check**, then apply or ignore each suggestion |
| Look at an idea closely | **Ideas**, tap the idea's ticker or **See everything** |
| Change the themes for ideas | **Ideas › Themes you like** |
| Take a suggested strategy | **Ideas › My strategies › Suggested for you**, **Keep** or **Edit, then keep** |
| Change how often suggestions refresh | The **Refresh every** menu under the suggestions |
| Add your own plan | **Ideas › My strategies**, write it, add a timing if you like, tap **Add strategy** |
| Put a plan aside | **Retire** on the strategy; bring it back from **Retired strategies** |
| Scan the news | Open **Flash** |
| Put a read card away | Tap **✓ Read — fold it**; tap the folded line to open it again. **Fold all** and **Open all** are at the top |
| Get the gist of a headline | Tap it, in Flash or on a stock's page, for its TL;DR |
| Read the whole article | In the TL;DR, tap **Read the full article at …** |
| Hear a stock's news as a story | Tap the stock in **Flash** (tap again to pause); **Headlines** at the top plays every open card in turn |
| Read the story you heard | Open **The story you heard** under the card |
| Listen instead of reading | **Listen to the briefing**, **Listen to the story**, **Listen to TL;DR** or **Article**. Pause, skip, stop or jump from the player; **Text** shows the words as they're read |
| Change the voice | **Settings › Listening**: **iPhone voice** or **✦ AI voice**, then **Test the voice** |
| Refresh prices and news | Tap refresh |
| Change anything else | Tap **Settings** |

The details of each feature:

<details>
<summary><b>✦ Portfolio assessment</b></summary>

On **Portfolio**, tap the round **✦** button at the top right, beside the broker check (it shows your last score), then **Assess my portfolio**. ✦ AI looks at everything Stockit knows and writes one report:

- **What it reads:** every position (its share of your money, sector, currency, gain, 1, 6 and 12-month change, valuation, beta, analysts' target, trend, Stockit's view, insider trades and the crowd's mood), your investing style, strategies, themes and latest ideas, and your watchlist; then the market's mood from nine gauges (S&P 500, Nasdaq, Euro Stoxx 50, DAX, the VIX, the US 10-year yield, oil, gold and the euro) and this week's headlines on markets, geopolitics, central banks and energy.
- **What you get:** a score out of 100 with a headline and summary; **Next steps**, most important first, each with its timing (now, this month, this quarter), the stocks involved and **Keep as a strategy**; the **market mood** (risk-on, mixed or risk-off) with the gauges' month; ratings for diversification, risk, quality and valuation, income, currencies and fit with your plans; what current **world and market events** mean for your holdings; **risks** and **potential gains**; and add, wait or drop for each watchlist stock.

The last assessment stays until you run it again; tap a ticker to open the stock. It's one AI request with your positions and amounts, and not financial advice.

</details>

<details>
<summary><b>The same company on several markets</b></summary>

Bought the same company in two places, say Nike on the NYSE in dollars and in Frankfurt in euros? If Yahoo has the second listing (NKE.DE), add it as its own stock. If it doesn't, keep one stock and add a **position** to it:

- On the stock's page, under your shares, tap **+ Add a position on another market or in another currency**, then enter the shares, the average price you paid, its currency (EUR, USD, GBP…) and where (for example *Frankfurt*).
- **Your positions** then lists each one with its value and gain in its own currency. Tap one to change or remove it; **Edit shares** asks which one.
- The stock's total shares and average price (in the currency it's priced in, at today's rates) add up all positions, so the portfolio, the widget, the briefing and the portfolio check count them together.

</details>

<details>
<summary><b>Insider trades</b></summary>

With a **Quiver** key (Settings › News and signals; insider data needs Quiver's Trader plan), Stockit reads what each US stock's officers, directors and 10% owners did with their own shares, from SEC Form 4 filings:

- **Only real decisions count.** Purchases and sales on the open market are counted; grants, option exercises, tax withholding and gifts are listed but never counted, because they aren't choices about the stock.
- **Insiders, 90 days** among a stock's key numbers: *Buying $1.3M*, *Selling $9.5M* or *Quiet* (tap it for what it means), and a list of the filings with name, role, type, shares and value.
- **Stockit's view** adds what insiders did and reads it against the trend: purchases with the price above its 200-day average (the combination that has done best in Quiver's own five-year test), purchases into a decline (they may be early), or sales (which say less: they're often planned or for taxes).
- **✦ AI** gets the same facts in every briefing, story and view, with the research rule of thumb, so it weighs purchases above sales.
- **✦ Ideas** look at the latest open-market purchases across the whole market (big ones, by an executive or by a 10% owner) as candidates, and each idea shows its own insider activity.
- **Flash** cards say *Insiders buying* or *Insiders selling* when it matters.

How far back to count (90 days), how often to check (every 12 hours) and what counts as a big purchase ($100,000) are in **Settings › Insider trades**. Non-US listings are skipped: Form 4 covers US filers only.

</details>

<details>
<summary><b>Your order, pins and highlights</b></summary>

Put your stocks in the order you think in. On **Portfolio** or **Watchlist**, tap **Arrange** next to the count, or long-press any stock:

- **Drag ≡** to move a stock up or down; **Done** when you're finished. The list then sorts by **Mine**, your own order; the other sorts are still one tap away.
- **📌 Pin** keeps a stock at the top of its list, whichever sort you choose.
- **★ Highlight** gives a stock an amber edge and a star, so it stands out.

Pin and highlight are also on each stock's page, under **Manage**. Your order, pins and highlights are kept with your stocks.

</details>

<details>
<summary><b>Privacy for demos</b></summary>

Showing Stockit to someone? Tap the **small eye** beside **Updated** at the top left. It turns blue and your amounts become **••••**:

- Portfolio value, today's change and gain since you bought (the percentages stay).
- Each stock's shares, value, today's money, gain and average price, on its page, in the lists and in Flash.
- The amounts in a portfolio check (editing waits until privacy is off).
- Amounts and share counts inside ✦ AI texts and in your strategies.
- The widget's amounts, even if **Show portfolio value in the widget** is on.

Market prices, percentages, charts, headlines and ideas stay visible, so the demo still shows everything Stockit does. Privacy stays on, even after closing Stockit, until you tap the eye again.

</details>

<details>
<summary><b>Check against your broker</b></summary>

Is Stockit still in step with your real portfolio? Tap the **✓ shield icon** on your portfolio summary. (On your first three launches, a big **Check against your broker** button shows the way, then shrinks into that icon after a few seconds.)

1. **Add your broker's screenshots.** Each appears straight away as a numbered thumbnail; tap **×** to drop one or **+ Add another** if your portfolio takes several screens.
2. **Check them.** A progress bar shows each step while ✦ AI reads every position and Stockit compares it with yours.
3. **Review the results, all on one screen.** A summary counts each kind of result and compares the totals; then every stock has its own card, problems first, with a Stockit-versus-broker comparison marked ✓ or ≠ line by line:
   - **✓ Matches**: shares and average price agree.
   - **≠ Different**: different shares or average price. Edit the suggested numbers, then **Apply these** or **Keep Stockit's**.
   - **⚠ Price doesn't match**: the broker's price is far from today's. If the screenshot is recent, Stockit may hold the wrong shares or average price, or a different listing of the same company; correct them right there.
   - **+ Not in Stockit**: **Add to portfolio** with the shares and average price shown, or **Find it** if Yahoo doesn't know the name.
   - **− Not on your screenshots**: **Remove**, **Move to watchlist** or **Keep**, in case you sold it.
   - **Owned, on your watchlist**: **Move to portfolio**.

**Banks that show only totals work too.** Many banking apps show each position's price and its total value (often in euros), with the gain, but not the number of shares. Stockit then works out the shares as value ÷ price, and the average price as (value − gain) ÷ shares when everything is in the stock's own currency. A **Position value** line compares your broker's value with Stockit's. For a foreign stock valued in euros the shares go through today's rate and are marked approximate, and the average price is left alone, because banks count the gain at the exchange rates of the day you bought. Positions that show only a price are marked **✓ Price checked**. Cash accounts and account numbers on a screenshot are ignored.

**Nothing changes on its own.** Each suggestion waits for your tap and is marked once handled. Tolerances (1% for average prices and 5% for prices by default) and the number of screenshots are in **Settings › Portfolio check**.

<p align="center">
  &nbsp;
  &nbsp;
  &nbsp;
  </p>

</details>

<details>
<summary><b>One currency for everything</b></summary>

If you own stocks on several markets, Stockit adds them all up in one currency. Choose it in **Settings › Portfolio › Show your money in**: **Auto** (the currency most of your money is in), EUR, USD, GBP, CHF, SEK, NOK, DKK, PLN, JPY, CAD, AUD or HKD.

- **Portfolio value, today and since you bought** are in that currency, here and in the widget (when **Show portfolio value in the widget** is on).
- Each stock's page shows its value, today and gain in your currency, with the stock's own currency underneath. Its price stays in the currency it trades in.
- Exchange rates come from Yahoo Finance with your prices. Today's change includes the currency's own move since yesterday.
- **What you paid, in the currency you paid in.** When you bought a foreign stock with euros, enter its average price in euros (**Edit shares**, then the price's currency). Your gain then includes the currency's move since you bought, exactly as your broker counts it. An average price in the stock's own currency is converted at today's rate, which leaves the currency's move out: a Canadian stock bought when the Canadian dollar was weaker shows less gain than your broker does. **Check my portfolio** suggests the euro price from your broker's value and gain.
- London prices quoted in pence are converted to pounds first.

</details>

<details>
<summary><b>Charts you can touch</b></summary>

Every stock's page has a chart from **one day** to **five years**: 1D (every five minutes, against yesterday's close), 1W, 1M, 6M, 1Y and 5Y.

**Touch or drag across the chart** to see the price, the time or date and the change at that moment. The line and the price stay a moment after you let go. Vertical swipes still scroll the page.

</details>

<details>
<summary><b>Markets: open or closed</b></summary>

Every stock in Portfolio, Watchlist and Flash shows **Open** or **Closed** for its market, and its page says when it closes or opens, in your time.

The **Markets** tab shows the markets where your stocks trade first, then the other big ones: New York, Toronto, London, Frankfurt, Euronext, Zurich, Milan, Madrid, Stockholm, Copenhagen, Helsinki, Oslo, Warsaw, Vilnius · Riga · Tallinn, Tokyo, Hong Kong, Sydney and crypto. Each one says:

- **Open, Closed or Lunch break**, with a countdown: "Closes in 2 h 20 min" or "Opens in 4 h 50 min", and the time that is for you.
- Its hours in local time and in yours, and how far through the trading day it is.
- Which of your stocks trade there, with today's move (tap one to open it).

Hours follow each exchange's own time zone, so summer and winter time are right everywhere. For markets where you hold stocks, Yahoo's session times also catch public holidays.

</details>

<details>
<summary><b>Ideas you can judge</b></summary>

The **Ideas** tab has three sections that fold open and closed (Stockit remembers which you folded): **My strategies**, **Themes you like** and **✦ Stocks worth a closer look**.

- **Themes you like** are right in the tab: tap **×** to remove one, type a new one and tap **Add**. ✦ Ideas look for stocks that fit them, together with your strategies.
- **Every idea comes with the numbers to judge it**: P/E and forward P/E, dividend yield, market cap, the 50-day and 200-day moving averages (and how far the price is from each), RSI over 14 days, beta, the analysts' target and rating, profit margin and revenue growth, plus its sector, exchange, 52-week range, 1, 6 and 12-month performance and price trend. Tap any number to see what it means.
- **Tap an idea** (its ticker or **See everything**) to open its full stock page, exactly as for a stock on your lists: charts from 1D to 5Y, numbers, headlines with TL;DRs, the ✦ story and whether its market is open. Then **Add to watchlist** or **I own this**, or just close it.

</details>

<details>
<summary><b>My strategies</b></summary>

In **Ideas › My strategies**, write down your own plans and directions, in your own words, with an optional timing. For example:

- "When Nike recovers to my average price, sell it and buy a pharmaceutical company" (timing: "when NKE is back at $80").
- "Over the next six months, invest more in pharma companies that work closely with AI companies."

All your strategies are listed there. **Edit** one any time to change its words or timing. **Retire** one when it's done or no longer what you want; retired strategies stay under **Retired strategies**, where you can bring them back or delete them.

**✦ Suggested for you.** With an AI key, Stockit suggests three new strategies (one to five, in **Settings › Strategy suggestions**) from your portfolio, watchlist, your own strategies, your themes and today's prices in your currency. Each is written the way you'd write it, with a timing, the numbers behind it and the tickers involved (tap one to open it). **Keep** it as it is, **Edit, then keep** to make it yours first, or **Dismiss** it.

Suggestions refresh on their own, so they're never stale: every day by default, or every 6 hours, 12 hours, 2 days, or only when you tap **Refresh now**. You choose right under the suggestions. They refresh when Stockit opens, after a refresh, or when you open Ideas, and each refresh also updates **Where it stands** for your own strategies.

With an AI key, your active strategies come first when Stockit looks for ✦ ideas: ideas serve them, each says which strategy it is for, and every strategy gets a short **Where it stands**, such as how far a stock is from your average price. The daily briefing and stock stories take your strategies into account too.

</details>

<details>
<summary><b>Flash news and TL;DRs</b></summary>

Open the **Flash** tab for a two-minute scan of everything you own and watch: each stock on the left, its top headlines on the right (three by default, 1 to 5 in **Settings › Headlines**). Headlines that name the company and come from well-known sources rank first; quote and listing pages are left out.

The left column shows what matters for that stock at a glance:

- **Today's move** and, for stocks you own, **your shares** and **today's profit or loss** in the stock's currency.
- **Stockit's view:** ✦ buy, hold or sell from the AI, or the price trend without a key.
- **Analysts:** the average Wall Street rating from Yahoo Finance, from 1 (Strong Buy) to 5 (Sell).
- **Crowd:** how StockTwits posts lean, with a bullish-versus-bearish bar.

**🎧 Tap a stock** (its ticker, or **Listen** on the card) to hear the story of its news. Stockit opens the top three articles and reads them in full; if one can't be opened, it reads the next headline instead. ✦ AI then tells them as one story of a few minutes: what happened, each article's facts and numbers, how the pieces connect, where each fact comes from, and what it could mean for the stock. Tap the stock again to pause. **Listen** at the top does the same for every open card in turn. The player starts at once; the first story takes a few seconds while the articles are read, and the next one is prepared while you listen.

The story then appears under the card as **The story you heard**, with each source and whether it was read in full or only from its headline. **Details ›** opens the stock's page.

Once you've read a card, tap **✓ Read — fold it**. It shrinks to one line and stays folded until a newer headline arrives; then it opens again, marked **New since you folded it**. **Fold all** and **Open all** are at the top, and **Listen** reads only the open cards.

<p align="center">
  &nbsp;
  </p>

Tap a headline to open its **TL;DR**:

- **The gist** in one sentence, **the story** in two or three paragraphs, the **key facts** and **what it could mean** for the stock.
- **✦ AI summary** when you have a key, labelled with the provider. Without a key, Stockit picks the key sentences from the article itself, labelled **no AI**.
- **Listen to TL;DR** reads the summary aloud, highlighting each sentence as it goes; **Article** reads the whole original article (it starts speaking at once, and falls back to the summary if the page can't be read).
- **Read the full article** opens it in Stockit's **reader**: the article's own text with its picture, author and reading time, **Listen** (the text lights up as it's read), and **✦ Ask AI** with suggested questions ("What's the main point?"). When a site asks for consent or a sign-in first, the reader says so and offers the original; **Original ↗** opens it at the publisher. To open articles in Safari instead, switch off **Settings › News and signals › Open articles in the reader**.
- **Tickers in an article are links.** *NASDAQ:NRIX*, *(NYSE: LLY)*, *LSE:BARC* or *$TSLA* open that stock's page above the article, with its chart, numbers and news, and **Add to watchlist** or **I own this**; close it to carry on reading. Tickers from other exchanges are opened the Yahoo Finance way (LSE:BARC → BARC.L, XETRA:SAP → SAP.DE).
- **More about** the same stock is listed underneath, one tap away.

Google News links are followed to the publisher's own article. Some articles still can't be read from the phone (paywalls, cookie walls, pages that need JavaScript). The TL;DR then explains only the headline and summary, and says so. TL;DRs are kept on your phone, so opening one again is instant.

</details>

<details>
<summary><b>Read aloud</b></summary>

Tap **Listen to the briefing**, **Listen to the story**, **Listen to TL;DR**, **Article** on a news item, or **Headlines** on the Flash tab. A player appears at the bottom with what it's reading (a coloured STORY, TL;DR, FULL ARTICLE or SUMMARIES label), a progress bar with the time left (tap it to jump), and **Text**, pause, next and stop. While the briefing, a story or a TL;DR is read, its current sentence lights up and the ones already read dim; **Text** opens the whole text in a sheet that follows the voice, and tapping any sentence jumps there. The stock being read is marked in Flash. It's the shared [read-aloud](https://github.com/gadominas/app-blueprints/blob/main/blueprints/read-aloud.md) blueprint, so every app reads aloud the same way.

Choose the voice in **Settings › Listening**:

- **iPhone voice:** free and offline. Filter female or male voices, set speed and pitch. For more natural voices, download an Enhanced or Premium voice in iOS Settings › Accessibility › Spoken Content › Voices.
- **✦ AI voice:** OpenAI's speech models, with a choice of voices and a style such as "calm newsreader". This needs an OpenAI key, even when Claude writes your briefing, because Claude's API has no speech output. Characters sent are counted under Token usage as *Read aloud*.

</details>

## Widget

<p align="center">
  &nbsp;&nbsp;
  </p>

1. Long-press the Home Screen, tap **Edit › Add Widget**, choose **Scriptable** and a size.
2. Long-press the widget, tap **Edit Widget**, set **Script** to *Stockit* and **When Interacting** to *Run Script*. To keep amounts off this widget for good, set **Parameter** to *private*.

**Which stocks it shows.** Pin up to 8 stocks to the widget, from your portfolio or your watchlist: tap **▦** in **Arrange** (next to the stock count, or long-press a stock), or **▦ Show on the widget** on a stock's page. Pinned stocks show in your own order. With nothing pinned, the widget shows your best performers today from your portfolio, or from your watchlist if you own nothing yet. **Settings › Portfolio › Stocks on the widget** lists the pinned ones; tap one to take it off.

**Compact.** The medium widget fits 8 tickers in two columns under one summary line; the small one 4; the large one 8 with their price and ✦ view, under today's move and the ✦ briefing headline. Beside each ticker, in smaller type, is its change over the last month (or 1 week, 2 weeks, 3 months, or nothing: **Settings › Portfolio › Beside each widget ticker**); today's change stays on the right.

**Amounts.** The widget shows percentages only, never amounts of money, unless you turn on **Settings › Portfolio › Show portfolio value in the widget**. Privacy mode (the eye) hides them on the widget too.

**Hide amounts without opening Stockit.** iPhone apps can't use the volume buttons for their own actions, so use **Back Tap** instead:

1. In **Shortcuts**, make a shortcut with Scriptable's **Run Script**: script *Stockit*, parameter *hide*. Make a second one with the parameter *show*. (Turn off **Show When Run** in both.)
2. In **Settings › Accessibility › Touch › Back Tap**, set **Double Tap** to the *hide* shortcut and **Triple Tap** to the *show* one. On an iPhone with an Action Button, it can run the *hide* shortcut too.

That switches Stockit's privacy mode on or off: the app hides amounts at once, and the widget at its next refresh, which iOS times (usually within minutes). For a widget that should never show amounts, use the *private* parameter above. The parameter *privacy toggle* switches back and forth, and `scriptable:///run/Stockit?privacy=on` (or `off`) works from anywhere that opens links.

It reloads prices itself when they are older than 30 minutes, within 15 seconds, and otherwise shows what Stockit last saved; it never calls AI. Change these times in **Settings › Widget**.

## AI

AI is optional. Without it, everything else works: prices, numbers and their explanations, headlines, the crowd's mood, and a price-trend view from the moving averages, labelled **no AI**.

- **Your key, your choice.** Add a Claude or OpenAI key in **Settings › AI settings**, tap **Load my models**, and pick any model your account can use. Switch providers any time.
- **You see the cost.** Token usage is counted per provider, feature, model and day, with a 14-day chart.
- **It only runs when it helps.** The briefing is one request after a refresh, at most every few hours. Stories, TL;DRs, ideas, AI voices and screenshot import run only when you tap them.
- **Your investing style.** **Settings › AI advice** sets Cautious, Balanced or Adventurous; it shapes the views and the ideas.
- **Clearly labelled.** Everything AI-written carries a **✦ AI** label and the name of the provider that wrote it, and every view says it is not financial advice.

API usage is billed by Anthropic or OpenAI, separately from any Claude or ChatGPT subscription. A daily briefing with a small model usually costs well under a cent.

- **Kept safe.** The key is typed into a native iOS prompt, stored in the iOS Keychain and sent only to its own provider. The app's page never sees it.

## Settings

Tap the sliders icon at the top. Changes apply at once and are saved in `settings.json` in iCloud Drive › Scriptable › Stockit, so updates never reset them.

| Section | What you can change |
| --- | --- |
| Appearance | Colours (Auto or six palettes), layout (Comfortable, Compact, Tiny), text size, headline font |
| Portfolio | Refresh when Stockit opens, the currency for your money, the widget's amounts, stocks and trend |
| News and signals | Yahoo Finance and Google News headlines, the crowd's mood, the reader, Finnhub and Quiver keys |
| AI advice | Your investing style (Cautious, Balanced, Adventurous) and the AI settings row |
| Listening | iPhone voice or ✦ AI voice, speed, pitch, and a voice test |
| Privacy | Share anonymous usage, on or off |
| Updates | Offer new versions, check now, start-up log |
| Market data, Insider trades, Headlines, AI limits, Strategy suggestions, Portfolio check, Widget | Time limits, reload times, how many headlines, insider-trade windows, tolerances and widget timing, each with Reset |
| Built with | The shared blueprints this app follows (read-only) |

## Updates and what's new

Stockit checks this repository for a new version each time it opens. When one is out, a sheet shows its three best features with **Update now** and **Later**; Later hides the offer for two days. Your stocks, strategies and settings are kept. You can also check any time in **Settings › Updates**, or run the installer again. Every release is in [CHANGELOG.md](CHANGELOG.md).

## Privacy and security

- **Everything runs on your phone.** There is no Stockit server, and nothing is collected unless you agree to the anonymous usage counts below.
- **Your data** (stocks, shares, average prices, settings, loaded prices and headlines, AI texts) is stored as JSON in **iCloud Drive › Scriptable › Stockit**. The widget's snapshot stays on the device.
- **Your keys** (Claude, OpenAI, and the optional Finnhub and Quiver keys) are stored in the iOS Keychain and only ever sent to the service they belong to.
- **What goes to the AI:** prices, company numbers and headlines, and for the briefing your portfolio's makeup (which stocks you own and how much of each), and your strategies, so it can talk about your money and your plans; for a portfolio check, the screenshots you choose; for a TL;DR or a stock's news story, the articles' text. Only when a feature needs it, and only to the provider you chose. With ✦ AI voice, the text being read goes to OpenAI.
- **Network requests** go to Yahoo Finance, Google News and StockTwits for data, the publisher's page when you open a TL;DR (and, when that page blocks apps, Jina Reader at r.jina.ai with the article's public address; you can turn this off), Finnhub and Quiver if you add a key, your AI provider, and this repository for update checks.
- **Anonymous usage, only if you agree.** A one-time question (and **Settings › Privacy › Share anonymous usage**) decides whether Stockit sends anonymous counts to PostHog's US cloud: app opens, how many stocks were added, briefings, stories and ideas made, portfolio checks, strategies saved, listening, articles opened in the reader and questions asked about them, the app version and a few display settings (including whether privacy mode is on). Each event carries a random install ID made on your phone, not linked to anything else. Never sent: tickers, company names, prices, amounts, positions, strategies, screenshots, articles or your questions. Turning it off stops sending and deletes the install ID.

## How it works

Stockit asks the sources above for each stock you follow, stores the results on your phone, and shows them in a page rendered by Scriptable. The price trend comes from the 50- and 200-day moving averages; the AI features send a compact summary of the same data to Claude or OpenAI and ask for a JSON answer, which Stockit checks before showing. The widget is drawn natively by Scriptable from a snapshot the app saves.

Stockit follows the shared blueprints listed under [Built with](#built-with).

| Data | Source | Notes |
|---|---|---|
| Prices and history | Yahoo Finance | No key needed |
| Company numbers and analyst views | Yahoo Finance; optional [Finnhub](https://finnhub.io) key as a backup | Add the key in **Settings › News and signals** |
| Headlines | Yahoo Finance and Google News | Switch either off in Settings |
| Crowd mood | StockTwits | US tickers |
| Insider trades | [Quiver Quantitative](https://www.quiverquant.com), from SEC Form 4 filings | With your own key; US filers only |

Yahoo Finance and StockTwits are used through their public web endpoints, which are not official APIs and can change without notice. When a source doesn't answer, Stockit keeps what it last loaded and tells you which stocks it couldn't update.

`tests/` runs the real `Stockit.js` in Node with Scriptable's APIs replaced by stand-ins and taps through every scenario, from first start to the portfolio assessment: `node ../app-blueprints/testkit/bin/run.js`. See [docs/TESTING.md](docs/TESTING.md).

## Troubleshooting

| Problem | Try this |
|---|---|
| Stockit opens to a blank or loading screen | Close it and open it again. If it keeps happening, open **Settings › Updates › Start-up log** and send what it shows |
| Some money shows "until their exchange rates load" | That currency's rate hasn't loaded yet. Tap refresh; it's kept for 30 minutes after that |
| A market shows open on a public holiday | Holidays are known for markets where you hold stocks, after a refresh; other markets follow their regular weekly hours |
| A stock isn't found | Use its Yahoo Finance ticker, with the exchange suffix outside the US (`ASML.AS`, `VWCE.DE`) |
| "Updated; couldn't load …" | That source didn't answer. Tap refresh again in a minute; the last loaded data stays on screen |
| Company numbers are missing | Yahoo sometimes doesn't answer for these. Add a free Finnhub key in **Settings › News and signals** as a backup |
| A story says some articles were headline only | Those pages block reading from apps. Stockit already tried up to eight headlines; open the sources under **The story you heard** to read them yourself |
| A TL;DR says the article couldn't be read | The publisher blocks reading from apps (paywall or cookie wall). Tap **Read the full article** to read it at the source |
| The voice sounds robotic | Download an Enhanced or Premium voice in iOS Settings › Accessibility › Spoken Content › Voices, then pick it in **Settings › Listening**, or switch to **✦ AI voice** |
| The briefing, views or Ideas are missing | They appear once an AI key is saved in **Settings › AI settings** |
| "Key saved, but checking it failed" | The key was rejected or has no credit. Tap **Change key** and paste a valid one |
| The CSV import finds no stocks | The file needs a symbol or ticker column. Or paste the tickers instead |
| The widget shows **⟳ Updated …** in amber | Open Stockit once; the widget updates from it |
| An update says GitHub is serving the old version | Wait a few minutes after a release and tap **Try again** |

## Built with

- **[Scriptable](https://scriptable.app)** by Simon Støvring: one JavaScript file, a WebView for the interface.
- **[app-blueprints](https://github.com/gadominas/app-blueprints)**: the shared stability patterns, in-app updates, settings, AI configuration, launch screen, widgets, AI invitation, anonymous usage analytics, sound in silent mode, read aloud and pull to refresh that every one of these apps uses, so they look and behave alike. **Settings › Built with** lists the versions; [docs/BLUEPRINTS.md](docs/BLUEPRINTS.md) adds the deviations.
- **Data** from Yahoo Finance, Google News, StockTwits, and optionally Finnhub and Quiver Quantitative; **Claude** or **OpenAI** for the AI features, with your own key.

Maintainers: release notes live in [`releases.json`](releases.json); see [docs/RELEASING.md](docs/RELEASING.md). Screenshots are regenerated with [repo-site](https://github.com/gadominas/app-blueprints/tree/main/repo-site) from [`docs/site/scenario.js`](docs/site/scenario.js).

## Disclaimer

### Not financial advice

Stockit is a personal tool for following the stocks you care about. It is **not a financial adviser, broker or research service**, and nothing it shows is a recommendation to buy, sell or hold any security.

- **AI views are opinions.** The buy, hold and sell views, briefings, stories and ideas are written by an AI model from the prices, company numbers and headlines Stockit loaded. Models make mistakes, can misread a headline, and know nothing that isn't in that data.
- **Ideas need checking.** AI models have a knowledge cutoff, so read the latest news on any idea before you act.
- **Data can be late or wrong.** Prices, numbers and headlines come from free public sources and can be delayed, incomplete or incorrect.
- **You decide.** Investing carries risk, including the loss of what you put in. Do your own research and consider talking to a licensed financial adviser.

The software is provided "as is", without warranty of any kind; see the [LICENSE](LICENSE).

A personal project, provided as is, without warranty. Not affiliated with Yahoo, Google, StockTwits, Finnhub, Quiver Quantitative, Anthropic or OpenAI.

## More apps like this

<p>
  <a href="https://github.com/gadominas/StravaFeed"><img src="https://raw.githubusercontent.com/gadominas/StravaFeed/main/docs/icon-1024.png" width="44" alt="Strava Daily Digest"></a>&nbsp;
  <a href="https://github.com/gadominas/BlogPulse"><img src="https://raw.githubusercontent.com/gadominas/BlogPulse/main/docs/icon-1024.png" width="44" alt="BlogPulse"></a>&nbsp;
  <a href="https://github.com/gadominas/VisionX"><img src="https://raw.githubusercontent.com/gadominas/VisionX/main/docs/icon-1024.png" width="44" alt="VisionX"></a>&nbsp;
  <a href="https://github.com/gadominas/Go2FGym"><img src="https://raw.githubusercontent.com/gadominas/Go2FGym/main/docs/icon-1024.png" width="44" alt="Go2FGym"></a>&nbsp;
  <a href="https://github.com/gadominas/Tamo-"><img src="https://raw.githubusercontent.com/gadominas/Tamo-/master/docs/icon-1024.png" width="44" alt="Dienynas+"></a>&nbsp;
  <a href="https://github.com/gadominas/Reading-Stars"><img src="https://raw.githubusercontent.com/gadominas/Reading-Stars/main/docs/icon-1024.png" width="44" alt="Reading Stars"></a>
</p>

<sub>Strava Daily Digest · BlogPulse · VisionX · Go2FGym · Dienynas+ · Reading Stars, all single-file Scriptable apps built on the same blueprints.</sub>

## License

[MIT](LICENSE) © 2026 Gediminas Siutilas. Issues and pull requests are welcome: keep everything in a single Scriptable file, with no build step, and test on a real device. To release, follow [docs/RELEASING.md](docs/RELEASING.md).
