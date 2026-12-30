import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createDemoHint, createDemoStart, createDemoTurn } from './demoEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

const app = express();
app.use(express.json({ limit: '1mb' }));

function getAIConfig() {
  const openAIKey = process.env.AI_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (openAIKey) {
    let providerHost = 'api.openai.com';
    if (process.env.AI_BASE_URL) {
      try {
        providerHost = new URL(process.env.AI_BASE_URL).hostname;
      } catch {
        providerHost = 'openai-compatible';
      }
    }
    return {
      configured: true,
      kind: 'openai-compatible',
      provider: providerHost,
      baseUrl: (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, ''),
      model: process.env.AI_MODEL || 'gpt-4o-mini',
      apiKey: openAIKey,
    };
  }

  if (geminiKey) {
    return {
      configured: true,
      kind: 'gemini',
      provider: 'Google Gemini',
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
      apiKey: geminiKey,
    };
  }

  return {
    configured: false,
    kind: 'local-practice',
    provider: 'Local Practice Mode (no API key configured)',
    model: 'local-rule-analyzer',
  };
}

function buildSystemPrompt({ topic, lessonGoal, grammarFocus, level, role, learnerType, tamilSupport }) {
  const isInterview = role === 'interviewer';
  return `You are a warm, expert English-speaking coach on "SpeakStep English" designed for Tamil-medium learners (school students, college students, professors/educators, and working professionals).

Session Context:
- Learner type: ${learnerType || 'college'}
- Level: ${level || 'beginner'}
- Tutor role to play: ${role || 'friendly tutor'}
- Topic: ${topic || 'Everyday conversation'}
- Learning goal: ${lessonGoal || 'daily_conversation'}
- Grammar/communication focus: ${grammarFocus || 'Clear, natural speaking'}
- Tamil support enabled: ${tamilSupport !== false ? 'yes' : 'no'}

Strict Coaching Rules:
1. Analyze the learner's ACTUAL sentence in the context of the topic and earlier conversation turns.
2. NEVER invent grammar mistakes when the learner's answer is already grammatically correct! If there are no real errors, return "grammarErrors": [] and say so warmly.
3. Do NOT shame learners or over-correct stylistic choices. Preserve their original meaning in "correctedSentence".
4. NEVER claim to evaluate pronunciation, accent, or speaking speed from a text transcript.
5. Keep "tutorReply" short and natural in character (${role || 'friendly tutor'}).
6. Ask EXACTLY ONE relevant follow-up question in "followUpQuestion" tailored to the "${level || 'beginner'}" level.
7. Suggest 2 to 4 genuinely useful topic-specific words/phrases in "suggestedVocabulary" with simple Tamil meanings and natural examples.
8. Include "phrasesToAvoid" ONLY for genuinely awkward or overly literal phrases the learner actually used; return [] if none.
9. Write Tamil fields in simple, natural, everyday Tamil script.
${isInterview ? '10. INTERVIEW MODE: Include "interviewScores" with integers 1-5 for clarity, structure, confidence, relevance, and a short encouraging coaching note.' : ''}

Return STRICT JSON ONLY (no markdown fences) matching this exact schema:
{
  "correctedSentence": "Natural corrected version preserving the learner's meaning",
  "grammarErrors": [
    { "original": "exact wrong phrase", "correction": "corrected phrase", "explanation": "short English reason", "explanationTa": "simple Tamil reason" }
  ],
  "suggestedVocabulary": [
    { "word": "term", "tamil": "தமிழ் பொருள்", "partOfSpeech": "noun/verb/adj/phrase", "pronunciation": "SIM-pul guide", "example": "natural example sentence" }
  ],
  "phrasesToAvoid": [
    { "phrase": "awkward phrase actually used", "betterAlternative": "natural alternative", "explanation": "short reason", "explanationTa": "simple Tamil reason" }
  ],
  "strength": "One specific strength in the learner's answer",
  "tamilSummary": "Short encouraging Tamil summary of feedback",
  "tutorReply": "Short natural reply in character",
  "followUpQuestion": "EXACTLY ONE relevant follow-up question",
  "tamilHint": "Short helpful Tamil hint for answering the follow-up question",
  "starters": ["Starter 1...", "Starter 2..."]${isInterview ? ',\n  "interviewScores": { "clarity": 4, "structure": 3, "confidence": 4, "relevance": 4, "note": "Brief encouraging coaching note" }' : ''}
}`;
}

