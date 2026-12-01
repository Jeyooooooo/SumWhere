import type { Section } from "../types";

// A tiny syntax highlighter for the short snippets on this site. No library needed.

export type TokenKind = "keyword" | "function" | "string" | "number" | "ref" | "comment" | "plain";

export interface Token {
  text: string;
  kind: TokenKind;
}

const SQL_KEYWORDS = new Set(
  `SELECT FROM WHERE AND OR NOT IN BETWEEN LIKE DISTINCT ORDER BY GROUP HAVING LIMIT OFFSET
   AS ON JOIN INNER LEFT RIGHT FULL OUTER UNION ALL IS NULL CASE WHEN THEN ELSE END WITH
   ASC DESC TOP OVER PARTITION FETCH FIRST NEXT ROWS ONLY NULLS LAST EXISTS`.split(/\s+/),
);

// Groups: 1 string, 2 comment, 3 number, 4 word
const SQL_PATTERN = /('(?:[^']|'')*')|(--[^\n]*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
// Groups: 1 string, 2 cell reference (A2, $B$3, A2:B5), 3 number, 4 word
const EXCEL_PATTERN =
  /("(?:[^"]|"")*")|(\$?\b[A-Z]{1,3}\$?\d+(?::\$?[A-Z]{1,3}\$?\d+)?\b)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_.]*)/g;

function classify(match: RegExpMatchArray, nextChar: string, section: Section): TokenKind {
  const word = match[4];
  if (match[1]) return "string";
  if (match[3]) return "number";
  if (section === "sql") {
    if (match[2]) return "comment";
    if (word === word.toUpperCase() && SQL_KEYWORDS.has(word)) return "keyword";
  } else {
    if (match[2]) return "ref";
    if (word === "TRUE" || word === "FALSE") return "keyword";
  }
  return nextChar === "(" ? "function" : "plain";
}

export function tokenize(code: string, section: Section): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of code.matchAll(section === "sql" ? SQL_PATTERN : EXCEL_PATTERN)) {
    const start = match.index;
    const end = start + match[0].length;
    if (start > last) tokens.push({ text: code.slice(last, start), kind: "plain" });
    tokens.push({ text: match[0], kind: classify(match, code[end] ?? "", section) });
    last = end;
  }
  if (last < code.length) tokens.push({ text: code.slice(last), kind: "plain" });
  return tokens;
}
