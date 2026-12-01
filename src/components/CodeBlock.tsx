import { useMemo } from "react";
import type { Section } from "../types";
import { tokenize, type TokenKind } from "../utils/highlight";
import CopyButton from "./CopyButton";

const tokenColor: Record<TokenKind, string> = {
  keyword: "text-[#f4b26b]",
  function: "text-[#7fd1c1]",
  string: "text-[#b5d88a]",
  number: "text-[#f29e8e]",
  ref: "text-[#9fc2ff]",
  comment: "text-[#8a8478] italic",
  plain: "",
};

interface Props {
  code: string;
  section: Section;
  /** Small label shown above the code, e.g. "Syntax". */
  label?: string;
  /** Skip syntax highlighting (for written steps rather than code). */
  plain?: boolean;
}

export default function CodeBlock({ code, section, label, plain = false }: Props) {
  const tokens = useMemo(
    () => (plain ? [{ text: code, kind: "plain" as const }] : tokenize(code, section)),
    [code, section, plain],
  );

  return (
    <div className="relative overflow-hidden rounded-md bg-ink text-[#efe8da]">
      {label && (
        <div className="border-b border-white/10 py-1.5 pr-20 pl-3 font-mono text-[11px] tracking-wider text-[#a59d8f] uppercase">
          {label}
        </div>
      )}
      <div className="absolute top-1 right-1.5">
        <CopyButton text={code} />
      </div>
      {/* Long lines wrap instead of hiding off the edge. Without a label bar, leave room for the button. */}
      <pre
        className={`p-3 font-mono text-sm leading-relaxed wrap-break-word whitespace-pre-wrap ${label ? "" : "pr-24"}`}
      >
        <code>
          {tokens.map((token, i) => (
            <span key={i} className={tokenColor[token.kind]}>
              {token.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
