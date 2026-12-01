import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * Keeps scrolling sensible as the URL changes:
 * - New page or new filters (?q=…): jump to the entry in the hash (e.g. /sql#group-by), or to the top.
 * - Only the hash changed (moving between entries on the same page): scroll there smoothly.
 * The browser can't do this alone because entries render after the page loads.
 */
export default function ScrollManager() {
  const { pathname, search, hash } = useLocation();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const page = pathname + search;
    const pageChanged = previous.current !== page;
    previous.current = page;

    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: pageChanged ? "instant" : "smooth" });
    else if (pageChanged) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, search, hash]);

  return null;
}
