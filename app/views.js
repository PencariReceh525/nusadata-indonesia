// Page templates for NusaData. Every value comes from data.js; charts from charts.js.

import {
  COUNTRY, HEADLINES, POPULATION_SERIES, GROWTH_SERIES, GDP_SERIES, POVERTY_SERIES,
  UNEMPLOYMENT_SERIES, INFLATION_SERIES, AGE_GROUPS, PYRAMID, ISLANDS, SECTORS,
  JOBS_BY_SECTOR, TRADE, PROVINCES, SOCIETY, EXPLORER_SERIES, SOURCES,
} from "./data.js";
import { seriesChart, hbars, donut, pyramid, fmt } from "./charts.js";

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const kpiCards = () => `<div class="kpis">${HEADLINES.map((h) => `
  <article class="kpi"><h3>${esc(h.label)}</h3><p class="kpi-value">${esc(h.value)}</p>
  <p class="kpi-delta">${esc(h.delta)}</p><p class="kpi-source">${esc(h.source)}</p></article>`).join("")}</div>`;

const factsStrip = () => `<dl class="facts">
  <div><dt>Capital</dt><dd>${COUNTRY.capital}</dd></div>
  <div><dt>Land area</dt><dd>${fmt(COUNTRY.landAreaKm2)} km2</dd></div>
  <div><dt>Sea area</dt><dd>${fmt(COUNTRY.seaAreaKm2)} km2</dd></div>
  <div><dt>Islands</dt><dd>${fmt(COUNTRY.islands)} named</dd></div>
  <div><dt>Provinces</dt><dd>${COUNTRY.provinces}</dd></div>
  <div><dt>Regencies & cities</dt><dd>${COUNTRY.regenciesCities}</dd></div>
  <div><dt>Districts</dt><dd>${fmt(COUNTRY.districts)}</dd></div>
  <div><dt>Villages</dt><dd>${fmt(COUNTRY.villages)}</dd></div>
  <div><dt>Time zones</dt><dd>${COUNTRY.timeZones} (WIB, WITA, WIT)</dd></div>
  <div><dt>Currency</dt><dd>${COUNTRY.currency}</dd></div>
  <div><dt>Official language</dt><dd>${COUNTRY.language}</dd></div>
  <div><dt>Population density</dt><dd>149 people / km2</dd></div>
</dl>`;

