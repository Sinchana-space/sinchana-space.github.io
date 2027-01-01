import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const publicDir = __dirname;

const blockedPaths = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

app.use((req, res, next) => {
  if (blockedPaths.has(req.path) || req.path.startsWith('/node_modules/')) {
    return res.status(404).send('Not found');
  }
  return next();
});

app.use(express.static(publicDir, {
  dotfiles: 'ignore',
  extensions: ['html'],
  index: 'index.html',
}));

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html')) {
    return res.sendFile(path.join(publicDir, 'index.html'));
  }
  return res.status(404).send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server running at http://${HOST}:${PORT}`);
});
