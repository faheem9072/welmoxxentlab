import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function registerAdminRoutes(
  middlewares: {
    use: (
      path: string,
      fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void
    ) => void;
  },
  rootDir: string
) {
  const dataFile = path.join(rootDir, 'public', 'data', 'store.json');
  const uploadDir = path.join(rootDir, 'public', 'uploads');

  middlewares.use('/api/store', async (req, res, next) => {
    if (req.method === 'GET') {
      if (!fs.existsSync(dataFile)) {
        return sendJson(res, 200, { exists: false });
      }
      try {
        const content = fs.readFileSync(dataFile, 'utf8');
        return sendJson(res, 200, { exists: true, data: JSON.parse(content) });
      } catch {
        return sendJson(res, 500, { error: 'Failed to read store' });
      }
    }

    if (req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        fs.mkdirSync(path.dirname(dataFile), { recursive: true });
        fs.writeFileSync(dataFile, JSON.stringify(body, null, 2), 'utf8');
        return sendJson(res, 200, { ok: true });
      } catch {
        return sendJson(res, 400, { error: 'Invalid store payload' });
      }
    }

    next();
  });

  middlewares.use('/api/upload', async (req, res, next) => {
    if (req.method !== 'POST') {
      return next();
    }

    try {
      const body = await readJsonBody(req);
      const dataUrl = String(body.dataUrl || '');
      const rawName = String(body.filename || 'photo.jpg');
      const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i.exec(dataUrl);
      if (!match) {
        return sendJson(res, 400, { error: 'Unsupported image format' });
      }

      const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
      const baseName = path
        .basename(rawName, path.extname(rawName))
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .slice(0, 40) || 'asset';
      const safeName = `${Date.now()}-${baseName}.${ext}`;

      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, safeName), Buffer.from(match[2], 'base64'));
      return sendJson(res, 200, { url: `/uploads/${safeName}` });
    } catch {
      return sendJson(res, 500, { error: 'Upload failed' });
    }
  });
}

function welmoxAdminPlugin(): Plugin {
  const rootDir = process.cwd();
  return {
    name: 'welmox-admin-storage',
    configureServer(server) {
      registerAdminRoutes(server.middlewares, rootDir);
    },
    configurePreviewServer(server) {
      registerAdminRoutes(server.middlewares, rootDir);
    },
  };
}

export default defineConfig({
  plugins: [react(), welmoxAdminPlugin()],
});
