/** Íconos de línea (trazo 1.6–1.8, puntas redondas), dibujados con currentColor. */
const RUTAS = {
  buscar: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>,
  cerrar: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  'chevron-abajo': <path d="M6 9.5l6 6 6-6" />,
  'chevron-derecha': <path d="M9.5 6l6 6-6 6" />,
  menu: <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />,
  'flecha-derecha': <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  intercambiar: <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></>,
  filtrar: <path d="M4 7h16M7 12h10M10 17h4" />,
  calendario: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
} as const

export type NombreIcono = keyof typeof RUTAS

export function Icono({ nombre, tamano = 24, className }: { nombre: NombreIcono; tamano?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {RUTAS[nombre]}
    </svg>
  )
}

/** Estrella sólida del Enganche PAR. */
export function Estrella({ llena }: { llena: boolean }) {
  return (
    <svg className={`estrella ${llena ? 'estrella--llena' : ''}`} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9L12 2.8z" />
    </svg>
  )
}
