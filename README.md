# Mi web de proyectos

Portada con mi foto y una tarjeta por proyecto. Cada tarjeta lleva al proyecto, que se puede usar gratis en el navegador. Se publica gratis con **GitHub Pages** en https://enruiq.github.io.

## Cómo funciona

- **`proyectos.json`** es lo único que hay que tocar: tus datos, las tarjetas de "Para usar ya" y las de "En camino".
- **`node construir.mjs`** monta la web en `docs/`, que es la carpeta que publica GitHub Pages.
  - Copia cada proyecto desde su carpeta. Las carpetas originales no se tocan: solo se leen.
  - Exporta Seventeen (Next.js) como web estática.
  - Hace una captura de cada herramienta con Chrome para su tarjeta.
  - Genera la portada.
  - Revisa que no se cuele ninguna clave ni secreto.
  - Con `--sin-capturas` reutiliza las capturas que ya había, y es más rápido.
- **`node servir.mjs`** sirve la web en http://localhost:4780 para verla antes de publicar.

## Añadir un proyecto

1. Añade una entrada en `listos` de `proyectos.json`:
   - `slug`: la dirección; por ejemplo, `mi-app` → `/mi-app/`.
   - `nombre`, `tipo` y `descripcion`.
   - `logo` (opcional).
   - `origen`: de dónde sale el proyecto.
     - `{"copia": "../MiProyecto"}` para una web normal.
     - `{"next": "../MiProyecto"}` para Next.js.
     - Si la página principal no se llama `index.html`, añade `"inicio": "mi-pagina.html"`.
     - En lugar de `origen`, `"externo": "https://…"` si el proyecto ya tiene su propia web.
2. Ejecuta `node construir.mjs` y revisa la web con `node servir.mjs`.
3. Sube los cambios a GitHub.

## Carpetas

- `portada/`: plantilla, estilos y favicon de la portada.
- `fuentes/`: lo que no vive en otra carpeta de proyectos.
  - Encaje Cocinas y Filo Ibérico, descargados de sus páginas de Claude.
  - Tu foto.
  - El logo de MiGestoría.
- `docs/`: la web generada. No se edita a mano.

## Publicar (la primera vez)

1. En GitHub, crea un repositorio público llamado **`enruiq.github.io`**.
2. Sube esta carpeta.
3. En **Settings → Pages**, elige *Deploy from a branch*, la rama `main` y la carpeta **`/docs`**.
4. En un par de minutos estará en https://enruiq.github.io.
