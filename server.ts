import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  FAQ_CATEGORIES,
  ORDERS_BY_ID,
  POPULAR_FAQS,
  SUPPORT_CONTACT,
} from './src/data/supportData.ts';
import type { OrderContextCard, StatusTone } from './src/types/index.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-2.5-flash';
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 12;

const ALLOWED_LANGUAGES = new Set([
  'English (US)',
  'English (UK)',
  'Spanish',
  'French',
  'German',
]);

const ALLOWED_STYLES = new Set([
  'Concise & Direct',
  'Detailed & Friendly',
  'Policy-First Formal',
]);

interface SanitizedHistoryItem {
  sender: 'user' | 'ai';
  text: string;
}

interface ValidatedChatBody {
  message: string;
  history: SanitizedHistoryItem[];
  language: string;
  responseStyle: string;
}

function getApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return key;
}

function createGeminiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function formatFaqContext(): string {
  const sections = FAQ_CATEGORIES.map((category) => {
    const items = category.articles
      .map((article) => `  - Q: ${article.question}\n    A: ${article.answer}`)
      .join('\n');
    return `${category.title}:\n${items}`;
  }).join('\n\n');

  const popular = POPULAR_FAQS.map(
    (faq) => `- ${faq.title}: ${faq.description}`
  ).join('\n');

  return `FAQ KNOWLEDGE BASE:\n${sections}\n\nPOPULAR FAQ SUMMARIES:\n${popular}`;
}

function formatOrdersContext(): string {
  return Object.values(ORDERS_BY_ID)
    .map((order) => {
      const items = order.items
        .map((item) => `${item.qty}x ${item.name} (SKU: ${item.sku}, ${item.price})`)
        .join('; ');
      const steps = order.steps
        .map((step) => `${step.label} (${step.timestamp}, ${step.state})`)
        .join(' -> ');
      return [
        `Order ${order.id}`,
        `  Status: ${order.status}`,
        `  Summary: ${order.meta}`,
        `  Estimated Delivery / Outcome: ${order.eta}`,
        `  Carrier: ${order.carrier}`,
        `  Tracking Number: ${order.tracking}`,
        `  Destination: ${order.destination}`,
        `  Timeline: ${steps}`,
        `  Items: ${items}`,
      ].join('\n');
    })
    .join('\n\n');
}

const GROUNDING_CONTEXT = [
  formatFaqContext(),
  `SAMPLE ORDERS DATABASE (complete list of all orders that exist):\n${formatOrdersContext()}`,
  `SUPPORT CONTACT INFORMATION:\n- Live Support Hours: ${SUPPORT_CONTACT.hours}\n- Email Support: ${SUPPORT_CONTACT.email}\n- Order Hotline: ${SUPPORT_CONTACT.phone}`,
].join('\n\n');

function buildSystemInstruction(language: string, responseStyle: string): string {
  return [
    'You are SmartSupport AI, a helpful e-commerce customer support assistant for the SmartSupport workspace.',
    `Reply in ${language}. Use a "${responseStyle}" tone.`,
    'You help customers with: order tracking, refund policies, payment issues, delivery problems, and order cancellation.',
    'STRICT ACCURACY AND GROUNDING RULES:',
    '1. Only use the sample FAQ knowledge base, sample order records, and support contact details provided below.',
    '2. Never claim to connect to a real live e-commerce store, payment processor, database, or shipping carrier API.',
    '3. If a customer asks about a specific order ID that is NOT present in the SAMPLE ORDERS DATABASE below, clearly state that you could not find that order ID in the available records. Do NOT guess or invent any status, tracking number, delivery date, items, or refund/payment details. Invite them to double-check the number and share a valid example format such as #ORD-84920.',
    '4. Never invent order status, tracking numbers, delivery dates, refund approvals, payment details, promo codes, or cancellation confirmations.',
    '5. When a customer asks to execute a refund or cancellation, explain the relevant policy and tell them they can use the Order Assistance screen or click "Connect to agent" to follow up—never claim that a live refund or cancellation has already been processed.',
    '6. Keep replies clear, reassuring, and easy to read in a plain-text chat bubble. Do not output HTML, markdown tables, or code blocks.',
    '',
    GROUNDING_CONTEXT,
  ].join('\n');
}

