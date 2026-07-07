import Image from "next/image";
import { Wrench } from "lucide-react";
import type { Equipment } from "@/lib/site-data";
import VisualFallback from "@/components/VisualFallback";
import Reveal from "@/components/Reveal";

type EquipmentCardProps = {
  item: Equipment;
  index?: number;
};

export default function EquipmentCard({ item, index = 0 }: EquipmentCardProps) {
  return (
    <Reveal delay={index * 0.07} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <VisualFallback icon={item.icon ?? "Factory"} label={item.alt} />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-xl font-bold text-ink">{item.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
          <p className="mt-4 flex items-start gap-2.5 border-t border-line pt-4 text-sm text-ink-soft">
            <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <span className="font-semibold text-ink">Uso principal: </span>
              {item.useCase}
            </span>
          </p>
        </div>
      </article>
    </Reveal>
  );
}
