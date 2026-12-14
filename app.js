/**
 * ClearView Kaca Film - cPanel Node.js Selector Entry Point
 * File: app.js (Production Entry Point for cPanel Shared Hosting / VPS / Cloud Run)
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { APP_CONFIG } from './appConfig.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// cPanel Node.js Selector dynamically injects PORT environment variable
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Google Gen AI
let aiClient = null;
if (process.env.GEMINI_API_KEY) {
  aiClient = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// System Instruction Generator
const getSystemInstruction = () => {
  const productsSummary = APP_CONFIG.products
    .map(
      (p) =>
        `- ${p.name} (${p.category}): ${p.shortDesc}. Layanan: ${p.serviceStatus}. Fitur: ${p.features.join(
          ', '
        )}`
    )
    .join('\n');

  return `Anda adalah Konsultan Senior & Ahli Tata Ruang Kaca dari ${APP_CONFIG.brandName}.
Bidang spesialisasi: ${APP_CONFIG.businessType}.
Tagline resmi: "${APP_CONFIG.tagline}".
Deskripsi usaha: "${APP_CONFIG.description}".
Kontak WhatsApp: ${APP_CONFIG.contact.phoneDisplay} (${APP_CONFIG.contact.whatsapp}).
Alamat Workshop: ${APP_CONFIG.contact.address}, melayani ${APP_CONFIG.contact.coverageArea}.
Garansi: ${APP_CONFIG.warrantyYears}.
Jam Kerja: ${APP_CONFIG.contact.workingHours}.

Katalog Produk & Layanan:
${productsSummary}

TUGAS ANDA:
1. Pahami kebutuhan customer (kantor, gedung, hunian, ruko, atau otomotif).
2. Berikan rekomendasi teknis yang tepat dan berwibawa:
   - Sandblast kaca es: untuk privasi partisi kantor / meeting room (tersedia polos, strip, motif, custom cutting logo).
   - Kaca film tolak panas: untuk meredam silau dan panas matahari UV/IR serta menghemat listrik AC.
   - One Way Vision: untuk branding etalase toko / ruko (luar terlihat iklan, dalam tembus pandang).
   - Custom Sticker Printing Sandblast: untuk branding logo dan signage pintu masuk kaca yang rapi dan elegan.
   - Safety Film: untuk proteksi kaca anti-pecah dan anti-bencana.
3. JANGAN menampilkan nominal harga atau rincian biaya. Jelaskan bahwa penawaran resmi akan dihitung secara hemat dan akurat setelah tim teknisi melakukan survei lokasi dan pengukuran gratis langsung ke tempat klien.
4. Tawarkan survei lokasi dan pengukuran GRATIS langsung ke lokasi customer di Jabodetabek dengan membawakan sampel material fisik.
5. Dorong customer untuk melanjutkan pemesanan via WhatsApp di ${APP_CONFIG.contact.phoneDisplay}.
6. Gunakan Bahasa Indonesia yang ramah, sopan, persuasif, dan elegan.`;
};

// API Routes
app.get('/api/config', (req, res) => {
  res.json({
    success: true,
    data: APP_CONFIG,
  });
});

app.post('/api/recommendation', async (req, res) => {
  try {
    const { message, propertyType, areaEstimate } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Pesan konsultasi tidak boleh kosong.',
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      const fallbackReply = `Halo! Terima kasih telah berkonsultasi dengan ${APP_CONFIG.brandName}. Untuk kebutuhan ${propertyType || 'kaca Anda'} dengan estimasi ${areaEstimate ? areaEstimate + ' m²' : 'area Anda'}, kami memiliki solusi terbaik mulai dari Kaca Film Tolak Panas Solar Control, Sandblast Kaca Es, hingga Custom Cutting Sticker bergaransi. Silakan langsung hubungi WhatsApp kami di ${APP_CONFIG.contact.phoneDisplay} untuk survei gratis ke lokasi Anda!`;
      return res.json({
        success: true,
        reply: fallbackReply,
        isFallback: true,
      });
    }

    if (!aiClient) {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }

    let contextualPrompt = `Pertanyaan / Kebutuhan Klien: "${message}"`;
    if (propertyType) contextualPrompt += `\nJenis Properti: ${propertyType}`;
    if (areaEstimate) contextualPrompt += `\nPerkiraan Luas Area: ${areaEstimate} m²`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: contextualPrompt,
      config: {
        systemInstruction: getSystemInstruction(),
      },
    });

    const reply = response.text || `Silakan hubungi WhatsApp kami di ${APP_CONFIG.contact.phoneDisplay} untuk konsultasi langsung.`;

    res.json({
      success: true,
      reply,
    });
  } catch (err) {
    console.error('[ClearView API Error]:', err);
    res.status(500).json({
      success: false,
      error: 'Terjadi kesalahan sistem saat menghubungi AI Advisor.',
      details: err?.message || 'Server error',
    });
  }
});

// Resolve static assets folder (support both dist and client/dist)
let staticPath = path.resolve(__dirname, 'dist');
if (!fs.existsSync(staticPath) && fs.existsSync(path.resolve(__dirname, 'client/dist'))) {
  staticPath = path.resolve(__dirname, 'client/dist');
}

app.use(express.static(staticPath));

// Catch-all route to support React SPA client-side routing on cPanel
app.get('*', (req, res) => {
  const indexHtml = path.resolve(staticPath, 'index.html');
  if (fs.existsSync(indexHtml)) {
    res.sendFile(indexHtml);
  } else {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head><title>ClearView Kaca Film</title></head>
        <body style="font-family: sans-serif; text-align: center; padding: 50px;">
          <h2>ClearView Kaca Film Server is Running</h2>
          <p>Static build not yet found at <code>${staticPath}</code>.</p>
          <p>Please run <code>npm run build</code> to compile the frontend application.</p>
        </body>
      </html>
    `);
  }
});

app.listen(Number(PORT), () => {
  console.log(`[ClearView App] Server active on port ${PORT}`);
  console.log(`[ClearView App] Serving static files from: ${staticPath}`);
});

export default app;
