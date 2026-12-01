import type { Section } from "../types";

interface SectionInfo {
  label: string;
  path: string;
  title: string;
  blurb: string;
  /** What the middle step of an example is called. */
  codeLabel: string;
}

export const sections: Record<Section, SectionInfo> = {
  sql: {
    label: "SQL",
    path: "/sql",
    title: "SQL Queries",
    blurb:
      "Standard SQL that works in most databases. Where databases disagree on syntax, the entry says so.",
    codeLabel: "Query",
  },
  excel: {
    label: "Excel",
    path: "/excel",
    title: "Excel Formulas",
    blurb:
      "Formulas for lookups, totals, counting, logic, text, dates, and cleaning up data. Functions that need a recent Excel version are marked.",
    codeLabel: "Formula",
  },
};

export const sectionClass = (section: Section) => `section-${section}`;
