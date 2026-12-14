// Directoras de la coordinación de la BDM. Datos de ejemplo: nombres, códigos y montos inventados.

export type EstadoPoderosa = 'proyecta' | 'en-camino' | 'no-proyecta'
export type SegmentoId = 'nueva' | 'cuadranteD' | 'poderosa'

export interface Directora {
  nombre: string
  codigo: string
  estatus: 'JNR' | 'SNR'
  /** Relación en la genealogía y de quién es hija . */
  relacion: 'Hija' | 'Hijo' | 'Nieta'
  de: string
  cuadrante: 'A' | 'B' | 'C' | 'D'
  potencialFormadora: boolean
  /** Nueva Directora: menos de 2 años como directora. */
  nueva: boolean
  /** Enganche PAR actual: N° de estrellas (0–6). */
  estrellas: number
  liderPoderosa: EstadoPoderosa
  /**
   * Campañas del año ya cerradas en las que calificó a Cuadrante A con su Grupo Personal.
   * Proyecta la Medalla de Gestión de Grupo Personal (PAR+: Oro 13/13 · Plata 11 · Bronce 9).
   */
  campanasCA: number
  /**
   * Campañas del año ya cerradas con el 60 % o más de sus directoras directas en Cuadrante A.
   * Proyecta la Medalla de Gestión de Liderazgo. `null` cuando no tiene directoras directas.
   */
  campanasLiderazgo: number | null
}

/** BDM que usa la propuesta (datos de ejemplo). */
export const BDM = { nombre: 'Allison', apellido: 'Paredes', coordinacion: 'Coordinación Lima Norte', codigo: '1100457823' }

/**
 * Los 3 segmentos de la metodología, al mismo nivel y excluyentes (se elige uno a la vez).
 * Etiquetas cortas como en el Figma (ND = Nueva Directora); la definición completa va en el tooltip.
 */
export const SEGMENTOS: { id: SegmentoId; etiqueta: string; definicion: string; cumple: (d: Directora) => boolean }[] = [
  { id: 'nueva', etiqueta: 'ND < 2 años', definicion: 'Nuevas Directoras: menos de 2 años como directora', cumple: (d) => d.nueva },
  { id: 'cuadranteD', etiqueta: 'Cuadrante D', definicion: 'Le faltan MRM y primeros pedidos', cumple: (d) => d.cuadrante === 'D' },
  { id: 'poderosa', etiqueta: 'Proyectan Líd. Poderosa', definicion: 'Proyectan ser Líder Poderosa este año', cumple: (d) => d.liderPoderosa === 'proyecta' },
]

export const TEXTO_PODEROSA: Record<EstadoPoderosa, string> = {
  proyecta: 'Proyecta',
  'en-camino': 'En camino',
  'no-proyecta': 'No proyecta',
}

export const DIRECTORAS: Directora[] = [
  { nombre: 'Rosa Cárdenas Puma', codigo: '2201845521', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 3, liderPoderosa: 'proyecta', campanasCA: 11, campanasLiderazgo: 9 },
  { nombre: 'Milagros Quispe Flores', codigo: '2201911687', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 2, liderPoderosa: 'en-camino', campanasCA: 10, campanasLiderazgo: 6 },
  { nombre: 'Daniela Izquierdo Ramos', codigo: '2202014155', estatus: 'JNR', relacion: 'Hija', de: 'Rosa C.', cuadrante: 'B', potencialFormadora: false, nueva: true, estrellas: 1, liderPoderosa: 'no-proyecta', campanasCA: 7, campanasLiderazgo: null },
  { nombre: 'Camila López Li', codigo: '2202051190', estatus: 'JNR', relacion: 'Nieta', de: 'Milagros Q.', cuadrante: 'D', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', campanasCA: 2, campanasLiderazgo: null },
  { nombre: 'Mauricio Ramírez Soto', codigo: '2201733408', estatus: 'SNR', relacion: 'Hijo', de: 'Gabriela M.', cuadrante: 'C', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'en-camino', campanasCA: 6, campanasLiderazgo: null },
  { nombre: 'Esmeralda Vega Torres', codigo: '2202098812', estatus: 'JNR', relacion: 'Nieta', de: 'Rosa C.', cuadrante: 'D', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', campanasCA: 1, campanasLiderazgo: null },
  { nombre: 'Patricia Huamán Rojas', codigo: '2201652290', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 4, liderPoderosa: 'proyecta', campanasCA: 11, campanasLiderazgo: 11 },
  { nombre: 'Lorena Castillo Paz', codigo: '2201988034', estatus: 'JNR', relacion: 'Hija', de: 'Patricia H.', cuadrante: 'A', potencialFormadora: true, nueva: true, estrellas: 2, liderPoderosa: 'en-camino', campanasCA: 9, campanasLiderazgo: null },
  { nombre: 'Gisela Mori Zapata', codigo: '2201577613', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'D', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'no-proyecta', campanasCA: 4, campanasLiderazgo: null },
  { nombre: 'Andrea Quispe Mamani', codigo: '2202110467', estatus: 'JNR', relacion: 'Nieta', de: 'Patricia H.', cuadrante: 'C', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', campanasCA: 3, campanasLiderazgo: null },
  { nombre: 'Verónica Ríos Salinas', codigo: '2201499150', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 5, liderPoderosa: 'proyecta', campanasCA: 11, campanasLiderazgo: 8 },
  { nombre: 'Brenda Salas Cueva', codigo: '2201866725', estatus: 'JNR', relacion: 'Nieta', de: 'Verónica R.', cuadrante: 'B', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'no-proyecta', campanasCA: 7, campanasLiderazgo: null },
  { nombre: 'Diana Cabrera Luján', codigo: '2202135579', estatus: 'JNR', relacion: 'Nieta', de: 'Verónica R.', cuadrante: 'D', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', campanasCA: 1, campanasLiderazgo: null },
  { nombre: 'Lucía Herrera Campos', codigo: '2201620948', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'B', potencialFormadora: false, nueva: false, estrellas: 2, liderPoderosa: 'en-camino', campanasCA: 9, campanasLiderazgo: 5 },
  { nombre: 'Mónica Lazo Ugarte', codigo: '2201904376', estatus: 'JNR', relacion: 'Hija', de: 'Lucía H.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 2, liderPoderosa: 'no-proyecta', campanasCA: 9, campanasLiderazgo: 4 },
  { nombre: 'Rosa Maldonado Ccori', codigo: '2201788261', estatus: 'JNR', relacion: 'Hija', de: 'Lucía H.', cuadrante: 'D', potencialFormadora: false, nueva: false, estrellas: 0, liderPoderosa: 'no-proyecta', campanasCA: 2, campanasLiderazgo: null },
  { nombre: 'Inés Ferrer Valdivia', codigo: '2201955103', estatus: 'JNR', relacion: 'Nieta', de: 'Mónica L.', cuadrante: 'C', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'no-proyecta', campanasCA: 5, campanasLiderazgo: null },
  { nombre: 'Paola Vásquez Neyra', codigo: '2201543389', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: false, nueva: false, estrellas: 3, liderPoderosa: 'en-camino', campanasCA: 10, campanasLiderazgo: null },
]
