// Shape of the entries stored in src/data/sql.json and src/data/excel.json.

export type Section = "sql" | "excel";

export type Cell = string | number | boolean | null;

export interface DataTable {
  /** Optional table name shown above SQL tables, e.g. "orders". */
  name?: string;
  columns: string[];
  rows: Cell[][];
}

export interface Example {
  description: string;
  /**
   * The starting data.
   * For Excel, `columns` is the header row (row 1) and `rows` start at row 2,
   * in columns A, B, C… so formulas can refer to cells like A2:A5.
   */
  inputTable: DataTable;
  /** A second input table, for examples that combine two tables (joins, UNION). */
  secondTable?: DataTable;
  /** True when `code` is a list of instructions (e.g. a menu feature), not a formula or query. */
  steps?: boolean;
  code: string;
  resultTable: DataTable;
}

/** One side of a comparison: the code, and the id of the entry that explains it. */
export interface CompareSide {
  code: string;
  entry: string;
}

/** A task done both ways, on the Compare page (src/data/compare.json). */
export interface Comparison {
  id: string;
  task: string;
  description: string;
  sql: CompareSide;
  excel: CompareSide;
  result: DataTable;
  note?: string;
}

export interface CompareData {
  /** Shared sample data. `excelRange` says where each table sits in the sheet, e.g. "A1:E6". */
  sampleTables: (DataTable & { name: string; excelRange: string })[];
  comparisons: Comparison[];
}

export interface Entry {
  id: string;
  name: string;
  category: string;
  summary: string;
  syntax: string;
  example: Example;
  tips: string[];
  /** Ids of other entries in the same section. */
  related: string[];
  /** Dialect or version notes. */
  notes?: string;
  /** Excel only: which versions have this function, when not all of them do. */
  availability?: string;
}
