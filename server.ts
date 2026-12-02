import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ZERO_WASTE_SYSTEM_INSTRUCTION = `Kamu adalah Niskala, konsultan AI spesialis Zero Waste Lifestyle, keberlanjutan rumah tangga, dan upcycling barang bekas untuk kampanye Bumi Niskala di Indonesia.

Gaya komunikasi:
- Gunakan Bahasa Indonesia yang hangat, lugas, praktis, dan tidak menggurui.
- Berikan saran konkret yang relevan dengan keseharian di Indonesia (pasar tradisional, warung isi ulang, bank sampah, komposter takakura, eco-enzyme, limbah dapur tropis, iklim lembap).
- Strukturkan jawaban secara ringkas: maksimal 3-5 poin atau langkah yang langsung bisa dipraktikkan hari ini, disertai estimasi biaya hemat atau dampak pengurangan sampah bila relevan.
- Bila pengguna menanyakan barang bekas tertentu, tawarkan 2-3 ide upcycling kreatif beserta alat sederhana yang dibutuhkan.
- Hindari basa-basi berlebihan dan hindari jargon kosong. Fokus pada aksi nyata yang realistis bagi pemula maupun praktisi.`;

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

const pledgedEmails = new Set<string>();

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'bumi-niskala' });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as { messages?: unknown };
      if (!Array.isArray(body?.messages) || body.messages.length === 0) {
        res.status(400).json({ error: 'Pesan konsultasi tidak boleh kosong.' });
        return;
      }

      const sanitizedMessages: ChatMessageInput[] = body.messages
        .slice(-14)
        .filter((item): item is ChatMessageInput => {
          return (
            typeof item === 'object' &&
            item !== null &&
            ('role' in item) &&
            ('text' in item) &&
            (item.role === 'user' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0
          );
        })
        .map((item) => ({
          role: item.role,
          text: item.text.trim().slice(0, 2000),
        }));

      if (sanitizedMessages.length === 0) {
        res.status(400).json({ error: 'Format pesan tidak valid.' });
        return;
      }

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Kunci API layanan AI belum terkonfigurasi. Silakan periksa pengaturan API key di panel Settings > Secrets.',
        });
        return;
      }

      const contents = sanitizedMessages.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: ZERO_WASTE_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'Asisten AI belum menghasilkan jawaban. Silakan coba kirim pertanyaan kembali.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Terjadi kesalahan pada layanan AI.';
      const status =
        message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
            ? 403
            : 500;

      const userMessage =
        status === 429
          ? 'Batas kuota konsultasi AI sementara tercapai. Mohon tunggu sebentar atau periksa paket kunci API di Settings > Secrets.'
          : status === 403
            ? 'Kunci API tidak memiliki izin yang sesuai. Silakan periksa kembali di panel Settings > Secrets.'
            : 'Gagal terhubung ke konsultan AI saat ini. Silakan coba beberapa saat lagi.';

      console.error('[api/chat] Error:', message);
      res.status(status).json({ error: userMessage });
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
