import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { elegirPropuesta, PROPUESTAS, usePropuesta } from '../logic/propuesta'
import { FryButtonIcon, FryHeader, FryIcon, FrySnackbar } from './fryda'
import type { Ruta } from '../App'

interface Props {
  ir: (ruta: Ruta) => void
}

interface PropsBarra extends Props {
  avisar: (texto: string) => void
}

/**
 * Header oficial de FrYDA (type "main": Menú, logo y bolsa). El logo navega al Inicio por su href
 * (ruta con hash, así no hace falta interceptar el click); "Menu" abre el menú lateral de la demo.
 */
export function BarraApp({ ir, avisar }: PropsBarra) {
  const [abierto, setAbierto] = useState(false)
  return (
    <>
      <FryHeader
        bagCount={0}
        menuOpen={abierto}
        logo={{ href: '#/' }}
        onFryMenuClick={() => setAbierto(true)}
        onFryBagClick={() => avisar('La bolsa no forma parte de esta propuesta')}
      />
      {abierto && <MenuLateral ir={ir} onCerrar={() => setAbierto(false)} />}
    </>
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
            <FryButtonIcon hierarchy="ghost" size="medium" icon="close-outline" accessibleLabel="Cerrar menú" onFryClick={onCerrar} />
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
                      {activa && <FryIcon name="check-outline" size={20} className="menu__check" />}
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

/** Snackbar oficial de FrYDA, fijo abajo de la pantalla. Se oculta solo a los 2,6 s (App). */
export function Snackbar({ texto }: { texto: string | null }) {
  if (!texto) return null
  return (
    <div className="snackbar-capa">
      <FrySnackbar key={texto} tone="info" message={texto} />
    </div>
  )
}
