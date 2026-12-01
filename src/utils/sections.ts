import type { Section } from "../types";

interface SectionInfo {
  label: string;
  path: string;
  title: string;
  blurb: string;
  /** Meta description for search engines. */
  metaDescription: string;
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
    metaDescription:
      "SQL queries explained in plain language, from SELECT and WHERE to JOINs, GROUP BY, CASE WHEN, and window functions. Each has a worked example and notes on database differences.",
    codeLabel: "Query",
  },
  excel: {
    label: "Excel",
    path: "/excel",
    title: "Excel Formulas",
    blurb:
      "Formulas for lookups, totals, counting, logic, text, dates, and cleaning up data. Functions that need a recent Excel version are marked.",
    metaDescription:
      "Excel formulas explained simply, including XLOOKUP, VLOOKUP, SUMIFS, COUNTIFS, IF, TEXT, FILTER, and UNIQUE. Each has a worked example and notes on which Excel versions support it.",
    codeLabel: "Formula",
  },
};

export const sectionClass = (section: Section) => `section-${section}`;
