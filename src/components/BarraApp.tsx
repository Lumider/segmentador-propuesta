import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import logo from '../assets/marca/logo.svg'
import { BDM } from '../data/directoras'
import { Icono } from './Icono'
import type { Ruta } from '../App'

const OPCIONES: { etiqueta: string; ruta?: Ruta }[] = [
  { etiqueta: 'Inicio', ruta: '/' },
  { etiqueta: 'Mis Grupos', ruta: '/mis-grupos' },
  { etiqueta: 'Mi Negocio' },
  { etiqueta: 'Reportes' },
  { etiqueta: 'Programas' },
  { etiqueta: 'Formaciones' },
  { etiqueta: 'Ayuda' },
]

interface Props {
  ruta: Ruta
  ir: (ruta: Ruta) => void
  avisar: (texto: string) => void
}

/** Barra superior de la app (Header de FrYDA): menú a la izquierda y logo al centro. */
export function BarraApp({ ruta, ir, avisar }: Props) {
  const [abierto, setAbierto] = useState(false)
  return (
    <header className="barra-app">
      <button type="button" className="barra-app__menu" onClick={() => setAbierto(true)} aria-label="Abrir menú" aria-expanded={abierto}>
        <Icono nombre="menu" tamano={28} />
        <span className="body-s-demi">Menú</span>
      </button>
      <button type="button" className="barra-app__logo" onClick={() => ir('/')} aria-label="Ir al inicio">
        <img src={logo} alt="" />
      </button>
      <span className="barra-app__espacio" aria-hidden="true" />
      {abierto && <MenuLateral ruta={ruta} ir={ir} avisar={avisar} onCerrar={() => setAbierto(false)} />}
    </header>
  )
}

function MenuLateral({ ruta, ir, avisar, onCerrar }: Props & { onCerrar: () => void }) {
  useEffect(() => {
    const alPulsar = (e: KeyboardEvent) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', alPulsar)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', alPulsar)
      document.body.style.overflow = overflow
    }
  }, [onCerrar])

  return createPortal(
    <div className="menu-capa">
      <div className="hoja-velo" onClick={onCerrar} />
      <div className="menu-marco">
      <nav className="menu" aria-label="Menú">
        <div className="menu__cabecera">
          <span className="menu__avatar" aria-hidden="true">
            {BDM.nombre[0]}
            {BDM.apellido[0]}
          </span>
          <span className="menu__perfil">
            <b className="body-m-demi">
              {BDM.nombre} {BDM.apellido}
            </b>
            <span className="caption-book">BDM · {BDM.coordinacion}</span>
          </span>
          <button type="button" className="boton-icono" onClick={onCerrar} aria-label="Cerrar menú">
            <Icono nombre="cerrar" />
          </button>
        </div>
        <ul className="menu__lista">
          {OPCIONES.map((o) => {
            const activa = o.ruta === ruta
            return (
              <li key={o.etiqueta}>
                <button
                  type="button"
                  className={`menu__opcion body-m-book ${activa ? 'menu__opcion--activa' : ''}`}
                  aria-current={activa ? 'page' : undefined}
                  onClick={() => {
                    onCerrar()
                    if (o.ruta) ir(o.ruta)
                    else avisar(`${o.etiqueta} no forma parte de esta propuesta`)
                  }}
                >
                  {o.etiqueta}
                  <Icono nombre="chevron-derecha" tamano={20} />
                </button>
              </li>
            )
          })}
        </ul>
        <button type="button" className="menu__salir enlace" onClick={() => { onCerrar(); avisar('Cerrar sesión no forma parte de esta propuesta') }}>
          Cerrar sesión
        </button>
      </nav>
      </div>
    </div>,
    document.body,
  )
}

/** Snackbar de FrYDA: aviso breve abajo de la pantalla. */
export function Snackbar({ texto }: { texto: string | null }) {
  if (!texto) return null
  return (
    <p className="snackbar body-m-book" role="status">
      {texto}
    </p>
  )
}
