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

type IntentBanner = 'success' | 'warning' | 'danger'

/**
 * Banner con lo que le falta para lograr Cuadrante A, con cantidades exactas
 * (como en la documentación BDM: "Le faltan S/1,700 y 1 PPED para lograr CA.").
 */
export function bannerCuadrante(d: Directora): { intent: IntentBanner; texto: string } {
  const { ventaGP, pped } = d.metas
  const faltaVenta = Math.max(0, ventaGP.meta - ventaGP.real)
  const faltaPped = Math.max(0, pped.meta - pped.real)
  const ppedTxt = `${faltaPped} PPED`
  if (faltaVenta === 0 && faltaPped === 0) return { intent: 'success', texto: 'Logró Cuadrante A en esta campaña.' }
  if (faltaVenta > 0 && faltaPped > 0)
    return { intent: 'danger', texto: `Le faltan ${dinero(faltaVenta)} y ${ppedTxt} para lograr CA.` }
  if (faltaVenta > 0) return { intent: 'warning', texto: `Le faltan ${dinero(faltaVenta)} de venta para lograr CA.` }
  return { intent: 'warning', texto: `Le ${faltaPped === 1 ? 'falta' : 'faltan'} ${ppedTxt} para lograr CA.` }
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
 *   Nombre Apellido
 *   [banner con lo que le falta para CA]
 *   Ver avance ⌄  → PAR, Líder Poderosa, metas de la campaña y "Entrar como".
 * Lo esencial queda siempre a la vista (patrón Accordion de FrYDA). Una sola abierta a la vez.
 */
export function CardDirectora({ d, abierta, onAlternar, onVerComo }: Props) {
  const nombre = d.nombre.split(' ')[0]
  const panel = `avance-${d.codigo}`
  const banner = bannerCuadrante(d)
  const metas = [
    { etiqueta: 'Venta GP', m: d.metas.ventaGP, dinero: true },
    { etiqueta: 'Activas', m: d.metas.activas },
    { etiqueta: 'Primeros pedidos (PPED)', m: d.metas.pped },
    { etiqueta: 'Reactivas', m: d.metas.reactivas },
    { etiqueta: 'Retenidas', m: d.metas.retenidas },
  ]

  return (
    <li className={`card ${abierta ? 'card--abierta' : ''}`}>
      <div className="card__cuerpo">
        <div className="card__nivel">
          <span className="body-s-book card__relacion">
            {d.estatus} | {d.relacion} de {d.de}
          </span>
          {d.nueva && <Badge intent="neutral">Nueva</Badge>}
          {d.potencialFormadora && <Badge intent="brand">P. Formadora</Badge>}
        </div>
        <div className="card__titulo">
          <h2 className="body-m-demi card__nombre">{d.nombre}</h2>
          <Tag intent={INTENT_CUADRANTE[d.cuadrante]} cuadrado>
            <span aria-label={`Cuadrante ${d.cuadrante}`}>{d.cuadrante}</span>
          </Tag>
        </div>
        <p className={`banner banner--${banner.intent} body-s-demi`}>{banner.texto}</p>
      </div>

      <button type="button" className="card__acordeon" aria-expanded={abierta} aria-controls={panel} onClick={onAlternar}>
        <span className="body-m-demi">Ver avance</span>
        <Icono nombre="chevron-abajo" className="card__chevron" />
      </button>

      <div className="card__panel" id={panel} role="region" aria-label={`Avance de ${d.nombre}`} inert={!abierta}>
        <div className="card__panel-recorte">
          <div className="card__panel-interior">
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

            <Boton texto={`Entrar como ${nombre}`} icono="flecha-derecha" ancho onClick={onVerComo} />
          </div>
        </div>
      </div>
    </li>
  )
}
