import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { FryButtonIcon } from './fryda'

/** Hoja inferior (bottom sheet) con velo. Se cierra con la X, tocando el velo o con Escape. */
export function HojaInferior({ titulo, onCerrar, pie, children }: { titulo: string; onCerrar: () => void; pie?: ReactNode; children: ReactNode }) {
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
    <div className="hoja-capa" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <div className="hoja-marco">
        <div className="hoja-velo" onClick={onCerrar} />
        <section className="hoja" role="dialog" aria-modal="true" aria-label={titulo}>
          <span className="hoja__asa" aria-hidden="true" />
          <header className="hoja__cabecera">
            <h2 className="title-m-demi">{titulo}</h2>
            <FryButtonIcon hierarchy="ghost" size="medium" icon="close-outline" accessibleLabel="Cerrar" onFryClick={onCerrar} />
          </header>
          <div className="hoja__cuerpo">{children}</div>
          {pie && <footer className="hoja__pie">{pie}</footer>}
        </section>
      </div>
    </div>,
    document.body,
  )
}
