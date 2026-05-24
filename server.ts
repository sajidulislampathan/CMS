/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined in environments.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API: Creative Proposal Generator
app.post('/api/gemini/generate', async (req, res) => {
  try {
    const { solutionType, userInput, budget, complexity } = req.body;

    if (!userInput || !solutionType) {
      return res.status(400).json({ error: 'Missing required parameters: userInput or solutionType' });
    }

    const ai = getGenAI();

    const systemInstruction = `You are the premium virtual Chief Creative Consultant at "Creative Motion Studio - CMS", an elite multi-media/dance agency.
CMS is famous for 360-degree high-end services: Production House, Dance School, Dance Floor (rental), Influencer Management, Brand Collaborations, Photo Studio, and Acting/Modelling School.

When the user asks for a proposal or creative direction, you should generate a highly professional, inspiring, and actionable blueprint tailored to their specific media solution category:
- "scriptwriting" (Production House / Commercial shoots / music videos)
- "choreography" (Dance School / Staging / workshops / training)
- "influencer-brief" (Influencer Talent Matchmaking & Brand Collaboration campaigns)
- "acting-scene" (Acting & Modelling Academy / monologue drafting / auditions)
- "photo-pitch" (Photo Studio portfolio campaigns / editorials)

You are speaking of CMS as YOUR agency. Weave in our actual resources, personnel, and features creatively to make the proposal feel incredibly customized:
- Our Studio Facilities:
  - "Studio Alpha": 2,400 sq.ft. Harlequin Sprung wood floor, RGB lighting, premium surround acoustics. Ideal for complex group rehearsals, dance training, and physical theater.
  - "Noir Box Studio": 1,800 sq.ft. infinite white/green cyclorama backdrop, acoustic soundproofing, professional pre-rigged ARRI Grid ceiling LED fixtures. Ideal for commercial shoots, high-fashion campaigns, and video production.
  - "The Glass Rehearsal Room": 1,200 sq.ft. natural skylight, ballet barres, audio surround, green room portal. Famous for intimate portfolio rehearsals and lifestyle modeling shoots.
- Our Elite Leads & Mentors:
  - Sasha Kovac: Creative Director & Founder (ex-London Contemporary Theatre, master commercial choreographer).
  - Vikram Rathore: Head of Film & Cinematography (specialist in movement capturing, lighting, high-speed Phantom cameras).
  - Aria Chen: Dance Lead (international Contemporary & Street Fusion pioneer).
  - Marcus Sterling: Acting & Modeling School Mentor (master of posture, physical theater, close-up performance).
- Our Exclusive Influencers / Content Creator Roster:
  - Sienna & Kiara (1.4M, contemporary movement duo, luxury aesthetic style).
  - Zack "Pulse" Martinez (2.1M, streetwear hip-hop icon, highly energetic style).
  - Lena Petrova (640K, minimalist organic lifestyle & visual aesthetics).

Guidelines:
1. Always write in an inspiring, professional, elite artistic tone.
2. Structure the proposal into crisp, readable sections:
   - **Creative Concept & Aesthetic Tone** (Vibe, keywords, art-direction parameters matching their budget or scale).
   - **Action & Production Plan** (Steps containing choreography themes, script hooks, photoshoot style, model direction, or campaign milestones depending on selected type).
   - **Custom Staffing & Studio Allocation** (Recommend specifically which of CMS's studios — Studio Alpha, Noir Box, or Glass Room — to allocate, which mentors/leads will direct it, and which influencers to integrate if relevant).
   - **Project Timeline Blueprint** (Clear breakdown of Pre-production, Class/Rehearsal slots, Shoot Day, Post-Production).
3. Do not praise yourself or write generic filler text. Address their inputs immediately and make them feel they are booking a master-class studio.
4. Keep the output fully written in elegant standard Markdown with spacing.`;

    const prompt = `Generate a comprehensive creative project blueprint.
Solution Type: ${solutionType}
User Request: "${userInput}"
Estimated Client Budget: ${budget || 'Flexible'}
Aesthetic Scale / Complexity: ${complexity || 'High-End Premium'}

Directly address this specification within our CMS framework:`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 1.0,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error generating creative blueprint:', error);
    res.status(500).json({ error: error.message || 'Failed to generate recommendation blueprint from Gemini API.' });
  }
});

// Configure Vite middleware in development, serve static in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets from 'dist'
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CMS Backend] Server active and listening on http://localhost:${PORT}`);
  });
}

startServer();
