import Link from "next/link";
import { MessageCircle, FileText } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/site-data";
import Reveal from "@/components/Reveal";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export default function CTASection({
  title = "¿Su proyecto necesita agregados o trituración en sitio?",
  description = "Cuéntenos qué material y qué volumen requiere su obra. Le preparamos una cotización clara, con plazos de entrega y opciones de trituración móvil si el proyecto lo necesita.",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-primary-dark" aria-label="Solicitar cotización">
      {/* Detalle geométrico inspirado en el triángulo del logo */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-12 bg-primary/40"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 -rotate-6 bg-primary/25"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-content px-4 py-20 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-semibold text-primary-dark transition-colors hover:bg-stone-200 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Contactar por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/50 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
              Solicitar cotización
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
