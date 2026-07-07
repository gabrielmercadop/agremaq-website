import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MaterialCard from "@/components/MaterialCard";
import CTASection from "@/components/CTASection";
import { materials } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Materiales",
  description:
    "Materiales pétreos de AGREMAQ: grava 3/8”, 1/2” y 3/4”, grava 1 1/2”, arena lavada, base y subbase y polvo de roca para hormigones, asfaltos y obras viales en Bolivia.",
};

export default function MaterialesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Materiales"
        title="Agregados pétreos con granulometría controlada"
        description="Producimos y mantenemos stock de los agregados más demandados por la construcción y las obras viales. Todo el material pasa por trituración, zarandeo y, cuando corresponde, lavado, para cumplir la especificación de su proyecto."
      />

      <section className="bg-background py-20" aria-label="Listado de materiales">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {materials.map((material, index) => (
              <MaterialCard key={material.slug} material={material} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿No encuentra la granulometría que necesita?"
        description="También producimos material a medida según la especificación técnica de su proyecto. Envíenos los requerimientos y le preparamos una propuesta."
      />
    </>
  );
}
