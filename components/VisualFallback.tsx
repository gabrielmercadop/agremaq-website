import { getIcon } from "@/lib/icons";

type VisualFallbackProps = {
  /** Nombre del ícono en lib/icons.ts que representa el ítem. */
  icon: string;
  /** Descripción accesible del panel, p. ej. el `alt` del ítem. */
  label: string;
  className?: string;
};

/**
 * Panel gráfico de marca que se usa en lugar de una fotografía
 * cuando el ítem no cuenta con imagen propia.
 */
export default function VisualFallback({ icon, label, className = "" }: VisualFallbackProps) {
  const Icon = getIcon(icon);

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-ink via-ink-soft to-primary-dark ${className}`}
    >
      <Icon
        className="absolute -bottom-8 -right-8 h-44 w-44 -rotate-12 text-white/[0.06]"
        aria-hidden="true"
      />
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-accent/15">
        <Icon className="h-8 w-8 text-accent" aria-hidden="true" />
      </span>
    </div>
  );
}
