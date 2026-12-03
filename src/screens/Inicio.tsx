import { BDM } from '../data/directoras'
import { campanaDe } from '../data/calendario'
import { Icono } from '../components/Icono'
import { dinero } from '../logic/formato'
import caja from '../assets/inicio/ql-box.png'
import reporte from '../assets/inicio/ql-report.png'
import estadisticas from '../assets/inicio/ql-statistics.png'
import incorporar from '../assets/inicio/ql-incorporate.png'
import cursos from '../assets/inicio/ql-graduate.png'
import indVenta from '../assets/inicio/ind-venta.png'
import indActivas from '../assets/inicio/ind-activas.png'
import indDeuda from '../assets/inicio/ind-deuda.png'
import indCredito from '../assets/inicio/ind-credito.png'
import chevron from '../assets/inicio/chevron-right.svg'
import isotipo from '../assets/inicio/isotipo.svg'

interface Props {
  avisar: (texto: string) => void
}

const ACCESOS = [
  { etiqueta: 'Realizar pedido', icono: caja },
  { etiqueta: 'Reportes', icono: reporte, espejo: true },
  { etiqueta: 'Elige crecer', icono: estadisticas },
  { etiqueta: 'Incorporar', icono: incorporar },
  { etiqueta: 'Mis cursos', icono: cursos },
]

/** Mi Campaña de la BDM: cifras de su coordinación (ejemplo, las mismas de la demo 4m-propuestas). */
const INDICADORES = [
  { etiqueta: 'Venta de GP', valor: dinero(284500), icono: indVenta },
  { etiqueta: 'Activas del grupo', valor: '126', icono: indActivas, clase: 'indicador__icono--activas' },
  { etiqueta: 'Deuda actual', valor: dinero(0), icono: indDeuda },
  { etiqueta: 'Crédito Yanbal', valor: dinero(0), icono: indCredito, clase: 'indicador__icono--credito' },
]

/** Inicio de la BDM: el mismo home de la app (demo 4m-propuestas, perfil BDM). */
export function Inicio({ avisar }: Props) {
  const { campana } = campanaDe(new Date())
  const noIncluido = (etiqueta: string) => () => avisar(`${etiqueta} no forma parte de esta propuesta`)

  return (
    <main className="pantalla inicio">
      <section className="saludo">
        <p className="saludo__actualizado">Actualizado 09:30 a.m.</p>
        <div className="saludo__fila">
          <div>
            <h1 className="title-l-demi">¡Hola, {BDM.nombre}!</h1>
            <p className="saludo__pregunta">¿Qué vas a hacer hoy?</p>
          </div>
          <span className="saludo__campana">
            <Icono nombre="calendario" tamano={16} />
            Campaña {campana}
          </span>
        </div>
      </section>

      <ul className="accesos" aria-label="Accesos rápidos">
        {ACCESOS.map((a) => (
          <li key={a.etiqueta}>
            <button type="button" className="acceso" onClick={noIncluido(a.etiqueta)}>
              <img src={a.icono} alt="" className={a.espejo ? 'acceso__icono--espejo' : ''} />
              {a.etiqueta}
            </button>
          </li>
        ))}
      </ul>

      <section className="campana">
        <h2 className="campana__titulo">Mi Campaña</h2>
        <ul className="campana__tarjetas">
          {INDICADORES.map((i) => (
            <li key={i.etiqueta}>
              <button type="button" className="indicador" onClick={noIncluido(i.etiqueta)}>
                <span className="indicador__cabecera">
                  <span className={`indicador__icono ${i.clase ?? ''}`}>
                    <img src={i.icono} alt="" />
                  </span>
                  <img className="indicador__chevron" src={chevron} alt="" />
                </span>
                <span className="indicador__etiqueta">{i.etiqueta}</span>
                <b className="indicador__valor">{i.valor}</b>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <footer className="pie">
        <img src={isotipo} alt="" width={24} height={24} />
        <p>UNIQUE S.A.&nbsp;&nbsp;|&nbsp;&nbsp;20100102413</p>
        <p className="pie__enlaces">
          <u>Política de Privacidad</u>
          <u>Términos de servicio</u>
        </p>
        <p>©2026 Yanbal&nbsp;&nbsp;|&nbsp;&nbsp;Versión v1.0</p>
      </footer>
    </main>
  )
}
