// Checks that every example result in src/data is correct.
//
//   npm run check
//
// - SQL entries: each query runs in SQLite against its input tables, and the output must
//   match the result table (including row order when the query ends with ORDER BY).
// - Excel entries: each formula's logic is recalculated in JavaScript below.
// - Compare page: both the SQL and the Excel side are checked against the shared result.
// - Also: no duplicate ids, no broken "related" links, at most 5 rows per example table.
//
// Needs Node 22.13 or later (for the built-in node:sqlite module). No extra packages.

import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

const read = (file) => JSON.parse(readFileSync(new URL(`../src/data/${file}`, import.meta.url), "utf8"));
const sqlEntries = read("sql.json");
const excelEntries = read("excel.json");
const compare = read("compare.json");
let problems = 0;
const fail = (message) => {
  problems++;
  console.log("  ✗ " + message);
};

// ---------- Helpers ----------

function loadTables(db, tables) {
  for (const t of tables) {
    db.exec(`CREATE TABLE ${t.name} (${t.columns.join(", ")})`);
    const insert = db.prepare(`INSERT INTO ${t.name} VALUES (${t.columns.map(() => "?").join(", ")})`);
    t.rows.forEach((row) => insert.run(...row));
  }
}

function runSql(db, code) {
  const stmt = db.prepare(code);
  const rows = stmt.all().map((row) => Object.values(row));
  return { columns: stmt.columns().map((c) => c.name), rows };
}

function sameResult(got, expected, code) {
  // Row order only matters when the outer query ends with ORDER BY (not one inside OVER (...)).
  const ordered = code.lastIndexOf("ORDER BY") > code.lastIndexOf(")");
  const norm = (rows) => {
    const s = rows.map((r) => JSON.stringify(r));
    return ordered ? s : s.sort();
  };
  return (
    JSON.stringify(got.columns) === JSON.stringify(expected.columns) &&
    JSON.stringify(norm(got.rows)) === JSON.stringify(norm(expected.rows))
  );
}

function checkIdsAndLinks(label, entries) {
  const ids = new Set(entries.map((e) => e.id));
  if (ids.size !== entries.length) fail(`${label}: duplicate ids`);
  for (const e of entries) {
    for (const id of e.related) if (!ids.has(id)) fail(`${label} "${e.id}": related entry "${id}" doesn't exist`);
    for (const t of [e.example.inputTable, e.example.secondTable].filter(Boolean)) {
      if (t.rows.length > 5) fail(`${label} "${e.id}": an example table has more than 5 rows`);
    }
  }
}

// ---------- SQL ----------

// SQLite has no EXTRACT, so that entry runs an equivalent query instead.
const sqliteEquivalent = {
  extract:
    "SELECT order_id, CAST(strftime('%Y', order_date) AS INTEGER) AS yr, CAST(strftime('%m', order_date) AS INTEGER) AS mo FROM orders;",
};

console.log(`SQL (${sqlEntries.length} entries)`);
checkIdsAndLinks("SQL", sqlEntries);
for (const e of sqlEntries) {
  const db = new DatabaseSync(":memory:");
  loadTables(db, [e.example.inputTable, e.example.secondTable].filter(Boolean));
  const code = sqliteEquivalent[e.id] ?? e.example.code;
  try {
    const got = runSql(db, code);
    if (!sameResult(got, e.example.resultTable, code)) fail(`"${e.id}": got ${JSON.stringify(got)}`);
  } catch (error) {
    fail(`"${e.id}": ${error.message}`);
  }
}

// ---------- Excel ----------

