import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import VideoEmbed from "@/components/VideoEmbed";
import { projects, projectVideos } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Aplicaciones y proyectos de AGREMAQ: suministro de material para caminos, agregados para plantas de hormigón, trituración móvil en proyectos alejados y obras municipales.",
};

export default function ProyectosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proyectos"
        title="Proyectos y aplicaciones de nuestro material"
        description="Trabajamos con constructoras, empresas de caminos, municipios, plantas de hormigón y proyectos industriales. Estos son los tipos de proyecto donde nuestro material y nuestros equipos marcan la diferencia."
      />

      <section className="bg-background py-20" aria-label="Listado de proyectos">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Videos de proyectos */}
      <section className="bg-surface py-20" aria-label="Videos de nuestros proyectos">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="En video"
            title="Nuestros proyectos en acción"
            description="Vea nuestros equipos y nuestro material trabajando en proyectos reales."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {projectVideos.map((video, index) => (
              <Reveal key={video.videoId} delay={index * 0.1}>
                <VideoEmbed
                  videoId={video.videoId}
                  title={video.title}
                  start={video.start}
                  className="shadow-lg"
                />
                <h3 className="mt-4 font-heading text-lg font-bold text-ink">{video.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{video.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Tiene un proyecto en marcha o por iniciar?"
        description="Cuéntenos el alcance de su obra y le ayudamos a definir el material adecuado, los volúmenes y la logística de suministro."
      />
    </>
  );
}
