interface Props {
  /** Each category with how many entries it has. */
  categories: [string, number][];
  /** The selected category, or null for all. */
  active: string | null;
  onChange: (category: string | null) => void;
}

const chipClass = (selected: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors ${
    selected ? "border-section bg-section text-paper-2" : "border-line bg-paper-2 text-ink-soft hover:border-ink hover:text-ink"
  }`;

export default function CategoryFilter({ categories, active, onChange }: Props) {
  const total = categories.reduce((sum, [, count]) => sum + count, 0);

  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      <button type="button" aria-pressed={active === null} onClick={() => onChange(null)} className={chipClass(active === null)}>
        All <span className="font-mono text-xs opacity-70">{total}</span>
      </button>
      {categories.map(([category, count]) => (
        <button
          key={category}
          type="button"
          aria-pressed={active === category}
          onClick={() => onChange(active === category ? null : category)}
          className={chipClass(active === category)}
        >
          {category} <span className="font-mono text-xs opacity-70">{count}</span>
        </button>
      ))}
    </div>
  );
}
