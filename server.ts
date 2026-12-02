import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_N8N_WEBHOOK_URL =
  'https://automation-n8n.97gs1b.easypanel.host/webhook/432b3a6e-5ea4-43e9-9bd4-1c91e9fb7629';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

const pledgedEmails = new Set<string>();

function getWebhookUrl(): string {
  const configured = process.env.N8N_WEBHOOK_URL?.trim();
  if (configured && configured.startsWith('http')) {
    return configured;
  }
  return DEFAULT_N8N_WEBHOOK_URL;
}

function extractWebhookReply(payload: unknown, depth = 0): string | null {
  if (depth > 4 || payload === null || payload === undefined) {
    return null;
  }

  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = extractWebhookReply(item, depth + 1);
      if (found) return found;
    }
    return null;
  }

  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const candidateKeys = [
      'output',
      'reply',
      'response',
      'text',
      'answer',
      'content',
      'message',
      'result',
    ];

    for (const key of candidateKeys) {
      if (key in record) {
        const found = extractWebhookReply(record[key], depth + 1);
        if (found) return found;
      }
    }

    const wrapperKeys = ['data', 'json', 'body'];
    for (const key of wrapperKeys) {
      if (key in record) {
        const found = extractWebhookReply(record[key], depth + 1);
        if (found) return found;
      }
    }
  }

  return null;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'bumi-niskala' });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        messages?: unknown;
        message?: unknown;
        sessionId?: unknown;
      };

      const sanitizedMessages: ChatMessageInput[] = Array.isArray(body?.messages)
        ? body.messages
            .slice(-14)
            .filter((item): item is ChatMessageInput => {
              return (
                typeof item === 'object' &&
                item !== null &&
                'role' in item &&
                'text' in item &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
              );
            })
            .map((item) => ({
              role: item.role,
              text: item.text.trim().slice(0, 2000),
            }))
        : [];

      const latestUserMessage =
        (typeof body?.message === 'string' && body.message.trim().slice(0, 2000)) ||
        [...sanitizedMessages].reverse().find((m) => m.role === 'user')?.text ||
        '';

      if (!latestUserMessage) {
        res.status(400).json({ error: 'Pesan konsultasi tidak boleh kosong.' });
        return;
      }

      const sessionId =
        typeof body?.sessionId === 'string' && body.sessionId.trim().length > 0
          ? body.sessionId.trim().slice(0, 100)
          : `bn-${Date.now()}`;

      const webhookUrl = getWebhookUrl();
      const upstreamResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9',
        },
        body: JSON.stringify({
          action: 'sendMessage',
          chatInput: latestUserMessage,
          message: latestUserMessage,
          input: latestUserMessage,
          prompt: latestUserMessage,
          sessionId,
          history: sanitizedMessages,
        }),
        signal: AbortSignal.timeout(45000),
      });

      const rawText = await upstreamResponse.text();
      let parsedBody: unknown = null;
      if (rawText.trim().length > 0) {
        try {
          parsedBody = JSON.parse(rawText);
        } catch {
          parsedBody = rawText;
        }
      }

      if (!upstreamResponse.ok) {
        const upstreamError =
          typeof parsedBody === 'object' &&
          parsedBody !== null &&
          'message' in parsedBody &&
          typeof (parsedBody as { message: unknown }).message === 'string'
            ? (parsedBody as { message: string }).message
            : rawText.slice(0, 300);

        console.error(
          `[api/chat] n8n webhook error (${upstreamResponse.status}):`,
          upstreamError
        );

        if (
          upstreamResponse.status === 404 &&
          upstreamError.toLowerCase().includes('not registered')
        ) {
          res.status(502).json({
            error:
              'Webhook n8n belum aktif (404). Pastikan workflow di n8n sudah diaktifkan (toggle Active) untuk URL produksi.',
          });
          return;
        }

        res.status(upstreamResponse.status >= 500 ? 502 : upstreamResponse.status).json({
          error: `Layanan chatbot n8n mengembalikan status ${upstreamResponse.status}. Pastikan workflow dan node Respond to Webhook sudah dikonfigurasi.`,
        });
        return;
      }

      const replyText = extractWebhookReply(parsedBody);
      if (!replyText) {
        res.status(502).json({
          error:
            'Webhook n8n merespons tanpa isi teks. Pastikan node Respond to Webhook mengembalikan field seperti "output", "reply", "text", atau "message".',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (error: unknown) {
      const isTimeout =
        error instanceof Error &&
        (error.name === 'TimeoutError' || error.name === 'AbortError');
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error('[api/chat] Request failed:', message);

      res.status(isTimeout ? 504 : 502).json({
        error: isTimeout
          ? 'Permintaan ke webhook n8n melewati batas waktu. Silakan coba kirim ulang pesan.'
          : 'Gagal terhubung ke server webhook n8n. Periksa apakah endpoint dapat diakses.',
      });
    }
  });

  app.post('/api/pledge', (req: Request, res: Response) => {
    const body = req.body as { email?: unknown; name?: unknown };
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 80) : '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Masukkan alamat email yang valid.' });
      return;
    }

    const alreadyJoined = pledgedEmails.has(email);
    pledgedEmails.add(email);

    res.json({
      success: true,
      alreadyJoined,
      message: alreadyJoined
        ? 'Email kamu sudah terdaftar dalam buletin mingguan Bumi Niskala.'
        : `Terima kasih${name ? `, ${name}` : ''}. Panduan 7 Hari Minim Sampah akan dikirim ke ${email}.`,
    });
  });

  app.post('/api/inquiry', (req: Request, res: Response) => {
    const body = req.body as {
      productName?: unknown;
      fullName?: unknown;
      contact?: unknown;
      quantity?: unknown;
      notes?: unknown;
    };

    const productName = typeof body?.productName === 'string' ? body.productName.trim().slice(0, 120) : '';
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim().slice(0, 80) : '';
    const contact = typeof body?.contact === 'string' ? body.contact.trim().slice(0, 100) : '';
    const quantity = Number(body?.quantity) || 1;

    if (!productName || fullName.length < 2 || contact.length < 5) {
      res.status(400).json({
        error: 'Lengkapi nama lengkap serta email atau nomor WhatsApp yang dapat dihubungi.',
      });
      return;
    }

    const referenceId = `BN-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    res.json({
      success: true,
      referenceId,
      message: `Permintaan untuk ${quantity}x ${productName} tercatat dengan kode ${referenceId}. Tim katalog mitra akan menghubungi ${fullName} via ${contact}.`,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bumi Niskala server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