export function overviewPage() {
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · Republic of Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">283.5 million people, 17,001 islands, one economy worth US$1.4 trillion.
    NusaData gathers the country's official statistics — population, economy, work, prices and
    living standards — into one place, with every figure traced to the release that published it.</p>
  </section>
  ${kpiCards()}
  <section class="card">
    <div class="card-head"><h2>Population since 1961</h2><span class="src">BPS censuses & intercensal estimates, millions</span></div>
    ${seriesChart(POPULATION_SERIES, { mode: "line", digits: 0, unit: "million" })}
    <p class="note">Indonesia passed 200 million people in 2000 and 270 million at the 2020 census.
    Growth has slowed from over 2% a year in the 1970s to 0.81% in 2024 — the country is still adding
    about 2.3 million people a year, roughly a new Surabaya every fourteen months.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><h2>Where Indonesians live</h2><span class="src">Share of population by island group, 2024 · BPS</span></div>
      ${hbars(ISLANDS, { digits: 1 })}
      <p class="note">Java holds 55.9% of the population on 6.6% of the land area — one reason the
      new capital, Nusantara, is being built in East Kalimantan.</p>
    </section>
    <section class="card">
      <div class="card-head"><h2>Growth held near 5%</h2><span class="src">Real GDP growth, % per year · BPS</span></div>
      ${seriesChart(GROWTH_SERIES, { mode: "bar", digits: 1, unit: "%" })}
      <p class="note">The 2020 contraction (-2.07%) is the only negative year in the series.
      Growth has since settled back into the 5.0-5.3% band it held before the pandemic.</p>
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Indonesia at a glance</h2><span class="src">Official counts, BPS & Kemendagri</span></div>
    ${factsStrip()}
  </section>
  <section class="card cta-card">
    <h2>Keep exploring</h2>
    <p>Drill into <a href="#/population">population</a>, the <a href="#/economy">economy</a>,
    all <a href="#/provinces">provinces in a sortable table</a>, <a href="#/society">living standards</a>,
    or build your own chart in the <a href="#/explorer">data explorer</a>.</p>
  </section>`;
}

export function populationPage() {
  return `
  <section class="page-head"><p class="eyebrow">People</p><h1>Population</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Its people are young —
  median age about 30 — increasingly urban, and concentrated on Java.</p></section>
  <div class="stat-row">
    <article class="mini"><h3>Population 2024</h3><p>283,487,931</p><span>World Bank WDI / BPS</span></article>
    <article class="mini"><h3>Annual growth</h3><p>0.81%</p><span>Down from 2.3% in the 1970s</span></article>
    <article class="mini"><h3>Urban share</h3><p>58.8%</p><span>166.7 million urban residents</span></article>
    <article class="mini"><h3>Sex ratio</h3><p>102 men</p><span>per 100 women, 2024</span></article>
  </div>
  <section class="card">
    <div class="card-head"><h2>Population by census year</h2><span class="src">Millions of people · BPS</span></div>
    ${seriesChart(POPULATION_SERIES, { mode: "bar", digits: 0, unit: "million" })}
  </section>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><h2>Age pyramid, 2024</h2><span class="src">Percent of total population in each band</span></div>
      ${pyramid(PYRAMID)}
      <p class="note">The bulge sits at ages 20-34: the demographic dividend cohort now moving
      through its peak earning years.</p>
    </section>
    <section class="card">
      <div class="card-head"><h2>Age structure</h2><span class="src">Share of population, 2024 · World Bank WDI</span></div>
      ${donut(AGE_GROUPS)}
      <p class="note">The dependency ratio is about 47 dependents per 100 working-age people —
      historically low, and the core of Indonesia's demographic dividend.</p>
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Life, birth and movement</h2><span class="src">BPS & World Bank WDI</span></div>
    <dl class="facts">
      <div><dt>Life expectancy</dt><dd>72.39 years (2024)</dd></div>
      <div><dt>Fertility rate</dt><dd>2.1 children per woman (2023)</dd></div>
      <div><dt>Infant mortality</dt><dd>16.9 per 1,000 live births (2023)</dd></div>
      <div><dt>Median age</dt><dd>About 30.2 years</dd></div>
      <div><dt>Largest city</dt><dd>Jakarta, 10.68 million</dd></div>
      <div><dt>Metro Jakarta (Jabodetabek)</dt><dd>About 31 million</dd></div>
      <div><dt>Ethnic groups</dt><dd>1,300+ recognised</dd></div>
      <div><dt>Languages spoken</dt><dd>700+ living languages</dd></div>
    </dl>
    <p class="note">BPS projects the population to keep growing until about 2058, peaking near
    324 million, before a slow decline begins.</p>
  </section>`;
}

export function economyPage() {
  return `
  <section class="page-head"><p class="eyebrow">Output, prices & work</p><h1>Economy</h1>
  <p class="lede">Southeast Asia's largest economy: US$1.396 trillion of GDP in 2024, growth of
  5.03%, inflation back inside the central bank's target band, and a trade surplus for the fifth year running.</p></section>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><h2>GDP, current US$</h2>
      <span class="chart-toggle" role="group" aria-label="Chart type">
        <button type="button" data-gdp-mode="bar" class="toggle on">Bars</button>
        <button type="button" data-gdp-mode="line" class="toggle">Line</button>
      </span></div>
      <div id="gdp-chart">${seriesChart(GDP_SERIES, { mode: "bar", digits: 2, unit: "trillion US$" })}</div>
      <p class="note">World Bank WDI. In rupiah, GDP at current prices was Rp22,139 trillion in 2024 (BPS).</p>
    </section>
    <section class="card">
      <div class="card-head"><h2>What the economy makes</h2><span class="src">Share of GDP by sector, 2024 · BPS</span></div>
      ${hbars(SECTORS, { digits: 2 })}
    </section>
  </div>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><h2>Inflation, December y/y</h2><span class="src">Percent · BPS. Target: 2.5% ± 1%</span></div>
      ${seriesChart(INFLATION_SERIES, { mode: "line", digits: 1, unit: "%" })}
      <p class="note">The 2022 spike to 5.51% followed the subsidised fuel price rise; by December 2024
      inflation had fallen to 1.57%, the lowest in the series.</p>
    </section>
    <section class="card">
      <div class="card-head"><h2>Unemployment rate</h2><span class="src">Percent of labour force, August · BPS Sakernas</span></div>
      ${seriesChart(UNEMPLOYMENT_SERIES, { mode: "line", digits: 1, unit: "%" })}
      <p class="note">August 2025: 4.85% — 7.46 million unemployed out of a 154.9 million labour force.
      57.80% of the 146.5 million people in work are informal workers.</p>
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Where people work</h2><span class="src">Share of employment by sector, Aug 2025 · BPS Sakernas</span></div>
    ${hbars(JOBS_BY_SECTOR, { digits: 2 })}
  </section>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><h2>Trade in 2024</h2><span class="src">Billions of US$ · BPS</span></div>
      <dl class="facts">
        <div><dt>Exports</dt><dd>US$${TRADE.exportsBn.toFixed(2)} bn</dd></div>
        <div><dt>Imports</dt><dd>US$${TRADE.importsBn.toFixed(2)} bn</dd></div>
        <div><dt>Trade surplus</dt><dd>US$${TRADE.surplusBn.toFixed(2)} bn</dd></div>
        <div><dt>Surplus streak</dt><dd>56 straight months to Dec 2024</dd></div>
      </dl>
      <h3 class="subhead">Top export markets, US$ bn</h3>
      ${hbars(TRADE.partners, { digits: 1, unit: "" })}
      <h3 class="subhead">Top export goods, US$ bn</h3>
      ${hbars(TRADE.goods, { digits: 1, unit: "" })}
    </section>
    <section class="card converter">
      <div class="card-head"><h2>GDP per capita converter</h2><span class="src">BPS 2024: Rp78.6 million</span></div>
      <p>Indonesia's 2024 GDP per capita was <b>Rp78.6 million</b>. Convert it at any exchange
      rate — the 2024 average was about Rp15,855 per US dollar, which gives the World Bank's US$4,925
      (the Bank uses its own Atlas conversion).</p>
      <label class="field">Exchange rate (Rp per US$1)
        <input id="fx-rate" type="number" value="15960" min="1000" max="100000" step="10">
      </label>
      <p class="fx-out" id="fx-out"></p>
      <label class="field">Your own amount in rupiah
        <input id="fx-amount" type="number" value="100000000" min="0" step="100000">
      </label>
      <p class="fx-out" id="fx-out2"></p>
      <p class="note">This converter runs entirely on this page; try a rate and watch both lines update.</p>
    </section>
  </div>`;
}

export function provincesPage() {
  return `
  <section class="page-head"><p class="eyebrow">Regions</p><h1>Provinces</h1>
  <p class="lede">The 20 most populous of Indonesia's 38 provinces. Search, sort by any column,
  and select a province to see its profile. Population is the BPS 2024 mid-year estimate;
  GRDP per capita is at current prices; poverty is March 2025.</p></section>
  <section class="card">
    <div class="controls">
      <label class="field grow">Search provinces or capitals
        <input id="prov-search" type="search" placeholder="Try: Java, Medan, Bali...">
      </label>
      <label class="field">Show
        <select id="prov-limit">
          <option value="5">Top 5</option>
          <option value="10">Top 10</option>
          <option value="20" selected>All 20</option>
        </select>
      </label>
    </div>
    <div class="table-wrap"><table class="data-table" id="prov-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Province</button></th>
        <th>Capital</th>
        <th class="num"><button type="button" data-sort="pop">Population (m)</button></th>
        <th class="num"><button type="button" data-sort="area">Area (000 km2)</button></th>
        <th class="num"><button type="button" data-sort="density">Density (/km2)</button></th>
        <th class="num"><button type="button" data-sort="grdpPc">GRDP / capita (Rp m)</button></th>
        <th class="num"><button type="button" data-sort="poverty">Poverty (%)</button></th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table></div>
    <p class="note" id="prov-count"></p>
  </section>
  <section class="card" id="prov-detail">
    <div class="card-head"><h2>Province profile</h2><span class="src">Select a row above</span></div>
    <div id="prov-detail-body"><p>Select any province in the table to compare it with the national
    figures: population share, density against the national 149/km2, GRDP per capita against
    Rp78.6 million, and poverty against the national 8.47%.</p></div>
  </section>
  <section class="card">
    <div class="card-head"><h2>Population of the ten largest provinces</h2><span class="src">Millions, 2024 · BPS</span></div>
    ${hbars([...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10).map((p) => ({ label: p.name, value: p.pop })), { digits: 2, unit: "" })}
    <p class="note">The three Java provinces alone hold 130.6 million people — more than the
    population of Japan.</p>
  </section>`;
}

export function provinceRows(list) {
  return list.map((p) => {
    const density = Math.round((p.pop * 1e6) / (p.area * 1000));
    return `<tr data-name="${esc(p.name)}" tabindex="0">
      <td><b>${esc(p.name)}</b></td><td>${esc(p.capital)}</td>
      <td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toFixed(2)}</td>
      <td class="num">${fmt(density)}</td><td class="num">${p.grdpPc.toFixed(1)}</td>
      <td class="num">${p.poverty.toFixed(2)}</td></tr>`;
  }).join("");
}

export function provinceDetail(p) {
  const density = Math.round((p.pop * 1e6) / (p.area * 1000));
  const share = (p.pop / 283.49) * 100;
  const vs = (v, base) => v >= base ? `${fmt(((v - base) / base) * 100, 0)}% above` : `${fmt(((base - v) / base) * 100, 0)}% below`;
  return `<div class="detail-grid">
    <div><h3>${esc(p.name)}</h3><p class="detail-cap">Capital: ${esc(p.capital)}</p></div>
    <dl class="facts">
      <div><dt>Population</dt><dd>${p.pop.toFixed(2)} million (${share.toFixed(1)}% of Indonesia)</dd></div>
      <div><dt>Land area</dt><dd>${fmt(p.area * 1000)} km2</dd></div>
      <div><dt>Density</dt><dd>${fmt(density)} people/km2 (${vs(density, 149)} the national 149)</dd></div>
      <div><dt>GRDP per capita</dt><dd>Rp${p.grdpPc.toFixed(1)} million (${vs(p.grdpPc, 78.6)} the national Rp78.6m)</dd></div>
      <div><dt>Poverty rate</dt><dd>${p.poverty.toFixed(2)}% (${vs(p.poverty, 8.47)} the national 8.47%)</dd></div>
    </dl></div>`;
}

export function societyPage() {
  return `
  <section class="page-head"><p class="eyebrow">Living standards</p><h1>Society & well-being</h1>
  <p class="lede">Poverty is at a record low on the national measure, schooling and life expectancy
  keep rising — while most work remains informal and eastern provinces lag far behind Java and Bali.</p></section>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><h2>Poverty rate, March each year</h2><span class="src">Percent below the national line · BPS Susenas</span></div>
      ${seriesChart(POVERTY_SERIES, { mode: "line", digits: 1, unit: "%" })}
      <p class="note">March 2025: 8.47%, or 23.85 million people — the lowest rate BPS has recorded.
      Urban poverty was 6.73%; rural poverty 11.03%.</p>
    </section>
    <section class="card">
      <div class="card-head"><h2>Human development, 2024</h2><span class="src">BPS IPM components</span></div>
      <dl class="facts">
        <div><dt>HDI score</dt><dd>75.02 — high category</dd></div>
        <div><dt>Change on 2023</dt><dd>+0.63 points (74.39)</dd></div>
        <div><dt>Life expectancy</dt><dd>72.39 years</dd></div>
        <div><dt>Expected schooling</dt><dd>13.21 years</dd></div>
        <div><dt>Mean schooling (25+)</dt><dd>8.85 years</dd></div>
        <div><dt>Adjusted spending per capita</dt><dd>Rp12.34 million / year</dd></div>
        <div><dt>Highest province</dt><dd>Jakarta, 85.21</dd></div>
        <div><dt>Lowest province</dt><dd>Highland Papua, 55.28</dd></div>
      </dl>
      <p class="note">Every province sits in the medium category or above; the 30-point gap between
      Jakarta and Highland Papua is the widest internal development gap in the country.</p>
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Indicators of everyday life</h2><span class="src">Latest published figure for each</span></div>
    <div class="society-grid">${SOCIETY.map((s) => `
      <article class="soc"><h3>${esc(s.label)}</h3><p class="soc-value">${esc(s.value)}</p><p>${esc(s.note)}</p></article>`).join("")}</div>
  </section>`;
}

export function explorerPage() {
  const options = Object.entries(EXPLORER_SERIES)
    .map(([key, s]) => `<option value="${key}">${esc(s.label)}</option>`).join("");
  return `
  <section class="page-head"><p class="eyebrow">Build your own chart</p><h1>Data explorer</h1>
  <p class="lede">Pick an indicator, narrow the years with the sliders, switch between bars and a
  line, read the table underneath, or download the numbers as a CSV file.</p></section>
  <section class="card">
    <div class="controls">
      <label class="field grow">Indicator
        <select id="ex-series">${options}</select>
      </label>
      <span class="chart-toggle" role="group" aria-label="Chart type">
        <button type="button" data-ex-mode="bar" class="toggle on">Bars</button>
        <button type="button" data-ex-mode="line" class="toggle">Line</button>
      </span>
    </div>
    <div class="controls">
      <label class="field grow">From year: <b id="ex-from-label"></b>
        <input id="ex-from" type="range" step="1">
      </label>
      <label class="field grow">To year: <b id="ex-to-label"></b>
        <input id="ex-to" type="range" step="1">
      </label>
      <button type="button" id="ex-download" class="action">Download CSV</button>
    </div>
    <p class="src" id="ex-source"></p>
    <div id="ex-chart"></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Year</th><th class="num" id="ex-col"></th></tr></thead>
    <tbody id="ex-body"></tbody></table></div>
    <p class="note" id="ex-summary"></p>
  </section>`;
}

export function aboutPage() {
  return `
  <section class="page-head"><p class="eyebrow">About this site</p><h1>Sources & method</h1>
  <p class="lede">NusaData is an independent presentation of Indonesia's published official
  statistics. It is not affiliated with BPS or any government body. Every figure on the site
  comes from one of the sources below, and each chart names its source where it appears.</p></section>
  <section class="card">
    <h2>Where the numbers come from</h2>
    ${SOURCES.map((s) => `<article class="source-item"><h3>${esc(s.name)}</h3><p>${esc(s.what)}</p></article>`).join("")}
  </section>
  <section class="card">
    <h2>How to read the figures</h2>
    <ul class="plain">
      <li><b>Reference years differ.</b> Labour figures are August snapshots, poverty is measured each March and September, and national accounts are calendar-year. Labels always say which.</li>
      <li><b>Provincial figures are rounded.</b> Province populations are BPS mid-year estimates rounded to two decimals of a million; GRDP per capita and poverty are rounded from the published tables.</li>
      <li><b>Dollar conversions differ by source.</b> BPS publishes GDP per capita in rupiah (Rp78.6 million for 2024); the World Bank's US$4,925 uses its Atlas method, so dividing by the market rate gives a slightly different number. The converter on the Economy page lets you test any rate.</li>
      <li><b>Nothing here is fetched.</b> The site is plain static files; all data is in the page's own files, so it works fully offline.</li>
    </ul>
  </section>`;
}

export function missingPage() {
  return `<section class="page-head"><h1>Page not found</h1>
  <p class="lede">There is no page at this address. Try the <a href="#/">overview</a>,
  <a href="#/population">population</a>, <a href="#/economy">economy</a>,
  <a href="#/provinces">provinces</a>, <a href="#/society">society</a> or the
  <a href="#/explorer">data explorer</a>.</p></section>`;
}
