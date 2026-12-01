import { Link, NavLink } from "react-router";
import { config } from "../config";
import type { Section } from "../types";
import { sectionClass, sections } from "../utils/sections";
import Logo from "./Logo";

// Nav links look like spreadsheet sheet tabs sitting on the header's bottom line.
const tabClass = ({ isActive }: { isActive: boolean }) =>
  `-mb-[1.5px] flex items-center gap-2 rounded-t-md border-[1.5px] px-4 py-2 font-mono text-sm transition-colors ${
    isActive
      ? "border-ink border-b-paper bg-paper text-ink"
      : "border-transparent text-ink-soft hover:text-ink"
  }`;

function SheetTab({ section }: { section: Section }) {
  return (
    <NavLink to={sections[section].path} className={tabClass}>
      <span className={`${sectionClass(section)} size-2 rounded-full bg-section`} aria-hidden />
      {sections[section].label}
    </NavLink>
  );
}

export default function Header() {
  return (
    <header className="border-b-[1.5px] border-ink">
      <div className="mx-auto flex max-w-375 flex-wrap items-end justify-between gap-x-6 px-4 pt-4 sm:px-6 lg:px-8">
        <Link to="/" className="mb-3 flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded bg-accent font-display text-lg font-bold text-paper-2"
          >
            Σ
          </span>
          <Logo className="font-display text-2xl font-semibold tracking-tight" />
        </Link>

        <div className="flex items-end gap-4">
          <nav className="flex items-end gap-1" aria-label="Sections">
            <SheetTab section="sql" />
            <SheetTab section="excel" />
          </nav>
          <a
            href={config.dataLensUrl}
            className="mb-2.5 hidden rounded border-[1.5px] border-ink px-3 py-1 text-sm font-medium transition-colors hover:bg-ink hover:text-paper-2 sm:block"
          >
            ← DataLens
          </a>
        </div>
      </div>
    </header>
  );
}
