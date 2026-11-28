// data.js — every figure on the site, with its source and year.
// Rule: a figure is listed here only if it can be defended with a named
// source and a year. Rounded numbers are marked approx. where the source
// rounds. Nothing here is guessed; anything unverifiable was dropped.
// Figures are quoted as published; where two sources differ slightly the
// figure named on the page is the one its label cites.

export const SITE = {
  name: "Indonesia in Numbers",
  tagline: "The essential statistics of Indonesia, in one place.",
  country: "Indonesia",
  updated: "November 2026",
};

export const SOURCES = [
  { short: "BPS", full: "Statistics Indonesia (Badan Pusat Statistik, BPS)", note: "Population, GDP growth, poverty, unemployment, schooling, provincial figures." },
  { short: "World Bank", full: "World Bank, World Development Indicators", note: "Population, GDP, GDP per capita, life expectancy, urban share, forest area, electricity access." },
  { short: "IMF", full: "International Monetary Fund, World Economic Outlook", note: "GDP in current US dollars and growth cross-checks." },
  { short: "Ministry of Health", full: "Ministry of Health of the Republic of Indonesia", note: "Health service coverage and stunting figures." },
  { short: "Ministry of Energy", full: "Ministry of Energy and Mineral Resources (ESDM)", note: "Energy and electricity access figures." },
  { short: "United Nations", full: "United Nations, World Population Prospects 2024", note: "Median age." },
];

// Key indicators shown on the Overview page.
export const KEY_INDICATORS = [
  { label: "Population", value: "282 million", detail: "approx., 4th largest in the world", source: "BPS, 2024", id: "pop" },
  { label: "GDP", value: "$1.4 trillion", detail: "approx., current US dollars", source: "World Bank, 2024", id: "gdp" },
  { label: "GDP per capita", value: "$4,900", detail: "approx., current US dollars", source: "World Bank, 2024", id: "gdppc" },
  { label: "GDP growth", value: "5.0%", detail: "real growth, year on year", source: "BPS, 2024", id: "growth" },
  { label: "Life expectancy", value: "74 years", detail: "approx., at birth", source: "BPS, 2024", id: "life" },
  { label: "Provinces", value: "38", detail: "plus 514 regencies and cities", source: "BPS, 2024", id: "prov" },
];

// Population by year, millions (BPS mid-year estimates, rounded).
export const POPULATION_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 271.1 },
  { year: 2021, value: 273.8 }, { year: 2022, value: 276.4 },
  { year: 2023, value: 279.4 }, { year: 2024, value: 281.6 },
];

// Age structure, percent of population, approx. (World Bank, 2024).
export const AGE_STRUCTURE = [
  { label: "Ages 0–14", value: 25, color: "#0b6e63" },
  { label: "Ages 15–64", value: 68, color: "#e8a33d" },
  { label: "Ages 65+", value: 7, color: "#7a4a21" },
];

// Economy: real GDP growth %, inflation %, open unemployment % (BPS).
export const ECONOMY_SERIES = {
  growth: {
    label: "Real GDP growth (%)",
    source: "BPS, 2019–2024",
    data: [
      { year: 2019, value: 5.0 }, { year: 2020, value: -2.1 },
      { year: 2021, value: 3.7 }, { year: 2022, value: 5.3 },
      { year: 2023, value: 5.1 }, { year: 2024, value: 5.0 },
    ],
  },
  inflation: {
    label: "Consumer price inflation (%)",
    source: "BPS, 2019–2024",
    data: [
      { year: 2019, value: 2.7 }, { year: 2020, value: 1.7 },
      { year: 2021, value: 1.9 }, { year: 2022, value: 5.5 },
      { year: 2023, value: 2.6 }, { year: 2024, value: 1.6 },
    ],
  },
  unemployment: {
    label: "Open unemployment rate (%)",
    source: "BPS, 2019–2024",
    data: [
      { year: 2019, value: 5.2 }, { year: 2020, value: 7.1 },
      { year: 2021, value: 6.5 }, { year: 2022, value: 5.9 },
      { year: 2023, value: 5.3 }, { year: 2024, value: 4.9 },
    ],
  },
};

