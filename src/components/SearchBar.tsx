import { useEffect, useId, useRef } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  /** Read by screen readers. */
  label: string;
  placeholder: string;
}

export default function SearchBar({ value, onChange, label, placeholder }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  // Press "/" anywhere on the page to jump to the search box (unless already typing somewhere).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement;
      if (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="8.5" cy="8.5" r="5.5" />
        <path d="m13 13 4.5 4.5" strokeLinecap="round" />
      </svg>
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => event.key === "Escape" && onChange("")}
        className="w-full rounded-md border-[1.5px] border-ink bg-paper-2 py-2.5 pr-16 pl-10 text-[15px] shadow-[3px_3px_0_var(--color-ink)] placeholder:text-ink-soft/70 [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded px-2 py-0.5 font-mono text-xs text-ink-soft hover:bg-paper-3 hover:text-ink"
        >
          Clear
        </button>
      ) : (
        <kbd
          aria-hidden
          className="absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-line bg-paper px-1.5 font-mono text-xs text-ink-soft sm:block"
        >
          /
        </kbd>
      )}
    </div>
  );
}
