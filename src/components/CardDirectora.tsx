import type { Directora } from '../data/directoras'
import { TEXTO_PODEROSA } from '../data/directoras'
import { campanaDe } from '../data/calendario'
import { campanasCerradas, medallaProyectada, type Medalla } from '../logic/medallas'
import { FryAccordion, FryBadge, FryButton, FryButtonIcon, FryCardBusiness, FryIcon, FryTag, type Intent } from './fryda'

/** Cuadrante con los intents del Tag Business de FrYDA: A success · B info · C warning · D danger. */
export const INTENT_CUADRANTE: Record<Directora['cuadrante'], Intent> = { A: 'success', B: 'info', C: 'warning', D: 'danger' }

/** Qué significa cada cuadrante (MRM × primeros pedidos). */
export const LECTURA_CUADRANTE: Record<Directora['cuadrante'], string> = {
  A: 'Cumple MRM y primeros pedidos',
  B: 'Cumple MRM, le faltan primeros pedidos',
  C: 'Cumple primeros pedidos, le falta MRM',
  D: 'Le faltan MRM y primeros pedidos',
}

interface Props {
  d: Directora
  abierta: boolean
  onAlternar: () => void
  onVerComo: () => void
  /** Snackbar del shell: las acciones de contacto no forman parte de la propuesta. */
  avisar: (texto: string) => void
}

/**
 * Card de directora según el Figma "Segmentador BDM", con los componentes oficiales de FrYDA:
 * Card Business (body + Accordion en el footer), Tag y Badge Business, Button y Button icon.
 *   SNR | Hija de Gabriela M.
 *   Nombre Apellido (subrayado: al tocarlo se entra a su vista, impostación)      [A]
 *   [ Contactar ]  (llamar)  (copiar código)
 *   ─────────────────────────────────────────
 *   Ver avance ⌄  → Enganche PAR, Líd. Poderosa, PPed, MRM y medallas de gestión.
 * Lo esencial queda siempre a la vista. Una sola card abierta a la vez (el padre controla `expanded`).
 */
export function CardDirectora({ d, abierta, onAlternar, onVerComo, avisar }: Props) {
  return (
    <li>
      <FryCardBusiness selected={abierta}>
        <div slot="card-body" className="card__cuerpo">
          <div className="card__nivel">
            <span className="body-s-book card__relacion">
              {d.estatus} | {d.relacion} de {d.de}
            </span>
            {d.nueva && <FryBadge intent="neutral">Nueva</FryBadge>}
          </div>
          <div className="card__titulo">
            <h2 className="body-m-demi">
              <button type="button" className="card__nombre" onClick={onVerComo} aria-label={`Entrar como ${d.nombre}`}>
                {d.nombre}
              </button>
            </h2>
            <TagCuadrante cuadrante={d.cuadrante} />
          </div>
          <Acciones d={d} avisar={avisar} />
        </div>

        <FryAccordion slot="card-footer" expanded={abierta} header="Ver avance" onFryToggle={onAlternar}>
          <div className="card__panel" role="region" aria-label={`Avance de ${d.nombre}`}>
            <Detalle d={d} />
          </div>
        </FryAccordion>
      </FryCardBusiness>
    </li>
  )
}

/**
 * Propuesta B · fila compacta (como la Opción 5 de 4m-propuestas, sin semáforo ni tag Formadora):
 *   SNR | Hija de Gabriela M.
 *   Nombre  [Nueva]              [A] ⌄
 * Es un Accordion de FrYDA dentro de la Card Business: toda la fila (su header) despliega el detalle,
 * sin un "Ver avance" aparte. Dentro están las acciones y "Entrar como".
 */
export function FilaDirectora({ d, abierta, onAlternar, onVerComo, avisar }: Props) {
  const primerNombre = d.nombre.split(' ')[0]
  return (
    <li>
      <FryCardBusiness selected={abierta}>
        <FryAccordion
          slot="card-footer"
          expanded={abierta}
          onFryToggle={onAlternar}
          header={
            <span className="fila__cabecera">
              <span className="fila__texto">
                <span className="caption-book card__relacion">
                  {d.estatus} | {d.relacion} de {d.de}
                </span>
                <span className="fila__nombre">
                  <b className="body-m-demi">{d.nombre}</b>
                  {d.nueva && <FryBadge intent="neutral">Nueva</FryBadge>}
                </span>
              </span>
              <TagCuadrante cuadrante={d.cuadrante} />
            </span>
          }
        >
          <div className="card__panel fila__interior" role="region" aria-label={`Detalle de ${d.nombre}`}>
            <Acciones d={d} avisar={avisar} />
            <Detalle d={d} />
            <FryButton text={`Entrar como ${primerNombre}`} hierarchy="secondary" size="medium" iconRight="arrow-right-outline" fullWidth onFryClick={onVerComo} />
          </div>
        </FryAccordion>
      </FryCardBusiness>
    </li>
  )
}

function TagCuadrante({ cuadrante }: { cuadrante: Directora['cuadrante'] }) {
  return (
    <FryTag intent={INTENT_CUADRANTE[cuadrante]} className="card__cuadrante">
      <span aria-label={`Cuadrante ${cuadrante}: ${LECTURA_CUADRANTE[cuadrante]}`} title={LECTURA_CUADRANTE[cuadrante]}>
        {cuadrante}
      </span>
    </FryTag>
  )
}

