import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EquipmentCard from "@/components/EquipmentCard";
import CTASection from "@/components/CTASection";
import { equipment } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Equipos",
  description:
    "Conozca la maquinaria de AGREMAQ: planta de trituración, trituradora de cono, zarandas, excavadoras, palas cargadoras, camiones y equipo de lavado de agregados.",
};

export default function EquiposPage() {
  return (
    <>
      <PageHeader
        eyebrow="Equipos"
        title="Maquinaria propia para garantizar producción y entrega"
        description="Contamos con un circuito completo de trituración, clasificación y lavado, además de equipo de carguío y transporte. Maquinaria propia significa control total sobre la calidad del material y los plazos de entrega."
      />

      <section className="bg-background py-20" aria-label="Listado de equipos">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item, index) => (
              <EquipmentCard key={item.slug} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Su obra necesita trituración en el lugar del proyecto?"
        description="Nuestros equipos pueden trasladarse a frentes de obra y proyectos alejados. Consúltenos sobre la movilización de planta a su proyecto."
      />
    </>
  );
}
