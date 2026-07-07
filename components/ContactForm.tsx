"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { serviceOptions } from "@/lib/site-data";

/**
 * Formulario de contacto — solo interfaz, sin backend.
 * REEMPLAZAR: conectar a un servicio de formularios (Formspree, Resend, API propia, etc.)
 * dentro de `handleSubmit` cuando se decida el destino de los mensajes.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Sin backend: solo mostramos confirmación visual.
    setSent(true);
  };

  const inputClasses =
    "w-full rounded-md border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-lg border border-line bg-white p-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden="true" />
        </span>
        <h3 className="font-heading text-xl font-bold text-ink">Mensaje registrado</h3>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Gracias por escribirnos. Un miembro de nuestro equipo se pondrá en contacto con usted a la
          brevedad. Para una respuesta más rápida, también puede escribirnos por WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Formulario de solicitud de cotización">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-sm font-semibold text-ink">
            Nombre <span className="text-primary">*</span>
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            autoComplete="name"
            placeholder="Su nombre completo"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="empresa" className="mb-1.5 block text-sm font-semibold text-ink">
            Empresa
          </label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            autoComplete="organization"
            placeholder="Nombre de su empresa o institución"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="telefono" className="mb-1.5 block text-sm font-semibold text-ink">
            Teléfono <span className="text-primary">*</span>
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Ej.: +591 70000000"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="servicio" className="mb-1.5 block text-sm font-semibold text-ink">
            Servicio requerido <span className="text-primary">*</span>
          </label>
          <select id="servicio" name="servicio" required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Seleccione un servicio
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-1.5 block text-sm font-semibold text-ink">
          Mensaje <span className="text-primary">*</span>
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          placeholder="Describa el material o servicio que necesita: tipo de agregado, volumen estimado, ubicación de la obra y plazos."
          className={inputClasses}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary-dark sm:w-auto"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
        Enviar solicitud
      </button>
    </form>
  );
}
