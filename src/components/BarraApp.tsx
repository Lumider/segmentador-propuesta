import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import logo from '../assets/marca/logo.svg'
import menu from '../assets/marca/menu.svg'
import bolsa from '../assets/marca/bolsa.svg'
import { elegirPropuesta, PROPUESTAS, usePropuesta } from '../logic/propuesta'
import { Icono } from './Icono'
import type { Ruta } from '../App'

interface Props {
  ir: (ruta: Ruta) => void
}

/** Barra superior de Yanbal (como en la demo 4m-propuestas): menú, logo y bolsa. */
export function BarraApp({ ir }: Props) {
  const [abierto, setAbierto] = useState(false)
  return (
    <header className="barra-app">
      <button type="button" className="barra-app__menu" onClick={() => setAbierto(true)} aria-label="Abrir menú" aria-expanded={abierto}>
        <img src={menu} alt="" width={32} height={32} />
      </button>
      <button type="button" className="barra-app__logo" onClick={() => ir('/')} aria-label="Ir al inicio">
        <img src={logo} alt="" />
      </button>
      <span className="barra-app__bolsa" aria-label="Bolsa: 0 productos">
        <img src={bolsa} alt="" />0
      </span>
      {abierto && <MenuLateral ir={ir} onCerrar={() => setAbierto(false)} />}
    </header>
  )
}

/**
 * Menú hamburguesa (como en 4m-propuestas): en la demo solo trae las propuestas de Mis Directoras
 * que se comparan. Al elegir una se abre Mis Directoras con esa propuesta.
 */
function MenuLateral({ ir, onCerrar }: Props & { onCerrar: () => void }) {
  const propuesta = usePropuesta()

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
    <div className="menu-capa" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <div className="menu-marco">
        <div className="hoja-velo" onClick={onCerrar} />
        <nav className="menu" aria-label="Menú">
          <div className="menu__cabecera">
            <b className="title-s-demi">Menú</b>
            <button type="button" className="boton-icono" onClick={onCerrar} aria-label="Cerrar menú">
              <Icono nombre="cerrar" />
            </button>
          </div>

          <section className="menu__grupo" aria-labelledby="menu-propuestas">
            <p id="menu-propuestas" className="menu__titulo">
              Mis Directoras · propuestas <span className="etiqueta-demo">DEMO</span>
            </p>
            <ul>
              {PROPUESTAS.map((p) => {
                const activa = p.id === propuesta
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      className={`menu__opcion ${activa ? 'menu__opcion--activa' : ''}`}
                      aria-current={activa ? 'true' : undefined}
                      onClick={() => {
                        elegirPropuesta(p.id)
                        ir('/mis-directoras')
                        onCerrar()
                      }}
                    >
                      <span className="menu__texto">
                        <b className="body-m-demi">{p.titulo}</b>
                        <span className="caption-book">{p.detalle}</span>
                      </span>
                      {activa && <Icono nombre="check" tamano={20} />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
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
