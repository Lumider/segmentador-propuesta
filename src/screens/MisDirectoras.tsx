import { useEffect, useRef, useState } from 'react'
import { SEGMENTOS } from '../data/directoras'
import { CardDirectora, FilaDirectora } from '../components/CardDirectora'
import { FryBadge, FryButton, FryChip, FrySearchbar } from '../components/fryda'
import { HojaInferior } from '../components/HojaInferior'
import { Pie } from '../components/Pie'
import { etiquetaFiltro, GRUPOS_FILTRO, SIN_FILTROS, type Directorio, type Filtros } from '../logic/directorio'
import { corteBreve } from '../logic/formato'
import { usePropuesta } from '../logic/propuesta'
import ilustracion from '../assets/mis-directoras/directoras.png'

interface Props {
  dir: Directorio
  abierta: string | null
  setAbierta: (codigo: string | null) => void
  onVerComo: (codigo: string) => void
  onRegresar: () => void
  avisar: (texto: string) => void
}

/**
 * Mis Directoras de la BDM: segmentador de las directoras de su coordinación, según el Figma
 * "Segmentador BDM" y con los componentes oficiales de FrYDA: cabecera (Button link "Regresar" + corte,
 * título con la ilustración del Figma, Searchbar + Button "Filtrar"), fila de Chips choice (excluyentes) sobre el
 * lienzo y la lista de Cards Business desplegables. Una sola card abierta a la vez.
 */
export function MisDirectoras({ dir, abierta, setAbierta, onVerComo, onRegresar, avisar }: Props) {
  const [filtrando, setFiltrando] = useState(false)
  const { todas, visibles, aplicados } = dir
  const n = visibles.length
  const filaSegmentos = useRef<HTMLDivElement>(null)
  const propuesta = usePropuesta()
  const Item = propuesta === 'B' ? FilaDirectora : CardDirectora

  // Al elegir un segmento, la fila de chips lo deja a la vista completo.
  useEffect(() => {
    const fila = filaSegmentos.current
    const i = SEGMENTOS.findIndex((s) => s.id === dir.segmento)
    const chip = i >= 0 ? (fila?.children[i] as HTMLElement | undefined) : undefined
    if (fila && chip) fila.scrollTo({ left: chip.offsetLeft - fila.offsetLeft - 24, behavior: 'smooth' })
  }, [dir.segmento])

  return (
    <main className="pantalla">
      <header className="cabecera">
        <div className="cabecera__barra">
          <FryButton hierarchy="link" size="medium" text="Regresar" iconLeft="chevron-left-outline" onFryClick={onRegresar} />
          <p className="caption-book cabecera__corte">{corteBreve()}</p>
        </div>

        <div className="cabecera__encabezado">
          <div className="cabecera__texto">
            <h1 className="title-l-demi">Mis Directoras</h1>
            <p className="body-s-book cabecera__descripcion">
              {todas.length > 0 ? `Las ${todas.length} directoras de tu coordinación.` : 'Aquí verás a las directoras de tu coordinación.'}
            </p>
          </div>
          {/* Ilustración 3D del Figma (agenda de directoras). Va como imagen propia: el inventario de
              Illustration de FrYDA no la incluye (su "medal-01" es una medalla, no la agenda del diseño). */}
          <img className="cabecera__ilustracion" src={ilustracion} alt="" width={80} height={80} />
        </div>

        {todas.length > 0 && (
          <div className="cabecera__busqueda">
            <FrySearchbar
              value={dir.busqueda}
              placeholder="Buscar por nombre o código"
              name="busqueda"
              className="cabecera__buscador"
              onFryInput={dir.setBusqueda}
              onFryClear={() => dir.setBusqueda('')}
            />
            {/* El Button de FrYDA no trae contador: va como Badge system dentro del slot del botón. */}
            <FryButton hierarchy="secondary" size="large" onFryClick={() => setFiltrando(true)}>
              Filtrar
              {aplicados.length > 0 && (
                <FryBadge variant="system" intent="neutral" className="cabecera__contador">
                  <span aria-label={`${aplicados.length} filtros aplicados`}>{aplicados.length}</span>
                </FryBadge>
              )}
            </FryButton>
          </div>
        )}
      </header>

      {todas.length === 0 ? (
        <Vacio titulo="Aún no tienes directoras en tu coordinación" texto="Cuando te asignen directoras, aparecerán aquí. Los datos se actualizan cada hora." />
      ) : (
        <section className="resultados" aria-label="Directoras">
          {/* Chips choice de FrYDA: un mismo name los hace excluyentes (solo un segmento a la vez). */}
          <div className="segmentos" role="radiogroup" aria-label="Segmentos" ref={filaSegmentos}>
            {SEGMENTOS.map((s) => (
              <FryChip key={s.id} type="choice" name="segmento" value={s.id} size="small" label={s.etiqueta} title={s.definicion} checked={dir.segmento === s.id} onFryChange={() => dir.elegirSegmento(s.id)} />
            ))}
          </div>

          {aplicados.length > 0 && (
            <div className="aplicados">
              <FryButton hierarchy="link" size="small" text="Limpiar" onFryClick={() => dir.setFiltros(SIN_FILTROS)} />
              {aplicados.map((a) => (
                <FryChip key={`${a.grupo}-${a.valor}`} type="input" size="small" checked label={etiquetaFiltro(a.grupo, a.valor)} onFryChipDismiss={() => dir.quitarFiltro(a.grupo, a.valor)} />
              ))}
            </div>
          )}

          {/* El conteo solo aparece cuando hay algún criterio: sin filtros la lista habla sola (Figma). */}
          {dir.hayCriterios && (
            <div className="resultados__contador" aria-live="polite">
              <p className="body-s-book">
                <b className="body-s-demi">{n === 1 ? '1 directora' : `${n} directoras`}</b>
                <span className="texto-sutil"> de {todas.length}</span>
              </p>
              <FryButton hierarchy="link" size="small" text="Limpiar todo" onFryClick={dir.limpiarTodo} />
            </div>
          )}

          {n === 0 ? (
            <Vacio
              titulo="No hay directoras con esta combinación"
              texto="Prueba con otro nombre o quita algún filtro."
              accion={<FryButton text="Limpiar todo" hierarchy="secondary" size="medium" onFryClick={dir.limpiarTodo} />}
            />
          ) : (
            <ul className={`lista ${propuesta === 'B' ? 'lista--filas' : ''}`}>
              {visibles.map((d) => (
                <Item
                  key={d.codigo}
                  d={d}
                  abierta={abierta === d.codigo}
                  onAlternar={() => setAbierta(abierta === d.codigo ? null : d.codigo)}
                  onVerComo={() => onVerComo(d.codigo)}
                  avisar={avisar}
                />
              ))}
            </ul>
          )}
        </section>
      )}

      {filtrando && <HojaFiltros dir={dir} onCerrar={() => setFiltrando(false)} />}
      <Pie avisar={avisar} />
    </main>
  )
}

