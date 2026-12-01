interface Props {
  /** Headings with the items under them. Entries work directly; so does anything with an id and name. */
  groups: [string, { id: string; name: string }[]][];
  activeId: string | null;
}

/** Sticky list of every entry (or task) on the page, grouped under headings. Wide screens only. */
export default function EntryIndex({ groups, activeId }: Props) {
  return (
    <nav
      aria-label="Entries on this page"
      className="scrollbar-slim sticky top-6 hidden max-h-[calc(100vh-3rem)] overflow-y-auto pr-3 lg:block"
    >
      {groups.map(([category, entries]) => (
        <div key={category} className="mb-5">
          <p className="mb-1.5 font-mono text-[11px] tracking-wider text-ink-soft uppercase">{category}</p>
          <ul className="border-l-[1.5px] border-line">
            {entries.map((entry) => {
              const active = entry.id === activeId;
              return (
                <li key={entry.id}>
                  <a
                    href={`#${entry.id}`}
                    aria-current={active ? "location" : undefined}
                    className={`-ml-[1.5px] block border-l-[1.5px] py-1 pl-3 font-mono text-sm transition-colors ${
                      active
                        ? "border-section font-semibold text-section"
                        : "border-transparent text-ink-soft hover:text-ink"
                    }`}
                  >
                    {entry.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
