# SumWhere

**SQL and Excel, explained simply.**

SumWhere is a searchable cheat sheet of SQL queries and Excel formulas. Each entry explains a
command in plain language, shows its syntax, and walks through a small example: sample table →
query or formula → result.

It's a companion to **DataLens**, a CSV analysis web app.

## Tech stack

React, Vite, TypeScript, Tailwind CSS, and React Router. All content lives in JSON files in
`src/data/`. No backend, no database, no tracking.

## Run it locally

```bash
npm install     # first time only
npm run dev     # opens on http://localhost:5173
```

Other scripts: `npm run build` (type-check and build to `dist/`), `npm run preview`, `npm run lint`.

## Project layout

```
src/
├── config.ts      # site name, tagline, links, colors and fonts
├── types.ts       # the shape of an entry
├── data/          # sql.json, excel.json
├── components/    # Header, Footer, SectionPage, EntryCard, ExampleTable, CodeBlock, ...
├── pages/         # Home, SqlPage, ExcelPage, NotFound
└── utils/         # data loading, syntax highlighting, and other helpers
```
