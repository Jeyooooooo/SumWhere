import compareJson from "../data/compare.json";
import type { CompareData, Section } from "../types";
import { getEntries } from "./entries";

// Typing this as CompareData makes TypeScript check compare.json against the expected shape.
export const compareData: CompareData = compareJson;

/** Zero-based column index of a range's first column: "G1:H4" → 6 (column G). */
export const firstColumnOf = (range: string) => range.charCodeAt(0) - 65;

/** The display name of an entry, e.g. "left-join" → "LEFT JOIN". */
export function entryName(section: Section, id: string): string {
  return getEntries(section).find((entry) => entry.id === id)?.name ?? id;
}

if (import.meta.env.DEV) {
  for (const comparison of compareData.comparisons) {
    for (const section of ["sql", "excel"] as const) {
      const id = comparison[section].entry;
      if (!getEntries(section).some((entry) => entry.id === id)) {
        console.warn(`[compare] "${comparison.id}" links to missing ${section} entry "${id}"`);
      }
    }
  }
}