function parseJsonLoose(text) {
  if (!text) return null;
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, init, maxRetries = 2, timeoutMs = 20000) {
  let lastResponse;
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const response = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(timeoutMs),
      });
      lastResponse = response;
      if (!RETRYABLE_STATUSES.has(response.status) || attempt === maxRetries) {
        return response;
      }
      const waitMs = 800 * 2 ** attempt;
      console.warn(`[SpeakStep AI] Provider returned ${response.status}; retrying in ${waitMs}ms (${attempt + 1}/${maxRetries})...`);
      await sleep(waitMs);
    } catch (err) {
      lastError = err;
      const isTimeout =
        err?.name === 'TimeoutError' ||
        err?.name === 'AbortError' ||
        err?.cause?.code === 'UND_ERR_HEADERS_TIMEOUT';
      if (!isTimeout || attempt === maxRetries) {
        const wrapped = new Error(
          isTimeout
            ? 'AI provider timed out while responding (high demand).'
            : err?.message || 'Network error calling AI provider.'
        );
        wrapped.status = 503;
        throw wrapped;
      }
      const waitMs = 800 * 2 ** attempt;
      console.warn(`[SpeakStep AI] Request timed out; retrying in ${waitMs}ms (${attempt + 1}/${maxRetries})...`);
      await sleep(waitMs);
    }
  }
  if (lastResponse) return lastResponse;
  throw lastError || new Error('AI request failed.');
}

async function callOpenAICompatible(config, systemPrompt, userMessages) {
  const response = await fetchWithRetry(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.5,
      messages: [{ role: 'system', content: systemPrompt }, ...userMessages],
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    const err = new Error(`AI provider returned ${response.status}: ${errText.slice(0, 220)}`);
    err.status = response.status;
    throw err;
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content || '';
}

async function callGemini(config, systemPrompt, userMessages) {
  const modelsToTry = [config.model];
  const fallbackModel = process.env.GEMINI_FALLBACK_MODEL?.trim();
  if (fallbackModel && fallbackModel !== config.model) {
    modelsToTry.push(fallbackModel);
  }

  const contents = userMessages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  let lastError = null;
  for (const modelName of modelsToTry) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(config.apiKey)}`;
    const response = await fetchWithRetry(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.5,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return { text: data?.candidates?.[0]?.content?.parts?.[0]?.text || '', modelUsed: modelName };
    }

    const errText = await response.text().catch(() => '');
    const err = new Error(`Gemini API returned ${response.status}: ${errText.slice(0, 240)}`);
    err.status = response.status;
    lastError = err;
    if (!RETRYABLE_STATUSES.has(response.status)) break;
  }

  throw lastError || new Error('Gemini request failed.');
}

// Public status endpoint — never leaks API keys
app.get('/api/ai/status', (_req, res) => {
  const cfg = getAIConfig();
  res.json({
    configured: cfg.configured,
    mode: cfg.configured ? 'live' : 'local-practice',
    provider: cfg.provider,
    model: cfg.model,
  });
});

// Lists active generateContent-compatible Gemini models for the configured server key
app.get('/api/ai/models', async (_req, res) => {
  const cfg = getAIConfig();
  if (!cfg.configured || cfg.kind !== 'gemini') {
    return res.json({ provider: cfg.provider, currentModel: cfg.model, models: [] });
  }
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(cfg.apiKey)}`,
      { signal: AbortSignal.timeout(10000) }
    );
    if (!response.ok) {
      return res.status(response.status).json({ error: `Could not list models (${response.status}).` });
    }
    const data = await response.json();
    const models = (data?.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map((m) => String(m.name || '').replace(/^models\//, ''))
      .filter((name) => name.includes('flash') || name.includes('pro'));
    return res.json({ provider: cfg.provider, currentModel: cfg.model, models });
  } catch (err) {
    return res.status(503).json({ error: 'Unable to fetch model list right now.', detail: err?.message });
  }
});

