import { useLocation } from "react-router";
import type { Section } from "../types";
import { getEntries, groupByCategory } from "../utils/entries";
import { pageTitle } from "../utils/pageTitle";
import { sectionClass, sections } from "../utils/sections";
import { useActiveEntry } from "../utils/useActiveEntry";
import EntryCard from "./EntryCard";
import EntryIndex from "./EntryIndex";

// Shared layout for the SQL and Excel pages. Phase 2 adds search and category filter chips.
export default function SectionPage({ section }: { section: Section }) {
  const info = sections[section];
  const entries = getEntries(section);
  const groups = groupByCategory(entries);
  const ordered = groups.flatMap(([, group]) => group);
  const activeId = useActiveEntry(ordered.map((entry) => entry.id));
  const { hash } = useLocation();

  return (
    <div className={sectionClass(section)}>
      <title>{pageTitle(info.title)}</title>

      <header className="mb-8 grid gap-4 border-b-[1.5px] border-ink pb-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-2 font-mono text-xs tracking-wider text-section uppercase">
            {entries.length} entries · {groups.length} categories
          </p>
          <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{info.title}</h1>
          <p className="mt-3 max-w-2xl text-ink-soft">{info.blurb}</p>
        </div>
      </header>

      {/* Small screens: a scrollable strip of entry links instead of the sidebar. */}
      <nav aria-label="Entries on this page" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
        {ordered.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="shrink-0 rounded-full border border-line bg-paper-2 px-3 py-1 font-mono text-xs text-ink-soft"
          >
            {entry.name}
          </a>
        ))}
      </nav>

      <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)]">
        <EntryIndex groups={groups} activeId={activeId ?? ordered[0]?.id ?? null} />

        <div className="space-y-12">
          {groups.map(([category, group]) => (
            <section key={category}>
              <h2 className="mb-4 flex items-center gap-3 font-display text-2xl font-semibold">
                {category}
                <span className="h-px flex-1 bg-line" aria-hidden />
              </h2>
              <div className="space-y-8">
                {group.map((entry) => (
                  <EntryCard
                    key={entry.id}
                    entry={entry}
                    section={section}
                    number={ordered.indexOf(entry) + 1}
                    targeted={hash === `#${entry.id}`}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
