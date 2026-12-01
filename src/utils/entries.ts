import sqlData from "../data/sql.json";
import excelData from "../data/excel.json";
import type { Entry, Section } from "../types";

// Typing these as Entry[] makes TypeScript check every JSON entry against the Entry shape.
export const sqlEntries: Entry[] = sqlData;
export const excelEntries: Entry[] = excelData;

export function getEntries(section: Section): Entry[] {
  return section === "sql" ? sqlEntries : excelEntries;
}

/** Warns in the browser console (dev only) about duplicate ids and broken related links. */
function checkEntries(section: Section, entries: Entry[]) {
  const ids = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id)) console.warn(`[${section}] duplicate id "${entry.id}"`);
    ids.add(entry.id);
  }
  for (const entry of entries) {
    for (const id of entry.related) {
      if (!ids.has(id)) console.warn(`[${section}] "${entry.id}" links to missing entry "${id}"`);
    }
  }
}

if (import.meta.env.DEV) {
  checkEntries("sql", sqlEntries);
  checkEntries("excel", excelEntries);
}

/** Entries grouped by category, keeping the order categories first appear in. */
export function groupByCategory(entries: Entry[]): [string, Entry[]][] {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    groups.set(entry.category, [...(groups.get(entry.category) ?? []), entry]);
  }
  return [...groups];
}
