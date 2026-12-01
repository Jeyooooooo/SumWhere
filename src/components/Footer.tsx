import { config } from "../config";
import { excelEntries, sqlEntries } from "../utils/entries";

// Styled after a spreadsheet's status bar ("Ready … Count: 10").
export default function Footer() {
  return (
    <footer className="bg-ink font-mono text-xs text-paper-3">
      {/* Extra right padding keeps the links clear of the back-to-top button. */}
      <div className="mx-auto flex max-w-375 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 pr-20 pl-4 sm:pl-6 lg:pl-8">
        <p className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-excel" aria-hidden />
          Ready · Examples are simplified for learning. Check your database or Excel version for details.
        </p>
        <div className="flex items-center gap-5">
          <span>
            SQL: {sqlEntries.length} · Excel: {excelEntries.length}
          </span>
          <a href={"https://github.com/Jeyooooooo/SumWhere.git"} className="underline-offset-4 hover:text-paper-2 hover:underline">
            GitHub
          </a>
          <a href={config.dataLensUrl} className="underline-offset-4 hover:text-paper-2 hover:underline sm:hidden">
            DataLens
          </a>
        </div>
      </div>
    </footer>
  );
}
