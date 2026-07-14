# GSB — Maqueta de sitio web

Maqueta (mockup) de una landing page moderna de una sola página, pensada para
mostrar de forma visual e informativa las actividades que realiza la
organización: talleres, eventos, voluntariado, deporte, cultura y
capacitaciones. Construida con HTML, CSS y JavaScript puro (sin frameworks
ni build tools), lista para abrir directamente en el navegador.

## Cómo verla

No requiere instalación. Basta con abrir `index.html` en el navegador, o
levantar un servidor estático local, por ejemplo:

```bash
python3 -m http.server 8000
# luego abrir http://localhost:8000
```

## Estructura del proyecto

```
gsb-web/
├── index.html              Marcado de todas las secciones de la página
├── assets/
│   ├── css/style.css        Estilos, paleta de colores, tema claro/oscuro
│   ├── js/main.js           Interactividad (menú, tema, carrusel, lightbox, contadores)
│   └── img/                 Ilustraciones SVG de marcador de posición
```

## Secciones incluidas

- **Hero** con fondo animado, contadores y CTA a "Ver actividades" / "Ver video"
- **Marquee** de organizaciones aliadas
- **Nosotros** con collage de imágenes
- **Actividades** en grid tipo *bento* (6 tarjetas)
- **Franja de impacto** con contadores animados
- **Galería** de fotos y video con lightbox
- **Testimonios** en carrusel automático
- **CTA banner** + **footer** con formulario de newsletter y contacto
- Menú móvil, botón flotante de WhatsApp, botón "volver arriba" y **modo claro/oscuro** persistente

## Paleta de colores

Definida como variables CSS en `assets/css/style.css` (`:root`):

| Uso | Variable | Color |
|---|---|---|
| Turquesa principal | `--turquoise-500` / `--turquoise-600` | `#14b8a6` / `#0d9488` |
| Acento cian | `--cyan-400` | `#22d3ee` |
| Fondo claro | `--white` / `--turquoise-50` | `#ffffff` / `#f0fdfa` |
| Fondo modo oscuro | `--ink-900` | `#0b1620` |

Para cambiar el tono de marca, edita las variables `--turquoise-*` y
`--gradient-brand` al inicio del archivo CSS; se propagan a todo el sitio.

## Personalización de contenido

- **Textos**: edita directamente `index.html` (todo el copy está en español y
  organizado por sección con comentarios `<!-- ===== -->`).
- **Imágenes**: las de `assets/img/*.svg` son ilustraciones abstractas de
  marcador de posición (para que la maqueta no dependa de fotos externas).
  Reemplázalas por fotos reales de las actividades manteniendo el mismo
  nombre de archivo, o actualiza el atributo `src` en `index.html` si usas
  otros nombres.
- **Video**: el botón "Ver video" del hero y la tarjeta de video en la
  galería abren un lightbox con un panel de marcador de posición. Para
  conectar un video real, edita `assets/js/main.js`:
  - reemplaza `video: 'placeholder'` por la URL de tu archivo `.mp4`, o
  - modifica `openLightbox()` para insertar un `<iframe>` embebido de
    YouTube/Vimeo en vez del elemento `<video>`.
- **Formulario de contacto/newsletter**: el formulario del footer solo
  simula el envío en el navegador (no hay backend). Conéctalo a tu servicio
  de correo o backend real modificando el listener `submit` en
  `assets/js/main.js`.

## Notas técnicas

- Sin dependencias de build: solo HTML/CSS/JS servidos como archivos estáticos.
- Usa Google Fonts (Sora + Inter) vía CDN; si necesitas que funcione sin
  conexión a internet, descarga las fuentes y sírvelas localmente.
- Totalmente responsive (móvil, tablet, escritorio) y con soporte de
  `prefers-reduced-motion` para accesibilidad.