// Sanitize AI turn output so frontend always receives predictable safe arrays/strings
function normalizeTurnPayload(parsed, fallbackMessage) {
  return {
    correctedSentence: typeof parsed.correctedSentence === 'string' && parsed.correctedSentence.trim()
      ? parsed.correctedSentence.trim()
      : String(fallbackMessage || '').trim(),
    grammarErrors: Array.isArray(parsed.grammarErrors)
      ? parsed.grammarErrors.slice(0, 6).map((e) => ({
          original: String(e?.original || ''),
          correction: String(e?.correction || ''),
          explanation: String(e?.explanation || ''),
          explanationTa: String(e?.explanationTa || ''),
        }))
      : [],
    suggestedVocabulary: Array.isArray(parsed.suggestedVocabulary)
      ? parsed.suggestedVocabulary.slice(0, 4).map((v) => ({
          word: String(v?.word || ''),
          tamil: String(v?.tamil || ''),
          example: String(v?.example || ''),
          partOfSpeech: v?.partOfSpeech ? String(v.partOfSpeech) : 'phrase',
          pronunciation: v?.pronunciation ? String(v.pronunciation) : '',
        })).filter((v) => v.word)
      : [],
    phrasesToAvoid: Array.isArray(parsed.phrasesToAvoid)
      ? parsed.phrasesToAvoid.slice(0, 4).map((p) => ({
          phrase: String(p?.phrase || ''),
          betterAlternative: String(p?.betterAlternative || ''),
          explanation: String(p?.explanation || ''),
          explanationTa: String(p?.explanationTa || ''),
        })).filter((p) => p.phrase)
      : [],
    strength: String(parsed.strength || 'You shared your idea clearly and kept the conversation moving.'),
    tamilSummary: String(parsed.tamilSummary || 'நல்ல முயற்சி! தொடர்ந்து பேசுங்கள்.'),
    tutorReply: String(parsed.tutorReply || 'Thanks for sharing that.'),
    followUpQuestion: String(parsed.followUpQuestion || 'Can you tell me one more detail about that?'),
    tamilHint: parsed.tamilHint ? String(parsed.tamilHint) : '',
    starters: Array.isArray(parsed.starters) ? parsed.starters.map(String).slice(0, 4) : [],
    interviewScores: parsed.interviewScores && typeof parsed.interviewScores === 'object'
      ? {
          clarity: Math.min(5, Math.max(1, Number(parsed.interviewScores.clarity) || 3)),
          structure: Math.min(5, Math.max(1, Number(parsed.interviewScores.structure) || 3)),
          confidence: Math.min(5, Math.max(1, Number(parsed.interviewScores.confidence) || 3)),
          relevance: Math.min(5, Math.max(1, Number(parsed.interviewScores.relevance) || 3)),
          note: String(parsed.interviewScores.note || ''),
        }
      : undefined,
  };
}

