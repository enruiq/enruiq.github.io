// Reúne tus proyectos en docs/ (la carpeta que publica GitHub Pages) y genera la portada.
// Uso:  node construir.mjs              → todo, con capturas nuevas
//       node construir.mjs --sin-capturas  → reutiliza las capturas que ya hay
// No toca las carpetas originales de los proyectos: solo lee de ellas.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { servir } from './servir.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SALIDA = path.join(AQUI, 'docs');
const CAPTURAS_PREVIAS = path.join(AQUI, '.capturas');
const conCapturas = !process.argv.includes('--sin-capturas');
const cat = JSON.parse(await fs.readFile(path.join(AQUI, 'proyectos.json'), 'utf8'));
const desde = (p) => path.resolve(AQUI, p);
const paso = (t) => console.log('·', t);

// ---------- 1. Empezar de cero (guardando las capturas por si no se rehacen) ----------
await fs.mkdir(CAPTURAS_PREVIAS, { recursive: true });
if (existsSync(path.join(SALIDA, 'capturas'))) await fs.cp(path.join(SALIDA, 'capturas'), CAPTURAS_PREVIAS, { recursive: true });
await fs.rm(SALIDA, { recursive: true, force: true });
await fs.mkdir(path.join(SALIDA, 'logos'), { recursive: true });
await fs.mkdir(path.join(SALIDA, 'capturas'), { recursive: true });

// ---------- 2. Copiar o construir cada proyecto ----------
async function copiar(origen, destino, { solo, excluir = [] } = {}) {
  const fuera = new Set(['.git', 'node_modules', '.next', ...excluir]);
  await fs.cp(origen, destino, {
    recursive: true,
    filter: (src) => {
      const rel = path.relative(origen, src);
      if (!rel) return true;
      const partes = rel.split(path.sep);
      if (partes.some((x) => fuera.has(x))) return false;
      if (solo) return solo.some((s) => s === rel || s.startsWith(rel + path.sep) || rel.startsWith(s + path.sep));
      return true;
    },
  });
}

