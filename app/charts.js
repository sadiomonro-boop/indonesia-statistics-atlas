// charts.js — hand-written SVG charts. No chart framework, no external
// assets. Every function takes plain data and returns an SVG string.

function fmt(n) {
  return Number(n).toLocaleString("en-US");
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Vertical bar chart. data: [{year, value}]. Negative values draw below
// the zero line, so the 2020 GDP contraction shows honestly.
export function barChart(data, opts) {
  const w = opts.width || 560;
  const h = opts.height || 240;
  const padL = 44, padR = 10, padT = 18, padB = 30;
  const vals = data.map((d) => d.value);
  const lo = Math.min(0, ...vals);
  const hi = Math.max(0, ...vals);
  const span = hi - lo || 1;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const y = (v) => padT + ((hi - v) / span) * ih;
  const slot = iw / data.length;
  const barW = Math.min(44, slot * 0.62);
  let bars = "";
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    const x = padL + i * slot + (slot - barW) / 2;
    const top = y(Math.max(0, d.value));
    const bot = y(Math.min(0, d.value));
    const fill = d.value < 0 ? "#b3402e" : (opts.color || "#0b6e63");
    bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" fill="${fill}"/>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2b29">${d.value.toFixed(1)}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b68">${d.year}</text>`;
  }
  const zero = y(0);
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}" class="chart">`
    + `<title>${esc(opts.label || "Bar chart")}</title>`
    + `<line x1="${padL}" y1="${zero.toFixed(1)}" x2="${w - padR}" y2="${zero.toFixed(1)}" stroke="#94a39f" stroke-width="1"/>`
    + bars + `</svg>`;
}

// Line chart with dots and value labels. data: [{year, value}].
export function lineChart(data, opts) {
  const w = opts.width || 560;
  const h = opts.height || 240;
  const padL = 46, padR = 16, padT = 22, padB = 30;
  const vals = data.map((d) => d.value);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const span = hi - lo || 1;
  const floor = lo - span * 0.12;
  const ceil = hi + span * 0.12;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const x = (i) => padL + (i / (data.length - 1)) * iw;
  const y = (v) => padT + ((ceil - v) / (ceil - floor)) * ih;
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  let dots = "";
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    const showLabel = i === 0 || i === data.length - 1 || i % 3 === 2;
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4" fill="${opts.color || "#0b6e63"}" stroke="#fff" stroke-width="1.5"/>`;
    if (showLabel) {
      dots += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2b29">${d.value.toFixed(1)}</text>`;
      dots += `<text x="${x(i).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b68">${d.year}</text>`;
    }
  }
  // Gridlines at min / mid / max.
  let grid = "";
  for (const gv of [floor, (floor + ceil) / 2, ceil]) {
    grid += `<line x1="${padL}" y1="${y(gv).toFixed(1)}" x2="${w - padR}" y2="${y(gv).toFixed(1)}" stroke="#e3e8e6" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Line chart")}" class="chart">`
    + grid
    + `<polyline points="${pts}" fill="none" stroke="${opts.color || "#0b6e63"}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + `</svg>`;
}

// Donut chart with a centre total and a legend. data: [{label, value, color}].
export function donutChart(data, opts) {
  const size = opts.size || 220;
  const thick = opts.thickness || 34;
  const r = (size - thick) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  let arcs = "";
  for (const d of data) {
    const frac = d.value / total;
    const len = frac * 2 * Math.PI * r;
    const gap = frac < 1 ? 2 : 0;
    arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d.color}" stroke-width="${thick}" stroke-dasharray="${Math.max(0, len - gap).toFixed(1)} ${(2 * Math.PI * r - len + gap).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += len;
  }
  const legend = data.map((d) =>
    `<li><span class="swatch" style="background:${d.color}"></span>${esc(d.label)} — <strong>${d.value}%</strong></li>`
  ).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.label || "Donut chart")}" class="donut">`
    + arcs
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="#1d2b29">${fmt(total)}%</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#5a6b68">${esc(opts.centre || "of population")}</text>`
    + `</svg><ul class="legend">${legend}</ul></div>`;
}

// Small horizontal bar used inside stat rows (share of a max value).
export function shareBar(value, max, color) {
  const pct = Math.max(2, Math.min(100, (value / max) * 100));
  return `<span class="sharebar"><span style="width:${pct.toFixed(1)}%;background:${color || "#0b6e63"}"></span></span>`;
}
