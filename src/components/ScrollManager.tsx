import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * When the page changes, jumps to the top, or to the entry named in the URL hash
 * (e.g. /sql#group-by). The browser can't do this alone because entries render after load.
 *
 * Runs only when the path changes. Clicking a #link on the same page is left to the
 * browser, which scrolls there smoothly on its own.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentionally path-only, see above
  }, [pathname]);

  return null;
}
