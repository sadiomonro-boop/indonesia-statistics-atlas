// views.js — one renderer per section. Each returns HTML for its page.
// Every figure is shown with its source and year, right next to the number.

import {
  SITE, SOURCES, KEY_INDICATORS, POPULATION_SERIES, AGE_STRUCTURE,
  ECONOMY_SERIES, EMPLOYMENT_SECTORS, HEALTH, EDUCATION, ENVIRONMENT,
  REGIONS,
} from "./data.js";
import { barChart, lineChart, donutChart, shareBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function sourceLine(source) {
  return `<p class="src">Source: ${esc(source)}</p>`;
}

function kpiCard(k) {
  return `<article class="kpi" data-search="${esc((k.label + " " + k.value + " " + k.detail).toLowerCase())}">
    <p class="kpi-label">${esc(k.label)}</p>
    <p class="kpi-value">${esc(k.value)}</p>
    <p class="kpi-detail">${esc(k.detail)}</p>
    ${sourceLine(k.source)}
  </article>`;
}

function statRows(items) {
  return items.map((it) => `<article class="stat-row" data-search="${esc((it.label + " " + it.value).toLowerCase())}">
    <div><p class="stat-label">${esc(it.label)}</p><p class="stat-detail">${esc(it.detail)}</p></div>
    <p class="stat-value">${esc(it.value)}</p>
    ${sourceLine(it.source)}
  </article>`).join("");
}

function sectionHead(title, intro, source) {
  return `<header class="page-head"><h1>${esc(title)}</h1><p class="lede">${esc(intro)}</p>${source ? sourceLine(source) : ""}</header>`;
}

// ---- Overview: the cover page. Dense: KPIs, two charts, key facts. ----
export function overviewView() {
  const maxPop = Math.max(...REGIONS.map((r) => r.population));
  const topRegions = REGIONS.slice(0, 5).map((r) =>
    `<li><span>${esc(r.province)}</span><span class="num">${r.population.toFixed(1)} million</span>${shareBar(r.population, maxPop, "#e8a33d")}</li>`
  ).join("");
  return `
  ${sectionHead("Indonesia in Numbers", "The essential statistics of Indonesia — population, economy, health, education, environment and regions — each figure with its source and year.", "Compiled November 2026 from BPS, the World Bank and the IMF.")}
  <section class="card">
    <h2>At a glance</h2>
    <div class="search-row">
      <label for="kpi-search">Find a statistic</label>
      <input id="kpi-search" type="search" placeholder="Try “GDP”, “life expectancy”, “provinces”…" autocomplete="off">
    </div>
    <div class="kpi-grid" id="kpi-grid">${KEY_INDICATORS.map(kpiCard).join("")}</div>
    <p class="empty-note" id="kpi-empty" hidden>No statistic matches that search. Try another word.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Population, 2015–2024</h2>
      <p class="card-sub">Millions of people, mid-year estimates</p>
      ${lineChart(POPULATION_SERIES, { label: "Population of Indonesia 2015 to 2024", color: "#0b6e63" })}
      ${sourceLine("BPS, 2015–2024")}
    </section>
    <section class="card">
      <h2>Who lives here</h2>
      <p class="card-sub">Age structure, share of population</p>
      ${donutChart(AGE_STRUCTURE, { label: "Age structure of Indonesia", centre: "of population" })}
      ${sourceLine("World Bank, 2024 (approx.)")}
    </section>
  </div>
  <div class="two-col">
    <section class="card">
      <h2>Real GDP growth</h2>
      <p class="card-sub">Percent per year — the 2020 contraction is real, not smoothed away</p>
      ${barChart(ECONOMY_SERIES.growth.data, { label: "Real GDP growth 2019 to 2024", color: "#0b6e63" })}
      ${sourceLine("BPS, 2019–2024")}
    </section>
    <section class="card">
      <h2>Largest provinces</h2>
      <p class="card-sub">Population, millions — Java holds more than half the country</p>
      <ul class="rank-list">${topRegions}</ul>
      ${sourceLine("BPS, 2024 (approx.)")}
      <p><a class="btn" href="#/regions">See all regions →</a></p>
    </section>
  </div>
  <section class="card note-card">
    <h2>How to read this site</h2>
    <p>Every figure carries its source and year on the page. Numbers are rounded the way their source rounds them — “approx.” means the source itself publishes a rounded estimate. Nothing here is a forecast. The <a href="#/sources">Sources page</a> lists every source in full.</p>
  </section>`;
}

// ---- Population ----
export function populationView() {
  return `
  ${sectionHead("Population", "Indonesia is the world's fourth most populous country. About 282 million people live across more than 17,000 islands, and more than half of them on Java.", "BPS, 2024; United Nations, 2024.")}
  <div class="two-col">
    <section class="card">
      <h2>Population growth, 2015–2024</h2>
      <p class="card-sub">Millions, mid-year estimates</p>
      ${lineChart(POPULATION_SERIES, { label: "Population 2015 to 2024", color: "#0b6e63" })}
      ${sourceLine("BPS, 2015–2024")}
      <p>Growth has slowed to about 0.8% a year. The median age is about 30 years (UN World Population Prospects, 2024).</p>
    </section>
    <section class="card">
      <h2>Age structure</h2>
      <p class="card-sub">Two in three Indonesians are of working age</p>
      ${donutChart(AGE_STRUCTURE, { label: "Age structure", centre: "of population" })}
      ${sourceLine("World Bank, 2024 (approx.)")}
      <p>About 25% are under 15 and about 7% are 65 or older — a young population with a large working-age share.</p>
    </section>
  </div>
  <section class="card">
    <h2>Population by year</h2>
    <p class="card-sub">Pick a year to see the estimate</p>
    <div class="controls">
      <label for="pop-year">Year</label>
      <select id="pop-year">${POPULATION_SERIES.map((d) => `<option value="${d.year}">${d.year}</option>`).join("")}</select>
      <p class="year-readout" id="pop-readout" aria-live="polite"></p>
    </div>
    ${sourceLine("BPS, 2015–2024")}
  </section>`;
}

// ---- Economy ----
export function economyView() {
  const series = ECONOMY_SERIES;
  return `
  ${sectionHead("Economy", "A $1.4 trillion economy — the largest in Southeast Asia — growing about 5% a year, with inflation back near 2% and unemployment at its lowest in years.", "World Bank, 2024; BPS, 2024.")}
  <section class="card">
    <h2>Choose an indicator</h2>
    <div class="controls" role="group" aria-label="Economic indicator">
      <button class="chip active" data-metric="growth">GDP growth</button>
      <button class="chip" data-metric="inflation">Inflation</button>
      <button class="chip" data-metric="unemployment">Unemployment</button>
    </div>
    <div id="econ-chart">${barChart(series.growth.data, { label: "Real GDP growth 2019 to 2024", color: "#0b6e63" })}</div>
    <p class="src" id="econ-source">Source: BPS, 2019–2024</p>
    <p id="econ-note">Real GDP grew 5.0% in 2024, after a 5.1% rise in 2023 and the 2.1% contraction of 2020.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Where people work</h2>
      <p class="card-sub">Share of workers by sector</p>
      ${donutChart(EMPLOYMENT_SECTORS, { label: "Employment by sector", centre: "of workers" })}
      ${sourceLine("BPS, 2024 (approx.)")}
    </section>
    <section class="card">
      <h2>The numbers in brief</h2>
      <div class="stat-list">
        <article class="stat-row"><div><p class="stat-label">GDP</p><p class="stat-detail">current US dollars</p></div><p class="stat-value">$1.4 trillion</p>${sourceLine("World Bank, 2024")}</article>
        <article class="stat-row"><div><p class="stat-label">GDP per capita</p><p class="stat-detail">current US dollars</p></div><p class="stat-value">$4,900</p>${sourceLine("World Bank, 2024")}</article>
        <article class="stat-row"><div><p class="stat-label">Poverty rate</p><p class="stat-detail">share of population below the line</p></div><p class="stat-value">8.6%</p>${sourceLine("BPS, September 2024")}</article>
        <article class="stat-row"><div><p class="stat-label">Inflation</p><p class="stat-detail">consumer prices, year average</p></div><p class="stat-value">1.6%</p>${sourceLine("BPS, 2024")}</article>
      </div>
    </section>
  </div>`;
}

// ---- Health ----
export function healthView() {
  return `
  ${sectionHead("Health", "Life expectancy is about 74 years. The big story of the last decade is falling child mortality and a national push against stunting.", "BPS, 2024; World Bank, 2023–2024; Ministry of Health, 2024.")}
  <section class="card"><h2>Health in figures</h2><div class="stat-list">${statRows(HEALTH)}</div></section>
  <section class="card note-card">
    <h2>What to watch</h2>
    <p>Stunting fell to 19.8% of children under five in the 2024 national survey, down from 37.2% in the 2013 Riskesdas survey — but one child in five is still stunted. Infant mortality is 15.2 per 1,000 live births.</p>
    ${sourceLine("Ministry of Health, 2013 and 2024; World Bank, 2024")}
  </section>`;
}

// ---- Education ----
export function educationView() {
  return `
  ${sectionHead("Education", "Almost every adult can read and write, nearly every child is in primary school, and about four in ten young people reaches university.", "BPS, 2023–2024; World Bank, 2023.")}
  <section class="card"><h2>Education in figures</h2><div class="stat-list">${statRows(EDUCATION)}</div></section>
  <section class="card note-card">
    <h2>What to watch</h2>
    <p>The average Indonesian adult has 8.9 years of schooling — up from 7.7 years in 2014. The gap now is not getting children into school, but what they learn there and who reaches university.</p>
    ${sourceLine("BPS, 2014–2024; World Bank, 2023")}
  </section>`;
}

// ---- Environment & Energy ----
export function environmentView() {
  return `
  ${sectionHead("Environment & Energy", "Half the land is still forest, most homes have electricity, and about one fifth of energy comes from renewables — the transition is under way, slowly.", "World Bank, 2022; Ministry of Energy, 2023.")}
  <section class="card"><h2>Environment and energy in figures</h2><div class="stat-list">${statRows(ENVIRONMENT)}</div></section>
  <section class="card note-card">
    <h2>What to watch</h2>
    <p>Forest covers about 51% of the land, down from about 64% in 1990. Coal still dominates power generation, while renewables — mostly hydro and geothermal — supply about 19% of primary energy.</p>
    ${sourceLine("World Bank, 1990 and 2022; Ministry of Energy, 2023")}
  </section>`;
}

// ---- Regions: sortable, searchable table of the ten largest provinces ----
export function regionsView() {
  const rows = REGIONS.map((r) => `<tr>
    <td>${esc(r.province)}</td><td class="num">${r.population.toFixed(1)}</td>
    <td>${esc(r.capital)}</td><td class="num">${r.areaKm2.toLocaleString("en-US")}</td>
    <td class="num">${r.density.toLocaleString("en-US")}</td></tr>`).join("");
  return `
  ${sectionHead("Regions", "Indonesia has 38 provinces. These are the ten largest by population — Java's provinces in this table hold more than half the country.", "BPS, 2024 (approx.).")}
  <section class="card">
    <h2>Ten largest provinces</h2>
    <div class="search-row">
      <label for="region-search">Search provinces</label>
      <input id="region-search" type="search" placeholder="Try “Java”, “Sumatra”, “Makassar”…" autocomplete="off">
    </div>
    <p class="card-sub">Click a column heading to sort. Population in millions.</p>
    <div class="table-wrap"><table id="region-table">
      <thead><tr>
        <th data-key="province">Province ▲▼</th>
        <th data-key="population" class="num">Population (M) ▲▼</th>
        <th data-key="capital">Capital ▲▼</th>
        <th data-key="areaKm2" class="num">Area (km²) ▲▼</th>
        <th data-key="density" class="num">Density /km² ▲▼</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="empty-note" id="region-empty" hidden>No province matches that search.</p>
    ${sourceLine("BPS, 2024 (approx.). Areas and densities are rounded.")}
    <p>Jakarta is by far the densest province — about 16,000 people per square kilometre — while South Sumatra has fewer than 100.</p>
  </section>`;
}

// ---- Sources ----
export function sourcesView() {
  const items = SOURCES.map((s) => `<article class="stat-row">
    <div><p class="stat-label">${esc(s.short)} — ${esc(s.full)}</p><p class="stat-detail">${esc(s.note)}</p></div>
  </article>`).join("");
  return `
  ${sectionHead("Sources", "Every figure on this site comes from one of these sources. Figures are quoted as the source publishes them, rounded where the source rounds.", "")}
  <section class="card"><h2>Sources used</h2><div class="stat-list">${items}</div></section>
  <section class="card note-card">
    <h2>A note on accuracy</h2>
    <p>Figures are labelled with their source and year wherever they appear. Where two sources disagree slightly, the site uses the source named on that figure and says “approx.”. Nothing on this site is a forecast or an estimate of our own. ${esc(SITE.name)} is an independent reference site, not affiliated with BPS, the World Bank or the IMF.</p>
  </section>`;
}

export const VIEWS = {
  overview: overviewView,
  population: populationView,
  economy: economyView,
  health: healthView,
  education: educationView,
  environment: environmentView,
  regions: regionsView,
  sources: sourcesView,
};
