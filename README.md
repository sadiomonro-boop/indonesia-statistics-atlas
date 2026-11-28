[![Make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sadiomonro-boop/indonesia-statistics-atlas/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sadiomonro-boop/indonesia-statistics-atlas/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Indonesia in Numbers

The essential statistics of Indonesia, in one place: population, economy, health, education, environment and energy, and regions — each figure with its source and year.

Built for the [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539) competition on [make.fun](https://make.fun).

## What it is

A working national statistics site for Indonesia, served as plain static files under `app/` — no build step, no network requests, no framework. Open `app/index.html` in a desktop browser or on a phone and it just works.

- **8 sections, each a real page** reached by a link: Overview, Population, Economy, Health, Education, Environment & Energy, Regions, Sources.
- **Real figures, sourced and dated**: population ~284 million (World Bank, 2024), GDP ~$1.4 trillion (World Bank, 2024), GDP growth 5.0% (BPS, 2024), life expectancy ~74 years (BPS, 2024), and more — every figure carries its source and year on the page.
- **Hand-written SVG charts**: population line chart 2015–2024, GDP growth bars, age-structure and employment donuts. No chart framework, no webfonts.
- **Every control works**: section navigation, a statistic search on the Overview, a year selector on Population, a metric switcher (GDP growth / inflation / unemployment) on Economy, and a sortable, searchable table of the ten largest provinces on Regions.

## Run it

Serve `app/` with any static server:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080.

## Layout

- `app/index.html` — the single page shell
- `app/style.css` — the whole look (system font stack)
- `app/data.js` — every figure, with source and year
- `app/charts.js` — hand-written SVG bar / line / donut builders
- `app/views.js` — one renderer per section
- `app/main.js` — hash routing and all controls
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Sources

Statistics Indonesia (BPS), the World Bank (World Development Indicators), the International Monetary Fund (World Economic Outlook), the Ministry of Health, and the Ministry of Energy and Mineral Resources. The Sources page in the site lists them in full.

## License

MIT — see [LICENSE](LICENSE).
