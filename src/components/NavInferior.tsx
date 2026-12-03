import inicio from '../assets/nav/nav-house.svg'
import negocio from '../assets/nav/nav-briefcase.svg'
import grupos from '../assets/nav/nav-users.svg'
import programas from '../assets/nav/nav-award.svg'
import formaciones from '../assets/nav/nav-formaciones.svg'
import type { Ruta } from '../App'

const ITEMS: { etiqueta: string; icono: string; ruta?: Ruta }[] = [
  { etiqueta: 'Inicio', icono: inicio, ruta: '/' },
  { etiqueta: 'Mi Negocio', icono: negocio },
  { etiqueta: 'Mis Grupos', icono: grupos, ruta: '/mis-grupos' },
  { etiqueta: 'Programas', icono: programas },
  { etiqueta: 'Formaciones', icono: formaciones },
]

/** Barra inferior de la app. Inicio y Mis Grupos navegan; el resto avisa que está fuera de la propuesta. */
export function NavInferior({ ruta, ir, avisar }: { ruta: Ruta; ir: (r: Ruta) => void; avisar: (t: string) => void }) {
  return (
    <nav className="nav" aria-label="Navegación principal">
      {ITEMS.map((i) => {
        const activo = i.ruta === ruta
        return (
          <button
            type="button"
            key={i.etiqueta}
            className={`nav__item ${activo ? 'nav__item--activo' : ''}`}
            aria-current={activo ? 'page' : undefined}
            onClick={() => (i.ruta ? ir(i.ruta) : avisar(`${i.etiqueta} no forma parte de esta propuesta`))}
          >
            <span className="nav__icono" style={{ maskImage: `url("${i.icono}")`, WebkitMaskImage: `url("${i.icono}")` }} />
            {i.etiqueta}
          </button>
        )
      })}
    </nav>
  )
}
