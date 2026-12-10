#!/usr/bin/env node
/*
 * Genera manifest.webmanifest a partir de config.js.
 * Ejecútalo cada vez que cambies el nombre, el icono o los colores de la app:
 *     node personalizar.js
 * No necesita instalar nada (solo Node.js).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'config.js'), 'utf8'), sandbox);
const { app } = sandbox.window.APP_CONFIG;

const tipo = f => ({ '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' })[path.extname(f).toLowerCase()];
if (!fs.existsSync(path.join(dir, app.icono))) {
  console.warn(`Aviso: no encuentro el icono "${app.icono}".`);
}

const esSvg = tipo(app.icono) === 'image/svg+xml';
const icons = esSvg
  ? [{ src: app.icono, sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
  : ['192x192', '512x512'].map(sizes => ({ src: app.icono, sizes, type: tipo(app.icono), purpose: 'any' }));
icons.push({ ...icons[icons.length - 1], purpose: 'maskable' });

const manifest = {
  name: app.nombre,
  short_name: app.nombreCorto || app.nombre,
  description: app.descripcion || '',
  lang: app.idioma || 'es',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: app.colorFondo,
  theme_color: app.colorPrincipal,
  icons
};

fs.writeFileSync(path.join(dir, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`manifest.webmanifest generado para "${manifest.name}".`);
if (esSvg) console.log('Consejo: para iPhone usa un icono PNG de 512×512 (iOS no muestra iconos SVG al instalar).');
