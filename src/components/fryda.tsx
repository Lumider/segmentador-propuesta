import { useEffect, useRef, type ReactNode, type RefObject } from 'react'

/**
 * Componentes oficiales de FrYDA (web components `fry-*`, cargados en index.html desde el CDN)
 * envueltos para React. Cada wrapper traduce las props al atributo kebab-case que lee el componente
 * y suscribe sus eventos (`fryClick`, `fryChange`…) con addEventListener, porque React no conoce
 * eventos personalizados. Los nombres de las props son los de la documentación (Storybook de FrYDA).
 */

type Manejador = (e: CustomEvent) => void

/** Suscribe los eventos personalizados del web component; siempre llama a la última versión del manejador. */
function useEventos(ref: RefObject<HTMLElement | null>, eventos: Record<string, Manejador | undefined>) {
  const ultimos = useRef(eventos)
  ultimos.current = eventos
  const nombres = Object.keys(eventos).join(' ')
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const suscritos = nombres.split(' ').map((n) => {
      const f = (e: Event) => ultimos.current[n]?.(e as CustomEvent)
      el.addEventListener(n, f)
      return [n, f] as const
    })
    return () => suscritos.forEach(([n, f]) => el.removeEventListener(n, f))
  }, [ref, nombres])
}

/** Asigna una prop que recibe lista u objeto: los atributos HTML solo guardan texto. */
function usePropiedad(ref: RefObject<HTMLElement | null>, nombre: string, valor: unknown) {
  useEffect(() => {
    if (ref.current) (ref.current as unknown as Record<string, unknown>)[nombre] = valor
  }, [ref, nombre, valor])
}

/** Los booleanos van como atributo presente/ausente (React quita el atributo con `false`). */
const si = (v: boolean | undefined) => v || undefined

export type Jerarquia = 'primary' | 'secondary' | 'ghost' | 'link' | 'destructive'
export type Tamano = 'small' | 'medium' | 'large' | 'xlarge'
export type Intent = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'reactivated' | 'brand'