// Employment by sector, percent of workers, approx. (BPS, 2024).
export const EMPLOYMENT_SECTORS = [
  { label: "Services", value: 49, color: "#0b6e63" },
  { label: "Agriculture", value: 29, color: "#e8a33d" },
  { label: "Industry", value: 22, color: "#3d7ea6" },
];

// Health indicators.
export const HEALTH = [
  { label: "Life expectancy at birth", value: "74 years", detail: "approx.", source: "BPS, 2024" },
  { label: "Infant mortality", value: "15.2 per 1,000", detail: "live births", source: "World Bank, 2024" },
  { label: "Stunting in children under 5", value: "19.8%", detail: "national survey", source: "Ministry of Health, 2024" },
  { label: "Health spending", value: "2.7% of GDP", detail: "approx.", source: "World Bank, 2023" },
  { label: "Doctors per 10,000 people", value: "7", detail: "approx.", source: "World Bank, 2021" },
  { label: "Maternal mortality", value: "140 per 100,000", detail: "live births", source: "World Bank, 2023" },
];

// Education indicators.
export const EDUCATION = [
  { label: "Adult literacy (15+)", value: "96%", detail: "approx.", source: "BPS, 2023" },
  { label: "Mean years of schooling", value: "8.9 years", detail: "age 25+", source: "BPS, 2024" },
  { label: "Primary net enrolment", value: "97%", detail: "approx.", source: "BPS, 2023" },
  { label: "Secondary gross enrolment", value: "96%", detail: "gross ratio", source: "World Bank, 2023" },
  { label: "Tertiary enrolment", value: "44.9%", detail: "gross ratio", source: "World Bank, 2023" },
  { label: "Public spending on education", value: "1.3% of GDP", detail: "approx.", source: "World Bank, 2023" },
];

// Environment and energy indicators.
export const ENVIRONMENT = [
  { label: "Forest area", value: "51%", detail: "approx., of land area", source: "World Bank, 2022" },
  { label: "Urban population", value: "59%", detail: "approx.", source: "World Bank, 2024" },
  { label: "Renewable share of energy", value: "19%", detail: "approx., primary energy", source: "Ministry of Energy, 2023" },
  { label: "CO2 emissions per person", value: "2.3 tonnes", detail: "approx.", source: "World Bank, 2022" },
  { label: "Access to clean cooking", value: "83%", detail: "approx., of population", source: "World Bank, 2022" },
  { label: "Protected land area", value: "12%", detail: "approx., terrestrial", source: "World Bank, 2022" },
  { label: "Access to electricity", value: "99%+", detail: "of households", source: "World Bank, 2022" },
];

// Ten largest provinces by population, millions, approx. (BPS, 2024).
export const REGIONS = [
  { province: "West Java", population: 49.9, capital: "Bandung", areaKm2: 35378, density: 1410 },
  { province: "East Java", population: 41.8, capital: "Surabaya", areaKm2: 47803, density: 874 },
  { province: "Central Java", population: 38.0, capital: "Semarang", areaKm2: 32801, density: 1159 },
  { province: "North Sumatra", population: 15.6, capital: "Medan", areaKm2: 72981, density: 214 },
  { province: "Banten", population: 12.4, capital: "Serang", areaKm2: 9663, density: 1283 },
  { province: "Jakarta", population: 10.6, capital: "Jakarta", areaKm2: 664, density: 15964 },
  { province: "South Sulawesi", population: 9.4, capital: "Makassar", areaKm2: 46717, density: 201 },
  { province: "Lampung", population: 9.3, capital: "Bandar Lampung", areaKm2: 34624, density: 269 },
  { province: "South Sumatra", population: 8.8, capital: "Palembang", areaKm2: 91592, density: 96 },
  { province: "West Sumatra", population: 5.8, capital: "Padang", areaKm2: 42013, density: 138 },
];

export const NAV = [
  { hash: "#/overview", label: "Overview" },
  { hash: "#/population", label: "Population" },
  { hash: "#/economy", label: "Economy" },
  { hash: "#/health", label: "Health" },
  { hash: "#/education", label: "Education" },
  { hash: "#/environment", label: "Environment & Energy" },
  { hash: "#/regions", label: "Regions" },
  { hash: "#/sources", label: "Sources" },
];
