# App de alojamientos (plantilla personalizable)

Web/PWA para que cualquier anfitrión muestre sus alojamientos y la instale en el móvil con **su nombre y su logo**.

## Cómo personalizarla para un anfitrión

1. **Copia** la carpeta del proyecto.
2. **Edita `config.js`**: nombre de la app, nombre corto (el que aparece bajo el icono del móvil), logo, icono, colores, anfitrión, alojamientos (textos, fotos, enlace de reserva) y la sección de la zona (o `zona: null` para quitarla).
3. **Pon las fotos y el logo** en `img/`. Para el icono de la app usa un **PNG cuadrado de 512×512** (en iPhone los SVG no sirven como icono).
4. **Ejecuta `node personalizar.js`** para regenerar `manifest.webmanifest` con el nombre, el icono y los colores nuevos.
5. Si ya estaba publicada, sube el número de `CACHE` en `sw.js` (`alojamientos-v2`, …) para que los móviles cojan las fotos nuevas.
6. **Publícala con HTTPS** (GitHub Pages, Netlify…). La instalación como PWA no funciona abriendo el archivo directamente.

## Instalar en el móvil

- **Android (Chrome):** menú ⋮ → *Instalar aplicación* / *Añadir a pantalla de inicio*.
- **iPhone (Safari):** botón compartir → *Añadir a pantalla de inicio*.
