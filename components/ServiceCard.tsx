import { CheckCircle2 } from "lucide-react";
import { getIcon } from "@/lib/icons";
import type { Service } from "@/lib/site-data";
import Reveal from "@/components/Reveal";

type ServiceCardProps = {
  service: Service;
  index?: number;
  /** Mostrar la lista de detalles (página de servicios) o solo el resumen (inicio). */
  detailed?: boolean;
};

export default function ServiceCard({ service, index = 0, detailed = false }: ServiceCardProps) {
  const Icon = getIcon(service.icon);

  return (
    <Reveal delay={index * 0.07} className="h-full">
      <article className="group flex h-full flex-col rounded-lg border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 p-3 transition-colors group-hover:bg-primary">
          <Icon className="h-7 w-7 text-primary transition-colors group-hover:text-white" aria-hidden="true" />
        </span>
        <h3 className="font-heading text-xl font-bold text-ink">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
        {detailed ? (
          <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
            {service.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {detail}
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    </Reveal>
  );
}
