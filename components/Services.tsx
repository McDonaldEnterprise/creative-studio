import type { ServiceItem } from "@/lib/content";

export function Services({ services }: { services: ServiceItem[] }) {
  if (services.length === 0) {
    return <p className="empty">No services yet. Add one in content/services.json.</p>;
  }

  return (
    <div className="service-grid">
      {services.map((service) => {
        const placeholderPrice = /tbd/i.test(service.price);
        return (
          <article key={service.id} className="service">
            <h3>{service.name}</h3>
            <p>{service.summary}</p>
            <p className="price-block">
              {placeholderPrice ? <span className="chip">Placeholder price</span> : null}
              <span className="price">{service.price}</span>
              <span className="price-note">{service.priceNote}</span>
            </p>
          </article>
        );
      })}
    </div>
  );
}
