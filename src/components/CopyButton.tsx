import { useEffect, useRef, useState } from "react";

type Status = "idle" | "copied" | "failed";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The Clipboard API needs HTTPS (or localhost). Fall back to the older method elsewhere.
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  }
}

const labels: Record<Status, string> = { idle: "Copy", copied: "Copied!", failed: "Copy failed" };

export default function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleClick() {
    setStatus((await copyText(text)) ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded border border-white/15 px-2 py-0.5 font-mono text-[11px] transition-colors hover:bg-white/10 ${
        status === "copied" ? "text-[#b5d88a]" : "text-[#cfc6b6] hover:text-white"
      }`}
    >
      {/* aria-live announces "Copied!" to screen readers. */}
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
