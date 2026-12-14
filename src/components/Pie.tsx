import { FryFooter } from './fryda'

/** Enlaces legales del Footer de FrYDA (mín. 3). En la demo no navegan: se avisa con el snackbar. */
const ENLACES = [
  { label: 'Política de Privacidad', href: '#/politica-de-privacidad' },
  { label: 'Política de Cookies', href: '#/politica-de-cookies' },
  { label: 'Términos de servicio', href: '#/terminos-de-servicio' },
]

/** Footer oficial de FrYDA: isotipo, datos legales, políticas y versión. El mismo en todas las pantallas. */
export function Pie({ avisar }: { avisar?: (texto: string) => void }) {
  return (
    <FryFooter
      copyright="©2026 Yanbal"
      companyInfo="UNIQUE S.A."
      legalInfo="20100102413"
      version="Versión v2.0"
      links={ENLACES}
      onFryFooterLinkClick={(detalle) => {
        detalle.originalEvent?.preventDefault()
        avisar?.(`${detalle.label ?? 'Este enlace'} no forma parte de esta propuesta`)
      }}
    />
  )
}
