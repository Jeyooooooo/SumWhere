// Single source of truth for the site's name, links, and look.
// Change values here; never hard-code them anywhere else.

export const config = {
  siteName: "SumWhere",
  tagline: "SQL and Excel, explained simply.",
  description:
    "A searchable cheat sheet of SQL queries and Excel formulas, each explained in plain language with a small worked example.",

  // TODO: replace with the real DataLens URL.
  dataLensUrl: "https://datalens-dun.vercel.app/",
  // TODO: confirm this is the right GitHub profile.
  githubUrl: "https://github.com/jeyooooooo",

  // TODO: replace with DataLens's accent color and fonts.
  theme: {
    accentColor: "#c2410c",
    // Each section has its own color, like colored sheet tabs.
    sqlColor: "#2f5aa8",
    excelColor: "#1f7a4c",
    fontSans:
      'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontDisplay:
      '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif',
    fontMono:
      '"Cascadia Code", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  },
} as const;
