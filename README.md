# AGREMAQ — Sitio web corporativo

Sitio web frontend (sin backend) para AGREMAQ, empresa boliviana de trituración, producción de
agregados y suministro de materiales pétreos para proyectos viales e infraestructura.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (animaciones sutiles)
- Lucide React (íconos)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera el sitio estático en out/
```

Listo para desplegar como sitio estático subiendo la carpeta `out/`.

## Antes de publicar — datos a reemplazar

Casi todo el contenido editable vive en `lib/site-data.ts`:

- `whatsappNumber`: número de WhatsApp real en formato internacional (ej. `59171234567`)
- `phone`, `email`, `address`, `location`, `hours`: datos reales de contacto
- `legalName` y `url`: razón social y dominio real

El formulario de contacto (`components/ContactForm.tsx`) es solo interfaz; conectar a un servicio
(Formspree, Resend, API propia) en `handleSubmit` si se desea recibir mensajes.

## Imágenes

Las fotos optimizadas viven en `public/images/` en formato WebP. El logo está en
`public/images/logo/logo.webp`.

Los materiales no usan fotografías: sus tarjetas muestran un ícono y la granulometría.
Los equipos o proyectos sin foto (`image: null` en `lib/site-data.ts`) muestran un panel gráfico
de marca con un ícono (`components/VisualFallback.tsx`). Si más adelante se consigue la foto,
basta con agregarla a `public/images/` y reemplazar `image: null` por su ruta.

## Estructura

```
app/            páginas (App Router): inicio, servicios, equipos, materiales,
                proyectos, nosotros, contacto
components/     componentes reutilizables (Navbar, Footer, Hero, tarjetas, CTA, etc.)
lib/site-data.ts  todo el contenido del sitio en un solo lugar
lib/icons.ts    mapa de íconos de Lucide
public/images/  fotografías y logo
```

## Sistema de colores (derivado del logo)

Definido en `tailwind.config.ts` y `app/globals.css`:

- `primary` `#A62228` — rojo AGREMAQ (triángulo del logo)
- `primary-dark` `#7A181E` — granate profundo
- `accent` `#D98E1B` — ámbar industrial (maquinaria/señalética)
- `background` `#FAFAF8`, `surface` `#F0EEEA`, `ink` `#1C1917`, `muted` `#6B6560`
