import { Link } from "react-router";
import { config } from "../config";
import HomeSearch from "../components/HomeSearch";
import Logo from "../components/Logo";
import PageMeta from "../components/PageMeta";
import SumWhereDemo from "../components/SumWhereDemo";
import type { Section } from "../types";
import { getEntries, groupByCategory } from "../utils/entries";
import { sectionClass, sections } from "../utils/sections";

const sectionList: Section[] = ["sql", "excel"];

function SectionTile({ section }: { section: Section }) {
  const info = sections[section];
  const entries = getEntries(section);

  return (
    <Link
      to={info.path}
      className={`${sectionClass(section)} group relative block overflow-hidden rounded-md border-[1.5px] border-ink bg-paper-2 p-5 pt-6 shadow-[4px_4px_0_var(--color-ink)] transition-[translate,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)]`}
    >
      <span className="absolute inset-x-0 top-0 h-1.5 bg-section" aria-hidden />
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-display text-4xl font-semibold">{info.label}</span>
        <span className="font-mono text-xs text-ink-soft">{entries.length} entries</span>
      </div>
      <p className="mt-3 truncate font-mono text-xs text-ink-soft">
        {entries.map((entry) => entry.name).join(" · ")}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-section">
        Open {info.label}
        <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
          →
        </span>
      </span>
    </Link>
  );
}

function Contents({ section }: { section: Section }) {
  const info = sections[section];
  return (
    <div className={sectionClass(section)}>
      <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold tracking-wider text-section uppercase">
        <span className="size-2 rounded-full bg-section" aria-hidden />
        {info.label}
      </h3>
      <dl className="divide-y divide-line border-y border-line">
        {groupByCategory(getEntries(section)).map(([category, entries]) => (
          <div key={category} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 py-2.5">
            <dt className="text-sm text-ink-soft">{category}</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
              {entries.map((entry) => (
                <Link
                  key={entry.id}
                  to={`${info.path}#${entry.id}`}
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-section hover:decoration-current"
                >
                  {entry.name}
                </Link>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PageMeta description={config.description} />

      <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-4">
        <div>
          <p className="mb-4 font-mono text-xs tracking-wider text-ink-soft uppercase">
            <span className="text-accent">SUM</span> + WHERE · a pocket reference for data work
          </p>
          <h1 className="font-display text-5xl font-semibold tracking-tight min-[380px]:text-6xl sm:text-7xl xl:text-8xl">
            <Logo />
          </h1>
          <p className="mt-4 font-display text-2xl sm:text-3xl">{config.tagline}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{config.description}</p>

          <HomeSearch />

          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
            {sectionList.map((section) => (
              <SectionTile key={section} section={section} />
            ))}
          </div>

          <p className="mt-5 max-w-2xl text-sm text-ink-soft">
            Know one already?{" "}
            <Link
              to="/compare"
              className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-current"
            >
              Compare SQL and Excel side by side →
            </Link>
          </p>

          <a
            href={config.dataLensUrl}
            className="mt-6 inline-block font-mono text-sm text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-current"
          >
            ← Back to DataLens
          </a>
        </div>

        <SumWhereDemo />
      </section>

      <section className="mt-20">
        <h2 className="mb-6 flex items-center gap-3 font-display text-3xl font-semibold">
          What's inside
          <span className="h-px flex-1 bg-line" aria-hidden />
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {sectionList.map((section) => (
            <Contents key={section} section={section} />
          ))}
        </div>
      </section>
    </>
  );
}
