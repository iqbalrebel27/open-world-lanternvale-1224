// LANTERNVALE — local static server for play-testing.
// Serves game/ at / (and screenshots/ at /screenshots) on port 8080:
//   node serve.ts   →  http://localhost:8080/
//   http://localhost:8080/?shot=cover&seed=1  stages a screenshot state.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost:8080');
    let path = url.pathname === '/' ? '/game/index.html' : url.pathname;
    if (path.startsWith('/screenshots/')) path = path.slice(1);
    else if (!path.startsWith('/game/')) path = `/game${path}`;
    const data = await readFile(join(here, path));
    res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found');
  }
});

server.listen(8080, () => {
  console.log('LANTERNVALE at http://localhost:8080/');
});
