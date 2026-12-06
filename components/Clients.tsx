import Link from "next/link";
import type { ClientItem } from "@/lib/content";
import { isPlaceholderClient } from "@/lib/content";

export function Clients({ clients }: { clients: ClientItem[] }) {
  if (clients.length === 0) {
    return <p className="empty">No client work yet. Add one in content/clients.json.</p>;
  }

  return (
    <div className="client-list">
      {clients.map((client) => (
        <article key={client.slug} className="case-card">
          {isPlaceholderClient(client) ? <p className="chip">Placeholder case study</p> : null}
          <h3>{client.name}</h3>
          <p>{client.summary}</p>
          <dl className="meta-row">
            <div>
              <dt>Role</dt>
              <dd>{client.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{client.year}</dd>
            </div>
          </dl>
          <Link className="arrow" href={`/work/${client.slug}`}>
            Open case study
          </Link>
        </article>
      ))}
    </div>
  );
}
