import { BDM, DIRECTORAS, SEGMENTOS, type SegmentoId } from '../data/directoras'
import { Icono } from '../components/Icono'
import { corte, dinero } from '../logic/formato'
import grupos from '../assets/accesos/grupos.png'
import reportes from '../assets/accesos/reportes.png'
import incorporar from '../assets/accesos/incorporar.png'
import crecer from '../assets/accesos/crecer.png'
import cursos from '../assets/accesos/cursos.png'
import icoVenta from '../assets/indicadores/venta.png'
import icoCuadrante from '../assets/indicadores/cuadrante-a.png'
import icoPoderosa from '../assets/indicadores/poderosa.png'
import icoActivas from '../assets/indicadores/activas.png'

interface Props {
  irMisGrupos: () => void
  irSegmento: (id: SegmentoId) => void
  avisar: (texto: string) => void
}

const suma = (f: (d: (typeof DIRECTORAS)[number]) => number) => DIRECTORAS.reduce((t, d) => t + f(d), 0)

/**
 * Inicio de la BDM: saludo, accesos rápidos, indicadores de su coordinación (calculados con
 * las mismas directoras de Mis Grupos) y los segmentos para enfocarse, que abren el segmentador.
 */
export function Inicio({ irMisGrupos, irSegmento, avisar }: Props) {
  const total = DIRECTORAS.length
  const ventaReal = suma((d) => d.metas.ventaGP.real)
  const ventaMeta = suma((d) => d.metas.ventaGP.meta)
  const enA = DIRECTORAS.filter((d) => d.cuadrante === 'A').length
  const poderosas = DIRECTORAS.filter((d) => d.liderPoderosa === 'proyecta').length
  const activas = suma((d) => d.metas.activas.real)

  const accesos = [
    { etiqueta: 'Mis Grupos', icono: grupos, accion: irMisGrupos },
    { etiqueta: 'Reportes', icono: reportes },
    { etiqueta: 'Elige crecer', icono: crecer },
    { etiqueta: 'Incorporar', icono: incorporar },
    { etiqueta: 'Mis cursos', icono: cursos },
  ]

  const indicadores = [
    { etiqueta: 'Venta GP de la coordinación', valor: dinero(ventaReal), detalle: `${Math.round((ventaReal / ventaMeta) * 100)}% de ${dinero(ventaMeta)}`, icono: icoVenta },
    { etiqueta: 'Directoras en Cuadrante A', valor: `${enA} de ${total}`, detalle: `${Math.round((enA / total) * 100)}% de tu coordinación`, icono: icoCuadrante },
    { etiqueta: 'Proyectan Líder Poderosa', valor: String(poderosas), detalle: 'Medalla de Liderazgo Bronce o más', icono: icoPoderosa },
    { etiqueta: 'Activas de los grupos', valor: String(activas), detalle: 'Suma de sus Grupos Personales', icono: icoActivas },
  ]

  return (
    <main className="pantalla inicio">
      <section className="saludo">
        <p className="caption-book texto-sutil">{corte()}</p>
        <h1 className="title-l-demi">¡Hola, {BDM.nombre}!</h1>
        <p className="body-s-book texto-suave">¿Qué vas a hacer hoy?</p>
      </section>

      <ul className="accesos" aria-label="Accesos rápidos">
        {accesos.map((a) => (
          <li key={a.etiqueta}>
            <button
              type="button"
              className="acceso caption-demi"
              onClick={a.accion ?? (() => avisar(`${a.etiqueta} no forma parte de esta propuesta`))}
            >
              <span className="acceso__icono">
                <img src={a.icono} alt="" />
              </span>
              {a.etiqueta}
            </button>
          </li>
        ))}
      </ul>

      <section className="bloque">
        <div className="bloque__titulo">
          <h2 className="title-s-demi">Mi Coordinación</h2>
          <span className="caption-book texto-sutil">{BDM.coordinacion}</span>
        </div>
        <ul className="indicadores">
          {indicadores.map((i) => (
            <li key={i.etiqueta} className="indicador">
              <img className="indicador__icono" src={i.icono} alt="" />
              <span className="caption-book texto-suave">{i.etiqueta}</span>
              <b className="title-m-demi">{i.valor}</b>
              <span className="caption-book texto-sutil">{i.detalle}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bloque">
        <div className="bloque__titulo">
          <h2 className="title-s-demi">Para enfocarte esta semana</h2>
          <span className="caption-book texto-sutil">Segmentos de la metodología</span>
        </div>
        <ul className="focos">
          {SEGMENTOS.map((s) => {
            const n = DIRECTORAS.filter(s.cumple).length
            return (
              <li key={s.id}>
                <button type="button" className="foco" onClick={() => irSegmento(s.id)}>
                  <b className="title-m-demi foco__numero">{n}</b>
                  <span className="foco__texto">
                    <span className="body-s-demi">{s.etiqueta}</span>
                    <span className="caption-book texto-sutil">{s.definicion}</span>
                  </span>
                  <Icono nombre="chevron-derecha" tamano={20} />
                </button>
              </li>
            )
          })}
        </ul>
        <button type="button" className="enlace inicio__ver-todas" onClick={irMisGrupos}>
          Ver las {total} directoras en Mis Grupos
        </button>
      </section>
    </main>
  )
}
