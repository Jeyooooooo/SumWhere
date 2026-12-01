import { useEffect, useState } from "react";

/**
 * Returns the id of the entry currently near the top of the screen, for highlighting
 * it in the index. One IntersectionObserver, no scroll listeners.
 */
export function useActiveEntry(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (records) => {
        const visible = records.find((record) => record.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      // A thin band 20–30% down the screen: whichever card crosses it is "active".
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const id of key.split(",")) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}
