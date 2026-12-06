import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

interface EnquiryRecord {
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  receivedAt: string;
}

const MAX_STORED_ENQUIRIES = 100;
const enquiryLog: EnquiryRecord[] = [];

// Lightweight per-IP rate limiter for public contact endpoint
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (rateBuckets.size > 2000) {
      for (const [key, value] of rateBuckets.entries()) {
        if (now > value.resetAt) rateBuckets.delete(key);
      }
    }
    return false;
  }
  bucket.count += 1;
  return bucket.count > MAX_REQUESTS_PER_WINDOW;
}

function validateContactPayload(body: unknown): {
  valid: boolean;
  fieldErrors: Record<string, string>;
  sanitized?: { name: string; phone: string; email: string; message: string };
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, fieldErrors: { message: 'Invalid enquiry payload.' } };
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const phone = typeof record.phone === 'string' ? record.phone.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 100) {
    fieldErrors.name = 'Name must be under 100 characters.';
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    fieldErrors.phone = 'Please enter a valid 10 to 15 digit phone or WhatsApp number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 160) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    fieldErrors.message = 'Please share a brief message (at least 10 characters).';
  } else if (message.length > 1500) {
    fieldErrors.message = 'Message must be under 1,500 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    fieldErrors: {},
    sanitized: { name, phone, email, message },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'raj-sugandhalay' });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries sent from this connection. Please wait a few minutes or message us on WhatsApp.',
      });
      return;
    }

    const validation = validateContactPayload(req.body);
    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors,
      });
      return;
    }

    const referenceId = `RS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const entry: EnquiryRecord = {
      referenceId,
      name: validation.sanitized.name,
      phone: validation.sanitized.phone,
      email: validation.sanitized.email,
      message: validation.sanitized.message,
      receivedAt,
    };

    enquiryLog.unshift(entry);
    if (enquiryLog.length > MAX_STORED_ENQUIRIES) {
      enquiryLog.length = MAX_STORED_ENQUIRIES;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Raj Sugandhalay server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error: unknown) => {
  console.error('Failed to start Raj Sugandhalay server:', error);
  process.exit(1);
});
