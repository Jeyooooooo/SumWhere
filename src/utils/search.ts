import type { Entry } from "../types";

/** Lowercase words of the query. A simple plural also matches its singular ("dates" → "date"). */
function queryWords(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word));
}

/** The text an entry can be found by: name, summary, category, and tips. */
function fields(entry: Entry) {
  return {
    name: entry.name.toLowerCase(),
    summary: entry.summary.toLowerCase(),
    other: [entry.category, ...entry.tips].join(" ").toLowerCase(),
  };
}

/**
 * Case-insensitive search. Every word in the query must appear somewhere in the entry,
 * so "missing values" finds the Missing values category, and "lookup" finds XLOOKUP,
 * VLOOKUP, and the JOIN entries (whose tips mention lookups). Keeps the original order.
 */
export function searchEntries(entries: Entry[], query: string): Entry[] {
  const words = queryWords(query);
  if (words.length === 0) return entries;
  return entries.filter((entry) => {
    const { name, summary, other } = fields(entry);
    const text = `${name} ${summary} ${other}`;
    return words.every((word) => text.includes(word));
  });
}

/** Sorts search results so matches in the name come first, then the summary, then tips and category. */
export function rankByRelevance(entries: Entry[], query: string): Entry[] {
  const words = queryWords(query);
  const score = (entry: Entry) => {
    const { name, summary } = fields(entry);
    return words.reduce((total, word) => total + (name.includes(word) ? 4 : summary.includes(word) ? 2 : 1), 0);
  };
  return [...entries].sort((a, b) => score(b) - score(a));
}
