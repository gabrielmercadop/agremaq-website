import { CheckCircle2 } from "lucide-react";
import { getIcon } from "@/lib/icons";
import type { Material } from "@/lib/site-data";
import Reveal from "@/components/Reveal";

type MaterialCardProps = {
  material: Material;
  index?: number;
};

export default function MaterialCard({ material, index = 0 }: MaterialCardProps) {
  const Icon = getIcon(material.icon);

  return (
    <Reveal delay={index * 0.07} className="h-full">
      <article className="group flex h-full flex-col rounded-lg border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 transition-colors group-hover:bg-primary">
            <Icon className="h-7 w-7 text-primary transition-colors group-hover:text-white" aria-hidden="true" />
          </span>
          {material.spec ? (
            <span className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 font-heading text-sm font-bold text-primary">
              {material.spec}
            </span>
          ) : null}
        </div>
        <h3 className="font-heading text-xl font-bold text-ink">{material.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{material.description}</p>
        <div className="mt-5 flex-1 border-t border-line pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Usos comunes</p>
          <ul className="mt-3 space-y-2">
            {material.uses.map((use) => (
              <li key={use} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {use}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
