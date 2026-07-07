import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { navLinks, services, siteConfig } from "@/lib/site-data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-stone-300">
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} — Inicio`}>
              <Image
                src="/images/logo/logo.webp"
                alt={`Logo de ${siteConfig.name}`}
                width={44}
                height={44}
                className="h-11 w-11 rounded bg-white object-contain p-1"
              />
              <span className="font-heading text-xl font-bold text-white">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Trituración, producción de agregados y suministro de materiales pétreos para proyectos
              viales, industriales y de infraestructura en Bolivia.
            </p>
          </div>

          {/* Navegación */}
          <nav aria-label="Enlaces del sitio">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Navegación</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Servicios */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Servicios</h3>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href="/servicios" className="text-sm transition-colors hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contacto</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {/* REEMPLAZAR: teléfono real en lib/site-data.ts */}
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {/* REEMPLAZAR: correo real en lib/site-data.ts */}
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {/* REEMPLAZAR: dirección real en lib/site-data.ts */}
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-stone-500">
          <p>
            © {year} {siteConfig.legalName} — Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
