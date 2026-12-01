# SumWhere

**SQL and Excel, explained simply.**

SumWhere is a searchable cheat sheet of SQL queries and Excel formulas. Every entry explains a
command in plain language, shows its syntax, and walks through a small worked example:
sample table → query or formula → result.

The name is Excel's `SUM` plus SQL's `WHERE`. It's a companion to **DataLens**, a CSV analysis
web app: DataLens links here so users can look up queries, and SumWhere links back.

## Features

- **88 entries**: 43 SQL queries and 45 Excel formulas and features, grouped by category.
- **Worked examples** for every entry. Each shows the input table, the code, and the result. Excel
  examples show real column letters and row numbers, so formulas like `A2:B5` line up with the table.
- **Search** that ignores capitals and matches each entry's name, summary, category, and tips. One
  box on the home page searches both sides; each page also has its own search and category filters.
- **Compare page**: 14 common tasks (filter, sort, lookup/join, totals by category, ranking, missing values,
  and more) done in SQL and Excel side by side, all on the same sample data.
- **Shareable links**: every entry has its own address (`/sql#group-by`), and searches are saved
  in the URL (`/excel?q=date&cat=Dates`).
- **Copy buttons** on every code block, and syntax highlighting.
- **Version and database notes**: Excel functions that need a newer version (XLOOKUP, FILTER,
  UNIQUE, …) are marked. SQL entries note where MySQL, PostgreSQL, SQL Server, Oracle, or SQLite differ.
- **Checked content**: a script verifies every example result (see [How the content is checked](#how-the-content-is-checked)).
- Works on phones, respects the "reduce motion" setting, and needs no backend, accounts, or tracking.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, and React Router. All content lives in JSON files in
`src/data/`. It's a static site, built for hosting on Vercel.

## Run it locally

You need [Node.js](https://nodejs.org/) 22.13 or later.

```bash
npm install     # first time only
npm run dev     # starts the site on http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload. |
| `npm run build` | Type-checks the code and builds the site into `dist/`. |
| `npm run preview` | Serves the built site locally, to test the production build. |
| `npm run check` | Verifies every example result in the content files. |
| `npm run lint` | Checks the code for common mistakes. |

## Project structure

```
src/
├── config.ts          # site name, tagline, links, colors, and fonts: change them here only
├── types.ts           # the shape of entries and comparisons
├── data/
│   ├── sql.json       # SQL entries
│   ├── excel.json     # Excel entries
│   └── compare.json   # Compare page tasks and their shared sample data
├── components/        # Header, Footer, SearchBar, CategoryFilter, EntryCard, ExampleTable,
│                      # CodeBlock, CopyButton, CompareRow, ...
├── pages/             # Home, SqlPage, ExcelPage, ComparePage, NotFound
└── utils/             # search, syntax highlighting, data loading, and other helpers
scripts/
└── check-content.mjs  # verifies the examples (npm run check)
```

## Adding or editing an entry

Entries live in `src/data/sql.json` and `src/data/excel.json`. Each one looks like this:

```json
{
  "id": "group-by",
  "name": "GROUP BY",
  "category": "Aggregating",
  "summary": "Groups rows that share a value so you can total or count each group.",
  "syntax": "SELECT column, SUM(value) FROM table GROUP BY column;",
  "example": {
    "description": "Total sales per region",
    "inputTable": {
      "name": "orders",
      "columns": ["region", "sales"],
      "rows": [["North", 100], ["South", 80], ["North", 50]]
    },
    "code": "SELECT region, SUM(sales) AS total\nFROM orders\nGROUP BY region;",
    "resultTable": {
      "columns": ["region", "total"],
      "rows": [["North", 150], ["South", 80]]
    }
  },
  "tips": ["Every non-aggregated column in SELECT must be in GROUP BY."],
  "related": ["having", "count"],
  "notes": "Optional: differences between databases."
}
```

- **`id`** is used in links (`/sql#group-by`) and must be unique within its file.
- **`related`** lists the ids of other entries in the same file. They appear as "See also" links.
- **`notes`** (optional) covers differences between databases or Excel versions.
- **`availability`** (Excel, optional) says which versions have the function, when not all do.
- **`secondTable`** (optional) adds a second input table, for joins and UNION.
- **`steps: true`** (optional) marks `code` as written instructions rather than a formula.
- Use `null` for a missing value: it shows as *NULL* in SQL tables and as an empty cell in Excel.
- In Excel examples, `columns` is row 1 of the sheet and `rows` start at row 2, in columns A, B, C…
- Keep example tables small: 5 rows at most.

Entries appear in the order they're listed, grouped by category. TypeScript checks every entry's
shape when you build, so a missing or misspelled field fails the build.

## How the content is checked

Accuracy matters more than quantity, so every example result is verified:

```bash
npm run check
```

- **SQL**: each example query runs in SQLite (built into Node) against its input tables, and its
  output must match the result table exactly, including row order when the query sorts.
- **Excel**: each formula's logic is recalculated in JavaScript and compared to the result table.
- **Compare page**: both the SQL query and the Excel formula are checked against the shared result.
- It also catches duplicate ids, broken "See also" links, and example tables over 5 rows.

When you add an Excel entry or a Compare task, add a matching check in `scripts/check-content.mjs`.
The script reports any entry without one.

SQL examples use standard SQL. Where databases differ (`LIMIT` vs `TOP`, date functions, and so on),
the entry's notes say so; those differences are documented rather than run.

## Configuration

Edit `src/config.ts` to change the site name, tagline, description, links, colors, and fonts.
The page title and link-preview tags in `index.html` are filled in from it automatically.

Before going live, replace the placeholders in `config.ts`:

- `dataLensUrl`: the address of the DataLens app.
- `githubUrl`: the GitHub profile linked in the footer.
- `theme`: DataLens's accent color and fonts, so the two sites match.

## Deploying to Vercel

The site is static, and `vercel.json` already sends every address to the app, so links like
`/sql#group-by` work when opened directly.

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/), choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically. Check these settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Node.js version** (in the project settings): 22 or later
4. Click **Deploy**. Every later push to the main branch redeploys the site.
5. Once it's live, point DataLens's "SumWhere" button at the new address.

## Note

Examples are simplified for learning. Check your database's or Excel version's documentation
before relying on them in production work.
