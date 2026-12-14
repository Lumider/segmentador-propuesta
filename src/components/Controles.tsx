import type { ReactNode } from 'react'
import { Icono, type NombreIcono } from './Icono'

/* Button (FrYDA): primario o secundario, tamaño large (48) o medium (40), píldora. */
export function Boton({
  texto,
  jerarquia = 'primario',
  tamano = 'large',
  ancho = false,
  icono,
  iconoAntes = false,
  onClick,
}: {
  texto: string
  jerarquia?: 'primario' | 'secundario'
  tamano?: 'large' | 'medium'
  ancho?: boolean
  icono?: NombreIcono
  /** El ícono va a la izquierda del texto (icon left del Button de FrYDA). */
  iconoAntes?: boolean
  onClick?: () => void
}) {
  const svg = icono && <Icono nombre={icono} tamano={tamano === 'large' ? 20 : 18} />
  return (
    <button type="button" className={`boton boton--${jerarquia} boton--${tamano} ${ancho ? 'boton--ancho' : ''}`} onClick={onClick}>
      {iconoAntes && svg}
      <span>{texto}</span>
      {!iconoAntes && svg}
    </button>
  )
}

/* Chip tipo Filter (FrYDA): se marca y desmarca; seleccionado lleva check. Small = 32 px. */
export function ChipFiltro({
  etiqueta,
  seleccionado,
  onClick,
  tamano = 'small',
  ayuda,
}: {
  etiqueta: string
  seleccionado: boolean
  onClick: () => void
  tamano?: 'small' | 'medium'
  ayuda?: string
}) {
  return (
    <button
      type="button"
      className={`chip chip--${tamano} ${seleccionado ? 'chip--seleccionado' : ''}`}
      aria-pressed={seleccionado}
      title={ayuda}
      onClick={onClick}
    >
      {seleccionado && <Icono nombre="check" tamano={16} />}
      {etiqueta}
    </button>
  )
}

/* Chip tipo Input (FrYDA): filtro aplicado que se quita con la X. */
export function ChipAplicado({ etiqueta, onQuitar }: { etiqueta: string; onQuitar: () => void }) {
  return (
    <button type="button" className="chip chip--small chip--seleccionado chip--input" onClick={onQuitar} aria-label={`Quitar filtro ${etiqueta}`}>
      {etiqueta}
      <Icono nombre="cerrar" tamano={16} />
    </button>
  )
}

export type IntentTag = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand'

/* Tag Business (FrYDA): estático, una línea, máximo 25 caracteres. */
export function Tag({ intent, children, cuadrado = false }: { intent: IntentTag; children: ReactNode; cuadrado?: boolean }) {
  return <span className={`tag tag--${intent} ${cuadrado ? 'tag--cuadrado' : ''}`}>{children}</span>
}

/* Badge Business: etiqueta corta dentro de una fila (Nueva, Formadora). */
export function Badge({ intent, children }: { intent: IntentTag; children: ReactNode }) {
  return <span className={`badge tag--${intent}`}>{children}</span>
}

/* Business Progress bar (FrYDA): 16 px, píldora. Verde solo al llegar a la meta. */
export function BarraProgreso({ valor, completa }: { valor: number; completa: boolean }) {
  return (
    <span className={`barra ${completa ? 'barra--completa' : ''}`} aria-hidden="true">
      <span className="barra__avance" style={{ width: `${Math.max(0, Math.min(100, valor))}%` }} />
    </span>
  )
}

/* Searchbar (FrYDA): ícono de lupa, texto y botón para borrar cuando hay algo escrito. */
export function Buscador({ valor, onCambio, placeholder }: { valor: string; onCambio: (v: string) => void; placeholder: string }) {
  return (
    <label className="buscador">
      <Icono nombre="buscar" tamano={22} />
      <input type="search" value={valor} placeholder={placeholder} onChange={(e) => onCambio(e.target.value)} aria-label={placeholder} enterKeyHint="search" />
      {valor && (
        <button type="button" className="buscador__borrar" onClick={() => onCambio('')} aria-label="Borrar búsqueda">
          <Icono nombre="cerrar" tamano={16} />
        </button>
      )}
    </label>
  )
}

/* Link de texto (FrYDA: content/action/link): subrayado, para acciones secundarias como "Limpiar". */
export function Enlace({ texto, onClick }: { texto: string; onClick: () => void }) {
  return (
    <button type="button" className="enlace" onClick={onClick}>
      {texto}
    </button>
  )
}
