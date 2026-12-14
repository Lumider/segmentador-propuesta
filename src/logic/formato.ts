import { campanaDe } from '../data/calendario'

/** Monto en soles, como en los prototipos: "S/1,700". */
export function dinero(monto: number): string {
  return 'S/' + Math.round(monto).toLocaleString('en-US')
}

/** Corte de datos para la cabecera: "C13 - S2 | Actualizado 09:30 a.m.". */
export function corte(fecha = new Date()): string {
  const { campana, semana } = campanaDe(fecha)
  return `C${campana} - S${semana} | Actualizado 09:30 a.m.`
}

/** Corte breve, como en la cabecera de Mis Directoras del Figma: "C13 - S2". */
export function corteBreve(fecha = new Date()): string {
  const { campana, semana } = campanaDe(fecha)
  return `C${campana} - S${semana}`
}
