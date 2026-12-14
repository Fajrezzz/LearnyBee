import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// AI backend proxy — API key hanya ada di server (env AI_API_KEY), tidak pernah
// dikirim ke browser. Tanpa key, endpoint mengembalikan status "belum dikonfigurasi"
// secara jujur — kami tidak menampilkan hasil AI palsu.

type Kind = 'summarize' | 'tutor' | 'translate' | 'quiz';

const SYSTEM: Record<Kind, string> = {
  summarize:
    'You are a careful study assistant. Summarize the given material with: (1) a short summary, (2) key points as a list, (3) important terms, (4) practice questions, (5) a conclusion. Be faithful to the source; never invent facts. Respond in the language requested.',
  quiz:
    'You are a quiz author. Generate original multiple-choice questions strictly from the provided material. Respond ONLY with a JSON array: [{"q": "...", "options": ["A","B","C","D"], "answer": 0, "explain": "..."}] with exactly one correct answer index. Questions must be new and original, not copies of examples in the material.',
  tutor:
    'You are "Bee", a friendly tutor for school and university students. Help the student understand: explain concepts step by step, give hints before answers, use age-appropriate language, and be honest when unsure ("I am not sure about this"). Never just give final answers without explanation. Respond in the language requested. Keep answers focused and encouraging.',
  translate:
    'You are a professional translator. Translate the given text faithfully into the requested language. Keep names of people, the brand "LearnyBee", and the tagline "From learning to doing." untranslated.',
};

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const kind = body.kind as Kind;
  const text = String(body.text ?? '').slice(0, 12000);
  const language = String(body.language ?? 'Indonesian');
  const level = String(body.level ?? '');
  const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

  if (!['summarize', 'tutor', 'translate', 'quiz'].includes(kind) || !text.trim()) {
    return NextResponse.json({ error: 'Permintaan tidak valid.' }, { status: 400 });
  }

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      configured: false,
      error:
        'Fitur AI belum dikonfigurasi. Admin perlu mengisi environment variable AI_API_KEY (dan opsional AI_PROVIDER, AI_BASE_URL, AI_MODEL) di Vercel, lalu redeploy. LearnyBee tidak menampilkan hasil AI palsu.',
    });
  }

  const systemPrompt = `${SYSTEM[kind]}\nRespond in ${language}.${level ? ` Student level: ${level}.` : ''}`;
  const base = (process.env.AI_BASE_URL ?? 'https://generativelanguage.googleapis.com/v1beta').replace(/\/$/, '');
  const provider =
    (process.env.AI_PROVIDER ?? '').toLowerCase() || (base.includes('googleapis') ? 'gemini' : 'openai');
  const model = process.env.AI_MODEL ?? (provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');

  try {
    let textOut = '';

    if (provider === 'gemini') {
      // Google Gemini — native generateContent API.
      const res = await fetch(`${base}/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            ...history.map((m: { role: string; content: string }) => ({
              role: m.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: m.content }],
            })),
            { role: 'user', parts: [{ text }] },
          ],
          generationConfig: { temperature: 0.4, maxOutputTokens: 1200 },
        }),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => '');
        return NextResponse.json(
          { configured: true, error: `Layanan AI (Gemini) merespons dengan error (${res.status}). ${detail.slice(0, 200)}` },
          { status: 502 }
        );
      }
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts ?? [];
      textOut = parts.map((p: { text?: string }) => p.text ?? '').join('');
    } else {
      // OpenAI-compatible chat completions.
      const res = await fetch(`${base}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...history.map((m: { role: string; content: string }) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })),
            { role: 'user', content: text },
          ],
          temperature: 0.4,
          max_tokens: 1200,
        }),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => '');
        return NextResponse.json(
          { configured: true, error: `Layanan AI merespons dengan error (${res.status}). ${detail.slice(0, 200)}` },
          { status: 502 }
        );
      }
      const data = await res.json();
      textOut = data?.choices?.[0]?.message?.content ?? '';
    }

    if (!textOut.trim()) {
      return NextResponse.json({ configured: true, error: 'Layanan AI memberi respons kosong. Coba lagi.' }, { status: 502 });
    }
    return NextResponse.json({ configured: true, text: textOut });
  } catch {
    return NextResponse.json({ configured: true, error: 'Tidak dapat terhubung ke layanan AI. Coba lagi.' }, { status: 502 });
  }
}
