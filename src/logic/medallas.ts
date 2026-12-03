import { campanaDe } from '../data/calendario'

/** Medallas de excelencia del PAR+ (Perú 2026). Valen igual para Grupo Personal y Liderazgo. */
export type Medalla = 'Oro' | 'Plata' | 'Bronce'

export const CAMPANAS_ANIO = 13

/** Campañas cumplidas (de 13) que exige cada medalla, según las bases del PAR+. */
export const REQUISITO_MEDALLA: Record<Medalla, number> = { Oro: 13, Plata: 11, Bronce: 9 }

/** Campañas del año ya cerradas: de la C1 a la anterior a la actual. */
export function campanasCerradas(hoy = new Date()): number {
  return campanaDe(hoy).campana - 1
}

/**
 * Medalla que la directora todavía puede lograr al cierre del año: cada campaña ya cerrada
 * sin cumplir descuenta del máximo de 13. Si falló más de 4, ya no alcanza ni el Bronce.
 */
export function medallaProyectada(cumplidas: number, cerradas: number): Medalla | null {
  const alcanzables = CAMPANAS_ANIO - Math.max(0, cerradas - cumplidas)
  if (alcanzables >= REQUISITO_MEDALLA.Oro) return 'Oro'
  if (alcanzables >= REQUISITO_MEDALLA.Plata) return 'Plata'
  if (alcanzables >= REQUISITO_MEDALLA.Bronce) return 'Bronce'
  return null
}
