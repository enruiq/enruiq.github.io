// Servidor estático mínimo para ver docs/ en tu ordenador antes de publicar.
// Uso: node servir.mjs   →  http://localhost:4780
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};

export function servir(raiz = path.join(AQUI, 'docs'), puerto = 4780) {
  const base = path.resolve(raiz);
  const servidor = http.createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let archivo = path.resolve(base, '.' + rel);
      if (archivo !== base && !archivo.startsWith(base + path.sep)) { res.writeHead(403); return res.end(); }
      let st = await fs.stat(archivo).catch(() => null);
      // Igual que GitHub Pages: /carpeta → /carpeta/ y /carpeta/ → index.html
      if (st?.isDirectory()) {
        if (!rel.endsWith('/')) { res.writeHead(301, { Location: rel + '/' }); return res.end(); }
        archivo = path.join(archivo, 'index.html');
        st = await fs.stat(archivo).catch(() => null);
      }
      if (!st) {
        const p404 = path.join(base, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(await fs.readFile(p404).catch(() => 'No encontrado'));
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(archivo).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(await fs.readFile(archivo));
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
  return new Promise((ok) => servidor.listen(puerto, '127.0.0.1', () => ok(servidor)));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const puerto = Number(process.env.PUERTO) || 4780;
  await servir(undefined, puerto);
  console.log(`Vista previa en http://localhost:${puerto}`);
}
