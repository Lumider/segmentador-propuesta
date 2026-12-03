import { DIRECTORAS, TEXTO_PODEROSA } from '../data/directoras'
import { INTENT_CUADRANTE, LECTURA_CUADRANTE } from '../components/CardDirectora'
import { Boton, Tag } from '../components/Controles'
import { Icono } from '../components/Icono'
import { corte } from '../logic/formato'

function Bandera() {
  return (
    <svg className="impostacion__bandera" viewBox="0 0 24 24" aria-hidden="true">
      <clipPath id="bandera">
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath="url(#bandera)">
        <rect width="24" height="24" fill="#fff" />
        <rect width="8" height="24" fill="#d91023" />
        <rect x="16" width="8" height="24" fill="#d91023" />
      </g>
    </svg>
  )
}

/**
 * Vista como la directora (patrón Impostación de FrYDA): barra fija arriba con quién está ingresado
 * y el botón para salir. En el producto aquí se abre su Inicio; la propuesta muestra un resumen de lectura.
 */
export function VistaDirectora({ codigo, onSalir }: { codigo: string; onSalir: () => void }) {
  const d = DIRECTORAS.find((x) => x.codigo === codigo)
  if (!d) {
    return (
      <main className="pantalla vacio">
        <p className="title-s-demi">No encontramos a esta directora</p>
        <Boton texto="Volver a Mis Directoras" jerarquia="secundario" onClick={onSalir} />
      </main>
    )
  }
  const nombre = d.nombre.split(' ')[0]

  return (
    <main className="pantalla">
      <div className="impostacion" role="region" aria-label="Estás viendo la app como otra persona">
        <Bandera />
        <p className="impostacion__texto">
          <span className="caption-book">Estás ingresado como</span>
          <b className="caption-demi">
            {d.estatus} | {d.nombre} | Cód. {d.codigo}
          </b>
        </p>
        <button type="button" className="boton-icono boton-icono--borde" onClick={onSalir} aria-label="Salir y volver a Mis Directoras">
          <Icono nombre="intercambiar" tamano={20} />
        </button>
      </div>

      <div className="vista">
        <header className="vista__saludo">
          <p className="caption-book texto-sutil">{corte()}</p>
          <h1 className="title-l-demi">¡Hola, {nombre}!</h1>
        </header>

        <p className="aviso body-s-book">
          <Icono nombre="info" tamano={20} />
          Vista de solo lectura: ves la app como {nombre}, sin poder hacer acciones.
        </p>

        <dl className="resumen">
          <div>
            <dt className="caption-book">Status</dt>
            <dd className="body-s-demi">{d.estatus === 'JNR' ? 'Directora Junior' : 'Directora Senior'}</dd>
          </div>
          <div>
            <dt className="caption-book">Cuadrante</dt>
            <dd>
              <Tag intent={INTENT_CUADRANTE[d.cuadrante]}>{`Cuadrante ${d.cuadrante}`}</Tag>
            </dd>
          </div>
          <div>
            <dt className="caption-book">Enganche PAR</dt>
            <dd className="body-s-demi">{d.estrellas === 0 ? 'Sin estrella' : `${d.estrellas} ${d.estrellas === 1 ? 'estrella' : 'estrellas'}`}</dd>
          </div>
          <div>
            <dt className="caption-book">Líder Poderosa</dt>
            <dd className="body-s-demi">{TEXTO_PODEROSA[d.liderPoderosa]}</dd>
          </div>
          <p className="resumen__lectura caption-book">{LECTURA_CUADRANTE[d.cuadrante]}</p>
        </dl>

        <p className="caption-book texto-sutil">En el producto, aquí se abre el Inicio de {nombre} tal como ella lo ve.</p>

        <Boton texto="Volver a Mis Directoras" jerarquia="secundario" ancho onClick={onSalir} />
      </div>
    </main>
  )
}
