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

const NIVEL = { JNR: 'Directora Junior', SNR: 'Directora Senior' } as const
const avance = (real: number, meta: number) => (meta ? Math.round((real / meta) * 100) : 0)

interface Props {
  d: Directora
  abierta: boolean
  onAlternar: () => void
  onVerComo: () => void
}

/**
 * Card Business desplegable (patrón Accordion de FrYDA: lo esencial siempre a la vista).
 * Cerrada: semáforo, nombre, Nueva/Formadora y cuadrante. Abierta: cuadrante explicado, PAR,
 * Líder Poderosa, metas de la campaña y la entrada a su vista. Sin botones de contacto.
 */
export function CardDirectora({ d, abierta, onAlternar, onVerComo }: Props) {
  const nombre = d.nombre.split(' ')[0]
  const panel = `panel-${d.codigo}`
  const metas = [
    { etiqueta: 'Venta GP', m: d.metas.ventaGP, dinero: true },
    { etiqueta: 'Activas', m: d.metas.activas },
    { etiqueta: 'Primeros pedidos', m: d.metas.pped },
    { etiqueta: 'Reactivas', m: d.metas.reactivas },
    { etiqueta: 'Retenidas', m: d.metas.retenidas },
  ]

  return (
    <li className={`card ${abierta ? 'card--abierta' : ''}`}>
      <button type="button" className="card__cabecera" aria-expanded={abierta} aria-controls={panel} onClick={onAlternar}>
        <span className={`semaforo semaforo--${d.cuadrante}`} aria-hidden="true" />
        <span className="card__identidad">
          <span className="body-m-demi card__nombre">{d.nombre}</span>
          {(d.nueva || d.potencialFormadora) && (
            <span className="card__badges">
              {d.nueva && <Badge intent="neutral">Nueva</Badge>}
              {d.potencialFormadora && <Badge intent="brand">Formadora</Badge>}
            </span>
          )}
        </span>
        <Tag intent={INTENT_CUADRANTE[d.cuadrante]} cuadrado>
          <span aria-label={`Cuadrante ${d.cuadrante}`}>{d.cuadrante}</span>
        </Tag>
        <Icono nombre="chevron-abajo" className="card__chevron" />
      </button>

      <div className="card__panel" id={panel} role="region" aria-label={`Detalle de ${d.nombre}`} inert={!abierta}>
        <div className="card__panel-recorte">
        <div className="card__panel-interior">
          <div className="card__fila card__cuadrante">
            <Tag intent={INTENT_CUADRANTE[d.cuadrante]}>{`Cuadrante ${d.cuadrante}`}</Tag>
            <span className="body-s-book">{LECTURA_CUADRANTE[d.cuadrante]}</span>
          </div>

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
                const pct = avance(m.real, m.meta)
                const ok = m.real >= m.meta
                const real = esDinero ? dinero(m.real) : String(m.real)
                const meta = esDinero ? dinero(m.meta) : String(m.meta)
                return (
                  <li key={etiqueta} className="meta">
                    <span className="meta__fila">
                      <span className="caption-book meta__etiqueta">{etiqueta}</span>
                      <span className="meta__valor" aria-label={`${etiqueta}: ${real} de ${meta}`}>
                        <span className="caption-demi">{real}</span>
                        <span className="caption-book"> / {meta}</span>
                      </span>
                    </span>
                    <BarraProgreso valor={pct} completa={ok} />
                  </li>
                )
              })}
            </ul>
          </section>

          <p className="caption-book card__ayuda">
            {NIVEL[d.estatus]} · {d.relacion} de {d.de} · Cód. {d.codigo}
          </p>

          <Boton texto={`Entrar como ${nombre}`} icono="flecha-derecha" ancho onClick={onVerComo} />
        </div>
        </div>
      </div>
    </li>
  )
}
