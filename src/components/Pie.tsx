import isotipo from '../assets/inicio/isotipo.svg'

/** Footer/Full-width de FrYDA: isotipo, datos legales, políticas y versión. El mismo en todas las pantallas. */
export function Pie() {
  return (
    <footer className="pie">
      <img src={isotipo} alt="" width={24} height={24} />
      <p>UNIQUE S.A.&nbsp;&nbsp;|&nbsp;&nbsp;20100102413</p>
      <p className="pie__enlaces">
        <u>Política de Privacidad</u>
        <u>Política de Cookies</u>
        <u>Términos de servicio</u>
      </p>
      <p>©2026 Yanbal&nbsp;&nbsp;|&nbsp;&nbsp;Versión v2.0</p>
    </footer>
  )
}
