# Mis Directoras · Segmentador (propuesta final)

Propuesta navegable, **solo mobile**, del segmentador de directoras para la BDM. Es la versión pulida de la "Opción 5": buscador + Filtrar + segmentos combinables, con cards desplegables que muestran el detalle y las medallas de gestión de cada directora. Sin backend: los datos son de ejemplo.

## Cómo correrla

```bash
npm install
npm run dev
```

`npm run build` genera el sitio en `dist/`. Cada push a `main` lo publica en GitHub Pages (Settings → Pages → Source: **GitHub Actions**).

## Qué se puede probar

- **Inicio de la BDM**: el mismo home de la demo [4m-propuestas](https://github.com/cielaramirez/4m-propuestas) con el perfil BDM: saludo con la campaña, accesos rápidos, "Mi Campaña" con las cifras de su coordinación y pie de página.
- **Menú hamburguesa** (como en 4m-propuestas): elige entre las dos propuestas de Mis Directoras y abre Mis Directoras con la elegida. La elección se recuerda; también se puede fijar con `?propuesta=a` o `?propuesta=b` en la URL.
  - **Propuesta A**: cards con "SNR | Hija de…", nombre subrayado y "Ver avance" desplegable.
  - **Propuesta B**: lista compacta al estilo de la Opción 5 de 4m (sin semáforo ni tag Formadora): una fila por directora con "SNR | Hija de…", nombre, "Nueva" y cuadrante. Al tocar la fila se despliega el detalle, sin "Ver avance" aparte; dentro está "Entrar como".

- **Buscar** por nombre o código: la lista se filtra al escribir.
- **Segmentos** (Nuevas Directoras < 2 años, Cuadrante D, Potenciales Formadoras): se combinan y la lista muestra la intersección. El número de cada chip anticipa cuántas quedan.
- **Filtrar**: hoja inferior con Status, Cuadrante, Enganche PAR y Líder Poderosa. Se aplican al confirmar y el botón dice cuántas quedan. Los filtros aplicados se quitan desde su chip.
- **Card** (formato de la documentación BDM): "SNR | Hija de…" (con "Nueva" si aplica) y el **nombre subrayado**: al tocarlo se entra a su vista (impostación). **Ver avance** despliega (una a la vez) Enganche PAR, Líder Poderosa y las Medallas de Gestión de Grupo Personal y de Liderazgo (medalla que proyecta al cierre del año según las campañas cumplidas: Oro 13, Plata 11, Bronce 9 de 13).
- **Entrar como**: vista de solo lectura con la barra de impostación. Al salir, la lista vuelve igual (scroll y card abierta).
- Estado sin directoras: agregar `?estado=sin-directoras` a la URL.

## Design system

Todo sale de **FrYDA v1.0 · Foundations**:

- `src/styles/tokens.css`: alias de los tokens oficiales (`--fry-s-*` semánticos y `--fry-f-*` de componente). Cada uno trae como respaldo el valor exacto del Figma, así se ve igual aunque el CDN no cargue.
- Tipografía Maison Neue (Book 400 / Demi 600, la de los prototipos) con los estilos `title / body / caption` (Book y Demi).
- Componentes según su spec: Button (large 48 / medium 40), Chip Filter e Input (small 32, máx. 2 palabras), Tag y Badge Business, Business Progress bar (16 px), Searchbar, Card Business (radio 16, borde unselected/selected), Accordion (lo esencial siempre visible), Header-Cuadrante e Impostación.

## Estructura

```
src/
  data/        directoras de ejemplo (con campañas cumplidas para las medallas) y calendario de campañas
  logic/       estado del segmentador, medallas y formatos
  components/  controles FrYDA, card desplegable, hoja inferior y barra superior
  screens/     Mis Directoras y la vista "Entrar como"
  styles/      tokens.css (FrYDA) y app.css
```
