/** Íconos de línea (trazo 1.6–1.8, puntas redondas), dibujados con currentColor. */
const RUTAS = {
  buscar: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>,
  cerrar: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  'chevron-abajo': <path d="M6 9.5l6 6 6-6" />,
  'chevron-derecha': <path d="M9.5 6l6 6-6 6" />,
  'chevron-izquierda': <path d="M14.5 6l-6 6 6 6" />,
  menu: <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />,
  'flecha-derecha': <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  intercambiar: <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></>,
  filtrar: <path d="M4 7h16M7 12h10M10 17h4" />,
  calendario: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
  /* Acciones de la card de directora (Figma: whatsapp, phone-call, copy) */
  whatsapp: (
    <>
      <path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.4 19L4 20z" />
      <path d="M9.3 8.6c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5a6 6 0 0 0 2.9 2.7c.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5-.1.9-.7 1.6-1.6 1.7-1.5.2-3.8-1-5.3-2.6-1.3-1.4-2.1-3.2-1.9-4.6.1-.4.2-.7.3-1z" />
    </>
  ),
  llamar: (
    <>
      <path d="M14.5 4.5a5 5 0 0 1 5 5M14.5 7.5a2 2 0 0 1 2 2" />
      <path d="M5.2 4.5h3l1.5 3.8-1.9 1.4a10.5 10.5 0 0 0 5.5 5.5l1.4-1.9 3.8 1.5v3a1.5 1.5 0 0 1-1.6 1.5C10 18.8 5.2 14 4.7 6.1A1.5 1.5 0 0 1 5.2 4.5z" />
    </>
  ),
  copiar: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
    </>
  ),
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

/** Íconos sólidos de 16 px que acompañan cada dato del avance (estrella, trofeo, check y aspa en círculo). */
const SOLIDOS = {
  estrella: <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L2.9 9.4l6.3-.9L12 2.8z" />,
  trofeo: (
    <path d="M7 3h10v2h3v3a4 4 0 0 1-3.6 4A5.5 5.5 0 0 1 13 15.7V18h3v2H8v-2h3v-2.3A5.5 5.5 0 0 1 7.6 12 4 4 0 0 1 4 8V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z" />
  ),
  'check-circulo': <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.2L6.3 12l1.5-1.5 2.7 2.7 5.7-5.7 1.5 1.5-7.2 7.2z" />,
  'x-circulo': <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.9 12.5l-1.4 1.4-2.5-2.5-2.5 2.5-1.4-1.4 2.5-2.5-2.5-2.5 1.4-1.4 2.5 2.5 2.5-2.5 1.4 1.4-2.5 2.5 2.5 2.5z" />,
} as const

export type NombreSolido = keyof typeof SOLIDOS

export function IconoSolido({ nombre, tamano = 16, className }: { nombre: NombreSolido; tamano?: number; className?: string }) {
  return (
    <svg className={className} width={tamano} height={tamano} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {SOLIDOS[nombre]}
    </svg>
  )
}

/** Medalla de excelencia del PAR+ (cinta + disco), como en el folleto. `gris` cuando no se alcanza ninguna. */
export type ColorMedalla = 'oro' | 'plata' | 'bronce' | 'ninguna'
export type CintaMedalla = 'grupo' | 'liderazgo'

export function MedallaIcono({ color, cinta, tamano = 44 }: { color: ColorMedalla; cinta: CintaMedalla; tamano?: number }) {
  return (
    <svg
      className={`medalla-icono medalla-icono--${color} medalla-icono--cinta-${cinta}`}
      width={tamano}
      height={tamano}
      viewBox="0 0 44 44"
      aria-hidden="true"
    >
      {/* Broche */}
      <rect className="medalla-icono__broche" x="13" y="2" width="18" height="5" rx="1.2" />
      {/* Cinta */}
      <path className="medalla-icono__cinta" d="M15 7h14v16l-7 4-7-4z" />
      {/* Disco con borde grabado */}
      <circle className="medalla-icono__borde" cx="22" cy="31" r="11.5" />
      <circle className="medalla-icono__disco" cx="22" cy="31" r="9.5" />
      <circle className="medalla-icono__brillo" cx="18.5" cy="27.5" r="3" />
    </svg>
  )
}
