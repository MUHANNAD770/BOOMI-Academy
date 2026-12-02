/* speak.mjs — نطق بومي عبر Google Gemini TTS (مفتاح مجاني من Google AI Studio في متغيّر Netlify GEMINI_TTS_KEY، لا في GitHub).
   • كل نص يُولَّد مرة واحدة فقط ثم يُحفظ في Netlify Blobs ويُقدَّم من الذاكرة لكل الطلاب بعدها: لا يستهلك الحصة المجانية مرتين.
   • الطلب: GET ?l=ar|en&t=<النص>  ← audio/wav (PCM 24kHz). عند تعذّر Gemini (بلا مفتاح، تجاوز الحد) يعيد خطأ فينطق الموقع بصوت الجهاز. */
import { getStore } from '@netlify/blobs';

const J = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const VOICE = 'Puck';
const MODELS = () => [...new Set([process.env.GEMINI_TTS_MODEL, 'gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-2.5-pro-preview-tts'].filter(Boolean))];
const sha = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), b => b.toString(16).padStart(2, '0')).join('');
const store = () => getStore({ name: 'hurufi-speech' });

/* حدّ لكل عنوان: يحمي الحصة المجانية من الإفراط (المحفوظ لا يُحسب) */
const HITS = new Map();
const limited = req => {
  const ip = req.headers.get('x-nf-client-connection-ip') || String(req.headers.get('x-forwarded-for') || '').split(',')[0] || 'x';
  const now = Date.now(), a = (HITS.get(ip) || []).filter(t => now - t < 60000);
  a.push(now); HITS.set(ip, a); if (HITS.size > 20000) HITS.clear(); return a.length > 30;
};

function wav(pcm, rate = 24000) {
  const h = new DataView(new ArrayBuffer(44)), w = (o, s) => { for (let i = 0; i < s.length; i++) h.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); h.setUint32(4, 36 + pcm.length, true); w(8, 'WAVE'); w(12, 'fmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true);
  h.setUint32(24, rate, true); h.setUint32(28, rate * 2, true); h.setUint16(32, 2, true); h.setUint16(34, 16, true); w(36, 'data'); h.setUint32(40, pcm.length, true);
  const out = new Uint8Array(44 + pcm.length); out.set(new Uint8Array(h.buffer), 0); out.set(pcm, 44); return out;
}

async function gemini(text, key) {
  let last = null;
  for (const model of MODELS()) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text }] }],
        generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } }
      }),
      signal: AbortSignal.timeout(20000)
    });
    if (r.ok) {
      const j = await r.json();
      const part = (j.candidates?.[0]?.content?.parts || []).find(p => p.inlineData && p.inlineData.data);
      if (!part) { last = { status: 502, error: 'empty' }; continue; }
      const m = /rate=(\d+)/.exec(part.inlineData.mimeType || '');
      const pcm = Uint8Array.from(atob(part.inlineData.data), c => c.charCodeAt(0));
      return { audio: wav(pcm, m ? +m[1] : 24000), model };
    }
    last = { status: r.status, error: (await r.text()).replace(/[^\w .:,-]/g, ' ').slice(0, 160) };
    if (r.status === 429 || r.status === 401 || r.status === 403) break; /* الحصة أو المفتاح: لا فائدة من نموذج آخر */
  }
  throw Object.assign(new Error('gemini'), last || { status: 502 });
}

export default async req => {
  const u = new URL(req.url);
  const l = u.searchParams.get('l') === 'en' ? 'en' : 'ar';
  const t = String(u.searchParams.get('t') || '').replace(/\s+/g, ' ').trim().normalize('NFC').slice(0, 1200);
  if (!t || !/[\p{L}\p{N}]/u.test(t)) return J(400, { error: 'empty' });
  const id = await sha('v1|' + VOICE + '|' + l + '|' + t);
  const ok = b => new Response(b, { headers: { 'content-type': 'audio/wav', 'cache-control': 'public, max-age=31536000, immutable', 'netlify-cdn-cache-control': 'public, max-age=31536000, immutable', 'x-speech': 'gemini' } });
  try { const hit = await store().get(id, { type: 'arrayBuffer' }); if (hit && hit.byteLength > 44) return ok(hit); } catch (_) {}
  /* GEMINI_TTS_KEY: مفتاح خاص بالنطق (لا يغيّر مزوّد بومي الذكي). وإن لم يوجد نستعمل GEMINI_API_KEY */
  const key = (process.env.GEMINI_TTS_KEY || process.env.GEMINI_API_KEY || '').trim().replace(/^["']|["']$/g, '');
  if (!key) return J(503, { error: 'no_key' });
  if (limited(req)) return J(429, { error: 'rate' });
  try {
    const { audio } = await gemini(t, key);
    try { await store().set(id, audio, { metadata: { l, t: t.slice(0, 300), at: Date.now() } }); } catch (_) {}
    return ok(audio);
  } catch (e) {
    return J(e.status === 429 ? 429 : 502, { error: 'gemini', status: e.status || 0, detail: e.error || '' });
  }
};
