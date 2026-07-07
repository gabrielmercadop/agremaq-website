import Reveal from "@/components/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

/** Encabezado oscuro de las páginas interiores. */
export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 lg:pb-20 lg:pt-44">
      {/* Detalle geométrico inspirado en el triángulo del logo */}
      <div
        className="pointer-events-none absolute -right-20 top-8 h-72 w-72 rotate-12 bg-primary/20"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
