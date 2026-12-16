import type { Division } from "@/lib/divisions";

export function DivisionCard({ division }: { division: Division }) {
  return (
    <article className="division-card">
      <span className="division-number">{division.number}</span>
      <h3>{division.name}</h3>
      <p>{division.description}</p>
    </article>
  );
}
