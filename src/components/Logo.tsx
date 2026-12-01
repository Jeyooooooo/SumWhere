import { config } from "../config";

/** The site name with its first part ("Sum") in the accent color. */
export default function Logo({ className = "" }: { className?: string }) {
  const [first, ...rest] = config.siteName.split(/(?=[A-Z])/);
  return (
    <span className={className}>
      <span className="text-accent">{first}</span>
      {rest.join("")}
    </span>
  );
}
