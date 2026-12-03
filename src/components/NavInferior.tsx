import inicio from '../assets/nav/nav-house.svg'
import negocio from '../assets/nav/nav-briefcase.svg'
import grupos from '../assets/nav/nav-users.svg'
import programas from '../assets/nav/nav-award.svg'
import formaciones from '../assets/nav/nav-formaciones.svg'

const ITEMS = [
  { etiqueta: 'Inicio', icono: inicio },
  { etiqueta: 'Mi Negocio', icono: negocio },
  { etiqueta: 'Mis Grupos', icono: grupos, activo: true },
  { etiqueta: 'Programas', icono: programas },
  { etiqueta: 'Formaciones', icono: formaciones },
]

/** Barra inferior de la app. En esta propuesta solo "Mis Grupos" está activa. */
export function NavInferior() {
  return (
    <nav className="nav" aria-label="Navegación principal">
      {ITEMS.map((i) => (
        <span key={i.etiqueta} className={`nav__item ${i.activo ? 'nav__item--activo' : ''}`} aria-current={i.activo ? 'page' : undefined}>
          <span className={`nav__icono`} style={{ maskImage: `url("${i.icono}")`, WebkitMaskImage: `url("${i.icono}")` }} />
          {i.etiqueta}
        </span>
      ))}
    </nav>
  )
}
