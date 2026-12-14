import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BarraApp, Snackbar } from './components/BarraApp'
import { useDirectorio } from './logic/directorio'
import { Inicio } from './screens/Inicio'
import { MisDirectoras } from './screens/MisDirectoras'
import { VistaDirectora } from './screens/VistaDirectora'

/** Rutas con hash para que funcione en GitHub Pages: #/ (Inicio), #/mis-directoras y #/como/<código>. */
export type Ruta = '/' | '/mis-directoras' | `/como/${string}`

function leerRuta(): Ruta {
  const r = window.location.hash.replace(/^#/, '')
  if (r === '/mis-directoras' || r.startsWith('/como/')) return r as Ruta
  return '/'
}

export function App() {
  const [ruta, setRuta] = useState<Ruta>(leerRuta)
  // ?estado=sin-directoras muestra el caso de una BDM sin directoras asignadas.
  const sinDirectoras = new URLSearchParams(window.location.search).get('estado') === 'sin-directoras'
  const dir = useDirectorio(sinDirectoras)
  const [abierta, setAbierta] = useState<string | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const scrollLista = useRef(0)
  const anterior = useRef<Ruta>(ruta)

  useEffect(() => {
    const alCambiar = () => setRuta(leerRuta())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  // Al volver de la vista de una directora, la lista queda donde estaba y con la misma card abierta.
  useLayoutEffect(() => {
    const volviendo = anterior.current.startsWith('/como/') && ruta === '/mis-directoras'
    window.scrollTo(0, volviendo ? scrollLista.current : 0)
    anterior.current = ruta
  }, [ruta])

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(null), 2600)
    return () => clearTimeout(t)
  }, [aviso])

  const ir = useCallback((r: Ruta) => {
    if (r !== leerRuta()) window.location.hash = r
  }, [])
  const avisar = useCallback((t: string) => setAviso(t), [])

  const enVista = ruta.startsWith('/como/')

  return (
    <div className="app">
      {enVista ? (
        <VistaDirectora codigo={ruta.slice('/como/'.length)} onSalir={() => ir('/mis-directoras')} />
      ) : (
        <>
          <BarraApp ir={ir} avisar={avisar} />
          {ruta === '/' ? (
            <Inicio avisar={avisar} />
          ) : (
            <MisDirectoras
              dir={dir}
              abierta={abierta}
              setAbierta={setAbierta}
              onVerComo={(codigo) => {
                scrollLista.current = window.scrollY
                ir(`/como/${codigo}`)
              }}
              onRegresar={() => ir('/')}
              avisar={avisar}
            />
          )}
        </>
      )}
      <Snackbar texto={aviso} />
    </div>
  )
}
