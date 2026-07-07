import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { siteConfig, whatsappLink, defaultWhatsappMessage } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Solicite una cotización de agregados, trituración móvil o materiales para caminos. Contacte a AGREMAQ por WhatsApp, teléfono, correo o mediante el formulario en línea.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="Solicite una cotización para su proyecto"
        description="Cuéntenos qué material o servicio necesita, el volumen estimado y la ubicación de la obra. Le respondemos con una propuesta concreta y plazos de entrega."
      />

      <section className="bg-background py-20" aria-label="Información de contacto y formulario">
        <div className="mx-auto grid max-w-content gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* Datos de contacto */}
          <Reveal className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-ink">Hablemos de su obra</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Atendemos consultas de constructoras, empresas de caminos, municipios, plantas de
                  hormigón, contratistas y proyectos industriales en todo el país.
                </p>
              </div>

              {/* CTA principal por WhatsApp */}
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-lg bg-[#25D366] p-5 text-white transition-transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold">Cotizar por WhatsApp</span>
                  <span className="block text-sm text-white/85">
                    Respuesta rápida en horario de atención
                  </span>
                </span>
              </a>

              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Teléfono</p>
                    {/* REEMPLAZAR: teléfono real en lib/site-data.ts */}
                    <p className="mt-0.5 text-sm text-muted">{siteConfig.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Correo electrónico</p>
                    {/* REEMPLAZAR: correo real en lib/site-data.ts */}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 text-sm text-muted transition-colors hover:text-primary"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Ubicación</p>
                    {/* REEMPLAZAR: dirección real en lib/site-data.ts */}
                    <p className="mt-0.5 text-sm text-muted">{siteConfig.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Horario de atención</p>
                    <p className="mt-0.5 text-sm text-muted">{siteConfig.hours}</p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Formulario */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-lg border border-line bg-white p-7 sm:p-9">
              <h2 className="font-heading text-2xl font-bold text-ink">Formulario de cotización</h2>
              <p className="mb-7 mt-2 text-sm text-muted">
                Complete los datos y nos comunicaremos con usted. Los campos marcados con{" "}
                <span className="text-primary">*</span> son obligatorios.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sección de solicitud de cotización */}
      <section className="border-t border-line bg-surface py-16" aria-label="Qué incluir en su solicitud">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                ¿Qué incluir en su solicitud de cotización?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Para prepararle una propuesta precisa, ayuda mucho conocer: el tipo de material o
                servicio (grava, arena, base, trituración móvil), el volumen estimado en metros
                cúbicos, la ubicación de la obra, la fecha en la que necesita el material y si
                requiere transporte hasta el sitio. Con esa información le respondemos con precios,
                disponibilidad y plazos de entrega.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
