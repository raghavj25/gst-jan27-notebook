import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_FILES = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

app.disable('x-powered-by');

// Block direct HTTP access to server/config files and dotfiles.
app.use((req, res, next) => {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(req.path).toLowerCase();
  } catch {
    return res.status(400).end();
  }
  const normalized = path.posix.normalize(decodedPath);
  if (
    BLOCKED_FILES.has(normalized) ||
    normalized.startsWith('/.') ||
    normalized.includes('/.') ||
    normalized.startsWith('/node_modules')
  ) {
    return res.status(404).end();
  }
  next();
});

// Quizzes and strategies change often — mirror sw.js no-cache behavior.
app.use(
  '/content',
  express.static(path.join(__dirname, 'content'), {
    dotfiles: 'ignore',
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'no-cache');
    },
  })
);

app.use(
  express.static(__dirname, {
    dotfiles: 'ignore',
    index: 'index.html',
    setHeaders: (res, filePath) => {
      const base = path.basename(filePath).toLowerCase();
      if (
        base === 'index.html' ||
        base === 'blocks.js' ||
        base === 'sync.js' ||
        base === 'firebase-applet-config.json' ||
        base === 'sw.js'
      ) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  if (path.extname(req.path)) return res.status(404).end();
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`CA Inter Jan 2027 Notes running at http://${HOST}:${PORT}`);
});
