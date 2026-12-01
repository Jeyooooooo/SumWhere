import { Link } from "react-router";
import type { Entry, Section } from "../types";
import { getEntries } from "../utils/entries";
import { sections } from "../utils/sections";
import CodeBlock from "./CodeBlock";
import ExampleTable from "./ExampleTable";

interface Props {
  entry: Entry;
  section: Section;
  /** Position in the section, shown as "01", "02"… */
  number: number;
  /** True when the URL points at this entry (e.g. /sql#group-by): briefly outlines the card. */
  targeted: boolean;
}

function StepLabel({ step, children }: { step: number; children: string }) {
  return (
    <p className="mb-2 font-mono text-[11px] tracking-wider text-ink-soft uppercase">
      <span className="text-section">{step}</span> · {children}
    </p>
  );
}

/** "→" between steps on wide screens, "↓" when the steps stack. */
function FlowArrow() {
  return (
    <div aria-hidden className="flex justify-center self-center font-mono text-lg text-ink-soft/60">
      <span className="rotate-90 xl:rotate-0">→</span>
    </div>
  );
}

export default function EntryCard({ entry, section, number, targeted }: Props) {
  const { example } = entry;
  const spreadsheet = section === "excel";
  const related = entry.related.flatMap((id) => getEntries(section).find((other) => other.id === id) ?? []);

  return (
    <article
      id={entry.id}
      className={`scroll-mt-6 rounded-md border-[1.5px] border-ink bg-paper-2 shadow-[4px_4px_0_var(--color-line)] outline-3 outline-offset-4 outline-transparent ${
        targeted ? "animate-flash" : ""
      }`}
    >
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line px-5 pt-4 pb-3">
        <span className="font-mono text-xs text-ink-soft">{String(number).padStart(2, "0")}</span>
        <h3 className="font-mono text-xl font-bold">
          <a href={`#${entry.id}`} className="group">
            {entry.name}
            <span className="ml-2 text-section opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
              #
            </span>
          </a>
        </h3>
        {entry.availability && (
          <span className="ml-auto rounded-sm border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
            Newer Excel only
          </span>
        )}
      </header>

      <div className="space-y-5 px-5 py-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="max-w-prose text-[15px] leading-relaxed">{entry.summary}</p>
            {entry.availability && (
              <p className="mt-2 text-sm text-ink-soft">
                <strong className="text-ink">Availability:</strong> {entry.availability}
              </p>
            )}
          </div>
          <CodeBlock code={entry.syntax} section={section} label="Syntax" />
        </div>

        <section>
          <h4 className="mb-3 font-display text-lg italic">
            Example: <span className="not-italic">{example.description}</span>
          </h4>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-[auto_auto_minmax(0,1fr)_auto_auto] xl:items-start">
            <div>
              <StepLabel step={1}>Input</StepLabel>
              <div className="flex flex-wrap gap-4">
                <ExampleTable table={example.inputTable} spreadsheet={spreadsheet} />
                {example.secondTable && <ExampleTable table={example.secondTable} spreadsheet={spreadsheet} />}
              </div>
            </div>
            <FlowArrow />
            <div>
              <StepLabel step={2}>{example.steps ? "Steps" : sections[section].codeLabel}</StepLabel>
              <CodeBlock code={example.code} section={section} plain={example.steps} />
            </div>
            <FlowArrow />
            <div>
              <StepLabel step={3}>Result</StepLabel>
              <ExampleTable table={example.resultTable} highlight />
            </div>
          </div>
        </section>

        {(entry.tips.length > 0 || entry.notes) && (
          <div className="grid grid-cols-1 gap-4 border-t border-dashed border-line pt-4 md:grid-cols-2">
            {entry.tips.length > 0 && (
              <div>
                <h4 className="mb-1.5 font-mono text-[11px] tracking-wider text-ink-soft uppercase">Tips</h4>
                <ul className="space-y-1.5 text-sm leading-relaxed">
                  {entry.tips.map((tip) => (
                    <li key={tip} className="flex gap-2">
                      <span className="text-section" aria-hidden>
                        ▸
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {entry.notes && (
              <div>
                <h4 className="mb-1.5 font-mono text-[11px] tracking-wider text-ink-soft uppercase">
                  {section === "sql" ? "Dialect note" : "Note"}
                </h4>
                <p className="rounded-sm bg-paper-3/60 p-3 text-sm leading-relaxed">{entry.notes}</p>
              </div>
            )}
          </div>
        )}

        {related.length > 0 && (
          <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-ink-soft">
            See also:
            {/* Links drop any search or filter, so the related entry is always on the page. */}
            {related.map((other) => (
              <Link
                key={other.id}
                to={`${sections[section].path}#${other.id}`}
                className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-section hover:decoration-current"
              >
                {other.name}
              </Link>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}
