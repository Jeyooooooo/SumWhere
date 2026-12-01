import { config } from "../config";

/** Copies the theme from config.ts into CSS variables that Tailwind reads (see index.css). */
export function applyTheme() {
  const root = document.documentElement.style;
  const { theme } = config;
  root.setProperty("--accent", theme.accentColor);
  root.setProperty("--sql", theme.sqlColor);
  root.setProperty("--excel", theme.excelColor);
  root.setProperty("--font-body", theme.fontSans);
  root.setProperty("--font-heading", theme.fontDisplay);
  root.setProperty("--font-code", theme.fontMono);
}
