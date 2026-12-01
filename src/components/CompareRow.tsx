import { Link } from "react-router";
import type { CompareSide, Comparison, Section } from "../types";
import { entryName } from "../utils/compare";
import { sectionClass, sections } from "../utils/sections";
import CodeBlock from "./CodeBlock";
import ExampleTable from "./ExampleTable";

function Side({ section, side }: { section: Section; side: CompareSide }) {
  const info = sections[section];
  return (
    <div className={sectionClass(section)}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-section uppercase">
          <span className="size-2 rounded-full bg-section" aria-hidden />
          {info.label}
        </p>
        <Link
          to={`${info.path}#${side.entry}`}
          className="font-mono text-xs text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-section hover:decoration-current"
        >
          {entryName(section, side.entry)} →
        </Link>
      </div>
      <CodeBlock code={side.code} section={section} />
    </div>
  );
}

/** One task on the Compare page: the SQL way, the Excel way, and the result they share. */
export default function CompareRow({ comparison, number }: { comparison: Comparison; number: number }) {
  return (
    <article
      id={comparison.id}
      className="scroll-mt-6 rounded-md border-[1.5px] border-ink bg-paper-2 shadow-[4px_4px_0_var(--color-line)]"
    >
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line px-5 pt-4 pb-3">
        <span className="font-mono text-xs text-ink-soft">{String(number).padStart(2, "0")}</span>
        <h2 className="font-display text-2xl font-semibold">{comparison.task}</h2>
        <p className="basis-full text-ink-soft sm:basis-auto">{comparison.description}</p>
      </header>

      <div className="grid grid-cols-1 gap-5 px-5 py-4 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
        <Side section="sql" side={comparison.sql} />
        <Side section="excel" side={comparison.excel} />
        <div className="lg:col-span-2 xl:col-span-1">
          <p className="mb-2 font-mono text-[11px] tracking-wider text-ink-soft uppercase">Result</p>
          <ExampleTable table={comparison.result} highlight />
        </div>
      </div>

      {comparison.note && (
        <p className="border-t border-dashed border-line px-5 py-3 text-sm leading-relaxed text-ink-soft">
          <strong className="text-ink">Note:</strong> {comparison.note}
        </p>
      )}
    </article>
  );
}
