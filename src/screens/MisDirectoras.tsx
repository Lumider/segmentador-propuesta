import { useEffect, useRef, useState } from 'react'
import { SEGMENTOS } from '../data/directoras'
import { CardDirectora, FilaDirectora } from '../components/CardDirectora'
import { Boton, Buscador, ChipAplicado, ChipFiltro, Enlace } from '../components/Controles'
import { HojaInferior } from '../components/HojaInferior'
import { Icono } from '../components/Icono'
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
 * "Segmentador BDM": cabecera (Regresar + corte, título con ilustración, buscador + Filtrar),
 * fila de segmentos sobre el lienzo y la lista de cards desplegables. Una sola card abierta a la vez.
 */
export function MisDirectoras({ dir, abierta, setAbierta, onVerComo, onRegresar, avisar }: Props) {
  const [filtrando, setFiltrando] = useState(false)
  const { todas, visibles, aplicados } = dir
  const n = visibles.length
  const filaSegmentos = useRef<HTMLDivElement>(null)
  const propuesta = usePropuesta()
  const Item = propuesta === 'B' ? FilaDirectora : CardDirectora

  // Si se llega con un segmento activo (desde el Inicio), la fila de chips lo muestra completo.
  useEffect(() => {
    const fila = filaSegmentos.current
    const chip = fila?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (fila && chip) fila.scrollTo({ left: chip.offsetLeft - fila.offsetLeft - 24, behavior: 'smooth' })
  }, [dir.segmentos])

  return (
    <main className="pantalla">
      <header className="cabecera">
        <div className="cabecera__barra">
          <button type="button" className="regresar" onClick={onRegresar}>
            <Icono nombre="chevron-izquierda" tamano={20} />
            Regresar
          </button>
          <p className="caption-book cabecera__corte">{corteBreve()}</p>
        </div>

        <div className="cabecera__encabezado">
          <div className="cabecera__texto">
            <h1 className="title-l-demi">Mis Directoras</h1>
            <p className="body-s-book cabecera__descripcion">
              {todas.length > 0 ? `Las ${todas.length} directoras de tu coordinación.` : 'Aquí verás a las directoras de tu coordinación.'}
            </p>
          </div>
          {/* Ilustración 3D del set FrYDA (sustituta: el Figma usa "medal-01", no descargable desde esta sesión). */}
          <img className="cabecera__ilustracion" src={ilustracion} alt="" width={80} height={80} />
        </div>

        {todas.length > 0 && (
          <div className="cabecera__busqueda">
            <Buscador valor={dir.busqueda} onCambio={dir.setBusqueda} placeholder="Buscar por nombre o código" />
            <button type="button" className={`boton boton--secundario boton--large ${aplicados.length ? 'boton--con-contador' : ''}`} onClick={() => setFiltrando(true)}>
              <span>Filtrar</span>
              {aplicados.length > 0 && <span className="contador" aria-label={`${aplicados.length} filtros aplicados`}>{aplicados.length}</span>}
            </button>
          </div>
        )}
      </header>

      {todas.length === 0 ? (
        <Vacio titulo="Aún no tienes directoras en tu coordinación" texto="Cuando te asignen directoras, aparecerán aquí. Los datos se actualizan cada hora." />
      ) : (
        <section className="resultados" aria-label="Directoras">
          <div className="segmentos" role="group" aria-label="Segmentos" ref={filaSegmentos}>
            {SEGMENTOS.map((s) => (
              <ChipFiltro key={s.id} etiqueta={s.etiqueta} ayuda={s.definicion} seleccionado={dir.segmentos.includes(s.id)} onClick={() => dir.alternarSegmento(s.id)} />
            ))}
          </div>

          {aplicados.length > 0 && (
            <div className="aplicados">
              <Enlace texto="Limpiar" onClick={() => dir.setFiltros(SIN_FILTROS)} />
              {aplicados.map((a) => (
                <ChipAplicado key={`${a.grupo}-${a.valor}`} etiqueta={etiquetaFiltro(a.grupo, a.valor)} onQuitar={() => dir.quitarFiltro(a.grupo, a.valor)} />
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
              <Enlace texto="Limpiar todo" onClick={dir.limpiarTodo} />
            </div>
          )}

          {n === 0 ? (
            <Vacio
              titulo="No hay directoras con esta combinación"
              texto={dir.segmentos.length > 1 ? 'Ninguna cumple todos los segmentos a la vez. Prueba quitando uno.' : 'Prueba con otro nombre o quita algún filtro.'}
              accion={<Boton texto="Limpiar todo" jerarquia="secundario" tamano="medium" onClick={dir.limpiarTodo} />}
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
      <Pie />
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
          <Boton texto="Limpiar" jerarquia="secundario" ancho onClick={() => setBorrador(SIN_FILTROS)} />
          <Boton
            texto={n === 0 ? 'Sin resultados' : n === 1 ? 'Ver 1 directora' : `Ver ${n} directoras`}
            ancho
            onClick={() => {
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
              <ChipFiltro key={o.valor} etiqueta={o.etiqueta} seleccionado={borrador[g.id].includes(o.valor)} onClick={() => alternar(g.id, o.valor)} />
            ))}
          </div>
        </fieldset>
      ))}
      <p className="caption-book texto-sutil">Se suman a los segmentos. Dentro de un mismo grupo basta con cumplir una opción.</p>
    </HojaInferior>
  )
}
