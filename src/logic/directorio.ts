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

const conSegmentos = (lista: Directora[], ids: SegmentoId[]) =>
  lista.filter((d) => ids.every((id) => SEGMENTOS.find((s) => s.id === id)!.cumple(d)))

const normalizar = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export function etiquetaFiltro(grupo: keyof Filtros, valor: string): string {
  return GRUPOS_FILTRO.find((g) => g.id === grupo)?.opciones.find((o) => o.valor === valor)?.etiqueta ?? valor
}

/** Estado del segmentador: segmentos (intersección) + búsqueda por nombre o código + filtros adicionales. */
export function useDirectorio(sinDirectoras = false) {
  const todas = sinDirectoras ? [] : DIRECTORAS
  const [segmentos, setSegmentos] = useState<SegmentoId[]>([])
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState<Filtros>(SIN_FILTROS)

  const texto = normalizar(busqueda)
  const visibles = useMemo(
    () =>
      conSegmentos(todas, segmentos)
        .filter((d) => cumpleFiltros(d, filtros))
        .filter((d) => texto === '' || normalizar(d.nombre).includes(texto) || d.codigo.includes(texto.replace(/\s/g, ''))),
    [todas, segmentos, filtros, texto],
  )

  const aplicados = (Object.keys(filtros) as (keyof Filtros)[]).flatMap((g) => filtros[g].map((valor) => ({ grupo: g, valor })))
  const hayCriterios = segmentos.length > 0 || aplicados.length > 0 || texto !== ''

  return {
    todas,
    visibles,
    segmentos,
    busqueda,
    setBusqueda,
    filtros,
    setFiltros,
    aplicados,
    hayCriterios,
    alternarSegmento: (id: SegmentoId) => setSegmentos((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
    quitarFiltro: (grupo: keyof Filtros, valor: string) => setFiltros((f) => ({ ...f, [grupo]: f[grupo].filter((v) => v !== valor) })),
    /** Desde el Inicio: abre Mis Directoras con solo ese segmento activo. */
    elegirSegmento: (id: SegmentoId) => {
      setSegmentos([id])
      setFiltros(SIN_FILTROS)
      setBusqueda('')
    },
    limpiarTodo: () => {
      setSegmentos([])
      setFiltros(SIN_FILTROS)
      setBusqueda('')
    },
    /** Cuántas quedarían con estos filtros (para el botón de la hoja), con segmentos y búsqueda actuales. */
    contarCon: (f: Filtros) =>
      conSegmentos(todas, segmentos)
        .filter((d) => cumpleFiltros(d, f))
        .filter((d) => texto === '' || normalizar(d.nombre).includes(texto) || d.codigo.includes(texto.replace(/\s/g, ''))).length,
    /** Cuántas quedan si se suma (o mantiene) este segmento, con lo demás aplicado: anticipa el resultado. */
    cuantasCon: (id: SegmentoId) => {
      const ids = segmentos.includes(id) ? segmentos : [...segmentos, id]
      return conSegmentos(todas, ids).filter((d) => cumpleFiltros(d, filtros)).length
    },
  }
}

export type Directorio = ReturnType<typeof useDirectorio>
