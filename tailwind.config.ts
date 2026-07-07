import type { Config } from "tailwindcss";

/**
 * Sistema de colores AGREMAQ
 * Derivado del logo: triángulo rojo intenso con degradado y tipografía serif granate.
 * - primary:       rojo AGREMAQ (color principal del logo)
 * - primary-dark:  granate profundo (sombras del triángulo / wordmark)
 * - accent:        ámbar industrial contenido (maquinaria, señalética de obra)
 * - background:    blanco piedra
 * - surface:       gris piedra claro para tarjetas y secciones alternas
 * - ink:           carbón para titulares y footer
 * - muted:         gris medio para texto secundario
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#A62228",
          dark: "#7A181E",
          light: "#C53A40",
        },
        accent: {
          DEFAULT: "#D98E1B",
          dark: "#B0700F",
        },
        background: "#FAFAF8",
        surface: "#F0EEEA",
        ink: {
          DEFAULT: "#1C1917",
          soft: "#292524",
        },
        muted: "#6B6560",
        line: "#E2DFDA",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        content: "76rem",
      },
    },
  },
  plugins: [],
};
export default config;
