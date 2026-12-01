import { useEffect } from "react";
import { pageTitle } from "../utils/pageTitle";

interface Props {
  /** Page name, e.g. "SQL Queries". Leave out on the Home page. */
  title?: string;
  description: string;
}

/**
 * Sets the browser tab title and the meta description for the current page.
 * React moves the <title> into <head>; the description updates the tag already in index.html.
 */
export default function PageMeta({ title, description }: Props) {
  useEffect(() => {
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [description]);

  return <title>{pageTitle(title)}</title>;
}
