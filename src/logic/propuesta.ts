import { useSyncExternalStore } from 'react'

/** Propuestas de Mis Directoras que se comparan. Se eligen en el menú hamburguesa. */
export const PROPUESTAS = [
  { id: 'A', titulo: 'Propuesta A', detalle: 'Cards con "Ver avance" desplegable' },
  { id: 'B', titulo: 'Propuesta B', detalle: 'Lista compacta: toca la fila para ver su detalle' },
] as const

export type PropuestaId = (typeof PROPUESTAS)[number]['id']

const CLAVE = 'segmentador:propuesta'
const avisos = new Set<() => void>()

/** ?propuesta=b en la URL manda; si no, la última elegida; si no, la A. */
function leer(): PropuestaId {
  const url = new URLSearchParams(window.location.search).get('propuesta')?.toUpperCase()
  if (url === 'A' || url === 'B') return url
  try {
    return localStorage.getItem(CLAVE) === 'B' ? 'B' : 'A'
  } catch {
    return 'A'
  }
}

let actual: PropuestaId = leer()

export function elegirPropuesta(id: PropuestaId): void {
  actual = id
  try {
    localStorage.setItem(CLAVE, id)
  } catch {
    // sin localStorage la elección vive solo en memoria
  }
  avisos.forEach((f) => f())
}

export function usePropuesta(): PropuestaId {
  return useSyncExternalStore(
    (f) => {
      avisos.add(f)
      return () => avisos.delete(f)
    },
    () => actual,
  )
}
