import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAnalysisPrompt, getNudgePrompt } from './prompts.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

/* ── Multer for image uploads (5 MB max, memory only) ── */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

/* ── Gemini AI setup ── */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

/* ── Middleware ── */
app.use(cors());
app.use(express.json({ limit: '10mb' }));

/* ── Serve Vite build in production ── */
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
}

/* ── Health check (Cloud Run requirement) ── */
app.get('/api/health', (_req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

/* ─────────────────────────────────────────────
   POST /api/analyze-menu
   Accepts: image file OR textMenu in body
   Returns: AI-generated food recommendations
   ───────────────────────────────────────────── */
app.post('/api/analyze-menu', upload.single('image'), async (req, res) => {
  try {
    const { context = 'default', preferences = '', textMenu = '' } = req.body;
    let result;

    if (req.file) {
      // Vision-based analysis
      const imageData = {
        inlineData: {
          data: req.file.buffer.toString('base64'),
          mimeType: req.file.mimetype,
        },
      };
      const prompt = getAnalysisPrompt(context, preferences);
      result = await model.generateContent([prompt, imageData]);
    } else if (textMenu) {
      // Text-based analysis
      const prompt = getAnalysisPrompt(context, preferences, textMenu);
      result = await model.generateContent(prompt);
    } else {
      return res.status(400).json({
        error: 'Please provide a food image or type the menu items.',
      });
    }

    const raw = result.response.text();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      res.json(JSON.parse(jsonMatch[0]));
    } else {
      res.json({ recommendations: [], tip: raw });
    }
  } catch (err) {
    console.error('[analyze-menu]', err.message);
    res.status(500).json({ error: 'Analysis failed. Please try again.' });
  }
});

/* ─────────────────────────────────────────────
   POST /api/context-nudge
   Accepts: context, timeOfDay, recentChoices
   Returns: Context-aware health nudge
   ───────────────────────────────────────────── */
app.post('/api/context-nudge', async (req, res) => {
  try {
    const { context, timeOfDay, recentChoices = [] } = req.body;
    const prompt = getNudgePrompt(context, timeOfDay, recentChoices);

    const result = await model.generateContent(prompt);
    const raw = result.response.text();

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      res.json(JSON.parse(jsonMatch[0]));
    } else {
      res.json({ nudge: raw, emoji: '💡' });
    }
  } catch (err) {
    console.error('[context-nudge]', err.message);
    res.status(500).json({ error: 'Nudge generation failed.' });
  }
});

/* ── SPA fallback for client-side routing ── */
if (process.env.NODE_ENV === 'production') {
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'));
  });
}

/* ── Start server ── */
app.listen(PORT, () => {
  console.log(`⚡ ChoicePoint API running on http://localhost:${PORT}`);
});
