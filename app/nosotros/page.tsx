import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import VideoEmbed from "@/components/VideoEmbed";
import { getIcon } from "@/lib/icons";
import { plantVideo, whyChooseUs } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conozca AGREMAQ: más de 20 años produciendo agregados y apoyando proyectos viales en Bolivia con trituración móvil, maquinaria propia y suministro confiable de materiales pétreos.",
};

const values = [
  {
    icon: "Award",
    title: "Experiencia",
    text: "Más de 20 años trabajando con material pétreo nos han dado un conocimiento profundo del agregado boliviano y de lo que cada tipo de obra exige.",
  },
  {
    icon: "ShieldCheck",
    title: "Confiabilidad",
    text: "Constructoras, municipios y plantas de hormigón vuelven a trabajar con nosotros porque cumplimos los volúmenes y plazos comprometidos.",
  },
  {
    icon: "Gauge",
    title: "Capacidad de producción",
    text: "Nuestro circuito de trituración, zarandeo y lavado sostiene entregas de gran volumen sin interrumpir el ritmo de la obra.",
  },
  {
    icon: "Route",
    title: "Apoyo a proyectos viales",
    text: "Producimos base, subbase y agregados para pavimentos, entendiendo los requerimientos técnicos y los cronogramas de la obra vial.",
  },
  {
    icon: "BadgeCheck",
    title: "Calidad de material",
    text: "Granulometrías controladas, arena lavada limpia y clasificación constante: material que cumple la especificación, entrega tras entrega.",
  },
  {
    icon: "MapPin",
    title: "Llegamos donde está el proyecto",
    text: "Con trituración móvil y logística propia atendemos proyectos fuera de la ciudad, produciendo el material en el propio sitio de la obra.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nosotros"
        title="Una empresa boliviana dedicada al material que sostiene las obras"
        description="AGREMAQ nació en el rubro de los agregados y creció junto a los proyectos viales e industriales del país. Hoy somos un proveedor integral de trituración y materiales pétreos."
      />

      {/* Historia */}
      <section className="bg-background py-20" aria-label="Nuestra historia">
        <div className="mx-auto grid max-w-content items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Nuestra historia
            </p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Más de dos décadas triturando piedra y cumpliendo entregas
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                AGREMAQ comenzó con un objetivo claro: producir agregados de calidad constante para la
                construcción boliviana. Con los años, la empresa incorporó trituradoras de cono,
                zarandas de clasificación y equipo de lavado, hasta conformar un circuito completo de
                producción capaz de abastecer obras de gran escala.
              </p>
              <p>
                El crecimiento de los proyectos viales en el país nos llevó a dar un paso más:
                desarrollar la capacidad de <strong className="text-ink">trituración móvil</strong>,
                trasladando nuestros equipos al lugar del proyecto. Hoy podemos instalar y operar una
                planta en frentes de obra alejados, eliminando acarreos largos y asegurando material
                disponible donde la obra lo necesita.
              </p>
              <p>
                Trabajamos con constructoras, empresas de caminos, municipios, plantas de hormigón,
                contratistas y proyectos industriales. Nuestro compromiso es el mismo en cada caso:
                material que cumple la especificación y entregas que llegan a tiempo.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="grid gap-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                <Image
                  src="/images/crushing-plant2.jpeg"
                  alt="Planta de trituración de AGREMAQ con generador y cintas transportadoras"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src="/images/feeding-crusher.jpeg"
                    alt="Pala cargadora alimentando la trituradora primaria"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src="/images/office-building.jpeg"
                    alt="Oficinas de AGREMAQ junto a la planta de producción"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video de la planta */}
      <section className="bg-white py-20" aria-label="Nuestra planta en video">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Nuestra planta"
            title={plantVideo.title}
            description={plantVideo.description}
          />
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-4xl">
              <VideoEmbed
                videoId={plantVideo.videoId}
                title={plantVideo.title}
                start={plantVideo.start}
                className="shadow-lg"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-surface py-20" aria-label="Lo que nos define">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Lo que nos define"
            title="Los pilares de nuestro trabajo"
            description="Seis compromisos que guían cada tonelada de material que sale de nuestra planta."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = getIcon(value.icon);
              return (
                <Reveal key={value.title} delay={index * 0.07} className="h-full">
                  <div className="h-full rounded-lg border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-ink">{value.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{value.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nota sobre por qué elegirnos, versión resumida */}
      <section className="bg-ink py-20" aria-label="Nuestro compromiso">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Nuestro compromiso"
            title="El material nunca debe ser el motivo de un retraso"
            dark
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((reason, index) => {
              const Icon = getIcon(reason.icon);
              return (
                <Reveal key={reason.title} delay={index * 0.08} className="h-full">
                  <div className="h-full rounded-lg border border-white/10 bg-white/5 p-6">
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

      <CTASection
        title="Trabajemos juntos en su próximo proyecto"
        description="Converse con nuestro equipo sobre el material, los volúmenes y la logística que su obra necesita."
      />
    </>
  );
}