/**
 * Acciones de la card (Figma): Contactar por WhatsApp, llamar y copiar el código.
 * Sin backend ni teléfonos en la demo: WhatsApp y llamar avisan; copiar sí copia el código real.
 */
function Acciones({ d, avisar }: { d: Directora; avisar: (t: string) => void }) {
  const primerNombre = d.nombre.split(' ')[0]
  const copiar = () => {
    const ok = () => avisar(`Código ${d.codigo} copiado`)
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(d.codigo).then(ok, () => avisar(`Código: ${d.codigo}`))
    else avisar(`Código: ${d.codigo}`)
  }
  return (
    <div className="card__acciones">
      <FryButton
        text="Contactar"
        hierarchy="secondary"
        size="medium"
        iconLeft="whatsapp-outline"
        fullWidth
        className="card__contactar"
        onFryClick={() => avisar(`Escribir a ${primerNombre} por WhatsApp no forma parte de esta propuesta`)}
      />
      <FryButtonIcon
        hierarchy="secondary"
        size="medium"
        icon="call-outline"
        accessibleLabel={`Llamar a ${primerNombre}`}
        onFryClick={() => avisar(`Llamar a ${primerNombre} no forma parte de esta propuesta`)}
      />
      <FryButtonIcon hierarchy="secondary" size="medium" icon="copy-outline" accessibleLabel={`Copiar el código de ${primerNombre}`} onFryClick={copiar} />
    </div>
  )
}

/** "Medalla de Oro" / "Sin medalla": la que aún proyecta lograr al cierre del año. */
const textoMedalla = (m: Medalla | null) => (m ? `Medalla de ${m}` : 'Sin medalla')

/**
 * Detalle del avance (igual en las dos propuestas), con el formato "Dato: valor" del Figma:
 * Enganche PAR de la campaña, Líd. Poderosa, PPed y MRM (los dos ejes del cuadrante) y,
 * separadas por una línea, las Medallas de Gestión de GP y de Liderazgo que proyecta.
 */
function Detalle({ d }: { d: Directora }) {
  const { campana } = campanaDe(new Date())
  const cerradas = campanasCerradas()
  // El cuadrante resume los dos ejes: A cumple ambos, B solo MRM, C solo PPed, D ninguno.
  const cumpleMrm = d.cuadrante === 'A' || d.cuadrante === 'B'
  const cumplePped = d.cuadrante === 'A' || d.cuadrante === 'C'
  const gp = medallaProyectada(d.campanasCA, cerradas)
  const liderazgo = d.campanasLiderazgo === null ? 'No aplica' : textoMedalla(medallaProyectada(d.campanasLiderazgo, cerradas))

  return (
    <>
      <ul className="avance">
        <Dato icono="star-filled" color={COLOR_ESTRELLA} etiqueta={`Enganche PAR C${campana}`} valor={`NE${d.estrellas}`} ayuda={`Nivel de Estrella ${d.estrellas} de 6`} />
        <Dato icono="trophy-filled" color={COLOR_TROFEO} etiqueta="Líd. Poderosa" valor={TEXTO_PODEROSA[d.liderPoderosa]} />
        <Dato icono={cumplePped ? 'check-circle-filled' : 'close-circle-filled'} color={cumplePped ? COLOR_OK : COLOR_NO} etiqueta="PPed" valor={cumplePped ? 'Cumple' : 'No cumple'} ayuda="Primeros pedidos de la campaña" />
        <Dato icono={cumpleMrm ? 'check-circle-filled' : 'close-circle-filled'} color={cumpleMrm ? COLOR_OK : COLOR_NO} etiqueta="MRM" valor={cumpleMrm ? 'Cumple' : 'No cumple'} ayuda="Meta de venta mínima del Grupo Personal" />
      </ul>

      <section className="avance__medallas" aria-label="Medallas de gestión">
        <p className="body-s-demi">Medallas de gestión</p>
        <ul className="avance" title="Medalla que proyecta al cierre del año: Oro 13, Plata 11 y Bronce 9 de 13 campañas">
          <Dato etiqueta="Gestión de GP" valor={textoMedalla(gp)} ayuda={`${d.campanasCA} de ${cerradas} campañas en Cuadrante A`} />
          <Dato
            etiqueta="Gestión de Lid."
            valor={liderazgo}
            ayuda={d.campanasLiderazgo === null ? 'Todavía no tiene directoras directas a su cargo' : `${d.campanasLiderazgo} de ${cerradas} campañas con 60 % de hijas en A`}
          />
        </ul>
      </section>
    </>
  )
}

/* Colores de los íconos del avance: tokens semánticos de FrYDA que el Icon acepta por nombre. */
const COLOR_ESTRELLA = '--fry-s-color-content-action-ghost-default'
const COLOR_TROFEO = '--fry-s-color-content-feedback-warning-base'
const COLOR_OK = '--fry-s-color-content-feedback-success-base'
const COLOR_NO = '--fry-s-color-content-feedback-danger-base'

/** Una línea "Etiqueta: valor" del avance, con ícono sólido (filled) de FrYDA opcional a la izquierda. */
function Dato({ icono, color, etiqueta, valor, ayuda }: { icono?: string; color?: string; etiqueta: string; valor: string; ayuda?: string }) {
  return (
    <li className="avance__item" title={ayuda}>
      {icono && <FryIcon name={icono} size={16} color={color} className="avance__icono" />}
      <span className="body-s-book">{etiqueta}:</span>
      <b className="body-s-demi">{valor}</b>
    </li>
  )
}
