// Tiny SVG chart helpers. Every chart is drawn from the data in data.js at
// render time: no images, no libraries, no network.

const PALETTE = ["#c8102e", "#0f766e", "#b45309", "#1d4ed8", "#7c3aed", "#be185d", "#0369a1", "#4d7c0f", "#a16207", "#57534e"];

export function fmt(n, digits = 0) {
  return n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Vertical bar chart (or line chart) for a [{year, value}] series.
// mode: "bar" | "line". Handles negative values.
export function seriesChart(series, { mode = "bar", width = 720, height = 300, digits = 0, unit = "" } = {}) {
  const padL = 52, padR = 12, padT = 18, padB = 30;
  const values = series.map((d) => d.value);
  let min = Math.min(0, ...values), max = Math.max(...values);
  if (min === max) max = min + 1;
  const span = max - min;
  min -= span * 0.08; max += span * 0.12;
  const iw = width - padL - padR, ih = height - padT - padB;
  const x = (i) => padL + (series.length === 1 ? iw / 2 : (i / (series.length - 1)) * iw);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * ih;
  const y0 = y(0);
  let grid = "";
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4, yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" class="grid"/>` +
      `<text x="${padL - 6}" y="${yy + 4}" class="axis" text-anchor="end">${fmt(v, digits)}</text>`;
  }
  let body = "";
  if (mode === "line") {
    const pts = series.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
    body = `<polyline points="${pts}" class="line-path"/>` +
      series.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.value)}" r="3.5" class="dot"><title>${d.year}: ${fmt(d.value, digits)} ${unit}</title></circle>`).join("");
  } else {
    const bw = Math.min(44, (iw / series.length) * 0.62);
    body = series.map((d, i) => {
      const top = y(Math.max(d.value, 0)), bottom = y(Math.min(d.value, 0));
      const cls = d.value < 0 ? "bar neg" : "bar";
      return `<rect x="${x(i) - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1, bottom - top)}" class="${cls}"><title>${d.year}: ${fmt(d.value, digits)} ${unit}</title></rect>`;
    }).join("");
  }
  const labels = series.map((d, i) =>
    `<text x="${x(i)}" y="${height - 8}" class="axis" text-anchor="middle">${d.year}</text>`).join("");
  const last = series[series.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Chart, latest value ${fmt(last.value, digits)} ${unit} in ${last.year}">${grid}` +
    `<line x1="${padL}" y1="${y0}" x2="${width - padR}" y2="${y0}" class="zero"/>${body}${labels}</svg>`;
}

// Horizontal bars for [{label, value, note?}] — used for shares and rankings.
export function hbars(items, { digits = 1, unit = "%", max = null } = {}) {
  const top = max ?? Math.max(...items.map((d) => d.value)) * 1.08;
  return `<div class="hbars">` + items.map((d, i) => `
    <div class="hbar-row">
      <span class="hbar-label">${d.label}</span>
      <span class="hbar-track"><span class="hbar-fill" style="width:${Math.max(1.5, (d.value / top) * 100)}%;background:${PALETTE[i % PALETTE.length]}"></span></span>
      <span class="hbar-value">${fmt(d.value, digits)}${unit}${d.note ? ` <small>${d.note}</small>` : ""}</span>
    </div>`).join("") + `</div>`;
}

// Donut chart for [{label, value}] shares.
export function donut(items, { size = 220 } = {}) {
  const total = items.reduce((s, d) => s + d.value, 0);
  const r = 80, c = 2 * Math.PI * r;
  let offset = 0, arcs = "";
  items.forEach((d, i) => {
    const frac = d.value / total;
    arcs += `<circle cx="100" cy="100" r="${r}" class="donut-seg" stroke="${PALETTE[i % PALETTE.length]}" stroke-dasharray="${Math.max(0, frac * c - 2)} ${c}" stroke-dashoffset="${-offset * c}" transform="rotate(-90 100 100)"><title>${d.label}: ${fmt(d.value, 1)}%</title></circle>`;
    offset += frac;
  });
  const legend = items.map((d, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${d.label} — <b>${fmt(d.value, 1)}%</b></li>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 200 200" class="donut" width="${size}" height="${size}" role="img" aria-label="Donut chart of shares">${arcs}` +
    `<text x="100" y="96" class="donut-big" text-anchor="middle">100%</text><text x="100" y="116" class="donut-small" text-anchor="middle">of total</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: mirrored horizontal bars.
export function pyramid(rows) {
  const max = 4.6;
  return `<div class="pyramid">` + rows.map((r) => `
    <div class="pyr-row">
      <span class="pyr-male" style="width:${(r.male / max) * 100}%"></span>
      <span class="pyr-band">${r.band}</span>
      <span class="pyr-female" style="width:${(r.female / max) * 100}%"></span>
    </div>`).join("") +
    `<div class="pyr-key"><span class="pyr-male-key">Male (left, % of population)</span><span class="pyr-female-key">Female (right)</span></div></div>`;
}
