import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavInferior } from './components/NavInferior'
import { useDirectorio } from './logic/directorio'
import { MisGrupos } from './screens/MisGrupos'
import { VistaDirectora } from './screens/VistaDirectora'

/** Rutas con hash para que funcione en GitHub Pages: #/ (Mis Grupos) y #/como/<código>. */
function leerRuta(): string {
  return window.location.hash.replace(/^#/, '') || '/'
}

export function App() {
  const [ruta, setRuta] = useState(leerRuta)
  // ?estado=sin-directoras muestra el caso de una BDM sin directoras asignadas.
  const sinDirectoras = new URLSearchParams(window.location.search).get('estado') === 'sin-directoras'
  const dir = useDirectorio(sinDirectoras)
  const [abierta, setAbierta] = useState<string | null>(null)
  const scrollLista = useRef(0)

  useEffect(() => {
    const alCambiar = () => setRuta(leerRuta())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const enVista = ruta.startsWith('/como/')

  // Al volver de la vista, la lista queda donde estaba y con la misma card abierta.
  useLayoutEffect(() => {
    window.scrollTo(0, enVista ? 0 : scrollLista.current)
  }, [enVista])

  return (
    <div className={`app ${enVista ? 'app--impostacion' : ''}`}>
      {enVista ? (
        <VistaDirectora codigo={ruta.slice('/como/'.length)} onSalir={() => window.history.length > 1 ? window.history.back() : (window.location.hash = '/')} />
      ) : (
        <MisGrupos
          dir={dir}
          abierta={abierta}
          setAbierta={setAbierta}
          onVerComo={(codigo) => {
            scrollLista.current = window.scrollY
            window.location.hash = `/como/${codigo}`
          }}
        />
      )}
      {!enVista && <NavInferior />}
    </div>
  )
}
