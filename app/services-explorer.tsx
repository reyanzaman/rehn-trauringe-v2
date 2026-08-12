"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "./site-content";

export function ServicesExplorer() {
  const [active, setActive] = useState(0);
  const selected = services[active];

  return (
    <div className="services-explorer">
      <div className="services-explorer__index">
        {services.map((service, index) => (
          <div className="service-row" key={service.id} data-active={active === index}>
            <button
              type="button"
              aria-expanded={active === index}
              aria-controls={`service-detail-${service.id}`}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{service.title}</strong>
            </button>
            <div
              id={`service-detail-${service.id}`}
              className="service-row__mobile-detail"
              hidden={active !== index}
            >
              <p>{service.description}</p>
              <Link className="text-link" href={`/services#${service.id}`}>
                {service.action}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="service-stage" aria-live="polite">
        <Image
          className="service-stage__image"
          src="/media/engagement-ring-sketch.png"
          alt="Engagement ring design sketch"
          fill
          sizes="46vw"
        />
        <span className="service-stage__number" aria-hidden="true">
          {String(active + 1).padStart(2, "0")}
        </span>
        <div className="service-stage__content" key={selected.id}>
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <Link className="text-link text-link--light" href={`/services#${selected.id}`}>
            {selected.action}
          </Link>
        </div>
      </div>
    </div>
  );
}
