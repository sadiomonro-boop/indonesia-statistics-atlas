// main.js — routing and every control on the site.
// Hash routes: #/overview, #/population, #/economy, #/health,
// #/education, #/environment, #/regions, #/sources.
// Nothing here fetches anything: all data lives in data.js.

import { NAV, POPULATION_SERIES, ECONOMY_SERIES, REGIONS } from "./data.js";
import { barChart } from "./charts.js";
import { VIEWS } from "./views.js";

const app = document.getElementById("app");
const navEl = document.getElementById("main-nav");

function routeName() {
  const hash = window.location.hash || "#/overview";
  const name = hash.replace(/^#\//, "").split("?")[0];
  return VIEWS[name] ? name : "overview";
}

function renderNav(current) {
  navEl.innerHTML = NAV.map((n) => {
    const name = n.hash.replace(/^#\//, "");
    const active = name === current ? ' aria-current="page" class="active"' : "";
    return `<a href="${n.hash}"${active}>${n.label}</a>`;
  }).join("");
}

function render() {
  const name = routeName();
  renderNav(name);
  app.innerHTML = VIEWS[name]();
  window.scrollTo(0, 0);
  wireControls(name);
  // Move keyboard focus to the new page so screen-reader users land on it.
  app.setAttribute("tabindex", "-1");
  app.focus({ preventScroll: true });
  document.title = `${NAV.find((n) => n.hash === "#/" + name).label} — Indonesia in Numbers`;
}

// ---- Controls, wired fresh after every render ----

function wireControls(name) {
  if (name === "overview") wireKpiSearch();
  if (name === "population") wireYearPicker();
  if (name === "economy") wireMetricSwitcher();
  if (name === "regions") {
    wireRegionSearch();
    wireRegionSort();
  }
}

// Overview: live-filter the KPI cards as the visitor types.
function wireKpiSearch() {
  const input = document.getElementById("kpi-search");
  const grid = document.getElementById("kpi-grid");
  const empty = document.getElementById("kpi-empty");
  if (!input || !grid) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let visible = 0;
    grid.querySelectorAll(".kpi").forEach((card) => {
      const hit = !q || card.dataset.search.includes(q);
      card.style.display = hit ? "" : "none";
      if (hit) visible++;
    });
    empty.hidden = visible !== 0;
  });
}

// Population: a year selector that reads out that year's estimate.
function wireYearPicker() {
  const select = document.getElementById("pop-year");
  const readout = document.getElementById("pop-readout");
  if (!select || !readout) return;
  const show = () => {
    const year = Number(select.value);
    const row = POPULATION_SERIES.find((d) => d.year === year);
    readout.textContent = row
      ? `In ${row.year}, Indonesia's population was about ${row.value.toFixed(1)} million (BPS).`
      : "";
  };
  select.value = "2024";
  select.addEventListener("change", show);
  show();
}

// Economy: switch the chart between growth, inflation and unemployment.
const ECON_NOTES = {
  growth: "Real GDP grew 5.0% in 2024, after a 5.1% rise in 2023 and the 2.1% contraction of 2020.",
  inflation: "Inflation fell to 1.6% in 2024, its lowest since 2020, after peaking at 5.5% in 2022.",
  unemployment: "Unemployment fell to 4.9% in 2024, the lowest in this six-year series, down from 7.1% in 2020.",
};

function wireMetricSwitcher() {
  const chart = document.getElementById("econ-chart");
  const source = document.getElementById("econ-source");
  const note = document.getElementById("econ-note");
  if (!chart) return;
  document.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.metric;
      const series = ECONOMY_SERIES[key];
      chart.innerHTML = barChart(series.data, { label: series.label + " 2019 to 2024", color: "#0b6e63" });
      source.textContent = "Source: " + series.source;
      note.textContent = ECON_NOTES[key];
    });
  });
}

// Regions: live search across province, capital and numbers.
function wireRegionSearch() {
  const input = document.getElementById("region-search");
  const table = document.getElementById("region-table");
  const empty = document.getElementById("region-empty");
  if (!input || !table) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let visible = 0;
    table.querySelectorAll("tbody tr").forEach((row) => {
      const hit = !q || row.textContent.toLowerCase().includes(q);
      row.style.display = hit ? "" : "none";
      if (hit) visible++;
    });
    empty.hidden = visible !== 0;
  });
}

// Regions: click a column heading to sort, ascending then descending.
function wireRegionSort() {
  const table = document.getElementById("region-table");
  if (!table) return;
  let sortKey = "population";
  let sortDir = -1;
  table.querySelectorAll("th[data-key]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      if (key === sortKey) {
        sortDir = -sortDir;
      } else {
        sortKey = key;
        sortDir = key === "province" || key === "capital" ? 1 : -1;
      }
      const rows = Array.from(table.querySelectorAll("tbody tr"));
      rows.sort((a, b) => {
        const cells = (r) => Array.from(r.children).map((c) => c.textContent);
        const idx = { province: 0, population: 1, capital: 2, areaKm2: 3, density: 4 }[key];
        const av = cells(a)[idx];
        const bv = cells(b)[idx];
        const an = parseFloat(av.replace(/,/g, ""));
        const bn = parseFloat(bv.replace(/,/g, ""));
        if (!Number.isNaN(an) && !Number.isNaN(bn)) return (an - bn) * sortDir;
        return av.localeCompare(bv) * sortDir;
      });
      const tbody = table.querySelector("tbody");
      rows.forEach((r) => tbody.appendChild(r));
      table.querySelectorAll("th").forEach((h) => h.classList.remove("sorted"));
      th.classList.add("sorted");
    });
  });
}

window.addEventListener("hashchange", render);
render();
