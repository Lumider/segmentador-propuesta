import { useMemo, useState } from 'react'
import { DIRECTORAS, SEGMENTOS, TEXTO_PODEROSA, type Directora, type EstadoPoderosa, type SegmentoId } from '../data/directoras'

/** Filtros adicionales de la hoja "Filtrar". Dentro de un grupo basta con cumplir una opción. */
export type Filtros = {
  estatus: string[]
  cuadrante: string[]
  par: string[]
  poderosa: string[]
}

export const SIN_FILTROS: Filtros = { estatus: [], cuadrante: [], par: [], poderosa: [] }

export const GRUPOS_FILTRO: { id: keyof Filtros; titulo: string; opciones: { valor: string; etiqueta: string }[] }[] = [
  { id: 'estatus', titulo: 'Status', opciones: [{ valor: 'JNR', etiqueta: 'Junior' }, { valor: 'SNR', etiqueta: 'Senior' }] },
  { id: 'cuadrante', titulo: 'Cuadrante', opciones: ['A', 'B', 'C', 'D'].map((c) => ({ valor: c, etiqueta: `Cuadrante ${c}` })) },
  {
    id: 'par',
    titulo: 'Enganche PAR actual',
    opciones: [
      { valor: '0', etiqueta: 'Sin estrella' },
      { valor: '1-2', etiqueta: '1 a 2 estrellas' },
      { valor: '3+', etiqueta: '3 o más' },
    ],
  },
  {
    id: 'poderosa',
    titulo: 'Líder Poderosa',
    opciones: (['proyecta', 'en-camino', 'no-proyecta'] as EstadoPoderosa[]).map((v) => ({ valor: v, etiqueta: TEXTO_PODEROSA[v] })),
  },
]

const rangoPar = (e: number) => (e === 0 ? '0' : e <= 2 ? '1-2' : '3+')

function cumpleFiltros(d: Directora, f: Filtros): boolean {
  return (
    (f.estatus.length === 0 || f.estatus.includes(d.estatus)) &&
    (f.cuadrante.length === 0 || f.cuadrante.includes(d.cuadrante)) &&
    (f.par.length === 0 || f.par.includes(rangoPar(d.estrellas))) &&
    (f.poderosa.length === 0 || f.poderosa.includes(d.liderPoderosa))
  )
}

/** Un solo segmento activo (los chips son excluyentes); sin segmento pasan todas. */
const conSegmento = (lista: Directora[], id: SegmentoId | null) =>
  id === null ? lista : lista.filter((d) => SEGMENTOS.find((s) => s.id === id)!.cumple(d))

const normalizar = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export function etiquetaFiltro(grupo: keyof Filtros, valor: string): string {
  return GRUPOS_FILTRO.find((g) => g.id === grupo)?.opciones.find((o) => o.valor === valor)?.etiqueta ?? valor
}

/** Estado del segmentador: un segmento (excluyente) + búsqueda por nombre o código + filtros adicionales. */
export function useDirectorio(sinDirectoras = false) {
  const todas = sinDirectoras ? [] : DIRECTORAS
  const [segmento, setSegmento] = useState<SegmentoId | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState<Filtros>(SIN_FILTROS)

  const texto = normalizar(busqueda)
  const visibles = useMemo(
    () =>
      conSegmento(todas, segmento)
        .filter((d) => cumpleFiltros(d, filtros))
        .filter((d) => texto === '' || normalizar(d.nombre).includes(texto) || d.codigo.includes(texto.replace(/\s/g, ''))),
    [todas, segmento, filtros, texto],
  )

  const aplicados = (Object.keys(filtros) as (keyof Filtros)[]).flatMap((g) => filtros[g].map((valor) => ({ grupo: g, valor })))
  const hayCriterios = segmento !== null || aplicados.length > 0 || texto !== ''

  return {
    todas,
    visibles,
    segmento,
    busqueda,
    setBusqueda,
    filtros,
    setFiltros,
    aplicados,
    hayCriterios,
    /** El Chip choice de FrYDA no se desmarca al volver a tocarlo: el segmento se quita con "Limpiar todo". */
    elegirSegmento: (id: SegmentoId) => setSegmento(id),
    quitarFiltro: (grupo: keyof Filtros, valor: string) => setFiltros((f) => ({ ...f, [grupo]: f[grupo].filter((v) => v !== valor) })),
    limpiarTodo: () => {
      setSegmento(null)
      setFiltros(SIN_FILTROS)
      setBusqueda('')
    },
    /** Cuántas quedarían con estos filtros (para el botón de la hoja), con el segmento y la búsqueda actuales. */
    contarCon: (f: Filtros) =>
      conSegmento(todas, segmento)
        .filter((d) => cumpleFiltros(d, f))
        .filter((d) => texto === '' || normalizar(d.nombre).includes(texto) || d.codigo.includes(texto.replace(/\s/g, ''))).length,
  }
}

export type Directorio = ReturnType<typeof useDirectorio>