function Vacio({ titulo, texto, accion }: { titulo: string; texto: string; accion?: React.ReactNode }) {
  return (
    <div className="vacio">
      <p className="title-s-demi">{titulo}</p>
      <p className="body-s-book texto-suave">{texto}</p>
      {accion}
    </div>
  )
}

/** Hoja "Filtrar": se eligen con calma y se aplican al confirmar. El botón anticipa cuántas quedan. */
function HojaFiltros({ dir, onCerrar }: { dir: Directorio; onCerrar: () => void }) {
  const [borrador, setBorrador] = useState<Filtros>(dir.filtros)
  const n = dir.contarCon(borrador)
  const alternar = (g: keyof Filtros, v: string) =>
    setBorrador((f) => ({ ...f, [g]: f[g].includes(v) ? f[g].filter((x) => x !== v) : [...f[g], v] }))

  return (
    <HojaInferior
      titulo="Filtrar"
      onCerrar={onCerrar}
      pie={
        <>
          <FryButton text="Limpiar" hierarchy="secondary" fullWidth className="hoja__accion" onFryClick={() => setBorrador(SIN_FILTROS)} />
          <FryButton
            text={n === 0 ? 'Sin resultados' : n === 1 ? 'Ver 1 directora' : `Ver ${n} directoras`}
            fullWidth
            className="hoja__accion"
            onFryClick={() => {
              dir.setFiltros(borrador)
              onCerrar()
            }}
          />
        </>
      }
    >
      {GRUPOS_FILTRO.map((g) => (
        <fieldset key={g.id} className="grupo-filtro">
          <legend className="body-s-demi">{g.titulo}</legend>
          <div className="grupo-filtro__opciones">
            {g.opciones.map((o) => (
              <FryChip key={o.valor} type="filter" size="small" label={o.etiqueta} checked={borrador[g.id].includes(o.valor)} onFryChange={() => alternar(g.id, o.valor)} />
            ))}
          </div>
        </fieldset>
      ))}
      <p className="caption-book texto-sutil">Se suman al segmento elegido. Dentro de un mismo grupo basta con cumplir una opción.</p>
    </HojaInferior>
  )
}
