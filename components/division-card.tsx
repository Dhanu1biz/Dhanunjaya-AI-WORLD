import Link from "next/link";
import type { Division } from "@/lib/divisions";

export function DivisionCard({ division }: { division: Division }) {
  return (
    <Link
      className="division-card"
      href={`/#division-${division.slug}`}
      aria-label={`Learn about ${division.name}`}
    >
      <span className="division-number">{division.number}</span>
      <h3>{division.name}</h3>
      <p>{division.description}</p>
    </Link>
  );
}