const col = (rows, i) => rows.map((r) => r[i]);
const nums = (a) => a.filter((v) => typeof v === "number");
const sum = (a) => nums(a).reduce((s, v) => s + v, 0);
const d = (s) => new Date(s + "T00:00:00Z");
const iso = (dt) => dt.toISOString().slice(0, 10);
const days = (a, b) => Math.round((d(b) - d(a)) / 864e5);
const eomonth = (s, m) => {
  const x = d(s);
  return iso(new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + m + 1, 0)));
};
const fullYears = (a, b) => {
  const x = d(a);
  const y = d(b);
  let n = y.getUTCFullYear() - x.getUTCFullYear();
  if (y.getUTCMonth() < x.getUTCMonth() || (y.getUTCMonth() === x.getUTCMonth() && y.getUTCDate() < x.getUTCDate())) n--;
  return n;
};
// Excel rounds halves away from zero (ROUND(2.5, 0) = 3).
const excelRound = (v, n) => {
  const f = 10 ** n;
  return (Math.sign(v) * Math.round(Math.abs(v) * f + 1e-9)) / f;
};
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const proper = (s) => s.toLowerCase().replace(/(^|[^a-z])([a-z])/g, (_, p, c) => p + c.toUpperCase());
const pad = (n) => String(n).padStart(2, "0");
// EDATE: same day N months later, or the last day of that month if the day doesn't exist.
const edate = (s, m) => {
  const x = d(s);
  const lastDay = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + m + 1, 0)).getUTCDate();
  return iso(new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + m, Math.min(x.getUTCDate(), lastDay))));
};
// NETWORKDAYS: Monday–Friday between two dates, counting both ends.
const networkdays = (a, b) => {
  let count = 0;
  for (let t = d(a); t <= d(b); t = new Date(t.getTime() + 864e5)) if (t.getUTCDay() % 6 !== 0) count++;
  return count;
};
const median = (values) => {
  const v = [...values].sort((x, y) => x - y);
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
};
// Rank like RANK.EQ / SQL RANK: 1 + how many values are larger. Ties share a rank.
const rankDesc = (value, values) => 1 + values.filter((v) => v > value).length;

// Sanity check against Microsoft's own NETWORKDAYS example (1 Oct 2012 to 1 Mar 2013 = 110).
if (networkdays("2012-10-01", "2013-03-01") !== 110) fail("networkdays helper doesn't match Microsoft's example");

