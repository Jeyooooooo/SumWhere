import { config } from "../config";

/** "SQL | SumWhere" for inner pages, "SumWhere: SQL and Excel, explained simply." for Home. */
export function pageTitle(page?: string): string {
  return page ? `${page} | ${config.siteName}` : `${config.siteName}: ${config.tagline}`;
}