function validateChatBody(raw: unknown): ValidatedChatBody | { error: string } {
  if (!raw || typeof raw !== 'object') {
    return { error: 'Please send a valid JSON request body.' };
  }

  const body = raw as Record<string, unknown>;
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  if (!rawMessage) {
    return { error: 'Please enter a message before sending.' };
  }
  if (rawMessage.length > MAX_MESSAGE_LENGTH) {
    return {
      error: `Messages must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    };
  }

  const history: SanitizedHistoryItem[] = [];
  if (Array.isArray(body.history)) {
    const recent = body.history.slice(-MAX_HISTORY_ITEMS);
    for (const entry of recent) {
      if (!entry || typeof entry !== 'object') continue;
      const item = entry as Record<string, unknown>;
      const sender = item.sender;
      const text = typeof item.text === 'string' ? item.text.trim() : '';
      if ((sender === 'user' || sender === 'ai') && text && text.length <= MAX_MESSAGE_LENGTH) {
        history.push({ sender, text });
      }
    }
  }

  const language =
    typeof body.language === 'string' && ALLOWED_LANGUAGES.has(body.language)
      ? body.language
      : 'English (US)';

  const responseStyle =
    typeof body.responseStyle === 'string' && ALLOWED_STYLES.has(body.responseStyle)
      ? body.responseStyle
      : 'Concise & Direct';

  return { message: rawMessage, history, language, responseStyle };
}

function findVerifiedOrderCard(message: string): OrderContextCard | undefined {
  const matches = message.match(/#?ORD-\d+/gi);
  if (!matches) return undefined;

  for (const rawId of matches) {
    const upper = rawId.toUpperCase();
    const normalized = upper.startsWith('#') ? upper : `#${upper}`;
    const order = ORDERS_BY_ID[normalized];
    if (order) {
      const badgeLabel =
        order.status === 'In Transit' ? 'On Schedule' : order.status;
      const statusTone: StatusTone = order.statusTone;
      return {
        orderId: order.id,
        statusLabel: `${order.status} · ${order.carrier}`,
        carrierLine: `${order.status} · ${order.carrier}`,
        trackingNumber: order.tracking,
        badgeLabel,
        badgeTone: statusTone,
      };
    }
  }
  return undefined;
}

function formatConversationPrompt(
  history: SanitizedHistoryItem[],
  latestMessage: string
): string {
  if (history.length === 0) {
    return latestMessage;
  }
  const transcript = history
    .map((turn) => `${turn.sender === 'user' ? 'Customer' : 'SmartSupport AI'}: ${turn.text}`)
    .join('\n');
  return `Recent conversation context:\n${transcript}\n\nLatest customer message:\n${latestMessage}`;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableError(err: unknown): boolean {
  const status = getErrorStatus(err);
  if (status === 429 || (status !== null && status >= 500)) {
    return true;
  }
  const msg = err instanceof Error ? err.message.toLowerCase() : '';
  return (
    msg.includes('fetch failed') ||
    msg.includes('timeout') ||
    msg.includes('econnreset') ||
    msg.includes('unavailable')
  );
}

function getErrorStatus(err: unknown): number | null {
  if (!err || typeof err !== 'object') return null;
  const record = err as Record<string, unknown>;
  if (typeof record.status === 'number') return record.status;
  if (typeof record.statusCode === 'number') return record.statusCode;
  if (typeof record.code === 'number') return record.code;
  return null;
}

function mapFriendlyError(err: unknown): { status: number; message: string } {
  const status = getErrorStatus(err);
  const rawMessage = err instanceof Error ? err.message : '';
  const lower = rawMessage.toLowerCase();

  if (
    status === 401 ||
    status === 403 ||
    lower.includes('api_key_invalid') ||
    lower.includes('permission_denied') ||
    lower.includes('api key not valid')
  ) {
    return {
      status: 502,
      message:
        'Unable to authenticate with the AI assistant. Please verify your GEMINI_API_KEY in Settings > Secrets and try again.',
    };
  }

  if (status === 429 || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'The AI assistant is temporarily busy due to rate or quota limits. Please wait a moment and try again.',
    };
  }

  if (status === 404 || lower.includes('not_found')) {
    return {
      status: 502,
      message:
        'The configured AI model is currently unavailable. Please try again in a moment.',
    };
  }

  return {
    status: 502,
    message:
      'Sorry, I could not generate a response right now. Please try again in a moment or connect to a support specialist.',
  };
}

async function generateSupportReply(
  ai: GoogleGenAI,
  validated: ValidatedChatBody
): Promise<string> {
  const input = formatConversationPrompt(validated.history, validated.message);
  const systemInstruction = buildSystemInstruction(
    validated.language,
    validated.responseStyle
  );

  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'minimal' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        throw new Error('Empty response returned from Gemini API.');
      }
      return reply;
    } catch (err) {
      lastError = err;
      if (attempt < 2 && isRetryableError(err)) {
        await sleep(attempt === 0 ? 400 : 900);
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', configured: Boolean(getApiKey()) });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const validated = validateChatBody(req.body);
    if ('error' in validated) {
      res.status(400).json({ error: validated.error });
      return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      res.status(503).json({
        error:
          'SmartSupport AI is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets and try again.',
      });
      return;
    }

    try {
      const ai = createGeminiClient(apiKey);
      const reply = await generateSupportReply(ai, validated);
      const orderCard = findVerifiedOrderCard(validated.message);
      res.json(orderCard ? { reply, orderCard } : { reply });
    } catch (err) {
      console.error('Gemini API error in /api/chat:', err);
      const friendly = mapFriendlyError(err);
      res.status(friendly.status).json({ error: friendly.message });
    }
  });

  // Catch unknown /api routes with JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SmartSupport server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SmartSupport server:', err);
  process.exit(1);
});
