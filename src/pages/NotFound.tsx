import { Link } from "react-router";
import PageMeta from "../components/PageMeta";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <PageMeta title="Page not found" description="This page doesn't exist." />
      {/* Keep this page out of search results. React moves the tag into <head>. */}
      <meta name="robots" content="noindex" />
      <p className="font-mono text-7xl font-bold text-accent sm:text-8xl">#N/A</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-ink-soft">
        In Excel, #N/A means the value you looked up isn't there. Same thing here: this page doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded border-[1.5px] border-ink px-4 py-2 font-medium transition-colors hover:bg-ink hover:text-paper-2"
      >
        Go to the home page
      </Link>
    </div>
  );
}
