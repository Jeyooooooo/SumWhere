import { useEffect, useRef, useState } from "react";

/**
 * A button in the lower-right corner that scrolls back to the top of the page.
 * It appears once the visitor has scrolled down past the first screen. A single
 * IntersectionObserver watches an invisible marker at the top, so nothing runs while scrolling.
 */
export default function BackToTop() {
  const marker = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = marker.current;
    if (!element) return;
    const observer = new IntersectionObserver(([record]) => setVisible(!record.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <>
      {/* While any part of this 600px marker is on screen, we're near the top: keep the button hidden. */}
      <div ref={marker} aria-hidden className="pointer-events-none absolute top-0 left-0 h-[600px] w-px" />
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={`fixed right-5 bottom-5 z-20 grid size-11 place-items-center rounded-md border-[1.5px] border-ink bg-paper-2 text-ink shadow-[3px_3px_0_var(--color-ink)] transition-[opacity,translate] duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-paper-2 ${
          visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