async function construirNext(origen, slug, destino) {
  // Se construye en una copia temporal para no tocar el proyecto (ni su next.config)
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), `web-${slug}-`));
  try {
    await copiar(origen, tmp, { excluir: ['out', 'docs'] });
    await fs.writeFile(path.join(tmp, 'next.config.ts'),
      `export default { output: "export", basePath: "/${slug}", trailingSlash: true, images: { unoptimized: true } };\n`);
    await fs.rm(path.join(tmp, 'next.config.js'), { force: true });
    await fs.rm(path.join(tmp, 'next.config.mjs'), { force: true });
    // Las rutas a /images/... del código no llevan el prefijo: se lo añadimos
    for (const dir of ['app', 'components', 'lib', 'data']) {
      const d = path.join(tmp, dir);
      if (!existsSync(d)) continue;
      for (const f of await fs.readdir(d, { recursive: true })) {
        if (!/\.(tsx?|jsx?|css|json)$/.test(f)) continue;
        const ruta = path.join(d, f);
        const txt = await fs.readFile(ruta, 'utf8');
        const nuevo = txt.replace(/(["'`(])\/images\//g, `$1/${slug}/images/`);
        if (nuevo !== txt) await fs.writeFile(ruta, nuevo);
      }
    }
    // node_modules del proyecto original, enlazado (sin copiar cientos de MB)
    const r0 = spawnSync('cmd', ['/c', 'mklink', '/J', path.join(tmp, 'node_modules'), path.join(origen, 'node_modules')], { encoding: 'utf8' });
    if (r0.status !== 0) throw new Error('No he podido enlazar node_modules: ' + r0.stderr);
    const r = spawnSync('npx --no-install next build --webpack', { cwd: tmp, encoding: 'utf8', shell: true, timeout: 600000 });
    if (r.status !== 0) throw new Error(`next build falló en ${slug}:\n${(r.stdout + r.stderr).slice(-2000)}`);
    await fs.cp(path.join(tmp, 'out'), destino, { recursive: true });
  } finally {
    spawnSync('cmd', ['/c', 'rmdir', path.join(tmp, 'node_modules')]); // quita el enlace, no el original
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

for (const p of cat.listos) {
  if (p.externo) continue; // vive en su propia web: solo se enlaza
  paso(`${p.nombre}`);
  const destino = path.join(SALIDA, p.slug);
  if (p.origen.copia) await copiar(desde(p.origen.copia), destino, p.origen);
  else if (p.origen.next) await construirNext(desde(p.origen.next), p.slug, destino);
  // "inicio": la página principal del proyecto no se llama index.html
  if (p.origen.inicio) await fs.rename(path.join(destino, p.origen.inicio), path.join(destino, 'index.html'));
  if (!existsSync(path.join(destino, 'index.html'))) throw new Error(`${p.slug} no tiene index.html`);
}

// ---------- 3. Logos ----------
const logos = {};
for (const p of [...cat.listos, ...cat.proximamente]) {
  if (!p.logo) continue;
  const clave = p.slug || p.nombre.normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\w]+/g, '-').toLowerCase();
  const nombre = `${clave}${path.extname(p.logo).toLowerCase()}`;
  await fs.copyFile(desde(p.logo), path.join(SALIDA, 'logos', nombre));
  logos[p.nombre] = `logos/${nombre}`;
}

// ---------- 4. Portada ----------
await fs.cp(path.join(AQUI, 'portada'), SALIDA, { recursive: true, filter: (s) => !s.endsWith('plantilla.html') });
await fs.writeFile(path.join(SALIDA, '.nojekyll'), ''); // GitHub Pages: servir también carpetas que empiezan por _ (Next.js)
const foto = cat.foto ? `foto${path.extname(cat.foto)}` : null;
if (foto) await fs.copyFile(desde(cat.foto), path.join(SALIDA, foto));

// ---------- 5. Capturas de cada herramienta (con Edge/Chrome sin ventana) ----------
// Chrome primero: Edge en modo sin ventana no guarda la captura en algunos equipos
const NAVEGADORES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];
const navegador = NAVEGADORES.find((n) => existsSync(n));
const capturas = {};
if (conCapturas && navegador) {
  const servidor = await servir(SALIDA, 4781);
  try {
    for (const p of cat.listos) {
      paso(`Captura de ${p.nombre}`);
      const archivo = path.join(SALIDA, 'capturas', `${p.slug}.jpg`);
      const perfil = await fs.mkdtemp(path.join(os.tmpdir(), 'captura-'));
      await new Promise((ok) => execFile(navegador, [
        '--headless=new', '--hide-scrollbars', '--mute-audio', '--no-first-run', `--user-data-dir=${perfil}`,
        '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--force-device-scale-factor=1',
        '--window-size=1280,800', '--virtual-time-budget=9000', `--screenshot=${archivo}`,
        p.externo || `http://127.0.0.1:4781/${p.slug}/`,
      ], { timeout: 60000 }, () => ok()));
      await fs.rm(perfil, { recursive: true, force: true }).catch(() => {});
    }
  } finally { servidor.close(); }
}
for (const p of cat.listos) {
  const nueva = path.join(SALIDA, 'capturas', `${p.slug}.jpg`);
  const vieja = path.join(CAPTURAS_PREVIAS, `${p.slug}.jpg`);
  if (!existsSync(nueva) && existsSync(vieja)) await fs.copyFile(vieja, nueva);
  if (existsSync(nueva)) capturas[p.slug] = `capturas/${p.slug}.jpg`;
}

// ---------- 6. Generar la portada ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iniciales = (n) => n.replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const repo = `https://github.com/${cat.autor}/${cat.autor}.github.io`;

const destinoDe = (p) => p.externo || `${p.slug}/`;
const tarjeta = (p, i) => `
      <article class="tarjeta" style="--i:${i}">
        <a class="foto" href="${destinoDe(p)}" tabindex="-1" aria-hidden="true">
          ${capturas[p.slug] ? `<img src="${capturas[p.slug]}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}" width="1280" height="800">` : `<span class="sin-foto">${esc(iniciales(p.nombre))}</span>`}
        </a>
        <div class="cuerpo">
          <div class="cabeza">
            ${logos[p.nombre] ? `<img class="logo" src="${logos[p.nombre]}" alt="" width="28" height="28">` : ''}
            <span class="tipo">${esc(p.tipo)}</span>
          </div>
          <h3><a href="${destinoDe(p)}">${esc(p.nombre)}</a></h3>
          <p>${esc(p.descripcion)}</p>
          ${p.nota ? `<p class="nota">${esc(p.nota)}</p>` : ''}
          <div class="acciones">
            ${p.externo
              ? `<a class="boton" href="${p.externo}" rel="noopener">Visitar ${esc(new URL(p.externo).hostname)}<span aria-hidden="true"> ↗</span></a>`
              : `<a class="boton" href="${p.slug}/">Abrir<span aria-hidden="true"> →</span></a>`}
            ${p.codigo ? `<a class="enlace" href="${repo}/tree/main/docs/${p.slug}">Cómo hacer la tuya</a>` : ''}
          </div>
        </div>
      </article>`;

const pronto = (p) => `
      <li class="pronto">
        ${logos[p.nombre] ? `<img class="logo" src="${logos[p.nombre]}" alt="" width="40" height="40">` : `<span class="logo mono">${esc(iniciales(p.nombre))}</span>`}
        <div><h3>${esc(p.nombre)}</h3><p>${esc(p.descripcion)}</p></div>
      </li>`;

const plantilla = await fs.readFile(path.join(AQUI, 'portada', 'plantilla.html'), 'utf8');
const html = plantilla
  .replaceAll('{{TITULO}}', esc(cat.titulo))
  .replaceAll('{{LEMA}}', esc(cat.lema))
  .replaceAll('{{NOMBRE}}', esc(cat.nombre || cat.autor))
  .replaceAll('{{ANTETITULO}}', esc(cat.antetitulo || ''))
  .replaceAll('{{SALUDO}}', esc(cat.saludo || cat.titulo))
  .replaceAll('{{FOTO}}', foto || '')
  .replace('{{REDES}}', (cat.redes || []).map((r) => `<a class="red" href="${esc(r.url)}" rel="me noopener">${esc(r.nombre)}<span aria-hidden="true"> ↗</span></a>`).join(''))
  .replaceAll('{{AUTOR}}', esc(cat.autor))
  .replaceAll('{{REPO}}', repo)
  .replaceAll('{{N}}', String(cat.listos.length))
  .replaceAll('{{AÑO}}', String(new Date().getFullYear()))
  .replace('{{LISTOS}}', cat.listos.map(tarjeta).join(''))
  .replace('{{PROXIMAMENTE}}', cat.proximamente.map(pronto).join(''));
await fs.writeFile(path.join(SALIDA, 'index.html'), html);

// ---------- 7. Revisión de seguridad: nada de claves ni datos privados ----------
const SOSPECHOSOS = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, 'clave de Anthropic'], [/sk-[A-Za-z0-9]{32,}/, 'clave tipo OpenAI'],
  [/AIza[0-9A-Za-z_-]{35}/, 'clave de Google/Firebase'], [/ghp_[A-Za-z0-9]{30,}/, 'token de GitHub'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'clave privada'], [/(api[_-]?key|secret|password)\s*[:=]\s*["'][^"']{8,}/i, 'posible secreto'],
];
const avisos = [];
for (const f of await fs.readdir(SALIDA, { recursive: true })) {
  const ruta = path.join(SALIDA, f);
  if (/(^|[\\/])\.env/.test(f)) avisos.push(`${f}: archivo .env`);
  if (!/\.(html|js|mjs|json|css|txt|webmanifest|md|svg)$/.test(f)) continue;
  const txt = await fs.readFile(ruta, 'utf8');
  for (const [re, que] of SOSPECHOSOS) if (re.test(txt)) avisos.push(`${f}: ${que}`);
}
if (avisos.length) { console.error('\n⚠️  Revisa esto antes de publicar:\n  ' + avisos.join('\n  ')); process.exitCode = 1; }
else paso('Revisión de seguridad: sin claves ni secretos');

await fs.rm(CAPTURAS_PREVIAS, { recursive: true, force: true });
console.log(`\nListo: ${cat.listos.length} proyectos en docs/. Vista previa: node servir.mjs → http://localhost:4780`);
