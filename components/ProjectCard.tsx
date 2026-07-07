import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import type { Project } from "@/lib/site-data";
import VisualFallback from "@/components/VisualFallback";
import Reveal from "@/components/Reveal";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <Reveal delay={index * 0.07} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <div className="relative aspect-[16/10] overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <VisualFallback icon={project.icon ?? "Route"} label={project.alt} />
          )}
          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            {project.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-xl font-bold text-ink">{project.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
          <ul className="mt-5 space-y-2 border-t border-line pt-4">
            {project.scope.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
