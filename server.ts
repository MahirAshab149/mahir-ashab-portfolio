import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import { validateContactPayload } from './src/utils/contactValidation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DEFAULT_TO_EMAIL = 'mahirashab40@gmail.com';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';

function resolveSiteUrl(req: Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/$/, '');
  }
  const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.get('host') || `localhost:${PORT}`;
  return `${protocol}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const validation = validateContactPayload(req.body ?? {});

    if (!validation.ok) {
      res.status(400).json({
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      });
      return;
    }

    if (validation.honeypot) {
      res.status(200).json({ message: 'Message received.' });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

    if (!resendApiKey) {
      res.status(503).json({
        error: `Automated email delivery is not configured on this server yet. Please reach out directly at ${toEmail}.`,
      });
      return;
    }

    try {
      const { name, email, subject, message } = validation.data;
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Subject: ${subject}`,
            '',
            'Message:',
            message,
          ].join('\n'),
        }),
      });

      if (!upstream.ok) {
        res.status(502).json({
          error: `Email delivery provider rejected the request. Please write directly to ${toEmail}.`,
        });
        return;
      }

      res.status(200).json({
        message: 'Thank you. Your message has been sent successfully.',
      });
    } catch {
      res.status(500).json({
        error: `Unexpected server error while sending message. Please email ${toEmail} directly.`,
      });
    }
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveSiteUrl(req);
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveSiteUrl(req);
    const urls = ['/', '/projects/iridss', '/projects/tuitionmate'];
    const body = urls
      .map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${
            route === '/' ? '1.0' : '0.8'
          }</priority>\n  </url>`
      )
      .join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
      );
  });

  if (process.env.NODE_ENV !== 'production') {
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
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://localhost:${PORT}`);
  });
}

startServer();
