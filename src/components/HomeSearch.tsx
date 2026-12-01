import { useMemo, useState } from "react";
import { Link } from "react-router";
import type { Entry, Section } from "../types";
import { getEntries } from "../utils/entries";
import { rankByRelevance, searchEntries } from "../utils/search";
import { sectionClass, sections } from "../utils/sections";
import SearchBar from "./SearchBar";

const sectionList: Section[] = ["sql", "excel"];
const suggestions = ["lookup", "missing", "dates", "count"];
const PREVIEW = 5;

function ResultColumn({ section, matches, query }: { section: Section; matches: Entry[]; query: string }) {
  const info = sections[section];

  return (
    <div className={sectionClass(section)}>
      <p className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-section uppercase">
        <span className="size-2 rounded-full bg-section" aria-hidden />
        {info.label} · {matches.length} {matches.length === 1 ? "match" : "matches"}
      </p>
      {matches.length === 0 ? (
        <p className="text-sm text-ink-soft">No {info.label} entries match.</p>
      ) : (
        <ul className="space-y-1">
          {matches.slice(0, PREVIEW).map((entry) => (
            <li key={entry.id}>
              <Link
                to={`${info.path}#${entry.id}`}
                className="group block rounded px-2 py-1.5 -mx-2 transition-colors hover:bg-paper-3/60"
              >
                <span className="font-mono text-sm font-semibold group-hover:text-section">{entry.name}</span>
                <span className="block truncate text-xs text-ink-soft">{entry.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {matches.length > PREVIEW && (
        <Link
          to={`${info.path}?q=${encodeURIComponent(query)}`}
          className="mt-2 inline-block text-sm font-semibold text-section hover:underline"
        >
          All {matches.length} {info.label} results →
        </Link>
      )}
    </div>
  );
}

/** The Home page search: one box that searches SQL and Excel together. */
export default function HomeSearch() {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();

  const results = useMemo(
    () => sectionList.map((section) => rankByRelevance(searchEntries(getEntries(section), trimmed), trimmed)),
    [trimmed],
  );

  return (
    <div className="mt-8 max-w-2xl">
      <SearchBar
        value={query}
        onChange={setQuery}
        label="Search SQL and Excel"
        placeholder="Search SQL and Excel, e.g. lookup, dates, NULL"
      />

      {trimmed ? (
        <div className="mt-4 grid grid-cols-1 gap-5 rounded-md border-[1.5px] border-ink bg-paper-2 p-4 sm:grid-cols-2">
          {sectionList.map((section, i) => (
            <ResultColumn key={section} section={section} matches={results[i]} query={trimmed} />
          ))}
        </div>
      ) : (
        <p className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-soft">
          Try:
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setQuery(suggestion)}
              className="rounded-full border border-line px-2.5 py-0.5 transition-colors hover:border-ink hover:text-ink"
            >
              {suggestion}
            </button>
          ))}
        </p>
      )}
    </div>
  );
}
