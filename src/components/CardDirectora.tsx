import type { Directora } from '../data/directoras'
import { TEXTO_PODEROSA } from '../data/directoras'
import { dinero } from '../logic/formato'
import { BarraProgreso, Badge, Boton, Tag, type IntentTag } from './Controles'
import { Estrella, Icono } from './Icono'

/** Cuadrante con los intents del Tag Business de FrYDA: A success · B info · C warning · D danger. */
export const INTENT_CUADRANTE: Record<Directora['cuadrante'], IntentTag> = { A: 'success', B: 'info', C: 'warning', D: 'danger' }

/** Qué significa cada cuadrante (MRM × primeros pedidos). */
export const LECTURA_CUADRANTE: Record<Directora['cuadrante'], string> = {
  A: 'Cumple MRM y primeros pedidos',
  B: 'Cumple MRM, le faltan primeros pedidos',
  C: 'Cumple primeros pedidos, le falta MRM',
  D: 'Le faltan MRM y primeros pedidos',
}

const avance = (real: number, meta: number) => (meta ? Math.round((real / meta) * 100) : 0)

interface Props {
  d: Directora
  abierta: boolean
  onAlternar: () => void
  onVerComo: () => void
}

/**
 * Card de directora con el formato de la documentación BDM:
 *   SNR | Hija de Gabriela M.
 *   Nombre Apellido (subrayado: al tocarlo se entra a su vista, impostación)
 *   Ver avance ⌄  → PAR, Líder Poderosa y metas de la campaña.
 * Lo esencial queda siempre a la vista (patrón Accordion de FrYDA). Una sola abierta a la vez.
 */
export function CardDirectora({ d, abierta, onAlternar, onVerComo }: Props) {
  const panel = `avance-${d.codigo}`

  return (
    <li className={`card ${abierta ? 'card--abierta' : ''}`}>
      <div className="card__cuerpo">
        <div className="card__nivel">
          <span className="body-s-book card__relacion">
            {d.estatus} | {d.relacion} de {d.de}
          </span>
          {d.nueva && <Badge intent="neutral">Nueva</Badge>}
        </div>
        <div className="card__titulo">
          <h2 className="body-m-demi">
            <button type="button" className="card__nombre" onClick={onVerComo} aria-label={`Entrar como ${d.nombre}`}>
              {d.nombre}
            </button>
          </h2>
          <Tag intent={INTENT_CUADRANTE[d.cuadrante]} cuadrado>
            <span aria-label={`Cuadrante ${d.cuadrante}`}>{d.cuadrante}</span>
          </Tag>
        </div>
      </div>

      <button type="button" className="card__acordeon" aria-expanded={abierta} aria-controls={panel} onClick={onAlternar}>
        <span className="body-m-demi">Ver avance</span>
        <Icono nombre="chevron-abajo" className="card__chevron" />
      </button>

      <div className="card__panel" id={panel} role="region" aria-label={`Avance de ${d.nombre}`} inert={!abierta}>
        <div className="card__panel-recorte">
          <div className="card__panel-interior">
            <Detalle d={d} />
          </div>
        </div>
      </div>
    </li>
  )
}

/**
 * Propuesta B · fila compacta (como la Opción 5 de 4m-propuestas, sin semáforo ni tag Formadora):
 *   Nombre  [Nueva]              [A] ⌄
 * Toda la fila despliega el detalle, sin un "Ver avance" aparte. Dentro está el botón para entrar a su vista.
 */
export function FilaDirectora({ d, abierta, onAlternar, onVerComo }: Props) {
  const panel = `detalle-${d.codigo}`
  const primerNombre = d.nombre.split(' ')[0]
  return (
    <li className={`card card--fila ${abierta ? 'card--abierta' : ''}`}>
      <button type="button" className="fila__cabecera" aria-expanded={abierta} aria-controls={panel} onClick={onAlternar}>
        <span className="fila__nombre">
          <b className="body-m-demi">{d.nombre}</b>
          {d.nueva && <Badge intent="neutral">Nueva</Badge>}
        </span>
        <Tag intent={INTENT_CUADRANTE[d.cuadrante]} cuadrado>
          <span aria-label={`Cuadrante ${d.cuadrante}`}>{d.cuadrante}</span>
        </Tag>
        <Icono nombre="chevron-abajo" className="card__chevron" />
      </button>

      <div className="card__panel" id={panel} role="region" aria-label={`Detalle de ${d.nombre}`} inert={!abierta}>
        <div className="card__panel-recorte">
          <div className="card__panel-interior fila__interior">
            <p className="body-s-book card__relacion">
              {d.estatus} | {d.relacion} de {d.de}
            </p>
            <Detalle d={d} />
            <Boton texto={`Entrar como ${primerNombre}`} jerarquia="secundario" tamano="medium" icono="flecha-derecha" ancho onClick={onVerComo} />
          </div>
        </div>
      </div>
    </li>
  )
}

/** Detalle de la directora (igual en las dos propuestas): PAR, Líder Poderosa, metas y código. */
function Detalle({ d }: { d: Directora }) {
  const metas = [
    { etiqueta: 'Venta GP', m: d.metas.ventaGP, dinero: true },
    { etiqueta: 'Activas', m: d.metas.activas },
    { etiqueta: 'Primeros pedidos (PPED)', m: d.metas.pped },
    { etiqueta: 'Reactivas', m: d.metas.reactivas },
    { etiqueta: 'Retenidas', m: d.metas.retenidas },
  ]

  return (
    <>
      <dl className="card__datos">
        <div>
          <dt className="caption-book">Enganche PAR</dt>
          <dd className="card__estrellas" aria-label={`${d.estrellas} de 6 estrellas`}>
            {Array.from({ length: 6 }, (_, i) => (
              <Estrella key={i} llena={i < d.estrellas} />
            ))}
          </dd>
        </div>
        <div>
          <dt className="caption-book">Líder Poderosa</dt>
          <dd className={`body-s-demi poderosa poderosa--${d.liderPoderosa}`}>{TEXTO_PODEROSA[d.liderPoderosa]}</dd>
        </div>
      </dl>

      <section className="card__metas" aria-label="Metas de la campaña">
        <p className="body-s-demi">Metas de la campaña</p>
        <p className="caption-book card__ayuda">Avance real vs. proyección</p>
        <ul>
          {metas.map(({ etiqueta, m, dinero: esDinero }) => {
            const real = esDinero ? dinero(m.real) : String(m.real)
            const meta = esDinero ? dinero(m.meta) : String(m.meta)
            return (
              <li key={etiqueta} className="meta">
                <span className="meta__fila">
                  <span className="caption-book meta__etiqueta">{etiqueta}</span>
                  <span className="meta__valor" aria-label={`${etiqueta}: ${real} de ${meta}`}>
                    <span className="caption-demi">{real}</span>
                    <span className="caption-book"> de {meta}</span>
                  </span>
                </span>
                <BarraProgreso valor={avance(m.real, m.meta)} completa={m.real >= m.meta} />
              </li>
            )
          })}
        </ul>
      </section>

      <p className="caption-book card__ayuda">Cód. {d.codigo} · {LECTURA_CUADRANTE[d.cuadrante]}</p>
    </>
  )
}
