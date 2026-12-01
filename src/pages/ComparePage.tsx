import CompareRow from "../components/CompareRow";
import EntryIndex from "../components/EntryIndex";
import ExampleTable from "../components/ExampleTable";
import PageMeta from "../components/PageMeta";
import { compareData, firstColumnOf } from "../utils/compare";
import { useActiveEntry } from "../utils/useActiveEntry";

const { sampleTables, comparisons } = compareData;
const tasks = comparisons.map((comparison) => ({ id: comparison.id, name: comparison.task }));

export default function ComparePage() {
  const activeId = useActiveEntry(tasks.map((task) => task.id));

  return (
    <>
      <PageMeta
        title="Compare SQL and Excel"
        description="Common data tasks done both ways: filtering, sorting, lookups and joins, totals by category, counting, and missing values, in SQL and Excel side by side."
      />

      <header className="mb-8 border-b-[1.5px] border-ink pb-6">
        <p className="mb-2 font-mono text-xs tracking-wider text-accent uppercase">
          {comparisons.length} tasks · SQL ↔ Excel
        </p>
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          <span className="text-sql">SQL</span> and <span className="text-excel">Excel</span>, side by side
        </h1>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Common data tasks done both ways. Every example uses the same sample data, so you can see the query and the
          formula reach the same answer. Know one already? Use it to learn the other.
        </p>
      </header>

      {/* Small screens: a scrollable strip of task links instead of the sidebar. */}
      <nav aria-label="Tasks on this page" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
        {tasks.map((task) => (
          <a
            key={task.id}
            href={`#${task.id}`}
            className="shrink-0 rounded-full border border-line bg-paper-2 px-3 py-1 text-xs text-ink-soft"
          >
            {task.name}
          </a>
        ))}
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)]">
        <EntryIndex groups={[["Tasks", tasks]]} activeId={activeId ?? tasks[0].id} />

        <div className="space-y-8">
          <section className="rounded-md border-[1.5px] border-dashed border-ink/40 bg-paper-2/60 px-5 py-4">
            <h2 className="font-display text-2xl font-semibold">Sample data</h2>
            <p className="mt-1 mb-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
              In SQL these are two tables. In Excel they sit on one sheet:{" "}
              {sampleTables.map((table, i) => (
                <span key={table.name}>
                  {i > 0 && " and "}
                  <span className="font-mono text-ink">{table.name}</span> in{" "}
                  <span className="font-mono text-ink">{table.excelRange}</span>
                </span>
              ))}
              . Empty cells in Excel are NULL in SQL.
            </p>
            <div className="flex flex-wrap gap-6">
              {sampleTables.map((table) => (
                <div key={table.name} className="max-w-full min-w-0">
                  <p className="mb-1 font-mono text-xs text-ink-soft">
                    <span className="text-ink">{table.name}</span> · {table.excelRange}
                  </p>
                  <ExampleTable
                    table={{ columns: table.columns, rows: table.rows }}
                    spreadsheet
                    firstColumn={firstColumnOf(table.excelRange)}
                  />
                </div>
              ))}
            </div>
          </section>

          {comparisons.map((comparison, i) => (
            <CompareRow key={comparison.id} comparison={comparison} number={i + 1} />
          ))}
        </div>
      </div>
    </>
  );
}
