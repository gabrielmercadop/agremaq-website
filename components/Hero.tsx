"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/site-data";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden" aria-label="Presentación">
      {/* Imagen de fondo — REEMPLAZAR por la mejor foto de la planta si se desea */}
      <Image
        src="/images/crushing-plant-cone-view.jpeg"
        alt="Planta de trituración de AGREMAQ con acopio de agregados y cintas transportadoras"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Superposición oscura para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-content px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            {...fadeUp(0)}
            className="mb-4 inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-accent"
          >
            Agregados y trituración en Bolivia
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Trituración móvil y producción de agregados para proyectos viales e infraestructura
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-6 text-lg leading-relaxed text-stone-200 sm:text-xl">
            Producimos y suministramos materiales pétreos para caminos, plantas de hormigón, obras
            industriales y proyectos de construcción. Llevamos nuestros equipos al lugar del proyecto
            cuando la obra lo requiere.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Contactar por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-stone-200"
            >
              Solicitar cotización
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Ver servicios
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
