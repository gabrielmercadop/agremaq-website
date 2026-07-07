import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import EquipmentCard from "@/components/EquipmentCard";
import MaterialCard from "@/components/MaterialCard";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { getIcon } from "@/lib/icons";
import {
  equipment,
  materials,
  projects,
  services,
  trustStats,
  whyChooseUs,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "AGREMAQ: trituración móvil, producción de agregados y suministro de materiales pétreos para caminos, plantas de hormigón y proyectos de infraestructura en Bolivia.",
};

function SectionLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="mt-10 text-center">
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
      >
        {label}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Estadísticas de confianza */}
      <section className="border-b border-line bg-white" aria-label="Nuestra trayectoria">
        <div className="mx-auto grid max-w-content gap-8 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {trustStats.map((stat, index) => {
            const Icon = getIcon(stat.icon);
            return (
              <Reveal key={stat.value} delay={index * 0.08}>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-lg font-bold text-ink">{stat.value}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{stat.label}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Vista previa de servicios */}
      <section className="bg-background py-20" aria-label="Servicios">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Servicios"
            title="Soluciones completas en trituración y agregados"
            description="Desde la producción del material hasta la entrega en obra, cubrimos toda la cadena de suministro de agregados para su proyecto."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
          <SectionLink href="/servicios" label="Ver todos los servicios" />
        </div>
      </section>

      {/* Vista previa de equipos */}
      <section className="bg-surface py-20" aria-label="Equipos">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Equipos"
            title="Maquinaria propia para producir sin interrupciones"
            description="Plantas de trituración, trituradoras de cono, zarandas y equipo de carguío que garantizan volumen y continuidad de suministro."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.slice(0, 3).map((item, index) => (
              <EquipmentCard key={item.slug} item={item} index={index} />
            ))}
          </div>
          <SectionLink href="/equipos" label="Conocer nuestros equipos" />
        </div>
      </section>

      {/* Vista previa de materiales */}
      <section className="bg-background py-20" aria-label="Materiales">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Materiales"
            title="Agregados clasificados para cada tipo de obra"
            description="Grava, piedra, arena lavada, base y subbase con granulometrías controladas para hormigones, asfaltos y estructuras de pavimento."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {materials.slice(0, 3).map((material, index) => (
              <MaterialCard key={material.slug} material={material} index={index} />
            ))}
          </div>
          <SectionLink href="/materiales" label="Ver todos los materiales" />
        </div>
      </section>

      {/* Proyectos / aplicaciones */}
      <section className="bg-surface py-20" aria-label="Proyectos y aplicaciones">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Proyectos"
            title="Dónde trabaja nuestro material"
            description="Caminos, plantas de hormigón, accesos industriales y obras municipales: nuestro material está presente en proyectos de todo tipo."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
          <SectionLink href="/proyectos" label="Ver proyectos y aplicaciones" />
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="relative overflow-hidden bg-ink py-20" aria-label="Por qué elegirnos">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Por qué elegirnos"
            title="Un proveedor que responde cuando la obra no puede esperar"
            description="Las obras trabajan contra el cronograma. Nuestro compromiso es que el material nunca sea el motivo de un retraso."
            dark
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((reason, index) => {
              const Icon = getIcon(reason.icon);
              return (
                <Reveal key={reason.title} delay={index * 0.08} className="h-full">
                  <div className="h-full rounded-lg border border-white/10 bg-white/5 p-6 transition-colors hover:border-accent/40">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-accent/15">
                      <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-white">{reason.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-400">{reason.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banda visual con foto de planta */}
      <section className="relative h-72 sm:h-96" aria-label="Nuestra planta en operación">
        <Image
          src="/images/crushing-circuit.jpeg"
          alt="Circuito de trituración de AGREMAQ en plena operación"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/40" aria-hidden="true" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <Reveal>
            <p className="max-w-2xl text-center font-heading text-2xl font-bold text-white sm:text-3xl">
              Producción constante, material clasificado y entregas que llegan a tiempo.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
