import { useEffect, useState } from "react";
import { config } from "../config";
import CodeBlock from "./CodeBlock";

// A tiny live sheet that explains the name: WHERE picks the rows, SUM adds them up.
// The total is calculated, not typed, so it is always correct.

const rows: [string, number][] = [
  ["North", 120],
  ["South", 80],
  ["North", 45],
  ["East", 60],
  ["South", 95],
];
const regions = ["North", "South", "East"];

const cell = "border border-line px-3 py-1.5";
const marker = "border border-line bg-paper-3 px-2 py-1.5 text-center font-mono text-[11px] text-ink-soft";

export default function SumWhereDemo() {
  const [index, setIndex] = useState(0);
  const [pinned, setPinned] = useState(false);
  const region = regions[index];
  const total = rows.reduce((sum, [r, sales]) => (r === region ? sum + sales : sum), 0);

  // Cycle through regions until the visitor picks one. Skipped for reduced motion
  // and paused while the tab is hidden.
  useEffect(() => {
    if (pinned || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % regions.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [pinned]);

  return (
    <figure>
      <div className="overflow-hidden rounded-md border-[1.5px] border-ink bg-paper-2 shadow-[6px_6px_0_var(--color-ink)]">
        <div className="flex justify-between bg-ink px-4 py-2 font-mono text-xs text-paper-3">
          <span>orders</span>
          <span className="text-paper-3/60">try it</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
          <span className="mr-1 font-mono text-xs text-ink-soft">WHERE region =</span>
          {regions.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPinned(true);
              }}
              className={`rounded-full border px-3 py-0.5 font-mono text-xs transition-colors ${
                i === index ? "border-accent bg-accent text-paper-2" : "border-line hover:border-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex border-b border-line font-mono text-sm">
          <span className="border-r border-line px-3 py-2 font-display text-ink-soft italic">fx</span>
          <span className="overflow-x-auto px-3 py-2 whitespace-nowrap">
            =SUMIF(A2:A6, "<span className="font-semibold text-accent">{region}</span>", B2:B6)
          </span>
        </div>

        <div className="p-4">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className={`${marker} w-8`} />
                <th className={marker}>A</th>
                <th className={marker}>B</th>
              </tr>
              <tr>
                <th className={marker}>1</th>
                <th className={`${cell} bg-paper-3/60 text-left font-semibold`}>region</th>
                <th className={`${cell} bg-paper-3/60 text-right font-semibold`}>sales</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, sales], r) => {
                const match = name === region;
                return (
                  <tr key={r} className={`transition-opacity duration-300 ${match ? "" : "opacity-35"}`}>
                    <th className={marker}>{r + 2}</th>
                    <td className={`${cell} transition-colors duration-300 ${match ? "bg-accent/10" : ""}`}>{name}</td>
                    <td
                      className={`${cell} text-right tabular-nums transition-colors duration-300 ${match ? "bg-accent/10" : ""}`}
                    >
                      {sales}
                    </td>
                  </tr>
                );
              })}
              <tr>
                <th className={marker}>7</th>
                <td className={`${cell} font-semibold`}>Total</td>
                <td className={`${cell} text-right font-mono text-base font-bold text-accent tabular-nums`}>
                  <span key={region} className="inline-block animate-tick">
                    {total}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="px-4 pb-4">
          <CodeBlock
            code={`SELECT SUM(sales)\nFROM orders\nWHERE region = '${region}';`}
            section="sql"
            label="The same thing in SQL"
          />
        </div>
      </div>

      <figcaption className="mt-5 font-display text-lg text-ink-soft italic">
        SUM adds things up. WHERE picks which rows count. {config.siteName} explains both, side by side.
      </figcaption>
    </figure>
  );
}
