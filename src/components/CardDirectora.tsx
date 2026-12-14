import type { Directora } from '../data/directoras'
import { TEXTO_PODEROSA } from '../data/directoras'
import { campanaDe } from '../data/calendario'
import { campanasCerradas, medallaProyectada, type Medalla } from '../logic/medallas'
import { Badge, Boton, Tag, type IntentTag } from './Controles'
import { Icono, IconoSolido, type NombreSolido } from './Icono'

/** Cuadrante con los intents del Tag Business de FrYDA: A success · B info · C warning · D danger. */
export const INTENT_CUADRANTE: Record<Directora['cuadrante'], IntentTag> = { A: 'success', B: 'info', C: 'warning', D: 'danger' }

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
 * Card de directora según el Figma "Segmentador BDM" (Card Business + Accordion de FrYDA):
 *   SNR | Hija de Gabriela M.
 *   Nombre Apellido (subrayado: al tocarlo se entra a su vista, impostación)      [A]
 *   [ Contactar ]  (llamar)  (copiar código)
 *   ─────────────────────────────────────────
 *   Ver avance ⌄  → Enganche PAR, Líd. Poderosa, PPed, MRM y medallas de gestión.
 * Lo esencial queda siempre a la vista. Una sola card abierta a la vez.
 */
export function CardDirectora({ d, abierta, onAlternar, onVerComo, avisar }: Props) {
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
          <TagCuadrante cuadrante={d.cuadrante} />
        </div>
        <Acciones d={d} avisar={avisar} />
      </div>

      <button type="button" className="card__acordeon" aria-expanded={abierta} aria-controls={panel} onClick={onAlternar}>
        <span className="body-s-demi">Ver avance</span>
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
 * Toda la fila despliega el detalle, sin un "Ver avance" aparte. Dentro están las acciones y "Entrar como".
 */
export function FilaDirectora({ d, abierta, onAlternar, onVerComo, avisar }: Props) {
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
        <TagCuadrante cuadrante={d.cuadrante} />
        <Icono nombre="chevron-abajo" className="card__chevron" />
      </button>

      <div className="card__panel" id={panel} role="region" aria-label={`Detalle de ${d.nombre}`} inert={!abierta}>
        <div className="card__panel-recorte">
          <div className="card__panel-interior fila__interior">
            <Acciones d={d} avisar={avisar} />
            <Detalle d={d} />
            <Boton texto={`Entrar como ${primerNombre}`} jerarquia="secundario" tamano="medium" icono="flecha-derecha" ancho onClick={onVerComo} />
          </div>
        </div>
      </div>
    </li>
  )
}

function TagCuadrante({ cuadrante }: { cuadrante: Directora['cuadrante'] }) {
  return (
    <Tag intent={INTENT_CUADRANTE[cuadrante]} cuadrado>
      <span aria-label={`Cuadrante ${cuadrante}: ${LECTURA_CUADRANTE[cuadrante]}`} title={LECTURA_CUADRANTE[cuadrante]}>
        {cuadrante}
      </span>
    </Tag>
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
      <Boton
        texto="Contactar"
        jerarquia="secundario"
        tamano="medium"
        icono="whatsapp"
        iconoAntes
        ancho
        onClick={() => avisar(`Escribir a ${primerNombre} por WhatsApp no forma parte de esta propuesta`)}
      />
      <button
        type="button"
        className="boton-icono boton-icono--borde"
        aria-label={`Llamar a ${primerNombre}`}
        onClick={() => avisar(`Llamar a ${primerNombre} no forma parte de esta propuesta`)}
      >
        <Icono nombre="llamar" tamano={18} />
      </button>
      <button type="button" className="boton-icono boton-icono--borde" aria-label={`Copiar el código de ${primerNombre}`} onClick={copiar}>
        <Icono nombre="copiar" tamano={18} />
      </button>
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
        <Dato icono="estrella" tono="estrella" etiqueta={`Enganche PAR C${campana}`} valor={`NE${d.estrellas}`} ayuda={`Nivel de Estrella ${d.estrellas} de 6`} />
        <Dato icono="trofeo" tono="trofeo" etiqueta="Líd. Poderosa" valor={TEXTO_PODEROSA[d.liderPoderosa]} />
        <Dato icono={cumplePped ? 'check-circulo' : 'x-circulo'} tono={cumplePped ? 'ok' : 'no'} etiqueta="PPed" valor={cumplePped ? 'Cumple' : 'No cumple'} ayuda="Primeros pedidos de la campaña" />
        <Dato icono={cumpleMrm ? 'check-circulo' : 'x-circulo'} tono={cumpleMrm ? 'ok' : 'no'} etiqueta="MRM" valor={cumpleMrm ? 'Cumple' : 'No cumple'} ayuda="Meta de venta mínima del Grupo Personal" />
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

/** Una línea "Etiqueta: valor" del avance, con ícono sólido opcional a la izquierda. */
function Dato({ icono, tono, etiqueta, valor, ayuda }: { icono?: NombreSolido; tono?: string; etiqueta: string; valor: string; ayuda?: string }) {
  return (
    <li className="avance__item" title={ayuda}>
      {icono && <IconoSolido nombre={icono} className={`avance__icono avance__icono--${tono}`} />}
      <span className="body-s-book">{etiqueta}:</span>
      <b className="body-s-demi">{valor}</b>
    </li>
  )
}
