// NusaData router and page wiring. Hash routes:
//   #/  overview · #/population · #/economy · #/provinces · #/society · #/explorer · #/about
// window.__shotReady flips true once a page is fully rendered, for screenshot tooling.

import { GDP_SERIES, PROVINCES, EXPLORER_SERIES } from "./data.js";
import { seriesChart, fmt } from "./charts.js";
import {
  overviewPage, populationPage, economyPage, provincesPage, provinceRows, provinceDetail,
  societyPage, explorerPage, aboutPage, missingPage, esc,
} from "./views.js";

const app = document.getElementById("app");
const PAGES = {
  "/": { title: "Indonesia in Numbers", html: overviewPage },
  "/population": { title: "Population", html: populationPage },
  "/economy": { title: "Economy", html: economyPage },
  "/provinces": { title: "Provinces", html: provincesPage },
  "/society": { title: "Society & Well-being", html: societyPage },
  "/explorer": { title: "Data Explorer", html: explorerPage },
  "/about": { title: "Sources & Method", html: aboutPage },
};

function wireEconomy() {
  const chartBox = document.getElementById("gdp-chart");
  document.querySelectorAll("[data-gdp-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gdp-mode]").forEach((b) => b.classList.toggle("on", b === btn));
      chartBox.innerHTML = seriesChart(GDP_SERIES, { mode: btn.dataset.gdpMode, digits: 2, unit: "trillion US$" });
    });
  });
  const rate = document.getElementById("fx-rate");
  const amount = document.getElementById("fx-amount");
  const out = document.getElementById("fx-out");
  const out2 = document.getElementById("fx-out2");
  const update = () => {
    const r = Math.max(1, Number(rate.value) || 0);
    out.textContent = `Rp78,600,000 at Rp${fmt(r)} per US$1 = US$${fmt(78600000 / r, 0)}`;
    out2.textContent = `Rp${fmt(Number(amount.value) || 0)} = US$${fmt((Number(amount.value) || 0) / r, 2)} at that rate`;
  };
  rate.addEventListener("input", update);
  amount.addEventListener("input", update);
  update();
}

function wireProvinces() {
  const body = document.getElementById("prov-body");
  const search = document.getElementById("prov-search");
  const limit = document.getElementById("prov-limit");
  const count = document.getElementById("prov-count");
  const detailBody = document.getElementById("prov-detail-body");
  let sortKey = "pop", sortDir = -1;

  const valueOf = (p, key) => key === "density" ? p.pop * 1000 / p.area : key === "name" ? p.name : p[key];

  function draw() {
    const q = search.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
    list = [...list].sort((a, b) => {
      const va = valueOf(a, sortKey), vb = valueOf(b, sortKey);
      return (typeof va === "string" ? va.localeCompare(vb) : va - vb) * sortDir;
    });
    const shown = list.slice(0, Number(limit.value));
    body.innerHTML = provinceRows(shown);
    count.textContent = shown.length === list.length
      ? `Showing all ${shown.length} provinces in the table.`
      : `Showing ${shown.length} of ${list.length} matching provinces.`;
    body.querySelectorAll("tr").forEach((row) => {
      const pick = () => {
        body.querySelectorAll("tr").forEach((r) => r.classList.toggle("selected", r === row));
        const p = PROVINCES.find((x) => x.name === row.dataset.name);
        if (p) detailBody.innerHTML = provinceDetail(p);
      };
      row.addEventListener("click", pick);
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  }
  search.addEventListener("input", draw);
  limit.addEventListener("change", draw);
  document.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (sortKey === btn.dataset.sort) sortDir *= -1;
      else { sortKey = btn.dataset.sort; sortDir = sortKey === "name" ? 1 : -1; }
      draw();
    });
  });
  draw();
}

function wireExplorer() {
  const select = document.getElementById("ex-series");
  const from = document.getElementById("ex-from");
  const to = document.getElementById("ex-to");
  const fromLabel = document.getElementById("ex-from-label");
  const toLabel = document.getElementById("ex-to-label");
  const chartBox = document.getElementById("ex-chart");
  const body = document.getElementById("ex-body");
  const col = document.getElementById("ex-col");
  const source = document.getElementById("ex-source");
  const summary = document.getElementById("ex-summary");
  let mode = "bar";

  function current() { return EXPLORER_SERIES[select.value]; }

  let lastKey = null;
  function syncRange() {
    const s = current();
    const years = s.data.map((d) => d.year);
    from.min = to.min = Math.min(...years);
    from.max = to.max = Math.max(...years);
    if (select.value !== lastKey) {
      lastKey = select.value;
      from.value = from.min;
      to.value = to.max;
      return;
    }
    if (Number(from.value) < Number(from.min) || Number(from.value) > Number(from.max)) from.value = from.min;
    if (Number(to.value) < Number(to.min) || Number(to.value) > Number(to.max)) to.value = to.max;
    if (Number(from.value) > Number(to.value)) { const t = from.value; from.value = to.value; to.value = t; }
  }

  function draw() {
    syncRange();
    const s = current();
    fromLabel.textContent = from.value;
    toLabel.textContent = to.value;
    const rows = s.data.filter((d) => d.year >= Number(from.value) && d.year <= Number(to.value));
    const digits = rows.some((d) => Math.abs(d.value) < 10 && d.value % 1 !== 0) || s.data[0].value < 10 ? 2 : 0;
    chartBox.innerHTML = seriesChart(rows, { mode, digits, unit: s.unit });
    col.textContent = `${s.label} (${s.unit})`;
    source.textContent = `Source: ${s.source}`;
    body.innerHTML = rows.map((d) => `<tr><td>${d.year}</td><td class="num">${fmt(d.value, digits)}</td></tr>`).join("");
    if (rows.length > 1) {
      const first = rows[0], last = rows[rows.length - 1];
      const change = last.value - first.value;
      const pct = first.value !== 0 ? (change / Math.abs(first.value)) * 100 : 0;
      summary.textContent = `${s.label} went from ${fmt(first.value, digits)} in ${first.year} to ${fmt(last.value, digits)} in ${last.year}: ` +
        `${change >= 0 ? "up" : "down"} ${fmt(Math.abs(change), digits)} (${fmt(Math.abs(pct), 1)}%).`;
    } else {
      summary.textContent = rows.length ? `One year selected: ${rows[0].year}.` : "No years in this range.";
    }
    document.getElementById("ex-download").onclick = () => {
      const csv = `year,${s.label} (${s.unit})\n` + rows.map((d) => `${d.year},${d.value}`).join("\n") + "\n";
      const a = document.createElement("a");
      a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
      a.download = `nusadata-${select.value}.csv`;
      a.click();
    };
  }
  select.addEventListener("change", draw);
  from.addEventListener("input", draw);
  to.addEventListener("input", draw);
  document.querySelectorAll("[data-ex-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.exMode;
      document.querySelectorAll("[data-ex-mode]").forEach((b) => b.classList.toggle("on", b === btn));
      draw();
    });
  });
  draw();
}

const WIRING = { "/economy": wireEconomy, "/provinces": wireProvinces, "/explorer": wireExplorer };

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#/, "") || "/";
  const page = PAGES[route];
  document.querySelectorAll("nav.main-nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${route}`);
  });
  if (page) {
    document.title = `${page.title} | NusaData — Indonesia in Numbers`;
    app.innerHTML = page.html();
    if (WIRING[route]) WIRING[route]();
  } else {
    document.title = "Not found | NusaData";
    app.innerHTML = missingPage();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Theme toggle: light / dark, kept for the session only.
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
});

window.addEventListener("hashchange", render);
render();
