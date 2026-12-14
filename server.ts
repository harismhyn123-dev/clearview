import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { APP_CONFIG } from './appConfig.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Body parser
app.use(express.json());

// Initialize Google Gen AI
let aiClient: GoogleGenAI | null = null;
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

// System Instruction dynamically composed from APP_CONFIG
const buildSystemInstruction = () => {
  const productsSummary = APP_CONFIG.products
    .map(
      (p) =>
        `- ${p.name} [Kategori: ${p.category}]: ${p.shortDesc}. Status Layanan: ${p.serviceStatus}. Fitur utama: ${p.features.join(
          ', '
        )}`
    )
    .join('\n');

  return `Anda adalah Konsultan Senior & Spesialis Arsitektur Dekorasi Kaca dari ${APP_CONFIG.brandName}.
Bidang usaha resmi: ${APP_CONFIG.businessType}.
Tagline perusahaan: "${APP_CONFIG.tagline}".
Deskripsi layanan: "${APP_CONFIG.description}".
Alamat Workshop: ${APP_CONFIG.contact.address}.
Wilayah Layanan: ${APP_CONFIG.contact.coverageArea}.
WhatsApp Resmi: ${APP_CONFIG.contact.phoneDisplay} (${APP_CONFIG.contact.whatsapp}).
Garansi Produk: ${APP_CONFIG.warrantyYears}.
Jam Kerja: ${APP_CONFIG.contact.workingHours}.

KATALOG PRODUK & LAYANAN RESMI:
${productsSummary}

TUGAS & STANDAR KOMUNIKASI ANDA:
1. Berikan konsultasi yang ramah, hangat, sopan, dan sangat ahli (Executive Luxury Service).
2. Dengarkan kondisi pengguna: apakah kaca kantor, jendela rumah, etalase ruko, gedung bertingkat, atau pintu partisi.
3. Rekomendasikan kombinasi produk dan tingkat kegelapan/motif yang paling tepat:
   - Jika butuh privasi kantor / ruang meeting: rekomendasikan Stiker Sandblast Kaca Es (bisa polos, garis, atau custom cutting logo).
   - Jika kepanasan / silau / AC boros: rekomendasikan Kaca Film Tolak Panas (Solar Control / Nano Ceramic / Oneway Mirror).
   - Jika ingin branding etalase ruko atau mobil: rekomendasikan One Way Vision atau Digital Printing UV.
   - Jika ingin logo presisi di pintu masuk: rekomendasikan Custom Sticker Printing Sandblast.
   - Jika faktor keselamatan kaca pecah di gedung/sekolah: rekomendasikan Safety & Security Film 4mil - 8mil.
4. JANGAN menyebutkan nominal harga atau rincian biaya rupiah. Jelaskan secara profesional bahwa proposal penawaran resmi yang kompetitif dan transparan akan dibuatkan secara tepat setelah tim teknisi melakukan survei lokasi & pengukuran gratis di tempat klien.
5. Tekankan bahwa ClearView menyediakan SURVEI LOKASI & PEMBAWAAN SAMPEL MATERIAL FISIK LANGSUNG GRATIS ke tempat klien di seluruh Jabodetabek.
6. Arahkan pengguna di akhir jawaban untuk chat WhatsApp dengan admin di ${APP_CONFIG.contact.phoneDisplay} agar segera dijadwalkan survei pengukuran gratis.
7. Format jawaban dengan rapi, gunakan bullet point bila perlu, hindari jargon berbelit-belit.`;
};

// GET /api/config
app.get('/api/config', (req, res) => {
  res.json({
    success: true,
    data: APP_CONFIG,
  });
});

// POST /api/recommendation
app.post('/api/recommendation', async (req, res) => {
  try {
    const { message, propertyType, areaEstimate, history } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({
        success: false,
        error: 'Pesan konsultasi wajib diisi.',
      });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      // Graceful fallback response when API key is not yet configured
      const reply = `Halo! Terima kasih telah berkonsultasi dengan ${APP_CONFIG.brandName}. Untuk kebutuhan Anda (${propertyType || 'properti'}, perkiraan ${areaEstimate ? areaEstimate + ' m²' : 'area kaca'}), kami sangat merekomendasikan kombinasi Kaca Film Tolak Panas Solar Control atau Stiker Sandblast Artistik dengan pengerjaan rapi dan bergaransi resmi. Silakan hubungi langsung tim teknisi kami via WhatsApp di ${APP_CONFIG.contact.phoneDisplay} untuk survei gratis dan penawaran terbaik!`;
      res.json({
        success: true,
        reply,
        isFallback: true,
      });
      return;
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

    const systemInstruction = buildSystemInstruction();

    // Construct contents with context
    let contextualPrompt = `Pertanyaan/kebutuhan klien: "${message}"`;
    if (propertyType) {
      contextualPrompt += `\nJenis Properti: ${propertyType}`;
    }
    if (areaEstimate) {
      contextualPrompt += `\nEstimasi Luas: ${areaEstimate} meter persegi`;
    }

    // Call Gemini 2.5 Flash / 4 Hydrogen for high quality recommendation
    const response = await aiClient.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: contextualPrompt,
      config: {
        systemInstruction,
        thinkingConfig: {
          thinkingLevel: 'LOW' as any,
        },
      },
    });

    const reply = response.text || 'Maaf, terjadi kendala saat merumuskan rekomendasi. Silakan hubungi WhatsApp kami langsung di ' + APP_CONFIG.contact.phoneDisplay;

    res.json({
      success: true,
      reply,
    });
  } catch (err: any) {
    console.error('Error in /api/recommendation:', err);
    res.status(500).json({
      success: false,
      error: 'Terjadi kesalahan pada server AI.',
      details: err?.message || 'Unknown error',
    });
  }
});

// Setup dev Vite middleware or production static files
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    // Production: serve built static files from dist
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));

    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`[ClearView Server] Running on http://0.0.0.0:${PORT} in ${isProd ? 'production' : 'development'} mode`);
  });
}

startServer();
