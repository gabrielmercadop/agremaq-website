import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { getIcon } from "@/lib/icons";
import { services, trustStats } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios de trituración móvil, producción de agregados, materiales para base y subbase, arena lavada, grava y logística de despacho para obras viales e industriales en Bolivia.",
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title="Servicios de trituración y suministro de agregados"
        description="Cubrimos toda la cadena: producción del material, clasificación según especificación técnica, carguío y despacho coordinado con el avance de su obra. Si el proyecto está lejos, llevamos la trituración al sitio."
      />

      <section className="bg-background py-20" aria-label="Listado de servicios">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} detailed />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16" aria-label="Nuestra capacidad">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Capacidad"
            title="Respaldo real detrás de cada servicio"
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>
      </section>

      <CTASection
        title="¿Necesita un servicio de trituración para su proyecto?"
        description="Cuéntenos la ubicación de la obra, el tipo de material y el volumen estimado. Le respondemos con una propuesta concreta."
      />
    </>
  );
}