// One function per entry id: recompute the result rows from the input rows (R).
// Adding a new Excel entry? Add its check here too.
const checks = {
  xlookup: (R) => [[R.find((r) => r[0] === "Mug")[1]]],
  vlookup: (R) => [[R.find((r) => r[0] === "P03")[2]]],
  "index-match": (R) => [[R[R.findIndex((r) => r[1] === "Lamp")][0]]],
  sum: (R) => [[sum(col(R, 1))]],
  sumif: (R) => [[sum(R.filter((r) => r[0] === "North").map((r) => r[1]))]],
  sumifs: (R) => [[sum(R.filter((r) => r[0] === "North" && r[1] === "Pen").map((r) => r[2]))]],
  average: (R) => {
    const n = nums(col(R, 1));
    return [[sum(n) / n.length]];
  },
  averageifs: (R) => {
    const n = R.filter((r) => r[0] === "North" && r[1] > 50).map((r) => r[1]);
    return [[sum(n) / n.length]];
  },
  "min-max": (R) => [
    ["=MIN(B2:B5)", Math.min(...col(R, 1))],
    ["=MAX(B2:B5)", Math.max(...col(R, 1))],
  ],
  round: (R) => [
    ["=ROUND(A2, 2)", excelRound(R[0][0], 2)],
    ["=ROUND(A3, 0)", excelRound(R[1][0], 0)],
    ["=ROUND(A4, -2)", excelRound(R[2][0], -2)],
  ],
  count: (R) => [[nums(col(R, 1)).length]],
  counta: (R) => [[col(R, 1).filter((v) => v !== null).length]],
  countif: (R) => [[col(R, 1).filter((v) => v >= 75).length]],
  countifs: (R) => [[R.filter((r) => r[0] === "North" && r[1] === "Paid").length]],
  countblank: (R) => [[col(R, 1).filter((v) => v === null).length]],
  if: (R) => R.map((r) => [...r, r[1] >= 75 ? "Pass" : "Fail"]),
  ifs: (R) => R.map((r) => [...r, r[1] >= 90 ? "A" : r[1] >= 80 ? "B" : r[1] >= 70 ? "C" : "F"]),
  "and-or": (R) => R.map((r) => [...r, r[1] > 100 && r[2] >= 4 ? "Bonus" : "No"]),
  iferror: (R) => R.map((r) => [r[0], r[2] === 0 ? "n/a" : r[1] / r[2]]),
  trim: (R) => R.map((r) => [r[0].trim().replace(/ +/g, " ")]),
  "left-right-mid": (R) => [
    ["=LEFT(A2, 3)", R[0][0].slice(0, 3)],
    ["=MID(A2, 5, 4)", R[0][0].substr(4, 4)],
    ["=RIGHT(A2, 1)", R[0][0].slice(-1)],
  ],
  len: (R) => R.map((r) => [...r, String(r[1]).length]),
  "upper-lower-proper": (R) => [
    ["=UPPER(A2)", R[0][0].toUpperCase()],
    ["=LOWER(A2)", R[0][0].toLowerCase()],
    ["=PROPER(A2)", proper(R[0][0])],
  ],
  concat: (R) => R.map((r) => [...r, r[0] + " " + r[1]]),
  textjoin: (R) => [[col(R, 0).filter((v) => v !== null && v !== "").join(", ")]],
  substitute: (R) => R.map((r) => [r[0], r[0].replaceAll("-", "")]),
  today: (R) => R.map((r) => [r[0], days("2026-12-01", r[1])]), // the example assumes today is 1 Dec 2026
  datedif: (R) => R.map((r) => [r[0], fullYears(r[1], "2026-12-01")]),
  text: (R) => {
    const x = d(R[0][0]);
    return [
      ['=TEXT(A2, "mmmm yyyy")', `${months[x.getUTCMonth()]} ${x.getUTCFullYear()}`],
      ['=TEXT(A2, "ddd")', weekdays[x.getUTCDay()]],
      ['=TEXT(A2, "dd/mm/yyyy")', `${pad(x.getUTCDate())}/${pad(x.getUTCMonth() + 1)}/${x.getUTCFullYear()}`],
    ];
  },
  eomonth: (R) => R.map((r) => [r[0], eomonth(r[0], 1)]),
  "year-month-day": (R) => {
    const x = d(R[0][0]);
    return [
      ["=YEAR(A2)", x.getUTCFullYear()],
      ["=MONTH(A2)", x.getUTCMonth() + 1],
      ["=DAY(A2)", x.getUTCDate()],
    ];
  },
  unique: (R) => [...new Set(col(R, 0))].map((v) => [v]),
  filter: (R) => R.filter((r) => r[1] === "Electronics"),
  sort: (R) => [...R].sort((a, b) => b[1] - a[1]),
  "remove-duplicates": (R) => R.filter((r, i) => R.findIndex((x) => JSON.stringify(x) === JSON.stringify(r)) === i),
  sumproduct: (R) => [[R.reduce((total, r) => total + r[1] * r[2], 0)]],
  median: (R) => [[median(nums(col(R, 1)))]],
  "rank-eq": (R) => R.map((r) => [...r, rankDesc(r[1], col(R, 1))]),
  pivottable: (R) => {
    const totals = new Map();
    for (const [region, , sales] of R) totals.set(region, (totals.get(region) ?? 0) + sales);
    const rows = [...totals].sort(([a], [b]) => a.localeCompare(b)); // row labels sort A→Z by default
    return [...rows, ["Grand Total", sum(col(R, 2))]];
  },
  "find-search": (R) => {
    const at = R[0][0].indexOf("@") + 1;
    return [
      ['=FIND("@", A2)', at],
      ['=LEFT(A2, FIND("@", A2) - 1)', R[0][0].slice(0, at - 1)],
    ];
  },
  textsplit: (R) => [R[0][0].split("-")],
  value: (R) => R.map((r) => [r[0], Number(r[0])]),
  networkdays: (R) => R.map((r) => [...r, networkdays(r[0], r[1])]),
  edate: (R) => R.map((r) => [r[0], edate(r[0], 1)]),
  // Text to Columns splits at "-"; with the General format, "0031" becomes the number 31.
  "text-to-columns": (R) => R.map((r) => r[0].split("-")).map(([code, number]) => [code, Number(number)]),
};

