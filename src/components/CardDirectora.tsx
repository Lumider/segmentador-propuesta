import type { Directora } from '../data/directoras'
import { TEXTO_PODEROSA } from '../data/directoras'
import { campanasCerradas, CAMPANAS_ANIO, medallaProyectada, REQUISITO_MEDALLA, type Medalla } from '../logic/medallas'
import { Badge, Boton, Tag, type IntentTag } from './Controles'
import { MedallaIcono, type CintaMedalla, type ColorMedalla } from './Icono'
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

/** Color de cada medalla con los intents del Tag Business: Oro warning (dorado) · Plata info · Bronce brand. */
const INTENT_MEDALLA: Record<Medalla, IntentTag> = { Oro: 'warning', Plata: 'info', Bronce: 'brand' }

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
 *   Ver avance ⌄  → PAR, Líder Poderosa y medallas de gestión.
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
 *   SNR | Hija de Gabriela M.
 *   Nombre  [Nueva]              [A] ⌄
 * El estatus y de quién es hija quedan a la vista sin desplegar, igual que en la Propuesta A.
 * Toda la fila despliega el detalle, sin un "Ver avance" aparte. Dentro está el botón para entrar a su vista.
 */
export function FilaDirectora({ d, abierta, onAlternar, onVerComo }: Props) {
  const panel = `detalle-${d.codigo}`
  const primerNombre = d.nombre.split(' ')[0]
  return (
    <li className={`card card--fila ${abierta ? 'card--abierta' : ''}`}>
      <button type="button" className="fila__cabecera" aria-expanded={abierta} aria-controls={panel} onClick={onAlternar}>
        <span className="fila__texto">
          <span className="caption-book card__relacion">
            {d.estatus} | {d.relacion} de {d.de}
          </span>
          <span className="fila__nombre">
            <b className="body-m-demi">{d.nombre}</b>
            {d.nueva && <Badge intent="neutral">Nueva</Badge>}
          </span>
        </span>
        <Tag intent={INTENT_CUADRANTE[d.cuadrante]} cuadrado>
          <span aria-label={`Cuadrante ${d.cuadrante}`}>{d.cuadrante}</span>
        </Tag>
        <Icono nombre="chevron-abajo" className="card__chevron" />
      </button>

      <div className="card__panel" id={panel} role="region" aria-label={`Detalle de ${d.nombre}`} inert={!abierta}>
        <div className="card__panel-recorte">
          <div className="card__panel-interior fila__interior">
            <Detalle d={d} />
            <Boton texto={`Entrar como ${primerNombre}`} jerarquia="secundario" tamano="medium" icono="flecha-derecha" ancho onClick={onVerComo} />
          </div>
        </div>
      </div>
    </li>
  )
}

/** Detalle de la directora (igual en las dos propuestas): PAR, Líder Poderosa, medallas de gestión y código. */
function Detalle({ d }: { d: Directora }) {
  const cerradas = campanasCerradas()
  const medallas = [
    { etiqueta: 'Gestión de Grupo Personal', cumplidas: d.campanasCA, criterio: 'en Cuadrante A', cinta: 'grupo' as CintaMedalla },
    { etiqueta: 'Gestión de Liderazgo', cumplidas: d.campanasLiderazgo, criterio: 'con 60 % de hijas en A', cinta: 'liderazgo' as CintaMedalla },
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

      <section className="card__medallas" aria-label="Medallas de gestión">
        <p className="body-s-demi">Medallas de gestión</p>
        <p className="caption-book card__ayuda">
          Proyección al cierre del año · Oro {REQUISITO_MEDALLA.Oro}, Plata {REQUISITO_MEDALLA.Plata} y Bronce {REQUISITO_MEDALLA.Bronce} de {CAMPANAS_ANIO} campañas
        </p>
        <ul>
          {medallas.map(({ etiqueta, cumplidas, criterio, cinta }) => (
            <li key={etiqueta} className="medalla">
              <span className="caption-book medalla__etiqueta">{etiqueta}</span>
              <MedallaObtenida cumplidas={cumplidas} cerradas={cerradas} criterio={criterio} cinta={cinta} />
            </li>
          ))}
        </ul>
      </section>

      <p className="caption-book card__ayuda">Cód. {d.codigo} · {LECTURA_CUADRANTE[d.cuadrante]}</p>
    </>
  )
}

/**
 * Medalla que la directora tiene proyectada: el dibujo de la medalla (Oro, Plata o Bronce, como en el
 * folleto PAR+) con su nombre y las campañas cumplidas. Gris con "Sin medalla" cuando ya no alcanza el Bronce.
 */
function MedallaObtenida({ cumplidas, cerradas, criterio, cinta }: { cumplidas: number | null; cerradas: number; criterio: string; cinta: CintaMedalla }) {
  if (cumplidas === null) {
    return (
      <span className="medalla__cuerpo">
        <MedallaIcono color="ninguna" cinta={cinta} />
        <span className="medalla__texto">
          <Badge intent="neutral">No aplica</Badge>
          <span className="caption-book card__ayuda">Todavía no tiene directoras directas a su cargo</span>
        </span>
      </span>
    )
  }
  const medalla = medallaProyectada(cumplidas, cerradas)
  const color: ColorMedalla = medalla ? (medalla.toLowerCase() as ColorMedalla) : 'ninguna'
  return (
    <span className="medalla__cuerpo" aria-label={medalla ? `Medalla de ${medalla}` : 'Sin medalla'}>
      <MedallaIcono color={color} cinta={cinta} />
      <span className="medalla__texto">
        {medalla ? (
          <Badge intent={INTENT_MEDALLA[medalla]}>Medalla de {medalla}</Badge>
        ) : (
          <Badge intent="neutral">Sin medalla</Badge>
        )}
        <span className="caption-book card__ayuda">
          {cumplidas} de {cerradas} campañas {criterio}
        </span>
      </span>
    </span>
  )
}
