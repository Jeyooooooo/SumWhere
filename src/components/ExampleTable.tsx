import type { Cell, DataTable } from "../types";

interface Props {
  table: DataTable;
  /** Show Excel-style column letters (A, B, C…) and row numbers. */
  spreadsheet?: boolean;
  /** Tint the table in the section color (used for results). */
  highlight?: boolean;
  /** Spreadsheet only: zero-based index of the first column letter (6 = start at G). */
  firstColumn?: number;
}

const columnLetter = (index: number) => String.fromCharCode(65 + index);

/** Shows extra spaces as faint dots so cleaning examples (like TRIM) are visible. */
function showSpaces(text: string) {
  if (!/^ | $| {2}/.test(text)) return text;
  return text.split("").map((char, i) =>
    char === " " ? (
      <span key={i} className="text-ink-soft/50">
        ·
      </span>
    ) : (
      char
    ),
  );
}

function CellValue({ value, spreadsheet }: { value: Cell; spreadsheet: boolean }) {
  if (value === null) return spreadsheet ? null : <span className="text-ink-soft/70 italic">NULL</span>;
  return typeof value === "string" ? showSpaces(value) : String(value);
}

const cellClass = "border border-line px-2.5 py-1 whitespace-pre";
const markerClass = "border border-line bg-paper-3 px-1.5 py-0.5 text-center font-mono text-[11px] font-normal text-ink-soft";

export default function ExampleTable({ table, spreadsheet = false, highlight = false, firstColumn = 0 }: Props) {
  return (
    <div className="max-w-full min-w-0">
      {table.name && <p className="mb-1 font-mono text-xs text-ink-soft">{table.name}</p>}
      <div className="overflow-x-auto">
        <table
          className={`border-collapse bg-paper-2 text-sm ${highlight ? "outline-[1.5px] outline-section" : ""}`}
        >
          <thead>
            {spreadsheet && (
              <tr>
                <th className={markerClass} />
                {table.columns.map((_, i) => (
                  <th key={i} className={markerClass}>
                    {columnLetter(firstColumn + i)}
                  </th>
                ))}
              </tr>
            )}
            <tr>
              {spreadsheet && <th className={markerClass}>1</th>}
              {table.columns.map((column) => (
                <th
                  key={column}
                  className={`${cellClass} text-left font-semibold ${highlight ? "bg-section/10" : "bg-paper-3/60"}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r}>
                {spreadsheet && <th className={markerClass}>{r + 2}</th>}
                {row.map((value, c) => (
                  <td key={c} className={`${cellClass} ${typeof value === "number" ? "text-right tabular-nums" : ""}`}>
                    <CellValue value={value} spreadsheet={spreadsheet} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
