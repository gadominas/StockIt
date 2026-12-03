// The test harness prices every symbol it doesn't know at about 50. These three holdings get believable prices
// instead (all invented): the factor that scales the harness's price, the exchange name, and two headlines each.
module.exports = {
  'VWCE.DE': [127.4 / 59.7243, 'XETRA', [['Global stocks edge higher as rate-cut hopes build', 'Reuters', 3], ['All-world funds draw record inflows this year', 'Financial Times', 20]]],
  'FTS.TO': [86.9 / 59.7243, 'Toronto', [['Fortis lifts five-year capital plan on grid demand', 'Reuters', 5], ['Utilities steady as bond yields ease', 'Bloomberg', 27]]],
  'HSBA.L': [968 / 59.7243, 'LSE', [['HSBC beats profit forecasts as Asia lending grows', 'Reuters', 4], ['UK banks rise on hopes of steady rates', 'Bloomberg', 30]]],
};
