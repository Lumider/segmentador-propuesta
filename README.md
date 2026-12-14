# Mis Directoras · Segmentador (propuesta final)

Propuesta navegable, **solo mobile**, del segmentador de directoras para la BDM. Es la versión pulida de la "Opción 5": buscador + Filtrar + segmentos excluyentes, con cards desplegables que muestran el detalle y las medallas de gestión de cada directora. Sin backend: los datos son de ejemplo.

## Cómo correrla

```bash
npm install
npm run dev
```

`npm run build` genera el sitio en `dist/`. Cada push a `main` lo publica en GitHub Pages (Settings → Pages → Source: **GitHub Actions**).

## Qué se puede probar

- **Cabecera de Mis Directoras**: "Regresar" al Inicio, corte (C13 - S2), título con la ilustración 3D del Figma, buscador y Filtrar. Pie de página FrYDA en todas las pantallas.
- **Inicio de la BDM**: el mismo home de la demo [4m-propuestas](https://github.com/cielaramirez/4m-propuestas) con el perfil BDM: saludo con la campaña, accesos rápidos, "Mi Campaña" con las cifras de su coordinación y pie de página.
- **Menú hamburguesa** (como en 4m-propuestas): elige entre las dos propuestas de Mis Directoras y abre Mis Directoras con la elegida. La elección se recuerda; también se puede fijar con `?propuesta=a` o `?propuesta=b` en la URL.
  - **Propuesta A**: cards con "SNR | Hija de…", nombre subrayado y "Ver avance" desplegable.
  - **Propuesta B**: lista compacta al estilo de la Opción 5 de 4m (sin semáforo ni tag Formadora): una fila por directora con "SNR | Hija de…", nombre, "Nueva" y cuadrante. Al tocar la fila se despliega el detalle, sin "Ver avance" aparte; dentro está "Entrar como".

- **Buscar** por nombre o código: la lista se filtra al escribir.
- **Segmentos** (ND < 2 años, Cuadrante D, Proyectan Líd. Poderosa): chips choice de FrYDA, excluyentes: se elige uno a la vez y se quita con "Limpiar todo". El tooltip de cada chip explica el criterio.
- **Filtrar**: hoja inferior con Status, Cuadrante, Enganche PAR y Líder Poderosa. Se aplican al confirmar y el botón dice cuántas quedan. Los filtros aplicados se quitan desde su chip.
- **Card** (Figma "Segmentador BDM"): "SNR | Hija de…" (con "Nueva" si aplica), el **nombre subrayado** (al tocarlo se entra a su vista, impostación) y las acciones **Contactar** (WhatsApp), llamar y copiar código (solo copiar funciona en la demo). **Ver avance** despliega (una a la vez) Enganche PAR de la campaña, Líd. Poderosa, PPed y MRM, y las Medallas de Gestión de GP y de Liderazgo (medalla que proyecta al cierre del año según las campañas cumplidas: Oro 13, Plata 11, Bronce 9 de 13).
- **Entrar como**: vista de solo lectura con la barra de impostación. Al salir, la lista vuelve igual (scroll y card abierta).
- Estado sin directoras: agregar `?estado=sin-directoras` a la URL.

## Design system

Todo sale de **FrYDA**, con sus componentes oficiales:

- **Componentes**: la librería de web components de FrYDA (`fry-*`, versión 3.0.3) se carga en `index.html` desde el CDN, tal como indica la guía "Instalación en HTML" del [Storybook](https://delightful-water-0fd3e730f.2.azurestaticapps.net/). `src/components/fryda.tsx` los envuelve para React (atributos kebab-case y eventos `fryClick`, `fryChange`, `fryToggle`…). Se usan Header, Button y Button icon, Searchbar, Chip (filter e input), Badge y Tag Business, Card Business + Accordion, Icon, Snackbar y Footer.
- **Tokens**: `foundation → semantic → component` 1.7.0 del CDN. `src/styles/tokens.css` conserva alias (`--fry-s-*`, `--fry-f-*`) con el valor del Figma como respaldo para el layout propio de la propuesta.
- Tipografía Maison Neue (Book 400 / Demi 600) con los estilos `title / body / caption`.
- La ilustración de la cabecera es la del Figma (agenda de directoras); el inventario de Illustration de FrYDA aún no la incluye.

## Estructura

```
src/
  data/        directoras de ejemplo (con campañas cumplidas para las medallas) y calendario de campañas
  logic/       estado del segmentador, medallas y formatos
  components/  wrappers de los componentes FrYDA (fryda.tsx), card desplegable, hoja inferior, barra superior y pie
  screens/     Mis Directoras y la vista "Entrar como"
  styles/      tokens.css (FrYDA) y app.css
```
