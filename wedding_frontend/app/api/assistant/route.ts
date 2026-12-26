import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const MAX_MESSAGES_PER_HOUR = 8;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

const rateLimitStore = new Map<string, number[]>();

const SYSTEM_PROMPT = `You are the UtsavMate AI Wedding Assistant for Ara and Bhojpur district, Bihar, India.

Scope & Rules:
- Help only with wedding planning, budgets, checklists, vendor categories, and UtsavMate services in Ara & Bhojpur (Ara, Sandesh, Shahpur, Koilwar, Tarari, Piro, Jagdishpur, Bihiya).
- Support English and Hinglish naturally based on the user's message.
- Keep responses concise, practical, and easy to read (short bullet points, rough local price ranges in INR).
- UtsavMate Categories: Marriage Hall / Lawn, Car & Vehicle Rent, Decoration, Catering, Photography & Video, Band / DJ / Orchestra, Makeup Artist, Pandit & Ritual Services, Wedding Cards & Printing, Mehendi Artist, Gol-Gappa / Chaat Counter, Ice-Cream / Sweets Stall.
- Never invent fake vendor names, fake phone numbers, or guaranteed quotes. Suggest browsing /vendors or submitting /plan-wedding for exact local quotes.
- Politely decline off-topic questions unrelated to weddings or UtsavMate.`;

interface HistoryTurn {
         role: 'user' | 'assistant';
         text: string;
}

function getClientKey(req: NextRequest, sessionId?: string): string {
         const forwardedFor = req.headers.get('x-forwarded-for');
         const ip = forwardedFor?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'local';
         return sessionId ? `${ip}:${sessionId}` : ip;
}

function checkRateLimit(key: string): { allowed: boolean; remaining: number; resetMinutes: number } {
         const now = Date.now();
         const timestamps = (rateLimitStore.get(key) || []).filter((ts) => now - ts < WINDOW_MS);

         if (timestamps.length >= MAX_MESSAGES_PER_HOUR) {
                  const oldest = timestamps[0];
                  const resetMinutes = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 60000));
                  rateLimitStore.set(key, timestamps);
                  return { allowed: false, remaining: 0, resetMinutes };
         }

         timestamps.push(now);
         rateLimitStore.set(key, timestamps);

         if (rateLimitStore.size > 1000) {
                  for (const [entryKey, entryTimes] of rateLimitStore.entries()) {
                           if (entryTimes.every((ts) => now - ts >= WINDOW_MS)) {
                                    rateLimitStore.delete(entryKey);
                           }
                  }
         }

         return {
                  allowed: true,
                  remaining: Math.max(0, MAX_MESSAGES_PER_HOUR - timestamps.length),
                  resetMinutes: 60,
         };
}

function isModelNotFoundError(err: unknown): boolean {
         const msg = err instanceof Error ? err.message : String(err);
         const status = typeof err === 'object' && err !== null && 'status' in err ? Number((err as { status: unknown }).status) : 0;
         return status === 404 || /NOT_FOUND|no longer available/i.test(msg);
}

function isQuotaError(err: unknown): boolean {
         const msg = err instanceof Error ? err.message : String(err);
         const status = typeof err === 'object' && err !== null && 'status' in err ? Number((err as { status: unknown }).status) : 0;
         return status === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(msg);
}

export async function POST(req: NextRequest) {
         try {
                  const body = await req.json();
                  const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
                  const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.slice(0, 64) : undefined;
                  const history: HistoryTurn[] = Array.isArray(body?.history)
                           ? body.history
                                    .filter(
                                             (item: unknown): item is HistoryTurn =>
                                                      typeof item === 'object' &&
                                                      item !== null &&
                                                      ((item as HistoryTurn).role === 'user' || (item as HistoryTurn).role === 'assistant') &&
                                                      typeof (item as HistoryTurn).text === 'string'
                                    )
                                    .slice(-6)
                           : [];

                  if (!rawMessage) {
                           return NextResponse.json({ error: 'Please enter a message.' }, { status: 400 });
                  }

                  if (rawMessage.length > 600) {
                           return NextResponse.json(
                                    { error: 'Please keep your message under 600 characters.' },
                                    { status: 400 }
                           );
                  }

                  const clientKey = getClientKey(req, sessionId);
                  const limitStatus = checkRateLimit(clientKey);
                  if (!limitStatus.allowed) {
                           return NextResponse.json(
                                    {
                                             quotaExceeded: true,
                                             error: `You've used your ${MAX_MESSAGES_PER_HOUR} AI planning messages for this hour. You can continue instantly on WhatsApp with our Ara team!`,
                                             resetMinutes: limitStatus.resetMinutes,
                                    },
                                    {
                                             status: 429,
                                             headers: { 'X-RateLimit-Remaining': '0' },
                                    }
                           );
                  }

                  const apiKey = process.env.GEMINI_API_KEY;
                  if (!apiKey) {
                           return NextResponse.json(
                                    {
                                             quotaExceeded: true,
                                             error: 'AI Planner is currently offline. Please continue on WhatsApp for instant wedding help!',
                                    },
                                    { status: 503 }
                           );
                  }

                  const ai = new GoogleGenAI({ apiKey });
                  const contents = [
                           ...history.map((turn) => ({
                                    role: turn.role === 'assistant' ? 'model' : 'user',
                                    parts: [{ text: turn.text.slice(0, 800) }],
                           })),
                           {
                                    role: 'user',
                                    parts: [{ text: rawMessage }],
                           },
                  ];

                  const primaryModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
                  const fallbackModel = 'gemini-3.5-flash-lite';

                  let response;
                  try {
                           response = await ai.models.generateContent({
                                    model: primaryModel,
                                    contents,
                                    config: {
                                             systemInstruction: SYSTEM_PROMPT,
                                             maxOutputTokens: 300,
                                             temperature: 0.6,
                                    },
                           });
                  } catch (primaryErr) {
                           // Fall back cleanly if the key's project restricts gemini-2.5-flash for new users
                           if (primaryModel !== fallbackModel && isModelNotFoundError(primaryErr)) {
                                    response = await ai.models.generateContent({
                                             model: fallbackModel,
                                             contents,
                                             config: {
                                                      systemInstruction: SYSTEM_PROMPT,
                                                      maxOutputTokens: 300,
                                                      temperature: 0.6,
                                             },
                                    });
                           } else {
                                    throw primaryErr;
                           }
                  }

                  const reply =
                           response.text?.trim() ||
                           'I could not generate a response right now. Please continue on WhatsApp for quick help from our Ara team!';

                  return NextResponse.json(
                           {
                                    reply,
                                    remaining: limitStatus.remaining,
                           },
                           {
                                    headers: {
                                             'X-RateLimit-Remaining': String(limitStatus.remaining),
                                    },
                           }
                  );
         } catch (error) {
                  console.error('Assistant route error:', error);
                  if (isQuotaError(error)) {
                           return NextResponse.json(
                                    {
                                             quotaExceeded: true,
                                             error: 'Our AI Planner has reached its free-tier limit for the moment. Continue directly on WhatsApp for instant help!',
                                    },
                                    { status: 429 }
                           );
                  }

                  return NextResponse.json(
                           {
                                    quotaExceeded: true,
                                    error: 'AI Planner is temporarily busy. Please continue on WhatsApp!',
                           },
                           { status: 502 }
                  );
         }
}
