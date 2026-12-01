import { useMemo } from "react";
import { useLocation, useSearchParams } from "react-router";
import type { Section } from "../types";
import { getEntries, groupByCategory } from "../utils/entries";
import { searchEntries } from "../utils/search";
import { sectionClass, sections } from "../utils/sections";
import { useActiveEntry } from "../utils/useActiveEntry";
import CategoryFilter from "./CategoryFilter";
import EntryCard from "./EntryCard";
import EntryIndex from "./EntryIndex";
import PageMeta from "./PageMeta";
import SearchBar from "./SearchBar";

// Shared layout for the SQL and Excel pages.
// The search text and category live in the URL (?q=…&cat=…), so filtered views can be shared.
export default function SectionPage({ section }: { section: Section }) {
  const info = sections[section];
  const entries = getEntries(section);
  const allGroups = useMemo(() => groupByCategory(entries), [entries]);
  const categories = allGroups.map(([category, group]): [string, number] => [category, group.length]);
  // Entry numbers stay the same while filtering, so "07" always means the same entry.
  const numbers = useMemo(
    () => new Map(allGroups.flatMap(([, group]) => group).map((entry, i) => [entry.id, i + 1])),
    [allGroups],
  );

  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const catParam = params.get("cat");
  const category = categories.some(([name]) => name === catParam) ? catParam : null;

  const groups = useMemo(() => {
    const matches = searchEntries(entries, query).filter((entry) => !category || entry.category === category);
    return groupByCategory(matches);
  }, [entries, query, category]);
  const shown = groups.flatMap(([, group]) => group);
  const filtering = query.trim() !== "" || category !== null;

  const activeId = useActiveEntry(shown.map((entry) => entry.id));
  const { hash } = useLocation();

  function setParam(key: "q" | "cat", value: string | null) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  }

  return (
    <div className={sectionClass(section)}>
      <PageMeta title={info.title} description={info.metaDescription} />

      <header className="mb-6 grid grid-cols-1 gap-6 border-b-[1.5px] border-ink pb-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <p className="mb-2 font-mono text-xs tracking-wider text-section uppercase">
            {entries.length} entries · {categories.length} categories
          </p>
          <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{info.title}</h1>
          <p className="mt-3 max-w-2xl text-ink-soft">{info.blurb}</p>
        </div>
        <SearchBar
          value={query}
          onChange={(value) => setParam("q", value)}
          label={`Search ${info.label} entries`}
          placeholder={`Search ${entries.length} ${info.label} entries`}
        />
      </header>

      <div className="mb-8 space-y-3">
        <CategoryFilter categories={categories} active={category} onChange={(value) => setParam("cat", value)} />
        {filtering && (
          <p className="font-mono text-xs text-ink-soft" aria-live="polite">
            Showing {shown.length} of {entries.length}
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="ml-3 text-section underline underline-offset-4 hover:no-underline"
            >
              Clear filters
            </button>
          </p>
        )}
      </div>

      {/* Small screens: a scrollable strip of entry links instead of the sidebar. */}
      {shown.length > 0 && (
        <nav aria-label="Entries on this page" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
          {shown.map((entry) => (
            <a
              key={entry.id}
              href={`#${entry.id}`}
              className="shrink-0 rounded-full border border-line bg-paper-2 px-3 py-1 font-mono text-xs text-ink-soft"
            >
              {entry.name}
            </a>
          ))}
        </nav>
      )}

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)]">
        <EntryIndex groups={groups} activeId={activeId ?? shown[0]?.id ?? null} />

        {shown.length === 0 ? (
          <div className="rounded-md border-[1.5px] border-dashed border-line px-6 py-14 text-center">
            <p className="font-mono text-4xl font-bold text-accent">#N/A</p>
            <p className="mt-3 text-ink-soft">
              No {info.label} entries match
              {query.trim() && (
                <>
                  {" "}
                  “<span className="text-ink">{query.trim()}</span>”
                </>
              )}
              {category && <> in {category}</>}.
            </p>
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="mt-5 rounded border-[1.5px] border-ink px-4 py-1.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper-2"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map(([groupName, group]) => (
              <section key={groupName}>
                <h2 className="mb-4 flex items-center gap-3 font-display text-2xl font-semibold">
                  {groupName}
                  <span className="h-px flex-1 bg-line" aria-hidden />
                </h2>
                <div className="space-y-8">
                  {group.map((entry) => (
                    <EntryCard
                      key={entry.id}
                      entry={entry}
                      section={section}
                      number={numbers.get(entry.id) ?? 0}
                      targeted={hash === `#${entry.id}`}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
