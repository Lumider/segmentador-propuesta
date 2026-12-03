# Mis Grupos · Segmentador (propuesta final)

Propuesta navegable, **solo mobile**, del segmentador de directoras para la BDM. Es la versión pulida de la "Opción 5": buscador + Filtrar + segmentos combinables, con cards desplegables que muestran el detalle y las metas de cada directora. Sin backend: los datos son de ejemplo.

## Cómo correrla

```bash
npm install
npm run dev
```

`npm run build` genera el sitio en `dist/`. Cada push a `main` lo publica en GitHub Pages (Settings → Pages → Source: **GitHub Actions**).

## Qué se puede probar

- **Buscar** por nombre o código: la lista se filtra al escribir.
- **Segmentos** (Nuevas, Cuadrante D, Formadoras): se combinan y la lista muestra la intersección. El número de cada chip anticipa cuántas quedan.
- **Filtrar**: hoja inferior con Status, Cuadrante, Enganche PAR y Líder Poderosa. Se aplican al confirmar y el botón dice cuántas quedan. Los filtros aplicados se quitan desde su chip.
- **Card** (formato de la documentación BDM): "SNR | Hija de…", nombre, cuadrante y un banner con lo que le falta para lograr CA en cantidades exactas ("Le faltan S/4,550 y 3 PPED para lograr CA."). **Ver avance** despliega (una a la vez) Enganche PAR, Líder Poderosa, metas de la campaña y el botón **Entrar como…**.
- **Entrar como**: vista de solo lectura con la barra de impostación. Al salir, la lista vuelve igual (scroll y card abierta).
- Estado sin directoras: agregar `?estado=sin-directoras` a la URL.

## Design system

Todo sale de **FrYDA v1.0 · Foundations**:

- `src/styles/tokens.css`: alias de los tokens oficiales (`--fry-s-*` semánticos y `--fry-f-*` de componente). Cada uno trae como respaldo el valor exacto del Figma, así se ve igual aunque el CDN no cargue.
- Tipografía Maison Neue (Book 400 / Demi 600, la de los prototipos) con los estilos `title / body / caption` (Book y Demi).
- Componentes según su spec: Banner (borde izquierdo de 4 px), Button (large 48 / medium 40), Chip Filter e Input (small 32, máx. 2 palabras), Tag y Badge Business, Business Progress bar (16 px), Searchbar, Card Business (radio 16, borde unselected/selected), Accordion (lo esencial siempre visible), Header-Cuadrante e Impostación.

## Estructura

```
src/
  data/        directoras de ejemplo (con metas) y calendario de campañas
  logic/       estado del segmentador y formatos
  components/  controles FrYDA, card desplegable, hoja inferior, barra inferior
  screens/     Mis Grupos y la vista "Entrar como"
  styles/      tokens.css (FrYDA) y app.css
```
