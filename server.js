/* Osama Mustafa Dammag — Local Static Server */

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 8142;
const ROOT = __dirname;

const MEDIA_CANDIDATES = [
  process.env.MEDIA_ROOT ? path.resolve(process.env.MEDIA_ROOT) : null,
  path.resolve(ROOT, 'assets'),
  path.resolve(ROOT, '..', 'Osama_Portfolio_Pro_V11_1'),
  path.resolve(ROOT, '..', 'Osama_Portfolio_Pro_V11_2')
].filter(Boolean);

function detectMediaRoot() {
  for (const candidate of MEDIA_CANDIDATES) {
    const checkDir = candidate.endsWith('assets')
      ? path.join(candidate, 'images')
      : path.join(candidate, 'assets', 'images');
    try {
      if (fs.existsSync(checkDir) && fs.statSync(checkDir).isDirectory()) {
        return candidate.endsWith('assets') ? path.resolve(candidate, '..') : candidate;
      }
    } catch (_e) {}
  }
  return null;
}

const MEDIA_ROOT = detectMediaRoot();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

function resolveSafeFile(baseDir, relPath) {
  const resolved = path.resolve(baseDir, relPath);
  if (resolved !== baseDir && !resolved.startsWith(baseDir + path.sep)) {
    return null;
  }
  return resolved;
}

function streamFile(res, fullPath) {
  const ext = path.extname(fullPath).toLowerCase();
  const isMedia = ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico', '.woff2'].includes(ext);

  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': isMedia ? 'public, max-age=86400' : 'no-store, no-cache, must-revalidate'
  });

  const stream = fs.createReadStream(fullPath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal Server Error');
  });
  stream.pipe(res);
}

const server = http.createServer((req, res) => {
  const rawUrl = (req.url || '/').split('?')[0];
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(rawUrl);
  } catch (_err) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  let safePath = path.normalize(decodedPath).replace(/^(\.\.\/|\.\.\\)+/, '');
  if (safePath === '/' || safePath === '\\' || safePath === '.') {
    safePath = 'index.html';
  } else if (safePath.startsWith(path.sep)) {
    safePath = safePath.slice(1);
  }

  const localPath = resolveSafeFile(ROOT, safePath);
  if (!localPath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(localPath, (err, stat) => {
    if (!err && stat.isFile()) {
      streamFile(res, localPath);
      return;
    }

    if (MEDIA_ROOT && safePath.replace(/\\/g, '/').startsWith('assets/')) {
      const mediaPath = resolveSafeFile(MEDIA_ROOT, safePath);
      if (mediaPath) {
        fs.stat(mediaPath, (mErr, mStat) => {
          if (!mErr && mStat.isFile()) {
            streamFile(res, mediaPath);
            return;
          }
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found');
        });
        return;
      }
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use on ${HOST}.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}/`);
  if (MEDIA_ROOT) {
    console.log(`Media root: ${path.join(MEDIA_ROOT, 'assets')}`);
  }
});