console.log(`Excel (${excelEntries.length} entries)`);
checkIdsAndLinks("Excel", excelEntries);
for (const e of excelEntries) {
  const check = checks[e.id];
  if (!check) {
    fail(`"${e.id}": no check written for this entry yet`);
    continue;
  }
  const got = JSON.stringify(check(e.example.inputTable.rows));
  if (got !== JSON.stringify(e.example.resultTable.rows)) fail(`"${e.id}": got ${got}`);
}

// ---------- Compare page ----------

console.log(`Compare (${compare.comparisons.length} tasks)`);
const db = new DatabaseSync(":memory:");
loadTables(db, compare.sampleTables);
const O = compare.sampleTables.find((t) => t.name === "orders").rows; // Excel columns A:E
const G = compare.sampleTables.find((t) => t.name === "regions").rows; // Excel columns G:H

// Each returns [what the Excel formula produces, the matching part of the result table].
const excelSide = {
  filter: (c) => [O.filter((r) => r[3] > 100).map((r) => r.slice(0, 4)), c.result.rows],
  sort: (c) => [[...O].sort((a, b) => b[3] - a[3]).map((r) => r.slice(0, 4)), c.result.rows],
  "lookup-join": (c) => [O.map((r) => G.find((g) => g[0] === r[2])[1]), c.result.rows.map((r) => r[2])],
  "total-by-category": (c) => [
    sum(O.filter((r) => r[2] === "North").map((r) => r[3])),
    c.result.rows.find((r) => r[0] === "North")[1],
  ],
  "count-matching": (c) => [O.filter((r) => r[2] === "North").length, c.result.rows[0][0]],
  average: (c) => [sum(col(O, 3)) / O.length, c.result.rows[0][0]],
  "count-unique": (c) => [new Set(col(O, 1)).size, c.result.rows[0][0]],
  "unique-list": (c) => [[...new Set(col(O, 2))], c.result.rows.map((r) => r[0])],
  "if-then": (c) => [O.map((r) => (r[3] >= 150 ? "Large" : "Small")), c.result.rows.map((r) => r[2])],
  "count-missing": (c) => [O.filter((r) => r[4] === null).length, c.result.rows[0][0]],
  "fill-missing": (c) => [O.map((r) => r[4] ?? "none"), c.result.rows.map((r) => r[1])],
  "combine-text": (c) => [O.map((r) => `${r[1]} (${r[2]})`), c.result.rows.map((r) => r[0])],
  rank: (c) => [O.map((r) => rankDesc(r[3], col(O, 3))), c.result.rows.map((r) => r[2])],
  "join-text": (c) => [col(G, 0).join(", "), c.result.rows[0][0]],
};

const sqlIds = new Set(sqlEntries.map((e) => e.id));
const excelIds = new Set(excelEntries.map((e) => e.id));
for (const c of compare.comparisons) {
  if (!sqlIds.has(c.sql.entry)) fail(`"${c.id}": SQL entry "${c.sql.entry}" doesn't exist`);
  if (!excelIds.has(c.excel.entry)) fail(`"${c.id}": Excel entry "${c.excel.entry}" doesn't exist`);
  try {
    const got = runSql(db, c.sql.code);
    if (!sameResult(got, c.result, c.sql.code)) fail(`"${c.id}" SQL: got ${JSON.stringify(got)}`);
  } catch (error) {
    fail(`"${c.id}" SQL: ${error.message}`);
  }
  const side = excelSide[c.id];
  if (!side) {
    fail(`"${c.id}": no Excel check written for this task yet`);
    continue;
  }
  const [got, expected] = side(c);
  if (JSON.stringify(got) !== JSON.stringify(expected)) fail(`"${c.id}" Excel: got ${JSON.stringify(got)}`);
}

console.log(problems === 0 ? "\nAll examples check out." : `\n${problems} problem(s) found.`);
process.exit(problems === 0 ? 0 : 1);