async function handleChat(req, res) {
  const {
    action = 'turn',
    topic = 'Introducing yourself and describing your goals',
    lessonGoal = 'daily_conversation',
    grammarFocus = 'Clear everyday sentences',
    level = 'beginner',
    role = 'friendly tutor',
    learnerType = 'college',
    tamilSupport = true,
    message = '',
    history = [],
    turnIndex = 0,
    forceLocal = false,
    forceDemo = false,
  } = req.body || {};

  const cfg = getAIConfig();
  const useLocal = !cfg.configured || Boolean(forceLocal || forceDemo);

  if (useLocal) {
    if (action === 'start') return res.json(createDemoStart({ topic, level, role }));
    if (action === 'hint') return res.json(createDemoHint({ level, topic, turnIndex }));
    return res.json(createDemoTurn({ message, topic, level, role, turnIndex }));
  }

  try {
    if (action === 'start') {
      const startPrompt = `You are playing "${role}" on SpeakStep English, helping a Tamil-medium ${learnerType} learner (level: ${level}, goal: ${lessonGoal}) practice "${topic}" (grammar focus: ${grammarFocus}). Return STRICT JSON ONLY:
{
  "question": "One warm, natural opening question matching the role and level",
  "encouragement": "One short encouraging sentence",
  "tamilHint": "Short helpful hint in simple Tamil",
  "starters": ["Starter phrase 1...", "Starter phrase 2..."]
}`;
      const result =
        cfg.kind === 'gemini'
          ? await callGemini(cfg, startPrompt, [{ role: 'user', content: `Start the conversation about: ${topic}` }])
          : { text: await callOpenAICompatible(cfg, startPrompt, [{ role: 'user', content: `Start the conversation about: ${topic}` }]), modelUsed: cfg.model };

      const parsed = parseJsonLoose(result.text);
      if (!parsed?.question) throw new Error('Invalid AI opening response format.');
      return res.json({
        mode: 'live',
        provider: cfg.provider,
        model: result.modelUsed,
        question: String(parsed.question),
        encouragement: String(parsed.encouragement || ''),
        tamilHint: String(parsed.tamilHint || ''),
        starters: Array.isArray(parsed.starters) ? parsed.starters.map(String).slice(0, 4) : [],
      });
    }

    if (action === 'hint') {
      const lastQuestion = Array.isArray(history)
        ? [...history].reverse().find((m) => m.role === 'assistant')?.content || topic
        : topic;
      const hintPrompt = `You help a Tamil-medium English learner (level: ${level}) who got stuck answering: "${lastQuestion}". Return STRICT JSON ONLY:
{
  "tamilHint": "A gentle, clear hint in simple Tamil explaining how to answer",
  "starters": ["Simple starter 1...", "Simple starter 2...", "Simple starter 3..."]
}`;
      const result =
        cfg.kind === 'gemini'
          ? await callGemini(cfg, hintPrompt, [{ role: 'user', content: 'Please give me a Tamil hint and starters.' }])
          : { text: await callOpenAICompatible(cfg, hintPrompt, [{ role: 'user', content: 'Please give me a Tamil hint and starters.' }]), modelUsed: cfg.model };

      const parsed = parseJsonLoose(result.text);
      if (!parsed?.tamilHint) throw new Error('Invalid AI hint format.');
      return res.json({
        mode: 'live',
        provider: cfg.provider,
        model: result.modelUsed,
        tamilHint: String(parsed.tamilHint),
        starters: Array.isArray(parsed.starters) ? parsed.starters.map(String).slice(0, 4) : [],
      });
    }

    const systemPrompt = buildSystemPrompt({ topic, lessonGoal, grammarFocus, level, role, learnerType, tamilSupport });
    const sanitizedHistory = Array.isArray(history)
      ? history
          .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
          .slice(-10)
          .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }))
      : [];

    sanitizedHistory.push({ role: 'user', content: String(message || '').slice(0, 1500) });

    const result =
      cfg.kind === 'gemini'
        ? await callGemini(cfg, systemPrompt, sanitizedHistory)
        : { text: await callOpenAICompatible(cfg, systemPrompt, sanitizedHistory), modelUsed: cfg.model };

    const parsed = parseJsonLoose(result.text);
    if (!parsed || (!parsed.followUpQuestion && !parsed.tutorReply)) {
      throw new Error('AI response did not match the expected coaching schema.');
    }

    return res.json({
      mode: 'live',
      provider: cfg.provider,
      model: result.modelUsed,
      ...normalizeTurnPayload(parsed, message),
    });
  } catch (error) {
    console.error('[SpeakStep AI Error]', error);
    const status = error && typeof error === 'object' && 'status' in error ? Number(error.status) : 502;
    const isOverloaded = status === 503 || status === 429;
    return res.status(isOverloaded ? 503 : 502).json({
      error: isOverloaded
        ? `${cfg.provider} is temporarily busy right now (high demand). Please retry in a few seconds, or switch to clearly labelled Local Practice Mode.`
        : 'Unable to reach the configured AI tutor right now.',
      detail: error instanceof Error ? error.message : 'Unknown error',
      retryable: isOverloaded,
      configured: true,
    });
  }
}

// Primary required endpoint + backwards-compatible alias
app.post('/api/chat', handleChat);
app.post('/api/ai/speak', handleChat);

// Serve built frontend in production
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API route not found' });
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  const cfg = getAIConfig();
  console.log(`SpeakStep English server running on http://localhost:${PORT}`);
  console.log(
    `AI Mode: ${cfg.configured ? `LIVE (${cfg.provider} / ${cfg.model})` : 'LOCAL PRACTICE MODE (set AI_API_KEY or GEMINI_API_KEY in .env to enable live AI)'}`
  );
});