/* ---------- Button ---------- */
export function FryButton({
  hierarchy = 'primary',
  size = 'large',
  text,
  iconLeft,
  iconRight,
  fullWidth,
  disabled,
  className,
  onFryClick,
  children,
}: {
  hierarchy?: Jerarquia
  size?: Tamano
  text?: string
  /** Nombre completo del ícono de FrYDA, con variante (ej. "whatsapp-outline"). */
  iconLeft?: string
  iconRight?: string
  fullWidth?: boolean
  disabled?: boolean
  className?: string
  onFryClick?: () => void
  /** Contenido del slot cuando no se usa `text` (texto con otros elementos dentro). */
  children?: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  useEventos(ref, { fryClick: onFryClick })
  return (
    <fry-button
      ref={ref}
      className={className}
      hierarchy={hierarchy}
      size={size}
      text={text}
      icon-left={iconLeft}
      icon-right={iconRight}
      full-width={si(fullWidth)}
      disabled={si(disabled)}
    >
      {children}
    </fry-button>
  )
}

/* ---------- Button icon ---------- */
export function FryButtonIcon({
  hierarchy = 'primary',
  size = 'large',
  icon,
  accessibleLabel,
  className,
  onFryClick,
}: {
  hierarchy?: Jerarquia
  size?: Tamano
  icon: string
  /** Obligatoria: el botón solo-ícono no tiene texto visible. */
  accessibleLabel: string
  className?: string
  onFryClick?: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  useEventos(ref, { fryClick: onFryClick })
  return <fry-button-icon ref={ref} className={className} hierarchy={hierarchy} size={size} icon={icon} accessible-label={accessibleLabel} />
}

/* ---------- Chip (filter e input) ---------- */
export function FryChip({
  type = 'filter',
  label,
  name,
  value,
  checked,
  size = 'small',
  title,
  className,
  onFryChange,
  onFryChipDismiss,
}: {
  type?: 'choice' | 'filter' | 'input'
  label: string
  /** Agrupa el conjunto: en choice, los chips con el mismo name son excluyentes (radio). */
  name?: string
  value?: string
  checked?: boolean
  size?: 'small' | 'medium'
  /** Tooltip nativo con la definición del segmento. */
  title?: string
  className?: string
  onFryChange?: (detalle: { checked: boolean; value?: string }) => void
  onFryChipDismiss?: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  useEventos(ref, {
    fryChange: onFryChange && ((e) => onFryChange(e.detail)),
    fryChipDismiss: onFryChipDismiss,
  })
  return <fry-chip ref={ref} className={className} type={type} label={label} name={name} value={value} size={size} title={title} checked={si(checked)} />
}

/* ---------- Tag y Badge ---------- */
export function FryTag({ intent = 'neutral', variant = 'business', className, children }: { intent?: Intent; variant?: 'system' | 'business'; className?: string; children: ReactNode }) {
  return (
    <fry-tag className={className} intent={intent} variant={variant}>
      {children}
    </fry-tag>
  )
}

export function FryBadge({ intent = 'neutral', variant = 'business', className, children }: { intent?: Intent; variant?: 'dot' | 'system' | 'business'; className?: string; children?: ReactNode }) {
  return (
    <fry-badge className={className} intent={intent} variant={variant}>
      {children}
    </fry-badge>
  )
}

/* ---------- Icon e Illustration ---------- */
export function FryIcon({ name, size = 24, color, className }: { name: string; size?: number | string; /** Token CSS completo (ej. "--fry-s-color-content-neutral-strong") o color literal. */ color?: string; className?: string }) {
  return <fry-icon className={className} name={name} size={size} color={color} aria-hidden="true" />
}

export function FryIllustration({ name, size = 120, className }: { name: string; size?: number | string; className?: string }) {
  return <fry-illustration className={className} name={name} size={size} />
}

/* ---------- Searchbar ---------- */
export function FrySearchbar({
  value,
  placeholder,
  name,
  className,
  onFryInput,
  onFryClear,
}: {
  value: string
  placeholder?: string
  name?: string
  className?: string
  /** Señal en vivo al teclear (sin debounce). */
  onFryInput?: (valor: string) => void
  onFryClear?: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  useEventos(ref, {
    fryInput: onFryInput && ((e) => onFryInput(e.detail.value)),
    fryClear: onFryClear,
  })
  return <fry-searchbar ref={ref} className={className} value={value} placeholder={placeholder} name={name} keyboard-mode="search" />
}

/* ---------- Accordion ---------- */
export function FryAccordion({
  expanded,
  slot,
  className,
  header,
  onFryToggle,
  children,
}: {
  expanded?: boolean
  /** Para colocarlo en el pie de una Card Business: slot="card-footer". */
  slot?: string
  className?: string
  /** Contenido del header (slot "header"); si es texto se usa como título. */
  header: ReactNode
  onFryToggle?: (expanded: boolean) => void
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  useEventos(ref, { fryToggle: onFryToggle && ((e) => onFryToggle(e.detail.expanded)) })
  return (
    <fry-accordion ref={ref} className={className} slot={slot} expanded={si(expanded)}>
      <span slot="header">{header}</span>
      {children}
    </fry-accordion>
  )
}

/* ---------- Card Business ---------- */
export function FryCardBusiness({ selected, className, children }: { selected?: boolean; className?: string; children: ReactNode }) {
  return (
    <fry-card-business className={className} selected={si(selected)}>
      {children}
    </fry-card-business>
  )
}

/* ---------- Snackbar ---------- */
export function FrySnackbar({ tone = 'info', message, className }: { tone?: 'info' | 'success' | 'warning' | 'danger'; message: string; className?: string }) {
  return <fry-snackbar className={className} tone={tone} message={message} action-type="dismiss" />
}

/* ---------- Footer ---------- */
export interface EnlaceFooter {
  label: string
  href: string
  target?: string
}

export function FryFooter({
  copyright,
  companyInfo,
  legalInfo,
  version,
  links,
  onFryFooterLinkClick,
}: {
  copyright: string
  companyInfo: string
  legalInfo: string
  version: string
  /** Enlaces de política legal (mín. 3, máx. 6). */
  links: EnlaceFooter[]
  onFryFooterLinkClick?: (detalle: { originalEvent?: Event; href?: string; label?: string }) => void
}) {
  const ref = useRef<HTMLElement>(null)
  usePropiedad(ref, 'links', links)
  useEventos(ref, { fryFooterLinkClick: onFryFooterLinkClick && ((e) => onFryFooterLinkClick(e.detail)) })
  return <fry-footer ref={ref} copyright={copyright} company-info={companyInfo} legal-info={legalInfo} version={version} />
}

/* ---------- Header ---------- */
export function FryHeader({
  bagCount = 0,
  menuOpen,
  logo,
  onFryMenuClick,
  onFryBagClick,
}: {
  bagCount?: number
  /** Alterna el ícono hamburguesa ↔ X según el side menu externo. */
  menuOpen?: boolean
  /** Enlace del logo (home). */
  logo?: { href?: string }
  onFryMenuClick?: () => void
  onFryBagClick?: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  usePropiedad(ref, 'logo', logo)
  useEventos(ref, { fryMenuClick: onFryMenuClick, fryBagClick: onFryBagClick })
  return <fry-header ref={ref} type="main" bag-count={bagCount} menu-open={si(menuOpen)} />
}

/* ---------- Tipos JSX de las etiquetas fry-* ---------- */
type ElementoFry = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & Record<string, unknown>

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'fry-button': ElementoFry
      'fry-button-icon': ElementoFry
      'fry-chip': ElementoFry
      'fry-tag': ElementoFry
      'fry-badge': ElementoFry
      'fry-icon': ElementoFry
      'fry-illustration': ElementoFry
      'fry-searchbar': ElementoFry
      'fry-accordion': ElementoFry
      'fry-card-business': ElementoFry
      'fry-snackbar': ElementoFry
      'fry-footer': ElementoFry
      'fry-header': ElementoFry
    }
  }
}
